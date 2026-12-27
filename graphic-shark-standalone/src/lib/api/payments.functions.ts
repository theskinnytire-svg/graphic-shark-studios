import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type Stripe from "stripe";
import { z } from "zod";

import { paymentLimits, planTerms } from "@/content/payments";
import { canPayOnline, decodePackage, encodePackage } from "@/content/pricing";
import { bindings } from "../bindings.server";
import { packageLines, paymentLine } from "../checkout-lines.server";
import { stripeClient } from "../stripe.server";

type CheckoutResult = { ok: true; url: string } | { ok: false };

export const paymentsOpen = createServerFn({ method: "GET" }).handler(
  async () => stripeClient() !== null
);

/** Opens a Stripe-hosted payment page and returns its address. */
async function openCheckout(
  params: Stripe.Checkout.SessionCreateParams,
  backTo: string
): Promise<CheckoutResult> {
  const stripe = stripeClient();
  if (!stripe) return { ok: false };
  const { origin } = getRequestUrl();
  try {
    const session = await stripe.checkout.sessions.create({
      ...params,
      automatic_tax: { enabled: bindings().STRIPE_TAX === "on" },
      success_url: `${origin}/pay/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${backTo}`,
    });
    return session.url ? { ok: true, url: session.url } : { ok: false };
  } catch (error) {
    console.error("Checkout not opened:", error);
    return { ok: false };
  }
}

const paymentSchema = z.object({
  amount: z.number().min(paymentLimits.min).max(paymentLimits.max).multipleOf(0.01),
  description: z.string().trim().min(2).max(200),
  email: z.string().trim().max(220).regex(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i),
  /** Hidden field. People leave it empty, bots fill it in. */
  trap: z.string().max(220).optional().default(""),
});

export const startPayment = createServerFn({ method: "POST" })
  .validator(paymentSchema)
  .handler(async ({ data }): Promise<CheckoutResult> => {
    if (data.trap) return { ok: false };
    return openCheckout(
      {
        mode: "payment",
        submit_type: "pay",
        line_items: [paymentLine(data.description, data.amount)],
        customer_email: data.email,
        name_collection: { business: { enabled: true, optional: true } },
        payment_intent_data: { description: data.description },
        metadata: { description: data.description },
        integration_identifier: "site_payment_qkzvhtma",
      },
      "/pay"
    );
  });

export const startPlan = createServerFn({ method: "POST" })
  .validator(z.object({ package: z.string().max(400), agreed: z.literal(true) }))
  .handler(async ({ data }): Promise<CheckoutResult> => {
    const pkg = decodePackage(data.package);
    if (!pkg || !canPayOnline(pkg)) return { ok: false };
    const code = encodePackage(pkg);
    return openCheckout(
      {
        mode: "subscription",
        line_items: packageLines(pkg),
        name_collection: { business: { enabled: true, optional: true } },
        phone_number_collection: { enabled: true },
        subscription_data: {
          metadata: {
            package: code,
            agreed_terms: planTerms(pkg),
            agreed_at: new Date().toISOString(),
          },
        },
        integration_identifier: "site_plan_wjxrbdno",
      },
      `/pay?package=${encodeURIComponent(code)}`
    );
  });

/** What the thank-you page may show about a finished checkout. */
export const checkoutSummary = createServerFn({ method: "GET" })
  .validator(z.object({ sessionId: z.string().regex(/^cs_[A-Za-z0-9_]{10,200}$/) }))
  .handler(async ({ data }) => {
    const stripe = stripeClient();
    if (!stripe) return null;
    try {
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      if (session.status !== "complete") return null;
      return {
        paid: session.payment_status !== "unpaid",
        monthly: session.mode === "subscription",
        amount: (session.amount_total ?? 0) / 100,
      };
    } catch (error) {
      console.error("Checkout not found:", error);
      return null;
    }
  });
