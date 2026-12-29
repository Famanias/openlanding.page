-- 002_template_requests.sql
-- Persist free gallery template requests and paid private commission inquiries submitted via POST /api/requests.

CREATE TABLE IF NOT EXISTS template_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_type TEXT NOT NULL CHECK (project_type IN ('free', 'private')),
  email TEXT NOT NULL,
  idea TEXT NOT NULL,
  heard_from TEXT,
  heard_from_detail TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_template_requests_created_at
  ON template_requests (created_at DESC);
