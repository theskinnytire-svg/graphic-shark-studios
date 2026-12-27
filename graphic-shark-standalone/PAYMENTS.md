# Payments

Clients pay on Stripe's own pages, so card numbers never touch this site.

| What | Where |
|---|---|
| One-time payment: invoice, deposit, project | `/pay` |
| Start a monthly plan | `/pay?package=...` |
| Change a card, see invoices | `/billing`, which opens Stripe's billing portal |

Prices come from `src/content/pricing.ts`. The smallest and largest one-time
payments, and the terms clients agree to, are in `src/content/payments.ts`.

## Billing a client

- **A package from the pricing page:** build it on `/pricing`, copy the link to
  the package, and change `/pricing` to `/pay`. Send that link. The client agrees
  to the terms, pays, and is billed every month.
- **A custom monthly price, like Full Custom:** in Stripe, open Billing,
  Subscriptions, Create subscription. Add the client and the price, and choose
  to email an invoice.
- **A one-time invoice:** in Stripe, open Invoices, Create invoice.

Every payment, failure, refund and dispute is saved to the `payments` table in
the `graphic-shark-leads` database and emailed to the lead alert address. That
covers invoices and plans made in Stripe too. `npm run db:payments` lists the
latest 25.

## Turning it on

Until the key is set, `/pay` asks people to call. The live site ignores test
keys, and previews ignore live keys.

1. In Stripe, activate the account: business details and a bank account.
2. Under Developers, API keys, create a restricted live key that can write
   Checkout Sessions, Products and Prices, and read Customer portal, Customers
   and Charges. If checkout won't open, the Worker's log names what's missing.
3. In Cloudflare, open the `graphic-shark-studios` Worker, Settings, Variables
   and Secrets, and add it as the secret `STRIPE_SECRET_KEY`.
4. Run `npm run stripe:setup` with a live key that can write Customer portal
   and Webhook Endpoints. It makes the billing portal and the webhook.
5. Save the webhook secret it prints as the secret `STRIPE_WEBHOOK_SECRET`.
6. In Stripe's settings, add the logo under Branding, and turn on email receipts,
   failed payment emails and Smart Retries.

## Sales tax

Stripe Tax is off. Whether these services are taxable, and where, is a question
for a tax advisor. To turn it on, add the business address and any
registrations under Tax in Stripe, then set `STRIPE_TAX` to `on` in
`wrangler.jsonc`. Stripe collects tax only in places you have registered. The
tax category is Website Design, set in `src/lib/checkout-lines.server.ts`.

## Cancelling

The billing portal doesn't offer a cancel button, because plans have a 12-month
minimum. Clients are told to email or call. To allow it, change
`subscription_cancel` in `scripts/stripe-setup.mjs` and run it again.
