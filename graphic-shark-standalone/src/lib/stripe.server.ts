import Stripe from "stripe";

import { bindings } from "./bindings.server";

/**
 * The Stripe client, or null when payments are off. A test key on the live site
 * would accept fake cards, and a live key on a preview would charge real ones,
 * so a key that doesn't match where the site is running is ignored.
 */
export function stripeClient(): Stripe | null {
  const { STRIPE_SECRET_KEY: key, HF_ENV } = bindings();
  if (!key) return null;
  const live = /^[sr]k_live_/.test(key);
  if (live !== (HF_ENV === "production")) {
    console.error(`Payments are off: ${live ? "live" : "test"} Stripe key on "${HF_ENV}"`);
    return null;
  }
  return new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });
}

/** Marks the billing portal settings that scripts/stripe-setup.mjs creates. */
export const PORTAL_TAG = "graphic-shark-site";
