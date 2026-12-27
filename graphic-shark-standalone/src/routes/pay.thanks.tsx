import { createFileRoute } from "@tanstack/react-router";

import { Btn, Icon, PageHero } from "@/components/ui";
import { site } from "@/content/site";
import { checkoutSummary } from "@/lib/api/payments.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pay/thanks")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } => ({
    session_id: typeof search.session_id === "string" ? search.session_id : undefined,
  }),
  loaderDeps: ({ search }) => ({ id: search.session_id }),
  loader: ({ deps }) =>
    deps.id && /^cs_[A-Za-z0-9_]{10,200}$/.test(deps.id)
      ? checkoutSummary({ data: { sessionId: deps.id } })
      : null,
  head: () => {
    const { meta, links } = seo({ title: "Payment", path: "/pay/thanks" });
    return { meta: [...meta, { name: "robots", content: "noindex" }], links };
  },
  component: Thanks,
});

const dollars = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

function Thanks() {
  const summary = Route.useLoaderData();
  if (!summary) {
    return (
      <PageHero crumb="Payment" eyebrow="Payment" title="We couldn’t find that payment.">
        <p>
          If you just paid, check your email for a receipt. Not sure? Call{" "}
          <a className="inline" href={site.phoneHref}>
            {site.phone}
          </a>{" "}
          before you pay again.
        </p>
      </PageHero>
    );
  }
  return (
    <>
      <PageHero
        crumb="Payment"
        eyebrow="Payment"
        title={
          summary.monthly ? (
            <>
              You’re in. <em>Welcome aboard.</em>
            </>
          ) : (
            <>
              Thank you. <em>Got it.</em>
            </>
          )
        }
      />
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="formcard formcard--sent">
            <Icon name="check" size={34} />
            <h2>
              {dollars(summary.amount)} {summary.paid ? "paid" : "on its way"}
            </h2>
            <p className="lead">
              {!summary.paid && "Bank payments take a few days to clear. "}
              {summary.monthly
                ? "Your plan renews every month. We’ll reach out to get started."
                : "Stripe has the details, and so do we."}
            </p>
            <div className="row">
              {summary.monthly && (
                <a className="btn btn--pink" href="/billing">
                  Manage billing
                </a>
              )}
              <Btn to="/" tone="ghost">
                Back to the site
              </Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
