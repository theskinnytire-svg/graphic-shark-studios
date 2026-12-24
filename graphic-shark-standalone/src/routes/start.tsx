import { createFileRoute } from "@tanstack/react-router";

import { ConsultationForm } from "@/components/consultation-form";
import { Btn, PageHero } from "@/components/ui";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

type Search = { package?: string; interest?: string };
const short = (value: unknown, max: number) =>
  typeof value === "string" ? value.slice(0, max) : undefined;

export const Route = createFileRoute("/start")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    package: short(search.package, 400),
    interest: short(search.interest, 40),
  }),
  head: () =>
    seo({
      title: "Start a project",
      path: "/start",
      description:
        "Six questions about your business and what you need. You get a straight answer on scope, timing and cost, usually the same day.",
    }),
  component: Start,
});

function Start() {
  const search = Route.useSearch();
  return (
    <>
      <PageHero
        crumb="Start a project"
        eyebrow="Consultation · 6 questions"
        title={
          <>
            Tell us what you’re <em>building.</em>
          </>
        }
      >
        <p>
          Six questions about your business, what’s broken, what you need behind the site and when
          you want to launch. You get a straight answer on scope, timing and cost, usually the same
          day.
        </p>
      </PageHero>
      <section className="sec sec--tight">
        <div className="wrap formwrap">
          <ConsultationForm interest={search.interest} packageCode={search.package} />
          <aside>
            <div className="sidecard">
              <p className="eyebrow">What happens next</p>
              <h2>Same-day answer.</h2>
              <p>
                We read it, look at your current site and reply with scope, timing and a real number.
                No discovery-call gauntlet.
              </p>
              <ol>
                <li>Discovery call</li>
                <li>Industry research</li>
                <li>Good, better, best proposal</li>
                <li>Live pitch deck to approve</li>
                <li>Build starts</li>
              </ol>
            </div>
            <div className="sidecard sidecard--pink">
              <p className="eyebrow">Rather talk?</p>
              <h2>Call the studio.</h2>
              <p>We’ll ask the six questions on the phone.</p>
              <Btn size="sm" to={site.phoneHref} tone="white">
                {site.phone}
              </Btn>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
