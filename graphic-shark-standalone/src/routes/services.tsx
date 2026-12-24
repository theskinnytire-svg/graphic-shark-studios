import { createFileRoute } from "@tanstack/react-router";

import { Btn, Checks, ClosingBand, PageHero } from "@/components/ui";
import { alsoFromTheStudio, services, wholeSurface } from "@/content/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    seo({
      title: "Services",
      path: "/services",
      description:
        "Custom websites, e-commerce, backend systems, B2B tools, admin tools and live product feeds, each built for how your business works.",
    }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title={
          <>
            Front end. Back end. Built for how <em>you work.</em>
          </>
        }
      >
        <p>
          We build custom websites for the customers you want, and custom tools for the team that
          serves them. From storefronts to B2B platforms to the internal apps that run your day,
          every build is made for your business and no one else’s.
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <div className="grid-2">
            {services.map((service, i) => (
              <article className="svc svc--big reveal" key={service.title}>
                <span className="num">0{i + 1}</span>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
          <p className="also">
            <span className="eyebrow">Also from the studio</span>
            {alsoFromTheStudio.map((item) => (
              <span className="pill" key={item}>
                {item}
              </span>
            ))}
          </p>
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap">
          <p className="eyebrow">The whole surface</p>
          <h2 className="bigline reveal">
            If it carries your name, <em>we design it.</em>
          </h2>
          <Checks items={wholeSurface} />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="split reveal">
            <div className="split__b">
              <p className="eyebrow">Creative + technical</p>
              <h2>Good-looking is only half of it.</h2>
              <p>
                A site that wins the pitch but can’t take a deposit is just a brochure. Every build
                can include the backend that runs the business: customer lists, reports, invoices,
                quotes, scheduling and integrations.
              </p>
              <Checks
                items={[
                  "Custom integrations, not plugin roulette",
                  "An admin built around how your business actually works",
                  "Training and documentation at handover",
                ]}
                single
              />
              <Btn arrow to="/backend">
                See the backend
              </Btn>
            </div>
            <div aria-hidden="true" className="split__art">
              <img alt="" height="514" loading="lazy" src="/assets/brand/emblem.webp" width="459" />
            </div>
          </div>
        </div>
      </section>
      <ClosingBand
        text="Six questions, and a straight answer on scope, timing and cost."
        title="Tell us what you’re building."
      >
        <Btn arrow size="lg" to="/start">
          Start a project
        </Btn>
      </ClosingBand>
    </>
  );
}
