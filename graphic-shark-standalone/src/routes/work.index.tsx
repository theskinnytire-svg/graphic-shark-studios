import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { Btn, ClosingBand, Icon, PageHero } from "@/components/ui";
import { WorkCard } from "@/components/work";
import { industries, projects } from "@/content/work";
import { seo } from "@/lib/seo";

type Search = { industry?: string; q?: string };

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    industry: industries.find((i) => i.id === search.industry)?.id,
    q: search.q ? String(search.q).slice(0, 60) : undefined,
  }),
  head: () =>
    seo({
      title: "Work",
      path: "/work",
      description:
        "Live websites, storefronts, booking sites and event platforms built from a blank page by Graphic Shark Studios.",
    }),
  component: Work,
});

function Work() {
  const { industry, q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/work/" });
  const label = industries.find((i) => i.id === industry)?.label;
  const query = q.trim().toLowerCase();
  const shown = projects.filter(
    (p) =>
      (!industry || p.industry === industry) &&
      (!query || `${p.name} ${p.domain} ${p.line}`.toLowerCase().includes(query))
  );

  return (
    <>
      <PageHero
        crumb="Work"
        eyebrow={`Selected work · ${projects.length}`}
        glow="blue"
        title={
          <>
            Work we can <em>show.</em>
          </>
        }
      >
        <p>
          Every build here started with a blank page. Filter by type of business, open a project,
          and see what’s under the hood as well as what’s on top.
        </p>
      </PageHero>
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="workbar">
            <nav aria-label="Filter by industry" className="filters">
              <Link
                className={industry ? "fbtn" : "fbtn is-on"}
                replace
                resetScroll={false}
                search={{ q: q || undefined }}
                to="/work"
              >
                All
              </Link>
              {industries.map((item) => (
                <Link
                  className={industry === item.id ? "fbtn is-on" : "fbtn"}
                  key={item.id}
                  resetScroll={false}
                  search={{ industry: item.id, q: q || undefined }}
                  to="/work"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <label className="searchbox">
              <span className="sr">Search projects by name</span>
              <Icon name="search" />
              <input
                onChange={(e) =>
                  void navigate({
                    search: { industry, q: e.target.value || undefined },
                    replace: true,
                    resetScroll: false,
                  })
                }
                placeholder="Search by name"
                type="search"
                value={q}
              />
            </label>
          </div>
          <p aria-live="polite" className="count">
            {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
          {shown.length > 0 ? (
            <div className="workgrid">
              {shown.map((project) => (
                <WorkCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>
                Nothing {query ? `matching “${q.trim()}”` : ""} {label ? `in ${label}` : ""} yet.
              </p>
              <Link className="link" resetScroll={false} search={{}} to="/work">
                Clear the filter
              </Link>
            </div>
          )}
        </div>
      </section>
      <ClosingBand
        text="Live sites for real businesses, built and running. Bring us yours."
        title="Your business could be next."
      >
        <Btn arrow size="lg" to="/start">
          Start a project
        </Btn>
      </ClosingBand>
    </>
  );
}
