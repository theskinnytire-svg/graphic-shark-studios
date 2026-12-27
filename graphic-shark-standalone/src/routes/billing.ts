import { createFileRoute } from "@tanstack/react-router";

import { PORTAL_TAG, stripeClient } from "@/lib/stripe.server";

/** Sends clients to Stripe's billing portal, where they sign in by email. */
async function portalUrl(): Promise<string | null> {
  const stripe = stripeClient();
  if (!stripe) return null;
  try {
    const { data } = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
    return data.find((c) => c.metadata?.source === PORTAL_TAG)?.login_page.url ?? null;
  } catch (error) {
    console.error("Billing portal not found:", error);
    return null;
  }
}

export const Route = createFileRoute("/billing")({
  server: {
    handlers: {
      GET: async () =>
        new Response(null, {
          status: 302,
          headers: { Location: (await portalUrl()) ?? "/contact", "Cache-Control": "no-store" },
        }),
    },
  },
});
