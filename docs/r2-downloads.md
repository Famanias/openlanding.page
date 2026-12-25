# Private R2 Downloads & Auth-Gated `/api/downloads/[slug]`

Standalone HTML template exports are stored in a dedicated **private Cloudflare R2 bucket** (`openlanding-downloads-private`, public access disabled) instead of `public/downloads/` in Git.

## Architecture

- **Zero-dependency SigV4 client (`src/lib/downloads/r2-client.ts`):** Signs `HEAD`, `GET`, `PUT`, and presigned `GET` URLs directly against Cloudflare R2's S3-compatible API using Node.js `node:crypto` and `fetch`.
- **Auth-gated delivery (`src/app/api/downloads/[slug]/route.ts`):**
  - `HEAD /api/downloads/[slug]` verifies `olp_session`, validates the slug against the `hasDownload: true` allowlist, checks object existence via R2 `HeadObject` (or local `stat`), and returns `200`/`401`/`404`/`503` directly (same-origin, CORS-free).
  - `GET /api/downloads/[slug]` verifies `olp_session`, enforces a per-user `30/min` burst rate limit on non-local requests, and returns the file as `attachment; filename="<slug>.html"`. On Cloudflare the Worker reads it directly from the private bucket (binding `DOWNLOADS`) and answers `200 OK` with the file itself. Without that binding, R2 mode returns `302 Found` to a 60-second presigned R2 GET URL.
  - Every response sets `X-Robots-Tag: noindex, nofollow`, `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`, and `Vary: Cookie`.
- **Legacy `/downloads/*` URLs (`src/app/downloads/[[...path]]/route.ts`):** Always return `404` with `X-Robots-Tag: noindex, nofollow`, `Cache-Control: private, no-store`, and `X-Content-Type-Options: nosniff`.
- **14 Imported-HTML live routes (`/templates/<slug>`):** `prebuild` / `predev` runs `scripts/fetch-imported-html.ts` to populate `.openlanding-page/imported-html/<slug>.html` from private R2; each route delegates to `serveImportedTemplateHtml("<slug>")`.

## Environment Variables

| Variable | Required on Vercel (`VERCEL=1`) | Default (Local/CI) | Purpose |
|---|---|---|---|
| `R2_ACCOUNT_ID` | Yes | unset | Cloudflare account ID |
| `R2_ACCESS_KEY_ID` | Yes | unset | Bucket-scoped R2 S3 access key ID |
| `R2_SECRET_ACCESS_KEY` | Yes | unset | Bucket-scoped R2 S3 secret access key |
| `R2_BUCKET` | Yes | unset | Private bucket name (`openlanding-downloads-private`) |
| `R2_ENDPOINT` | No | `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com` | Optional custom S3-compatible endpoint override |
| `R2_KEY_PREFIX` | No | `downloads` | Object key prefix (`downloads/<slug>.html`) |
| `R2_PRESIGN_TTL_SECONDS` | No | `60` | Presigned URL lifetime (clamped `15..300`) |
| `DOWNLOADS_STORAGE_MODE` | Forbidden (`local` rejected) | Auto (`r2` if R2 vars set, else `local`) | Explicit `r2` or `local` mode |
| `DOWNLOADS_LOCAL_DIR` | No | `.local-downloads` | Gitignored local export/download directory |
| `DOWNLOADS_ALLOW_FIXTURE_FALLBACK` | Forbidden (ignored on `VERCEL=1`) | unset (`1` in Playwright) | Offline CI stub HTML for the 14 imported-HTML routes |

On Vercel (`VERCEL=1`), missing R2 variables fail closed (`503` at runtime, non-zero exit in `prebuild`).

## One-Time Bucket Setup

1. Create private Cloudflare R2 bucket `openlanding-downloads-private` (disable Public Development URL and attach no Custom Domain).
2. Provision least-privilege R2 API tokens scoped strictly to `openlanding-downloads-private`:
   - **Vercel runtime & build token:** Object Read only (`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` set for Production and Preview in Vercel).
   - **Local operator/CLI token (`.env.local`):** Object Read & Write for uploads.

## CLI Workflows

```bash
# Export one component template to .local-downloads/ and upload straight to private R2
bun run export:templates -- <slug> --upload

# Bulk sync local HTML exports to private R2 (skips unchanged SHA-256, validates watermarks)
bun run downloads:sync -- --from .local-downloads --dry-run
bun run downloads:sync -- --from .local-downloads

# Verify all hasDownload: true templates exist in private R2 with non-zero byte length
bun run downloads:sync -- --verify

# Fetch the 14 imported-HTML templates into .openlanding-page/imported-html/
bun run downloads:fetch-imported
```

## Local Development & Offline CI

Without live R2 credentials, set `DOWNLOADS_STORAGE_MODE=local` and place HTML bundles in `.local-downloads/` (gitignored). For offline builds/Playwright CI without R2 credentials:

```bash
DOWNLOADS_STORAGE_MODE=local DOWNLOADS_ALLOW_FIXTURE_FALLBACK=1 bun run build
bun run test:e2e -- tests/e2e/auth-download-gate.spec.ts
```

## Git History Cleanup Gate (Separately Gated)

Deleting `public/downloads/*.html` from Git HEAD stops future checkouts and Vercel deployments from shipping static HTML files publicly, while historical Git commits still retain prior blobs.

**Do NOT run `git filter-repo` or force-push until:**
1. The private R2 branch is verified, merged to `master`, and confirmed live on production.
2. Every `hasDownload: true` template is backed up offline and passes `bun run downloads:sync -- --verify`.
3. Active branches/PRs touching `public/downloads/` are reconciled, and the repository owner gives explicit approval to rewrite history and request GitHub repository garbage collection.
