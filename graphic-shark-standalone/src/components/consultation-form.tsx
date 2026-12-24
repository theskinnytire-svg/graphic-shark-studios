import { useRef, useState, type FormEvent } from "react";

import { decodePackage, describePackage } from "@/content/pricing";
import { site } from "@/content/site";
import { submitLead } from "@/lib/api/leads.functions";
import { Field, isEmail, Options, Select, SendError, Trap } from "./fields";
import { Btn, Icon } from "./ui";

const steps = [
  { title: "Start with the business", lead: "The business" },
  { title: "What should the site do?", lead: "Goals" },
  { title: "What do you need behind it?", lead: "Backend" },
  { title: "When and how much?", lead: "Timing and budget" },
];

const industries = [
  "E-commerce / retail",
  "Automotive",
  "Events",
  "Rentals / booking",
  "Coffee / food",
  "Professional service",
  "Contractor / trades",
  "Something else",
];
const goals = [
  "Sell products",
  "Take bookings",
  "Generate leads",
  "Take quote requests",
  "Serve dealers / B2B",
  "Tell our story",
];
const backend = [
  "Product feeds",
  "Dealer / B2B portal",
  "Email lists",
  "Reporting",
  "Quotes & invoicing",
  "Scheduling",
  "Custom team app",
  "Integrations",
  "Employee resources",
  "Not sure yet",
];
const runners = ["Me", "My team", "Nobody yet", "You, on the 100% program"];
const budgets = [
  "$5,000 a year",
  "$10,000 a year",
  "$20,000 a year",
  "$50,000+ a year",
  "One-time project budget",
  "Not sure yet",
];
const timelines = ["As soon as possible", "This quarter", "Next 6 months", "Just exploring"];
const contactWays = ["Call me", "Text me", "Email me"];

interface Answers {
  business: string;
  website: string;
  name: string;
  email: string;
  industry: string[];
  goals: string[];
  broken: string;
  backend: string[];
  runner: string;
  platform: string;
  timeline: string[];
  budget: string[];
  phone: string;
  contactBy: string[];
  trap: string;
}

export function ConsultationForm({
  packageCode,
  interest,
}: {
  packageCode?: string;
  interest?: string;
}) {
  const chosen = decodePackage(packageCode);
  const wantsProgram = interest === "program";
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const [a, setA] = useState<Answers>({
    business: "",
    website: "",
    name: "",
    email: "",
    industry: [],
    goals: [],
    broken: "",
    backend: [],
    runner: wantsProgram ? runners[3] : "",
    platform: "",
    timeline: [],
    budget: interest === "one-time" ? ["One-time project budget"] : [],
    phone: "",
    contactBy: [],
    trap: "",
  });
  const set =
    <K extends keyof Answers>(key: K) =>
    (value: Answers[K]) => {
      setA((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center" });
    });
  }

  function validate() {
    const found: Record<string, string> = {};
    if (step === 0) {
      if (!a.business.trim()) found.business = "Add your business name";
      if (a.name.trim().length < 2) found.name = "Add your name";
      if (!isEmail(a.email)) found.email = "Enter an email we can reply to";
    }
    const needsPhone = a.contactBy[0] && a.contactBy[0] !== "Email me";
    if (step === 3 && needsPhone && a.phone.replace(/\D/g, "").length < 7) {
      found.phone = "Add a number so we can call or text";
    }
    setErrors(found);
    return Object.keys(found).length === 0;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    if (step < steps.length - 1) return go(step + 1);
    setStatus("sending");
    const details = [
      ["Website", a.website],
      ["Industry", a.industry[0]],
      ["Broken now", a.broken],
      ["Who runs the site", a.runner],
      ["Current platform", a.platform],
      ["Contact by", a.contactBy[0]],
      ["Package", chosen ? describePackage(chosen) : ""],
      ["Came from", wantsProgram ? "100% program" : ""],
    ];
    try {
      const result = await submitLead({
        data: {
          kind: "consultation",
          name: a.name,
          email: a.email,
          business: a.business,
          phone: a.phone,
          services: a.backend,
          budget: a.budget[0] ?? "",
          timeline: a.timeline[0] ?? "",
          goal: a.goals.join(", "),
          message: details
            .filter(([, value]) => value)
            .map(([label, value]) => `${label}: ${value}`)
            .join("\n"),
          sourcePath: window.location.pathname + window.location.search,
          trap: a.trap,
        },
      });
      setStatus(result.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="formcard formcard--sent" role="status">
        <Icon name="check" size={34} />
        <h2>Got it. You’ll hear back today.</h2>
        <p className="lead">
          If it’s urgent, call <a href={site.phoneHref}>{site.phone}</a>.
        </p>
        <Btn to="/work" tone="ghost">
          See the work
        </Btn>
      </div>
    );
  }

  const summary = [
    ["Business", a.business],
    ["Industry", a.industry[0]],
    ["Goals", a.goals.join(", ")],
    ["Behind it", a.backend.join(", ")],
    ["Timing", a.timeline[0]],
    ["Budget", a.budget[0]],
  ].filter(([, value]) => value);

  return (
    <form className="formcard" noValidate onSubmit={onSubmit}>
      <div aria-hidden="true" className="steps">
        {steps.map((s, i) => (
          <span className={i < step ? "done" : i === step ? "on" : ""} key={s.lead} />
        ))}
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {steps[step].title}
      </h2>
      <p className="lead">
        Step {step + 1} of {steps.length} · {steps[step].lead}
      </p>
      {chosen && (
        <p className="formnote">
          <b>Your package</b>
          {describePackage(chosen)}
        </p>
      )}

      {step === 0 && (
        <>
          <div className="fields">
            <Field
              autoComplete="organization"
              error={errors.business}
              label="Business name"
              onChange={set("business")}
              value={a.business}
            />
            <Field
              autoComplete="url"
              label="Website (if any)"
              onChange={set("website")}
              placeholder="yourbusiness.com"
              value={a.website}
            />
            <Field
              autoComplete="name"
              error={errors.name}
              label="Your name"
              onChange={set("name")}
              value={a.name}
            />
            <Field
              autoComplete="email"
              error={errors.email}
              label="Email"
              onChange={set("email")}
              placeholder="you@business.com"
              type="email"
              value={a.email}
            />
          </div>
          <Options
            legend="What kind of business is it?"
            onChange={set("industry")}
            options={industries}
            value={a.industry}
          />
        </>
      )}

      {step === 1 && (
        <>
          <Options
            legend="Pick everything that fits"
            multiple
            onChange={set("goals")}
            options={goals}
            value={a.goals}
          />
          <Field
            label="What’s broken right now?"
            multiline
            onChange={set("broken")}
            placeholder="Slow, hard to update, no mobile checkout, too many spreadsheets, no leads…"
            value={a.broken}
          />
        </>
      )}

      {step === 2 && (
        <>
          <Options
            legend="Pick everything that fits"
            multiple
            onChange={set("backend")}
            options={backend}
            value={a.backend}
          />
          <div className="fields">
            <Select
              label="Who runs the site?"
              onChange={set("runner")}
              options={runners}
              value={a.runner}
            />
            <Field
              label="Current platform"
              onChange={set("platform")}
              placeholder="Shopify, WordPress, none yet…"
              value={a.platform}
            />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <Options
            legend="When do you want to launch?"
            onChange={set("timeline")}
            options={timelines}
            value={a.timeline}
          />
          <Options
            legend="Budget"
            onChange={set("budget")}
            options={budgets}
            value={a.budget}
          >
            <p className="hint">
              Plans start at $299/mo with no startup costs. Flexible payment options available.
            </p>
          </Options>
          <Options
            legend="Best way to reach you"
            onChange={set("contactBy")}
            options={contactWays}
            value={a.contactBy}
          />
          <Field
            autoComplete="tel"
            error={errors.phone}
            label="Phone"
            onChange={set("phone")}
            type="tel"
            value={a.phone}
          />
        </>
      )}

      <Trap onChange={set("trap")} value={a.trap} />
      {status === "failed" && <SendError />}

      <div className="formfoot">
        {step > 0 && (
          <button className="btn btn--ghost" onClick={() => go(step - 1)} type="button">
            Back
          </button>
        )}
        <button className="btn btn--pink" disabled={status === "sending"} type="submit">
          {step < steps.length - 1 ? "Continue" : status === "sending" ? "Sending…" : "Send it"}
          <Icon name="arrow" size={14} />
        </button>
        <p>
          {step < steps.length - 1
            ? "Nothing is sent until the last step."
            : "One answer from a person, usually the same day."}
        </p>
      </div>

      {summary.length > 0 && (
        <dl className="summary">
          {summary.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </form>
  );
}
