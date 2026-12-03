-- CloudChain Summit Interactive Showcase — Neon PostgreSQL Schema
-- Author: Carl V. Arbolado (SBIT-4F)

CREATE TABLE IF NOT EXISTS reactions (
  reaction_key VARCHAR(32) PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO reactions (reaction_key, count)
VALUES
  ('well_documented', 12),
  ('clear_takeaways', 9),
  ('creative_design', 15),
  ('verified_proof', 11)
ON CONFLICT (reaction_key) DO NOTHING;

CREATE TABLE IF NOT EXISTS comments (
  id BIGSERIAL PRIMARY KEY,
  author_name VARCHAR(80) NOT NULL DEFAULT 'Anonymous Visitor',
  author_role VARCHAR(60) NOT NULL DEFAULT 'Guest Reviewer',
  message VARCHAR(600) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments (created_at DESC);
