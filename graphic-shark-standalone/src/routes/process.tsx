import { createFileRoute } from "@tanstack/react-router";

import { Btn, Checks, ClosingBand, PageHero, SmartLink } from "@/components/ui";
import { steps, timelineProof, whoIsOnIt } from "@/content/process";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/process")({
  head: () =>
    seo({
      title: "Process",
      path: "/process",
      description:
        "Discovery call, immersion, three options, a live pitch deck you approve, then a build you can watch. Live in as little as 48 hours.",
    }),
  component: Process,
});

function Process() {
  return (
    <>
      <PageHero
        actions={
          <Btn arrow to="/start">
            Book a discovery call
          </Btn>
        }
        crumb="Process"
        eyebrow="How it works"
        glow="blue"
        title={
          <>
            We become your business. <em>Then we build it.</em>
          </>
        }
      >
        <p>
          Most agencies learn just enough about you to fill in a template. We go all the way in:
          your industry, your customers, your terminology and your day-to-day. Every design choice,
          every word and every tool comes out of that.
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <ol className="timeline">
            {steps.map((step, i) => (
              <li className="reveal" key={step.title}>
                <span className="timeline__n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                </div>
                <div className="timeline__aside">
                  <b>{step.label}</b>
                  <p>{step.aside}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="also also--boxed">
            <span className="eyebrow">Who’s on it</span>
            {whoIsOnIt.map((line) => (
              <span className="pill" key={line}>
                {line}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap">
          <div className="heading-row">
            <div>
              <p className="eyebrow">Timeline</p>
              <h2 className="display">As fast as you need it.</h2>
            </div>
            <p>
              If speed is the goal, we can take you from zero to 100% live in under 48 hours, then
              keep adding tools and features while the site runs. Bigger, more intricate builds take
              up to 30 days, depending on scope and how quickly we get your information.
            </p>
          </div>
          <ul className="proof">
            {timelineProof.map((item) => (
              <li className="reveal" key={item.slug}>
                <SmartLink to={`/work/${item.slug}`}>
                  <b>{item.value}</b>
                  <span>{item.name}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="split reveal">
            <div className="split__b">
              <p className="eyebrow">What makes it different</p>
              <h2>Looking good is the minimum. We make it perform.</h2>
              <p>
                We take on your brand’s DNA and learn your industry, so the people using your site
                feel like they’re dealing with experts. Sometimes that comes down to using the right
                terminology. Sometimes it’s about how your customers shop and what they’re searching
                for. When Trail Lights Depot customers kept searching for the brightest lights, we
                built a sort that ranks every light by brightness.
              </p>
              <Checks
                items={[
                  "Industry research before any design",
                  "Time with your hands-on team",
                  "Your terminology, not agency talk",
                  "Built around how your customers actually shop",
                ]}
              />
            </div>
            <div className="split__art split__art--quote">
              <p className="eyebrow">Brand DNA · page 1</p>
              <p>Loud enough to stop the scroll. Clear enough to sell.</p>
            </div>
          </div>
        </div>
      </section>
      <ClosingBand title="Ready to talk about your dream solution?">
        <Btn arrow size="lg" to="/start">
          Book a discovery call
        </Btn>
      </ClosingBand>
    </>
  );
}
