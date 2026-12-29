import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { createR2Client, type R2Client } from "../src/lib/downloads/r2-client";
import {
  DOWNLOAD_SLUG_RE,
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
  resolveSafeLocalHtmlPath,
} from "../src/lib/downloads/storage";
import {
  readR2SnapshotMeta,
  withTargetCommitLock,
  writeR2SnapshotMeta,
  type R2SnapshotMeta,
} from "./fetch-imported-html";
import { enableTemplateDownload } from "./standalone/config";
import { loadLocalEnv } from "./standalone/env";
import { validateWatermarkedDocument } from "./standalone/watermark";

export interface SyncDownloadsOptions {
  fromDir: string;
  cwd?: string;
  slugs?: readonly string[];
  dryRun?: boolean;
  force?: boolean;
  verify?: boolean;
  concurrency?: number;
  client: R2Client;
  logger?: Pick<Console, "log" | "warn">;
}

async function rebaseSyncedSnapshotMeta(
  slug: string,
  filePath: string,
  digest: string,
  etag: string | null | undefined,
  cwd: string,
): Promise<void> {
  const meta: R2SnapshotMeta = {
    baseSha256: digest,
    ...(etag ? { baseEtag: etag } : {}),
  };

  const candidates = new Set<string>([
    path.resolve(filePath),
    path.resolve(path.join(resolveImportedHtmlCacheDir(cwd), `${slug}.html`)),
  ]);
  try {
    candidates.add(path.resolve(path.join(resolveLocalDownloadsDir(cwd), `${slug}.html`)));
  } catch {
    // Ignore invalid local dir env when rebasing optional sibling cache copies.
  }

  for (const target of [...candidates].sort()) {
    try {
      await withTargetCommitLock(target, () => {
        if (!fs.existsSync(target)) return;
        const currentDigest = createHash("sha256")
          .update(fs.readFileSync(target))
          .digest("hex");
        if (currentDigest === digest) {
          writeR2SnapshotMeta(target, meta);
        }
      });
    } catch {
      // Ignore unreadable or removed copy.
    }
  }
}

export function enableSyncedDownloads(
  result: Pick<SyncDownloadsResult, "uploaded" | "skipped">,
  cwd: string = process.cwd(),
  enableFn: (slug: string, root: string) => boolean = enableTemplateDownload,
): string[] {
  const enabled: string[] = [];
  for (const slug of new Set([...result.uploaded, ...result.skipped])) {
    if (enableFn(slug, cwd)) {
      enabled.push(slug);
    }
  }
  return enabled;
}

export interface SyncDownloadsResult {
  uploaded: string[];
  skipped: string[];
  verified: string[];
  missing: string[];
}

function defaultDownloadableSlugs(): string[] {
  return TEMPLATES.filter((t) => t.hasDownload).map((t) => t.slug);
}

async function runBounded<T>(
  items: readonly T[],
  concurrency: number,
  worker: (item: T) => Promise<void>,
): Promise<void> {
  const limit = Math.min(8, Math.max(1, Math.floor(concurrency)));
  let nextIndex = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (nextIndex < items.length) {
      const current = items[nextIndex];
      nextIndex += 1;
      await worker(current);
    }
  });
  await Promise.all(runners);
}

export async function syncDownloadsToR2(
  options: SyncDownloadsOptions,
): Promise<SyncDownloadsResult> {
  const cwd = options.cwd ?? process.cwd();
  const logger = options.logger ?? console;
  const concurrency = options.concurrency ?? 4;
  const uploaded: string[] = [];
  const skipped: string[] = [];
  const verified: string[] = [];
  const missing: string[] = [];

  if (options.verify) {
    const targetSlugs = [
      ...new Set(
        options.slugs && options.slugs.length > 0
          ? options.slugs
          : defaultDownloadableSlugs(),
      ),
    ];

    await runBounded(targetSlugs, concurrency, async (slug) => {
      if (!DOWNLOAD_SLUG_RE.test(slug)) {
        missing.push(slug);
        return;
      }
      const head = await options.client.headObject(slug);
      const isNonEmpty =
        head.contentLength !== null
          ? head.contentLength > 0
          : Boolean(head.sha256 || head.etag);
      if (head.exists && isNonEmpty) {
        verified.push(slug);
      } else {
        missing.push(slug);
      }
    });

    verified.sort();
    missing.sort();
    if (missing.length > 0) {
      throw new Error(
        `R2 verification failed: ${missing.length} missing or empty template(s): ${missing.join(", ")}`,
      );
    }
    return { uploaded, skipped, verified, missing };
  }

  const fromDir = path.resolve(options.fromDir);
  if (!fs.existsSync(fromDir)) {
    throw new Error(`Downloads source directory does not exist: ${fromDir}`);
  }

  const targetSlugs = [
    ...new Set(
      options.slugs && options.slugs.length > 0
        ? options.slugs
        : fs
            .readdirSync(fromDir)
            .filter((entry) => entry.endsWith(".html"))
            .map((entry) => entry.slice(0, -".html".length))
            .sort(),
    ),
  ];

  const failures: string[] = [];

  await runBounded(targetSlugs, concurrency, async (slug) => {
    const filePath = resolveSafeLocalHtmlPath(slug, fromDir);
    if (!filePath) {
      failures.push(`${slug}: file not found in ${fromDir}`);
      return;
    }

    const captured = await withTargetCommitLock(filePath, () => {
      if (!fs.existsSync(filePath)) return null;
      return {
        buffer: fs.readFileSync(filePath),
        meta: readR2SnapshotMeta(filePath),
      };
    });
    if (!captured) {
      failures.push(`${slug}: file not found in ${fromDir}`);
      return;
    }
    const { buffer, meta } = captured;
    const html = buffer.toString("utf8");
    const validation = validateWatermarkedDocument(html);
    if (!validation.ok) {
      failures.push(
        `${slug}: invalid watermarked HTML (${validation.errors.join("; ")})`,
      );
      return;
    }

    const digest = createHash("sha256").update(buffer).digest("hex");
    let ifMatch: string | undefined;
    if (!options.force) {
      const head = await options.client.headObject(slug);
      if (head.exists && head.sha256?.toLowerCase() === digest) {
        if (!options.dryRun) {
          await rebaseSyncedSnapshotMeta(slug, filePath, digest, head.etag, cwd);
        }
        skipped.push(slug);
        return;
      }
      if (meta && head.exists) {
        const shaMismatch =
          meta.baseSha256 &&
          head.sha256 &&
          head.sha256.toLowerCase() !== meta.baseSha256.toLowerCase();
        const etagMismatch = meta.baseEtag && head.etag && head.etag !== meta.baseEtag;
        if (shaMismatch || etagMismatch) {
          failures.push(
            `${slug}: stale local snapshot (R2 changed since fetch; run "bun run downloads:fetch-imported -- --force" or pass --force)`,
          );
          return;
        }
      }
      if (head.exists && head.etag) {
        ifMatch = head.etag;
      }
    }

    if (options.dryRun) {
      uploaded.push(slug);
      logger.log(`[dry-run] would upload ${slug}.html (${buffer.byteLength} bytes)`);
      return;
    }

    const putResult = ifMatch
      ? await options.client.putObjectHtml(slug, buffer, digest, undefined, { ifMatch })
      : await options.client.putObjectHtml(slug, buffer, digest);
    await rebaseSyncedSnapshotMeta(slug, filePath, digest, putResult?.etag, cwd);
    uploaded.push(slug);
    logger.log(`uploaded ${slug}.html (${buffer.byteLength} bytes)`);
  });

  uploaded.sort();
  skipped.sort();

  if (failures.length > 0) {
    throw new Error(`R2 sync aborted with ${failures.length} error(s):\n${failures.join("\n")}`);
  }

  return { uploaded, skipped, verified, missing };
}

function parseCliArgs(argv: string[]) {
  let fromDir = resolveLocalDownloadsDir();
  let dryRun = false;
  let force = false;
  let verify = false;
  let concurrency = 4;
  const slugs: string[] = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--from") {
      const value = argv[i + 1];
      if (!value) throw new Error("--from requires a directory path.");
      fromDir = path.resolve(value);
      i += 1;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--force") {
      force = true;
    } else if (arg === "--verify") {
      verify = true;
    } else if (arg === "--concurrency") {
      const value = Number(argv[i + 1]);
      if (!Number.isFinite(value) || value < 1) {
        throw new Error("--concurrency requires a positive integer.");
      }
      concurrency = value;
      i += 1;
    } else if (arg.startsWith("--")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      slugs.push(arg);
    }
  }

  return { fromDir, dryRun, force, verify, concurrency, slugs };
}

async function main(): Promise<void> {
  loadLocalEnv();
  const parsed = parseCliArgs(process.argv.slice(2));
  const r2Config = resolveR2ConfigFromEnv();
  if (!r2Config) {
    throw new Error(
      "Missing required R2 environment variables (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET).",
    );
  }

  const client = createR2Client(r2Config);
  const result = await syncDownloadsToR2({
    fromDir: parsed.fromDir,
    slugs: parsed.slugs.length > 0 ? parsed.slugs : undefined,
    dryRun: parsed.dryRun,
    force: parsed.force,
    verify: parsed.verify,
    concurrency: parsed.concurrency,
    client,
  });

  if (parsed.verify) {
    console.log(`downloads:sync --verify ok (${result.verified.length} templates verified)`);
  } else {
    if (!parsed.dryRun) {
      for (const slug of enableSyncedDownloads(result, process.cwd())) {
        console.log(`downloads:sync: enabled hasDownload: true for ${slug}`);
      }
    }
    const prefix = parsed.dryRun ? "downloads:sync [dry-run]" : "downloads:sync";
    console.log(`${prefix}: ${result.uploaded.length} uploaded, ${result.skipped.length} unchanged`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
