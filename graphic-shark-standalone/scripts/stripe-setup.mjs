// Sets up a Stripe account for this site: the billing portal, and the address
// Stripe sends payment news to. Safe to run again; it updates what it made.
//
//   STRIPE_SECRET_KEY=... npm run stripe:setup
//   STRIPE_SECRET_KEY=... npm run stripe:setup -- https://other-address.example
import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("Set STRIPE_SECRET_KEY first.");
  process.exit(1);
}
const site = (process.argv[2] ?? "https://graphicsharkstudios.com").replace(/\/$/, "");
const stripe = new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });
const tag = { source: "graphic-shark-site" }; // PORTAL_TAG in src/lib/stripe.server.ts

const portal = {
  business_profile: {
    headline: "Graphic Shark Studios billing",
    privacy_policy_url: `${site}/privacy`,
  },
  default_return_url: `${site}/pay`,
  login_page: { enabled: true },
  metadata: tag,
  features: {
    payment_method_update: { enabled: true },
    invoice_history: { enabled: true },
    customer_update: { enabled: true, allowed_updates: ["name", "email", "address", "phone"] },
    // Plans have a 12-month minimum, so cancelling goes through the studio.
    subscription_cancel: { enabled: false },
  },
};
const configs = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
const existing = configs.data.find((c) => c.metadata?.source === tag.source);
const saved = existing
  ? await stripe.billingPortal.configurations.update(existing.id, portal)
  : await stripe.billingPortal.configurations.create(portal);
console.log(`Billing portal ready: ${saved.login_page.url}`);

// Everything describeEvent() in src/lib/payment-events.server.ts handles.
const enabled_events = [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "checkout.session.async_payment_failed",
  "invoice.paid",
  "invoice.payment_failed",
  "customer.subscription.deleted",
  "charge.refunded",
  "charge.dispute.created",
  "radar.early_fraud_warning.created",
];
const url = `${site}/api/stripe-webhook`;
const hooks = await stripe.webhookEndpoints.list({ limit: 100 });
const hook = hooks.data.find((h) => h.url === url);
if (hook) {
  await stripe.webhookEndpoints.update(hook.id, { enabled_events });
  console.log(`Payment news already goes to ${url}. Its secret is in the Stripe dashboard.`);
} else {
  const made = await stripe.webhookEndpoints.create({
    url,
    enabled_events,
    api_version: Stripe.API_VERSION,
    metadata: tag,
  });
  console.log(`Payment news now goes to ${url}`);
  console.log(`Save this as the STRIPE_WEBHOOK_SECRET secret in Cloudflare: ${made.secret}`);
}
