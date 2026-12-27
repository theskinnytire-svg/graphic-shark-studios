# Graphic Shark Studios

The studio's website: https://graphicsharkstudios.com

React 19 and TanStack Start, server rendered on one Cloudflare Worker. Plain
CSS, self-hosted fonts, and a Cloudflare D1 database for form submissions.

## Making a change

1. Edit the file from the table below.
2. Run `npm run build`. It type checks and builds, and stops on a mistake.
3. Push to `main`. Cloudflare builds and publishes the site by itself.

To undo a change, revert its commit and push again.

| To change | Edit |
|---|---|
| Phone, menu, footer, scrolling strip | `src/content/site.ts` |
| Portfolio projects and case studies | `src/content/work.ts` |
| Prices, add-ons, budget packages | `src/content/pricing.ts` |
| Payment limits and plan terms | `src/content/payments.ts` |
| Services and backend systems | `src/content/services.ts` |
| Process steps | `src/content/process.ts` |
| 100% program | `src/content/program.ts` |
| Team | `src/content/studio.ts` |
| FAQ | `src/content/faq.ts` |
| Headlines and page layout | `src/routes/` (one file per page) |
| Header, footer, cards, forms | `src/components/` |
| Colors and type sizes | `src/styles/base.css` |
| Image shown when a link is shared | `public/assets/brand/share.jpg` |

### Add a portfolio project

1. Add an entry to `src/content/work.ts`.
2. Put screenshots in `public/assets/work/` as `<slug>-desktop.webp` and
   `<slug>-phone.webp`, then set `shots: true`. Without them the project shows
   a title card.
3. Optional: `<slug>-before.webp` with `beforeShot` turns on the before and
   after slider.

### Change the contact emails

`email` (main) and `supportEmail` (current clients) are in `src/content/site.ts`.
Team card emails are in `src/content/studio.ts`. Set `showEmail: false` to hide
them all. Only list addresses that have a working inbox.

`public/assets/email/` holds the images used by the team's email signatures.
Don't rename or delete them, or sent emails lose their pictures.

## Running it locally

`npm install`, then `npm run dev`.

See [DEPLOY.md](./DEPLOY.md) for hosting and reading form submissions, and
[PAYMENTS.md](./PAYMENTS.md) for taking payments and billing clients.
