import { createFileRoute } from "@tanstack/react-router";

import { PackageBuilder } from "@/components/package-builder";
import { Btn, ClosingBand, PageHero } from "@/components/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  validateSearch: (search: Record<string, unknown>): { package?: string } => ({
    package: typeof search.package === "string" ? search.package.slice(0, 400) : undefined,
  }),
  head: () =>
    seo({
      title: "Pricing & package builder",
      path: "/pricing",
      description:
        "Custom websites from $299 a month with $0 setup. Add only the features you need and see your price update live.",
    }),
  component: Pricing,
});

function Pricing() {
  const { package: code } = Route.useSearch();
  return (
    <>
      <PageHero
        crumb="Pricing"
        eyebrow="Pricing & package builder"
        title={
          <>
            $299 a month. <em>$0 to start.</em>
          </>
        }
      >
        <p>
          Every site starts on the 100% program at $299 a month with no startup costs. Add only the
          features your business needs, see your price update live, and lock it in on a discovery
          call.
        </p>
        <ul className="row">
          {["From $299/mo", "$0 setup", "Live in under 48 hours", "Add-ons from $9/mo"].map((chip) => (
            <li className="pill pill--yellow" key={chip}>
              {chip}
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="sec sec--tight">
        <div className="wrap">
          <PackageBuilder code={code} />
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap heading-row">
          <div>
            <p className="eyebrow">No monthly payment</p>
            <h2 className="display">Rather not pay monthly?</h2>
          </div>
          <div>
            <p>
              Tell us your one-time project budget and we’ll fit what you need inside it. Same team,
              same process, one invoice. Flexible payment options available.
            </p>
            <Btn arrow search={{ interest: "one-time" }} to="/start" tone="dark">
              Talk about a project budget
            </Btn>
          </div>
        </div>
      </section>
      <ClosingBand
        text="Full Custom starts at $899 a month: custom backend systems, admin tools and B2B platforms for larger companies with multiple employees, scoped to exactly what you need."
        title="Need something bigger?"
      >
        <Btn arrow size="lg" to="/start">
          Book a discovery call
        </Btn>
      </ClosingBand>
    </>
  );
}
