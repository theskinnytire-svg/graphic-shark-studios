// Server-only access to this app's Cloudflare bindings. Each is present ONLY if
// opted into via app.manifest.json (D1 `DB`, R2 `STORAGE`, KV `KV`, and the
// container `CONTAINER`) — so the accessors are optional; guard before use.
// `cloudflare:workers` is the Workers-runtime module that exposes the Worker
// env (bindings) — usable inside any server-side code (server functions,
// server routes). It is NOT bundled; the runtime provides it.
import { env } from "cloudflare:workers";
// Import the binding types directly — NOT via the global tsconfig `types` list,
// which would clobber the DOM globals the client/SSR React code relies on.
import type {
  D1Database,
  DurableObjectNamespace,
  KVNamespace,
  R2Bucket,
  SendEmail,
} from "@cloudflare/workers-types";

type AppEnv = {
  DB?: D1Database;
  STORAGE?: R2Bucket;
  KV?: KVNamespace;
  // The container's Durable Object — present only when "container" is set in
  // the manifest. Reach an instance with env.CONTAINER.getByName(id), then
  // .fetch(). See skills/containers.md.
  CONTAINER?: DurableObjectNamespace;
  /** Sends new-lead alerts. */
  EMAIL?: SendEmail;
  /** Secret, set in the Cloudflare dashboard: who gets new-lead alerts. */
  LEAD_ALERT_TO?: string;
  /** Secret: Stripe API key. Payments are off until it is set. */
  STRIPE_SECRET_KEY?: string;
  /** Secret: proves a payment notification really came from Stripe. */
  STRIPE_WEBHOOK_SECRET?: string;
  /** "on" once Stripe Tax has a business address and registrations. */
  STRIPE_TAX?: string;
  HF_ENV?: string;
  APP_SLUG?: string;
};

export function bindings(): AppEnv {
  return env as unknown as AppEnv;
}
