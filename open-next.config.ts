import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Prerendered pages change only on deploy, so the read-only static assets cache is enough (no R2, KV or D1).
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
