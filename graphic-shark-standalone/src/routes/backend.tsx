import { createFileRoute } from "@tanstack/react-router";

import { Btn, ClosingBand, PageHero } from "@/components/ui";
import { integrations, systems } from "@/content/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/backend")({
  head: () =>
    seo({
      title: "Backend systems",
      path: "/backend",
      description:
        "Live product feeds, data quality portals, dealer portals, team apps, quoting, scheduling and integrations built into your site.",
    }),
  component: Backend,
});

function Backend() {
  return (
    <>
      <PageHero
        crumb="Backend"
        eyebrow="Under the hood"
        glow="blue"
        title={
          <>
            The part nobody <em>shows.</em>
          </>
        }
      >
        <p>
          A beautiful site that still needs four spreadsheets isn’t finished. These are the systems
          we build into the site, so the business runs in one place.
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <div className="grid-4">
            {systems.map((system, i) => (
              <article className="feat reveal" key={system.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{system.title}</h2>
                <p>{system.text}</p>
              </article>
            ))}
          </div>
          <p className="brands">
            We work with the brands on ASAP Network every day, keeping their product data clean,
            complete and live on dealer sites.
          </p>
          <div className="also also--boxed">
            <span className="eyebrow">Integrations we build</span>
            {integrations.map((name) => (
              <span className="pill" key={name}>
                {name}
              </span>
            ))}
            <Btn arrow size="sm" to="/start">
              Ask about yours
            </Btn>
          </div>
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap">
          <div className="heading-row">
            <div>
              <p className="eyebrow">What it looks like</p>
              <h2 className="display">One admin. Not five tabs.</h2>
            </div>
            <p>
              A dashboard you open with your morning coffee: orders, stock, quotes and the week’s
              appointments, built to match how your day actually runs.
            </p>
          </div>
          <Dashboard />
        </div>
      </section>
      <ClosingBand
        text="The consultation asks about the backend, not just the design."
        title="Tell us what the business actually needs."
      >
        <Btn arrow size="lg" to="/start">
          Start the consultation
        </Btn>
      </ClosingBand>
    </>
  );
}

const week = [
  ["Mon", 46],
  ["Tue", 62],
  ["Wed", 54],
  ["Thu", 78],
  ["Fri", 92],
  ["Sat", 70],
  ["Sun", 38],
] as const;

/** Illustration of an admin, labelled as sample data so it can't read as a client's numbers. */
function Dashboard() {
  return (
    <figure className="dash reveal">
      <div className="dash__bar">
        <span>Admin · Dashboard</span>
        <span>Sample data</span>
      </div>
      <div className="dash__body">
        <ul className="dash__nav">
          {["Overview", "Orders", "Quotes", "Inventory", "Appointments", "Customers", "Reports"].map(
            (item) => (
              <li key={item}>{item}</li>
            )
          )}
        </ul>
        <div className="dash__main">
          <dl className="dash__stats">
            <div>
              <dt>Orders today</dt>
              <dd>24</dd>
            </div>
            <div>
              <dt>Quotes waiting</dt>
              <dd>6</dd>
            </div>
            <div>
              <dt>Low stock</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>Appointments</dt>
              <dd>11</dd>
            </div>
          </dl>
          <div className="dash__panels">
            <div>
              <h3>Orders this week</h3>
              <div className="dash__chart">
                {week.map(([day, height]) => (
                  <span key={day}>
                    <i style={{ height: `${height}%` }} />
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3>Needs you</h3>
              <ul className="dash__list">
                <li>
                  Quote #1042 approved <b>Invoice it</b>
                </li>
                <li>
                  Light bar, 40 in. running low <b>Reorder</b>
                </li>
                <li>
                  Friday 10:00, bay 2 <b>Confirm</b>
                </li>
                <li>
                  12 products missing images <b>Fix data</b>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
