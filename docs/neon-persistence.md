# Neon Postgres Persistence

OpenLanding.page persists canonical OAuth users, cross-provider identities, individual template download events, and first/last-touch UTM & AI referral attribution in Neon Serverless Postgres (`@neondatabase/serverless` HTTP driver, plain parameterized SQL).

Upstash Redis remains untouched for rate limits, votes, and hot aggregate download counters.

## Migration Runbook

Apply the idempotent schema migrations once per Neon database:

```bash
psql "$DATABASE_URL" -f db/migrations/001_users_downloads_utms.sql
psql "$DATABASE_URL" -f db/migrations/002_template_requests.sql
```

This creates:
- `users` (with nullable `UNIQUE email_normalized` and atomic first/last UTM + AI attribution columns)
- `user_identities` (composite PK `(provider, provider_user_id)`)
- `download_events` (including `roas_synced_at`, `roas_sync_attempts`, and `roas_sync_error`)
- `template_requests` (free gallery requests & paid private commission leads submitted via `POST /api/requests`)
- 8 targeted indexes

## Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Optional | unset (silent no-op) | Neon Postgres connection string (`postgresql://...`) |
| `ROAS_INGEST_URL` | Optional | unset (disabled) | `whop-roas-tracker` base URL or full `/api/ingest/lead-utm` endpoint |
| `ROAS_INGEST_KEY` | Optional | unset (disabled) | Shared ingest secret sent as `X-Ingest-Key` |
| `RESEND_API_KEY` | Optional | unset (disabled) | Optional Resend API key for forwarding `/api/requests` email alerts |
| `REQUEST_NOTIFY_EMAIL` | Optional | `famianas.dev@gmail.com` | Recipient for `/api/requests` Resend alerts |

## Graceful Degradation

- Missing `DATABASE_URL` is a silent no-op (local dev and offline tests require zero Neon credentials).
- DB failures or timeouts never block OAuth login or template downloads.
- Download persistence and optional ROAS forwarding run via `after()` in Next.js/Vercel request scopes so downloads incur zero added latency.
- `GET /api/downloads/recent` serves public aggregate `MAX(created_at)` timestamps per catalog slug (`kind <> 'community'`, zero PII, `Cache-Control: public, max-age=60, s-maxage=300, stale-while-revalidate=60`), returns `200 {}` when `DATABASE_URL` is unset, and returns `503` (`private, no-store`) on DB errors/timeouts so CDN caches are never poisoned.

## Neon Console SQL Editor Queries

### 1. Power downloaders

```sql
SELECT
  u.email_normalized,
  u.name,
  COUNT(de.id) AS total_downloads,
  COUNT(DISTINCT de.template_slug) AS distinct_templates,
  u.first_utm_campaign,
  u.last_utm_campaign,
  u.last_seen_at
FROM users u
LEFT JOIN download_events de ON de.user_id = u.id
GROUP BY u.id
ORDER BY total_downloads DESC, u.last_seen_at DESC
LIMIT 50;
```

### 2. Downloads by UTM source / campaign (last 30 days)

```sql
SELECT
  COALESCE(utm_source, 'direct') AS utm_source,
  COALESCE(utm_campaign, '(none)') AS utm_campaign,
  COUNT(*) AS downloads,
  COUNT(DISTINCT user_id) AS unique_users
FROM download_events
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY 1, 2
ORDER BY downloads DESC;
```

### 3. Unsynced or failed ROAS forwards

```sql
SELECT
  de.id,
  de.template_slug,
  de.kind,
  de.roas_sync_attempts,
  de.roas_sync_error,
  de.created_at
FROM download_events de
WHERE de.roas_synced_at IS NULL
  AND de.roas_sync_attempts > 0
ORDER BY de.created_at DESC
LIMIT 100;
```
