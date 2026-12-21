-- 001_users_downloads_utms.sql
-- Persist OpenLanding.page canonical OAuth users, provider identities, download events, and UTM/AI attribution in Neon Postgres.

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email_normalized TEXT UNIQUE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  first_utm_source TEXT,
  first_utm_medium TEXT,
  first_utm_campaign TEXT,
  first_utm_content TEXT,
  first_utm_term TEXT,
  first_meta_campaign_id TEXT,
  first_fbclid TEXT,
  first_landing_path TEXT,
  first_ai_source TEXT,
  last_utm_source TEXT,
  last_utm_medium TEXT,
  last_utm_campaign TEXT,
  last_utm_content TEXT,
  last_utm_term TEXT,
  last_meta_campaign_id TEXT,
  last_fbclid TEXT,
  last_landing_path TEXT,
  last_ai_source TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT users_email_normalized_format CHECK (
    email_normalized IS NULL OR email_normalized = LOWER(BTRIM(email_normalized))
  )
);

CREATE INDEX IF NOT EXISTS idx_users_created_at
  ON users (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_users_last_seen_at
  ON users (last_seen_at DESC);

CREATE TABLE IF NOT EXISTS user_identities (
  provider TEXT NOT NULL CHECK (provider IN ('google', 'github')),
  provider_user_id TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  email_raw TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (provider, provider_user_id)
);

CREATE INDEX IF NOT EXISTS idx_user_identities_user_id
  ON user_identities (user_id);

CREATE TABLE IF NOT EXISTS download_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_slug TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('html', 'wp-theme', 'elementor', 'shopify', 'community')),
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,
  meta_campaign_id TEXT,
  fbclid TEXT,
  landing_path TEXT,
  ai_source TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  roas_synced_at TIMESTAMPTZ,
  roas_sync_attempts INTEGER NOT NULL DEFAULT 0 CHECK (roas_sync_attempts >= 0),
  roas_sync_error TEXT
);

CREATE INDEX IF NOT EXISTS idx_download_events_user_id_created_at
  ON download_events (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_download_events_slug_created_at
  ON download_events (template_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_download_events_created_at
  ON download_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_download_events_roas_unsynced
  ON download_events (created_at DESC)
  WHERE roas_synced_at IS NULL;
