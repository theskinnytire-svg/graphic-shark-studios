import type Stripe from "stripe";

/** One line in the payments log, and the alert email made from it. */
export type PaymentRecord = {
  title: string;
  name: string;
  email: string;
  /** In dollars. */
  amount: number;
  detail: string;
  stripeId: string;
  link: string;
};

const idOf = (value: string | { id: string } | null | undefined) =>
  typeof value === "string" ? value : (value?.id ?? "");
const day = (seconds: number) => new Date(seconds * 1000).toISOString().slice(0, 10);

/**
 * Turns a Stripe event into a payments log entry, or null for events the
 * studio doesn't need. scripts/stripe-setup.mjs subscribes to the same list.
 */
export function describeEvent(event: Stripe.Event): PaymentRecord | null {
  const dashboard = `https://dashboard.stripe.com/${event.livemode ? "" : "test/"}`;
  const fromInvoice = (invoice: Stripe.Invoice, title: string, amount: number, detail: string) => ({
    title,
    name: invoice.customer_name ?? "",
    email: invoice.customer_email ?? "",
    amount: amount / 100,
    detail,
    stripeId: invoice.id ?? "",
    link: `${dashboard}invoices/${invoice.id}`,
  });

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
    case "checkout.session.async_payment_failed": {
      const session = event.data.object;
      // Monthly plans are reported by their invoices instead.
      if (session.mode !== "payment") return null;
      const paymentId = idOf(session.payment_intent);
      const details = session.customer_details;
      return {
        title:
          event.type === "checkout.session.async_payment_failed"
            ? "Payment failed"
            : session.payment_status === "unpaid"
              ? "Payment on its way, not cleared yet"
              : "Payment received",
        name: details?.business_name || details?.name || "",
        email: details?.email ?? "",
        amount: (session.amount_total ?? 0) / 100,
        detail: session.metadata?.description ?? "",
        stripeId: paymentId,
        link: `${dashboard}payments/${paymentId}`,
      };
    }
    case "invoice.paid": {
      const invoice = event.data.object;
      const title =
        invoice.billing_reason === "subscription_create"
          ? "New monthly client"
          : invoice.billing_reason === "subscription_cycle"
            ? "Monthly payment received"
            : "Invoice paid";
      const items = invoice.lines.data.map((line) => line.description).filter(Boolean);
      return fromInvoice(invoice, title, invoice.amount_paid, items.join(", "));
    }
    case "invoice.payment_failed": {
      const invoice = event.data.object;
      const next = invoice.next_payment_attempt;
      return fromInvoice(
        invoice,
        "Payment failed",
        invoice.amount_due,
        next ? `Stripe tries again on ${day(next)}` : "Stripe won’t try again by itself"
      );
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const monthly = subscription.items.data.reduce(
        (sum, item) => sum + (item.price.unit_amount ?? 0) * (item.quantity ?? 1),
        0
      );
      return {
        title: "Monthly plan ended",
        name: "",
        email: "",
        amount: monthly / 100,
        detail: subscription.cancellation_details?.reason ?? "",
        stripeId: subscription.id,
        link: `${dashboard}subscriptions/${subscription.id}`,
      };
    }
    case "charge.refunded": {
      const charge = event.data.object;
      return {
        title: "Refund sent",
        name: charge.billing_details.name ?? "",
        email: charge.billing_details.email ?? "",
        amount: charge.amount_refunded / 100,
        detail: charge.description ?? "",
        stripeId: charge.id,
        link: `${dashboard}payments/${idOf(charge.payment_intent) || charge.id}`,
      };
    }
    case "charge.dispute.created": {
      const dispute = event.data.object;
      const due = dispute.evidence_details.due_by;
      return {
        title: "Client disputed a charge",
        name: "",
        email: "",
        amount: dispute.amount / 100,
        detail: `Reason: ${dispute.reason}${due ? `. Reply in Stripe by ${day(due)}` : ""}`,
        stripeId: dispute.id,
        link: `${dashboard}disputes/${dispute.id}`,
      };
    }
    case "radar.early_fraud_warning.created": {
      const warning = event.data.object;
      return {
        title: "Possible fraud on a payment",
        name: "",
        email: "",
        amount: 0,
        detail: "The card’s bank flagged it. Check it, and refund it if you don’t know the client.",
        stripeId: warning.id,
        link: `${dashboard}payments/${idOf(warning.payment_intent) || idOf(warning.charge)}`,
      };
    }
    default:
      return null;
  }
}

/** Finds the client for events that only carry an id. Blank if Stripe can't say. */
export async function addClient(
  stripe: Stripe,
  event: Stripe.Event,
  record: PaymentRecord
): Promise<PaymentRecord> {
  try {
    if (event.type === "customer.subscription.deleted") {
      const customer = await stripe.customers.retrieve(idOf(event.data.object.customer));
      if (customer.deleted) return record;
      return { ...record, name: customer.name ?? "", email: customer.email ?? "" };
    }
    if (
      event.type === "charge.refunded" ||
      event.type === "charge.dispute.created" ||
      event.type === "radar.early_fraud_warning.created"
    ) {
      const chargeId =
        event.type === "charge.refunded" ? event.data.object.id : idOf(event.data.object.charge);
      const charge = await stripe.charges.retrieve(chargeId, { expand: ["customer"] });
      const customer =
        charge.customer && typeof charge.customer !== "string" && !charge.customer.deleted
          ? charge.customer
          : null;
      return {
        ...record,
        name: customer?.name ?? charge.billing_details.name ?? "",
        email: customer?.email ?? charge.billing_details.email ?? "",
        amount: record.amount || charge.amount / 100,
      };
    }
  } catch (error) {
    console.error("Client not found for a payment event:", error);
  }
  return record;
}

export function paymentEmail(record: PaymentRecord) {
  const who = (record.name || record.email).replace(/\s+/g, " ");
  const amount = record.amount
    ? record.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : "";
  return {
    subject: [record.title, amount, who].filter(Boolean).join(" · "),
    text: [
      record.name && `Client: ${record.name}`,
      record.email && `Email: ${record.email}`,
      amount && `Amount: ${amount}`,
      record.detail && `Details: ${record.detail}`,
      `Open in Stripe: ${record.link}`,
    ]
      .filter(Boolean)
      .join("\n"),
    replyTo: record.email || undefined,
  };
}
