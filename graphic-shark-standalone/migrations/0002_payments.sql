-- Log of payments, failures, refunds and disputes sent by Stripe. Additive only.
CREATE TABLE IF NOT EXISTS payments (
  event_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  name TEXT,
  email TEXT,
  amount REAL,
  detail TEXT,
  stripe_id TEXT,
  live INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
