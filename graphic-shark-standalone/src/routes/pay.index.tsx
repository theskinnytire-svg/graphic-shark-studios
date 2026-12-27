import { createFileRoute } from "@tanstack/react-router";

import { PayByPhone, PaymentForm, PlanCheckout } from "@/components/pay-forms";
import { Btn, PageHero, TextLink } from "@/components/ui";
import { canPayOnline, decodePackage } from "@/content/pricing";
import { site } from "@/content/site";
import { paymentsOpen } from "@/lib/api/payments.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pay/")({
  validateSearch: (search: Record<string, unknown>): { package?: string } => ({
    package: typeof search.package === "string" ? search.package.slice(0, 400) : undefined,
  }),
  loader: () => paymentsOpen(),
  head: () =>
    seo({
      title: "Make a payment",
      path: "/pay",
      description: "Pay an invoice or deposit, start your monthly plan, or manage your billing.",
    }),
  component: Pay,
});

function PayPanel({ code }: { code?: string }) {
  const open = Route.useLoaderData();
  const pkg = decodePackage(code);
  if (!open) {
    return (
      <PayByPhone
        text="Online payments aren’t open yet. Call or text and we’ll take care of it."
        title="Pay by phone for now."
      />
    );
  }
  if (!pkg) return <PaymentForm />;
  if (!canPayOnline(pkg)) {
    return (
      <PayByPhone
        text="This package is priced by scope, so we’ll send you an invoice for the exact amount."
        title="We’ll invoice this one."
      />
    );
  }
  return <PlanCheckout pkg={pkg} />;
}

function Pay() {
  const { package: code } = Route.useSearch();
  return (
    <>
      <PageHero
        crumb="Pay"
        eyebrow="Payments & billing"
        title={
          <>
            Pay online. <em>Done in a minute.</em>
          </>
        }
      >
        <p>Pay an invoice or a deposit, start your monthly plan, or update the card on file.</p>
      </PageHero>
      <section className="sec sec--tight">
        <div className="wrap formwrap">
          <PayPanel code={code} />
          <aside>
            <div className="sidecard">
              <p className="eyebrow">Already on a monthly plan?</p>
              <h2>Your billing</h2>
              <p>
                Change your card, see past payments and download invoices. Stripe emails you a
                sign-in link.
              </p>
              <a className="btn btn--sm btn--pink" href="/billing">
                Manage billing
              </a>
            </div>
            <div className="sidecard">
              <p className="eyebrow">Billing question?</p>
              <p>
                To change or cancel a plan, or ask about a charge, email{" "}
                <a className="inline" href={`mailto:${site.supportEmail}`}>
                  {site.supportEmail}
                </a>{" "}
                or call.
              </p>
              <Btn size="sm" to={site.phoneHref} tone="ghost">
                {site.phone}
              </Btn>
            </div>
            <div className="sidecard">
              <p className="eyebrow">New here?</p>
              <p>Build a package first, then we’ll confirm it with you.</p>
              <TextLink to="/pricing">See pricing</TextLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
