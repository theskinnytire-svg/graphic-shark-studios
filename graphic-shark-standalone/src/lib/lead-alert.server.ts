import { site } from "@/content/site";

import { bindings } from "./bindings.server";

const FROM = { name: site.name, email: "leads@mail.graphicsharkstudios.com" };

export type LeadAlert = {
  kind: "consultation" | "contact";
  name: string;
  email: string;
  business: string;
  phone: string;
  services: string[];
  budget: string;
  timeline: string;
  goal: string;
  message: string;
  sourcePath: string;
};

export function leadAlertEmail(lead: LeadAlert) {
  const who = [lead.name, lead.business].filter(Boolean).join(", ").replace(/\s+/g, " ");
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Business", lead.business],
    ["Email", lead.email],
    ["Phone", lead.phone],
    [lead.kind === "contact" ? "About" : "Site is for", lead.goal],
    ["Needs", lead.services.join(", ")],
    ["Timeline", lead.timeline],
    ["Budget", lead.budget],
    ["Page", lead.sourcePath],
  ];
  const details = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  return {
    subject: `${lead.kind === "contact" ? "New message" : "New project"}: ${who}`,
    text: [...details, "", lead.message].join("\n").trim(),
  };
}

/**
 * Emails the studio about a new lead. The lead is already saved by the time
 * this runs, so a failure is logged and never reaches the visitor.
 */
export async function sendLeadAlert(lead: LeadAlert) {
  await emailStudio({ replyTo: lead.email, ...leadAlertEmail(lead) });
}

/** Emails the studio. Never throws, because the record is already saved. */
export async function emailStudio(message: { subject: string; text: string; replyTo?: string }) {
  const { EMAIL, LEAD_ALERT_TO } = bindings();
  if (!EMAIL || !LEAD_ALERT_TO) {
    console.warn("Alert not sent: email is not set up");
    return;
  }
  try {
    await EMAIL.send({ from: FROM, to: LEAD_ALERT_TO, ...message });
  } catch (error) {
    console.error("Alert not sent:", error);
  }
}
