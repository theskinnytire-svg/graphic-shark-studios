import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { sendLeadAlert } from "../lead-alert.server";

const text = (max: number) => z.string().trim().max(max).optional().default("");

const leadSchema = z.object({
  kind: z.enum(["consultation", "contact"]),
  name: z.string().trim().min(2).max(140),
  email: z.string().trim().max(220).regex(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i),
  business: text(180),
  phone: text(60),
  services: z.array(z.string().max(80)).max(20).optional().default([]),
  budget: text(80),
  timeline: text(80),
  goal: text(400),
  message: text(6000),
  sourcePath: text(500),
  /** Hidden field. People leave it empty, bots fill it in. */
  trap: text(220),
});

export type LeadInput = z.input<typeof leadSchema>;

/** Same table as migrations/0001_submissions.sql. */
const createTable = `CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  business TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  services TEXT,
  budget TEXT,
  timeline TEXT,
  demo_goal TEXT,
  message TEXT,
  source_path TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`;

/**
 * Stores a consultation or contact request in the site's own database.
 * Returns ok:false when it could not be saved, so the page can tell the
 * visitor to call instead of silently losing the lead.
 */
export const submitLead = createServerFn({ method: "POST" })
  .validator(leadSchema)
  .handler(async ({ data }) => {
    if (data.trap) return { ok: true };

    const { DB } = bindings();
    if (!DB) {
      console.error("Lead not saved: the DB binding is missing");
      return { ok: false };
    }

    const insert = () =>
      DB.prepare(
        `INSERT INTO submissions
          (kind, name, business, email, phone, services, budget, timeline, demo_goal, message, source_path)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          data.kind,
          data.name,
          data.business,
          data.email,
          data.phone,
          data.services.join(", "),
          data.budget,
          data.timeline,
          data.goal,
          data.message,
          data.sourcePath
        )
        .run();

    try {
      try {
        await insert();
      } catch (error) {
        if (!String(error).includes("no such table")) throw error;
        await DB.prepare(createTable).run();
        await insert();
      }
      await sendLeadAlert(data);
      return { ok: true };
    } catch (error) {
      console.error("Lead not saved:", error);
      return { ok: false };
    }
  });
