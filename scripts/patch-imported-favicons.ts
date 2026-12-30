import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import {
  readR2SnapshotMeta,
  withTargetCommitLocks,
  writeR2SnapshotMeta,
} from "./fetch-imported-html";
import { loadLocalEnv } from "./standalone/env";
import {
  resolveImportedFavicon,
  upsertFaviconLink,
  validateFaviconBytes,
  validateHtmlFavicon,
} from "./standalone/favicon";
import { validateWatermarkedDocument, watermarkHtml } from "./standalone/watermark";

export const PATCHED_IMPORTED_SLUGS = [
  "auven",
  "cirro",
  "echolog",
  "khora",
  "meridian",
  "nema",
  "pitchlane",
  "rooted",
  "stillwater",
  "strata",
  "velora",
] as const;

export type PatchedImportedSlug = (typeof PATCHED_IMPORTED_SLUGS)[number];

export interface PatchImportedOptions {
  root?: string;
  slugs?: readonly string[];
  logger?: Pick<Console, "log" | "warn">;
}

export interface PatchImportedResult {
  patched: string[];
  unchanged: string[];
}

function writeAtomic(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, content, "utf8");
  fs.renameSync(tmpPath, filePath);
}

export async function patchImportedFavicons(
  options?: PatchImportedOptions,
): Promise<PatchImportedResult> {
  const root = options?.root ?? process.cwd();
  const slugs = options?.slugs ?? PATCHED_IMPORTED_SLUGS;
  const logger = options?.logger ?? console;
  const cacheDir = resolveImportedHtmlCacheDir(root);
  const localDownloadsDir = resolveLocalDownloadsDir(root);

  const patched: string[] = [];
  const unchanged: string[] = [];

  for (const slug of slugs) {
    const cacheFile = path.join(cacheDir, `${slug}.html`);
    const localFile = path.join(localDownloadsDir, `${slug}.html`);

    await withTargetCommitLocks([cacheFile, localFile], () => {
      if (!fs.existsSync(cacheFile)) {
        throw new Error(
          `Missing canonical imported HTML for ${slug} at ${cacheFile}. Run "bun run downloads:fetch-imported -- --force" first.`,
        );
      }

      const originalHtml = fs.readFileSync(cacheFile, "utf8");
      if (originalHtml.includes("Offline CI fixture")) {
        throw new Error(
          `Refusing to patch offline CI fixture for ${slug}. Fetch real R2 HTML bundles first.`,
        );
      }

      const icon = resolveImportedFavicon(slug, root);
      const bytesCheck = validateFaviconBytes(slug, icon.mime, icon.bytes);
      if (!bytesCheck.ok) {
        throw new Error(
          `Invalid tracked favicon for ${slug}: ${bytesCheck.errors.join("; ")}`,
        );
      }

      const withFavicon = upsertFaviconLink(originalHtml, icon.linkTag);
      const watermarked = watermarkHtml(withFavicon, { slug });

      const docCheck = validateWatermarkedDocument(watermarked);
      if (!docCheck.ok) {
        throw new Error(
          `Watermarked document validation failed for ${slug}: ${docCheck.errors.join("; ")}`,
        );
      }
      const htmlIconCheck = validateHtmlFavicon(slug, watermarked);
      if (!htmlIconCheck.ok) {
        throw new Error(
          `HTML favicon validation failed for ${slug}: ${htmlIconCheck.errors.join("; ")}`,
        );
      }

      const localHtml = fs.existsSync(localFile) ? fs.readFileSync(localFile, "utf8") : null;
      const localMatches = localHtml === watermarked;
      const cacheMatches = originalHtml === watermarked;

      // Preserve pre-patch R2 snapshot ancestry so sync-downloads-r2 rejects stale overwrites.
      // Reuse local sidecar metadata only when local HTML matches the source or exact patched output.
      const reusableLocalMeta =
        localHtml !== null && (localHtml === originalHtml || localHtml === watermarked)
          ? readR2SnapshotMeta(localFile)
          : null;
      const baseMeta =
        readR2SnapshotMeta(cacheFile) ??
        reusableLocalMeta ?? {
          baseSha256: createHash("sha256").update(originalHtml, "utf8").digest("hex"),
        };

      // Always keep BOTH .local-downloads/<slug>.html and .openlanding-page/imported-html/<slug>.html in sync.
      writeAtomic(localFile, watermarked);
      writeAtomic(cacheFile, watermarked);
      writeR2SnapshotMeta(localFile, baseMeta);
      writeR2SnapshotMeta(cacheFile, baseMeta);

      if (cacheMatches && localMatches) {
        unchanged.push(slug);
      } else {
        patched.push(slug);
        logger.log(`[patched] ${slug} (${icon.sourcePath})`);
      }
    });
  }

  return { patched, unchanged };
}

async function main(): Promise<void> {
  loadLocalEnv();
  const requested = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
  const result = await patchImportedFavicons({
    slugs: requested.length > 0 ? requested : PATCHED_IMPORTED_SLUGS,
  });
  console.log(
    `patch-imported-favicons: ${result.patched.length} patched, ${result.unchanged.length} unchanged`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
