import { useState, type FormEvent } from "react";

import { site } from "@/content/site";
import { submitLead } from "@/lib/api/leads.functions";
import { Field, isEmail, Select, SendError, Trap } from "./fields";
import { Icon } from "./ui";

const topics = [
  "New website",
  "Redesign",
  "E-commerce",
  "Logo / identity",
  "Photo / video",
  "100% program",
  "Request a demo",
];

export function ContactForm({ topic }: { topic?: string }) {
  const [v, setV] = useState({
    name: "",
    email: "",
    phone: "",
    topic: topic === "demo" ? "Request a demo" : "",
    message: "",
    trap: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const set = (key: keyof typeof v) => (value: string) => {
    setV((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found: Record<string, string> = {};
    if (v.name.trim().length < 2) found.name = "Add your name";
    if (!isEmail(v.email)) found.email = "Enter an email we can reply to";
    if (!v.message.trim()) found.message = "A sentence is enough";
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      const result = await submitLead({
        data: {
          kind: "contact",
          name: v.name,
          email: v.email,
          phone: v.phone,
          goal: v.topic,
          message: v.message,
          sourcePath: window.location.pathname + window.location.search,
          trap: v.trap,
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
        <h2>Got it.</h2>
        <p className="lead">
          A person reads every message. If it’s urgent, call{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="formcard" noValidate onSubmit={onSubmit}>
      <h2>What do you need?</h2>
      <p className="lead">A sentence is enough, we’ll ask the rest.</p>
      <div className="fields">
        <Field autoComplete="name" error={errors.name} label="Name" onChange={set("name")} value={v.name} />
        <Field
          autoComplete="email"
          error={errors.email}
          label="Email"
          onChange={set("email")}
          type="email"
          value={v.email}
        />
        <Field autoComplete="tel" label="Phone" onChange={set("phone")} type="tel" value={v.phone} />
        <Select label="What’s it about?" onChange={set("topic")} options={topics} value={v.topic} />
      </div>
      <Field
        error={errors.message}
        label="Message"
        multiline
        onChange={set("message")}
        placeholder="What’s the business, and what needs to change?"
        value={v.message}
      />
      <Trap onChange={set("trap")} value={v.trap} />
      {status === "failed" && <SendError />}
      <div className="formfoot">
        <button className="btn btn--pink" disabled={status === "sending"} type="submit">
          {status === "sending" ? "Sending…" : "Send it"}
          <Icon name="arrow" size={14} />
        </button>
        <p>For anything urgent, call or text.</p>
      </div>
    </form>
  );
}
