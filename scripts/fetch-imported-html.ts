import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  IMPORTED_HTML_SLUGS,
  resolveImportedHtmlCacheDir,
  type ImportedHtmlSlug,
} from "../src/lib/downloads/imported-html";
import { createR2Client, type R2Client } from "../src/lib/downloads/r2-client";
import {
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
  resolveSafeLocalHtmlPath,
  type DownloadsEnv,
} from "../src/lib/downloads/storage";
import { loadLocalEnv } from "./standalone/env";

export interface FetchImportedHtmlOptions {
  cwd?: string;
  env?: DownloadsEnv;
  strict?: boolean;
  force?: boolean;
  client?: R2Client | null;
  slugs?: readonly ImportedHtmlSlug[];
  logger?: Pick<Console, "log" | "warn">;
}

export interface FetchImportedHtmlResult {
  downloaded: string[];
  skipped: string[];
  fallbackUsed: boolean;
}

export interface R2SnapshotMeta {
  baseSha256?: string;
  baseEtag?: string;
}

export function r2SnapshotMetaPath(htmlFilePath: string): string {
  return `${htmlFilePath}.r2meta.json`;
}

export function readR2SnapshotMeta(htmlFilePath: string): R2SnapshotMeta | null {
  const metaPath = r2SnapshotMetaPath(htmlFilePath);
  if (!fs.existsSync(metaPath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(metaPath, "utf8")) as Record<string, unknown>;
    const baseSha256 = typeof parsed.baseSha256 === "string" && parsed.baseSha256.trim()
      ? parsed.baseSha256.trim().toLowerCase()
      : undefined;
    const baseEtag = typeof parsed.baseEtag === "string" && parsed.baseEtag.trim()
      ? parsed.baseEtag.trim()
      : undefined;
    return baseSha256 || baseEtag ? { baseSha256, baseEtag } : null;
  } catch {
    return null;
  }
}

export function writeR2SnapshotMeta(htmlFilePath: string, meta: R2SnapshotMeta): void {
  const metaPath = r2SnapshotMetaPath(htmlFilePath);
  fs.mkdirSync(path.dirname(metaPath), { recursive: true });
  writeAtomic(metaPath, `${JSON.stringify(meta)}\n`);
}

export function clearR2SnapshotMeta(htmlFilePath: string): void {
  const metaPath = r2SnapshotMetaPath(htmlFilePath);
  if (fs.existsSync(metaPath)) fs.unlinkSync(metaPath);
}

function hasLocalCopy(slug: ImportedHtmlSlug, cwd: string, env: DownloadsEnv): boolean {
  const dirs = [
    ...(env.DOWNLOADS_LOCAL_DIR?.trim() ? [resolveLocalDownloadsDir(cwd, env)] : []),
    resolveImportedHtmlCacheDir(cwd),
    path.resolve(cwd, ".local-downloads"),
  ];
  return dirs.some((dir) => resolveSafeLocalHtmlPath(slug, dir) !== null);
}

const targetCommitQueues = new Map<string, Promise<void>>();

export async function withTargetCommitLock<T>(
  targetPath: string,
  fn: () => Promise<T> | T,
): Promise<T> {
  const key = path.resolve(targetPath);
  const previous = targetCommitQueues.get(key) ?? Promise.resolve();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const chained = previous.then(() => gate);
  targetCommitQueues.set(key, chained);
  await previous;

  const lockPath = `${key}.lock`;
  let lockFd: number | null = null;
  const deadline = Date.now() + 5_000;
  try {
    fs.mkdirSync(path.dirname(lockPath), { recursive: true });
    while (lockFd === null) {
      try {
        lockFd = fs.openSync(lockPath, "wx");
      } catch (err) {
        const code = (err as NodeJS.ErrnoException).code;
        if (code !== "EEXIST") throw err;
        try {
          const stat = fs.statSync(lockPath);
          if (Date.now() - stat.mtimeMs > 30_000) {
            fs.unlinkSync(lockPath);
            continue;
          }
        } catch {
          continue;
        }
        if (Date.now() >= deadline) {
          throw new Error(`Timed out waiting for cache lock ${lockPath}`);
        }
        await new Promise((resolve) => setTimeout(resolve, 15));
      }
    }
    return await fn();
  } finally {
    if (lockFd !== null) {
      try {
        fs.closeSync(lockFd);
      } catch {
        // Ignore close errors on cleanup.
      }
      try {
        fs.unlinkSync(lockPath);
      } catch {
        // Ignore unlink errors on cleanup.
      }
    }
    release();
    if (targetCommitQueues.get(key) === chained) {
      targetCommitQueues.delete(key);
    }
  }
}

export async function withTargetCommitLocks<T>(
  targetPaths: readonly string[],
  fn: () => Promise<T> | T,
): Promise<T> {
  const uniqueSorted = [...new Set(targetPaths.map((p) => path.resolve(p)))].sort();
  const runAt = (idx: number): Promise<T> => {
    if (idx >= uniqueSorted.length) return Promise.resolve(fn());
    return withTargetCommitLock(uniqueSorted[idx], () => runAt(idx + 1));
  };
  return runAt(0);
}

function writeAtomic(filePath: string, content: string): void {
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  fs.writeFileSync(tmpPath, content, "utf8");
  fs.renameSync(tmpPath, filePath);
}

export async function fetchImportedHtmlFromR2(
  options?: FetchImportedHtmlOptions,
): Promise<FetchImportedHtmlResult> {
  const cwd = options?.cwd ?? process.cwd();
  const env = options?.env ?? process.env;
  const logger = options?.logger ?? console;
  const slugs = [...new Set(options?.slugs ?? IMPORTED_HTML_SLUGS)];
  const isVercel = env.VERCEL === "1";

  if (
    env.DOWNLOADS_STORAGE_MODE === "local" &&
    !isVercel &&
    !options?.strict &&
    !options?.force &&
    slugs.every((slug) => hasLocalCopy(slug, cwd, env))
  ) {
    return { downloaded: [], skipped: [...slugs], fallbackUsed: false };
  }

  let client: R2Client | null;
  if (options?.client !== undefined) {
    client = options.client;
  } else {
    const r2Config = resolveR2ConfigFromEnv(env);
    client = r2Config ? createR2Client(r2Config) : null;
  }

  if (!client) {
    const requireR2 =
      isVercel ||
      Boolean(options?.strict) ||
      (env.NODE_ENV === "production" && env.DOWNLOADS_STORAGE_MODE !== "local");

    if (requireR2) {
      throw new Error(
        "Private R2 credentials are required to fetch the 14 imported-HTML templates during production/strict builds.",
      );
    }

    if (slugs.every((slug) => hasLocalCopy(slug, cwd, env))) {
      return { downloaded: [], skipped: [...slugs], fallbackUsed: false };
    }

    if (env.DOWNLOADS_ALLOW_FIXTURE_FALLBACK === "1") {
      logger.warn(
        "[downloads] R2 credentials not set; using offline CI fixture fallback for missing imported-HTML templates.",
      );
      return { downloaded: [], skipped: [], fallbackUsed: true };
    }

    logger.warn(
      "[downloads] R2 credentials not set and some imported-HTML templates are absent locally. Set R2_* env vars, populate .local-downloads/, or set DOWNLOADS_ALLOW_FIXTURE_FALLBACK=1.",
    );
    return { downloaded: [], skipped: [], fallbackUsed: false };
  }

  const cacheDir = resolveImportedHtmlCacheDir(cwd);
  fs.mkdirSync(cacheDir, { recursive: true });

  const downloaded: string[] = [];
  const skipped: string[] = [];
  const concurrency = 4;
  let nextIndex = 0;

  const workers = Array.from({ length: Math.min(concurrency, slugs.length) }, async () => {
    while (nextIndex < slugs.length) {
      const slug = slugs[nextIndex];
      nextIndex += 1;

      const targetPath = path.join(cacheDir, `${slug}.html`);
      let head: Awaited<ReturnType<R2Client["headObject"]>> | null = null;
      if (!options?.force && fs.existsSync(targetPath)) {
        const localSha = createHash("sha256")
          .update(fs.readFileSync(targetPath))
          .digest("hex");
        head = await client.headObject(slug);
        if (head.exists && head.sha256?.toLowerCase() === localSha) {
          await withTargetCommitLock(targetPath, () => {
            if (!fs.existsSync(targetPath)) return;
            const currentSha = createHash("sha256")
              .update(fs.readFileSync(targetPath))
              .digest("hex");
            if (currentSha !== localSha) return;
            writeR2SnapshotMeta(targetPath, {
              baseSha256: localSha,
              ...(head?.etag ? { baseEtag: head.etag } : {}),
            });
          });
          skipped.push(slug);
          continue;
        }
      }

      let html: string | null;
      let objectEtag: string | null = null;
      if (client.getObject) {
        const fetched = await client.getObject(slug);
        html = fetched?.text ?? null;
        objectEtag = fetched?.etag ?? null;
      } else {
        html = await client.getObjectText(slug);
      }
      if (html === null) {
        throw new Error(`Missing imported-HTML object "${slug}" in private R2 bucket.`);
      }
      const downloadedSha = createHash("sha256").update(html, "utf8").digest("hex");
      if (!objectEtag && head?.etag && head.sha256?.toLowerCase() === downloadedSha) {
        objectEtag = head.etag;
      }
      await withTargetCommitLock(targetPath, () => {
        writeAtomic(targetPath, html);
        writeR2SnapshotMeta(targetPath, {
          baseSha256: downloadedSha,
          ...(objectEtag ? { baseEtag: objectEtag } : {}),
        });
      });
      downloaded.push(slug);
    }
  });

  await Promise.all(workers);
  downloaded.sort();
  skipped.sort();
  return { downloaded, skipped, fallbackUsed: false };
}

async function main(): Promise<void> {
  loadLocalEnv();
  const args = new Set(process.argv.slice(2));
  const result = await fetchImportedHtmlFromR2({
    strict: args.has("--strict"),
    force: args.has("--force"),
  });
  console.log(
    `imported-html: ${result.downloaded.length} downloaded, ${result.skipped.length} cached${result.fallbackUsed ? " (fixture fallback enabled)" : ""}`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
