import { createFileRoute } from "@tanstack/react-router";
import Stripe from "stripe";

import { bindings } from "@/lib/bindings.server";
import { emailStudio } from "@/lib/lead-alert.server";
import { addClient, describeEvent, paymentEmail, type PaymentRecord } from "@/lib/payment-events.server";
import { stripeClient } from "@/lib/stripe.server";

/** Same table as migrations/0002_payments.sql. */
const createTable = `CREATE TABLE IF NOT EXISTS payments (
  event_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  name TEXT,
  email TEXT,
  amount REAL,
  detail TEXT,
  stripe_id TEXT,
  live INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`;

/** Returns false when this event was already logged, since Stripe can repeat one. */
async function save(event: Stripe.Event, record: PaymentRecord): Promise<boolean> {
  const { DB } = bindings();
  if (!DB) throw new Error("the DB binding is missing");
  const insert = () =>
    DB.prepare(
      `INSERT OR IGNORE INTO payments
        (event_id, title, name, email, amount, detail, stripe_id, live)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        event.id,
        record.title,
        record.name,
        record.email,
        record.amount,
        record.detail,
        record.stripeId,
        event.livemode ? 1 : 0
      )
      .run();
  try {
    return (await insert()).meta.changes > 0;
  } catch (error) {
    if (!String(error).includes("no such table")) throw error;
    await DB.prepare(createTable).run();
    return (await insert()).meta.changes > 0;
  }
}

export const Route = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const stripe = stripeClient();
        const secret = bindings().STRIPE_WEBHOOK_SECRET;
        if (!stripe || !secret) return new Response("Payments are not set up", { status: 503 });

        let event: Stripe.Event;
        try {
          event = await stripe.webhooks.constructEventAsync(
            await request.text(),
            request.headers.get("stripe-signature") ?? "",
            secret,
            undefined,
            Stripe.createSubtleCryptoProvider()
          );
        } catch {
          return new Response("Bad signature", { status: 400 });
        }

        const described = describeEvent(event);
        if (!described) return new Response("Ignored");
        try {
          const record = await addClient(stripe, event, described);
          if (await save(event, record)) await emailStudio(paymentEmail(record));
        } catch (error) {
          // A 500 makes Stripe send the event again later.
          console.error("Payment event not saved:", error);
          return new Response("Not saved", { status: 500 });
        }
        return new Response("OK");
      },
    },
  },
});
