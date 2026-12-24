import { createFileRoute } from "@tanstack/react-router";
import { useRef, type PointerEvent } from "react";

import { PhoneThread } from "@/components/phone";
import { Btn, Checks, SectionHead, TextLink } from "@/components/ui";
import { BrowserBar, Shot, WorkCard } from "@/components/work";
import { homeSteps } from "@/content/process";
import { homeThread } from "@/content/program";
import { alsoFromTheStudio, services, systems } from "@/content/services";
import { marquee, site } from "@/content/site";
import { featured } from "@/content/work";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ path: "/" }),
  component: Home,
});

const standard = [
  "Designed for your business, not adapted from a theme",
  "Copy written by the people who built the site",
  "Photography shot on site or art directed to your brand",
  "Backend systems that replace the spreadsheets",
  "Training so your team can run it",
  "One team hosts, runs and updates it for you",
];

const questions = [
  ["What does the business do?", "Industry, products, services"],
  ["What is the site for?", "Sell, book, inform, quote"],
  ["What’s broken now?", "Speed, leads, checkout, admin"],
  ["What do you need behind it?", "Feeds, reports, invoices, scheduling"],
  ["When do you want to launch?", "This month, this quarter, this year"],
  ["Budget range", "So we scope it honestly"],
];

function Home() {
  return (
    <>
      <Hero />
      <div aria-hidden="true" className="marquee">
        <div className="marquee__track">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((item, i) => (
            <span key={i}>
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            link={<TextLink to="/services">All services</TextLink>}
            title="The site your customers see. The tools your team runs on."
          >
            Custom front ends, custom backends, B2B platforms and in-house tools, each one built
            around the problem your business actually has.
          </SectionHead>
          <div className="grid-3">
            {services.map((service, i) => (
              <article className="svc reveal" key={service.title}>
                <span className="num">0{i + 1}</span>
                <h3>{service.title}</h3>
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

      <section className="sec sec--raised">
        <div className="wrap">
          <SectionHead
            eyebrow="Featured work"
            link={<TextLink to="/work">See all work</TextLink>}
            title="Live sites. Real businesses."
          >
            Storefronts, booking sites, event platforms and brand sites, all built from a blank page
            and running today.
          </SectionHead>
          <div className="workgrid workgrid--lead">
            {featured.map((project) => (
              <WorkCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap">
          <p className="eyebrow">The standard</p>
          <blockquote className="bigline reveal">
            “<em>No templates. No placeholders.</em> Your business online the way it looks in real
            life.”
          </blockquote>
          <Checks items={standard} />
          <div className="paper-split">
            <SectionHead
              eyebrow="Process"
              link={
                <TextLink dark to="/process">
                  How it works
                </TextLink>
              }
              title="We become your business. Then we build it."
            >
              Discovery call, deep industry research, a live pitch deck you approve, then a build
              you can watch in real time. Live in as little as 48 hours.
            </SectionHead>
            <ol className="process">
              {homeSteps.map((step, i) => (
                <li className="reveal" key={step.title}>
                  <span className="num">0{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec program-band">
        <div className="wrap split-2">
          <div className="reveal">
            <p className="eyebrow eyebrow--yellow">The 100% program</p>
            <h2 className="display">
              We run the whole thing. <em>You text.</em>
            </h2>
            <p className="lede">
              Domain, hosting, content, photos, store operations, reports and support. We build it,
              run it and keep it current. When you want something changed, send a text.
            </p>
            <Checks
              items={["Domain + hosting", "Content + photos", "Store or booking ops", "Reports + support"]}
            />
            <Btn arrow size="lg" to="/100-percent-program" tone="yellow">
              See how it works
            </Btn>
          </div>
          <PhoneThread thread={homeThread} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead
            eyebrow="Backend"
            link={<TextLink to="/backend">See every system</TextLink>}
            title="The part nobody else shows you."
          >
            Customer lists, reporting, invoices, quotes, scheduling and integrations, built into the
            site instead of bolted on.
          </SectionHead>
          <div className="grid-3">
            {systems
              .filter((s) => s.home)
              .map((system) => (
                <article className="feat reveal" key={system.title}>
                  <h3>{system.title}</h3>
                  <p>{system.text}</p>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="sec sec--paper">
        <div className="wrap split-2">
          <div className="reveal">
            <p className="eyebrow">Start here</p>
            <h2 className="display">Tell us what you’re building.</h2>
            <p className="lede">
              Six quick questions about your business, what’s broken and when you want to launch. You
              get a straight answer on scope, timing and cost.
            </p>
            <div className="row">
              <Btn arrow to="/start">
                Start the consultation
              </Btn>
              <Btn search={{ topic: "demo" }} to="/contact" tone="ghost-dark">
                Request a demo
              </Btn>
            </div>
            <p className="row">
              <a className="pill pill--dark" href={site.phoneHref}>
                {site.phone}
              </a>
            </p>
          </div>
          <div className="papercard reveal">
            <p className="eyebrow">Consultation · 6 questions</p>
            <ol className="questions">
              {questions.map(([q, hint]) => (
                <li key={q}>
                  <b>{q}</b>
                  <span>{hint}</span>
                </li>
              ))}
            </ol>
            <p className="papercard__foot">Usually answered the same day</p>
          </div>
        </div>
      </section>
    </>
  );
}

function Hero() {
  const art = useRef<HTMLDivElement>(null);

  // The three windows drift with the pointer. Touch screens never fire this.
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !art.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    art.current.style.setProperty("--mx", String((event.clientX - box.left) / box.width - 0.5));
    art.current.style.setProperty("--my", String((event.clientY - box.top) / box.height - 0.5));
  }

  return (
    <section className="hero" onPointerMove={onPointerMove}>
      <div className="hero__glow hero__glow--pink" />
      <div className="hero__glow hero__glow--blue" />
      <div className="hero__grid" />
      <div className="wrap hero__in">
        <div>
          <p className="eyebrow">Custom websites · Backend systems · Business tools</p>
          <h1>
            Million-dollar websites. <em>$299 a month.</em>
          </h1>
          <p className="hero__sub">
            What used to cost millions to design, develop and deploy now costs a fraction of that.
            You just need the right team behind you. Million-dollar design and functionality, built
            from scratch, for one low monthly price.
          </p>
          <p className="hero__tag">From $299/mo · $0 setup · Live in under 48 hours</p>
          <div className="row">
            <Btn arrow size="lg" to="/pricing">
              Build your package
            </Btn>
            <Btn size="lg" to="/work" tone="ghost">
              See the work
            </Btn>
          </div>
        </div>
        <div className="hero__art" ref={art}>
          {featured.map((project, i) => (
            <div className={`stack stack--${i}`} key={project.slug}>
              <div className="stack__in">
                <BrowserBar label={project.domain} />
                <div className="browser__view">
                  <Shot eager project={project} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ul className="wrap hero__proof">
        <li>
          Building since <b>2010</b>
        </li>
        <li>
          <b>{site.liveSites}</b> live sites
        </li>
        <li>
          <b>+34%</b> sales for Rad Flo Shocks
        </li>
        <li>
          <b>+5,000</b> visitors in 30 days for Book Bass Lake
        </li>
      </ul>
    </section>
  );
}
