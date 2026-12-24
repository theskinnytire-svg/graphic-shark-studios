import { createFileRoute } from "@tanstack/react-router";

import { PhoneThread } from "@/components/phone";
import { Btn, Checks, ClosingBand, PageHero, TextLink } from "@/components/ui";
import { deliverables, programThread } from "@/content/program";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/100-percent-program")({
  head: () =>
    seo({
      title: "The 100% program",
      path: "/100-percent-program",
      description:
        "Domain, hosting, content, photos, store operations, reports and support from $299 a month. Text us a change and it’s done within 12 to 24 hours.",
    }),
  component: Program,
});

function Program() {
  return (
    <>
      <PageHero
        actions={
          <>
            <Btn search={{ interest: "program" }} size="lg" to="/start" tone="yellow">
              Ask about the program
            </Btn>
            <Btn size="lg" to={site.smsHref} tone="ghost">
              Text {site.phone}
            </Btn>
          </>
        }
        crumb="100% program"
        eyebrow="The 100% program"
        glow="yellow"
        title={
          <>
            100<em>%</em>
            <br />
            done.
          </>
        }
      >
        <p>
          Start at $299 a month and add what you need. We can take over as much of the online side
          of your business as you want: domain, hosting, content, photos, store operations, reports
          and support. You text what you want changed, any day of the week, and it’s done within 12
          to 24 hours.
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <ol className="p100">
            {deliverables.map((item, i) => (
              <li key={item.title}>
                <span>0{i + 1}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec sec--raised">
        <div className="wrap split-2">
          <div className="reveal">
            <p className="eyebrow eyebrow--yellow">How far it goes</p>
            <h2 className="display">All you have to do is text.</h2>
            <p className="lede">
              No dashboard to learn, no ticket queue, no monthly meeting. Send a message with what
              you want, whether that’s a new menu, a sale, fresh photos or last month’s numbers, and
              it goes live.
            </p>
            <Checks
              items={[
                "Changes made within 12 to 24 hours, seven days a week",
                "A custom report every 30 days, or any time you ask",
                "Photos and content refreshed on a schedule",
                "One number, one team, one monthly payment",
              ]}
              single
            />
          </div>
          <PhoneThread thread={programThread} />
        </div>
      </section>
      <section className="callouts">
        <div className="callout callout--yellow">
          <p>12 to 24 hours. Seven days a week.</p>
          <span>Text us Sunday at 11:30 PM. We mean it.</span>
        </div>
        <div className="callout">
          <p>Your report, your way.</p>
          <span>
            A custom report with the analytics and feedback you care about, delivered every 30 days,
            and available any time you want it.
          </span>
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap heading-row">
          <div>
            <p className="eyebrow">What it costs</p>
            <h2 className="display">One monthly payment covers it.</h2>
          </div>
          <div>
            <p>
              Start at $299 a month with hosting, domain and four hours of monthly site management,
              then add what you need: email setup, social accounts, product and offer updates,
              promotions, your newsletter and more. No startup costs.
            </p>
            <TextLink dark to="/pricing">
              Build your package
            </TextLink>
          </div>
        </div>
      </section>
      <ClosingBand text="We’ll run the store." title="Hand us the keys.">
        <Btn arrow search={{ interest: "program" }} size="lg" to="/start">
          Start the consultation
        </Btn>
        <Btn size="lg" to={site.smsHref} tone="ghost">
          Text {site.phone}
        </Btn>
      </ClosingBand>
    </>
  );
}
