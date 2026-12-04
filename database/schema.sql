-- Run this schema in a NEW Neon database dedicated to GCIT CTF 2.
-- Do not run it against the CTF 1 database unless you have separately backed it up.
CREATE TABLE IF NOT EXISTS ctf2_sessions (
  session_id TEXT PRIMARY KEY,
  completed JSONB NOT NULL DEFAULT '{}'::jsonb,
  attempts JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS ctf2_sessions_updated_at_idx ON ctf2_sessions(updated_at);
