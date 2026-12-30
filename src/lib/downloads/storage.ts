import { createReadStream, existsSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { buildObjectKey, createR2Client, DOWNLOAD_SLUG_PATTERN, type R2Config } from "./r2-client";

export const DOWNLOAD_SLUG_RE = DOWNLOAD_SLUG_PATTERN;

export class DownloadsStorageConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DownloadsStorageConfigError";
  }
}

export type DownloadsEnv = Readonly<Record<string, string | undefined>>;

/** The two reads the site needs from the private bucket. Method names match a Cloudflare R2 binding. */
export interface DownloadsBucket {
  head(key: string): Promise<{ size: number } | null>;
  get(key: string): Promise<{ size: number; body: ReadableStream<Uint8Array> } | null>;
}
let downloadsBucket: DownloadsBucket | undefined;

/** Called only by the Cloudflare Worker, which reads the bucket directly and has no R2 keys. */
export function setDownloadsBucket(bucket: DownloadsBucket | undefined): void {
  downloadsBucket = bucket;
}

function bucketKey(slug: string, env: DownloadsEnv): string {
  return buildObjectKey(slug, env.R2_KEY_PREFIX?.trim() || "downloads");
}

function canonicalizePath(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  const missingSegments: string[] = [];
  let current = resolved;

  while (true) {
    if (existsSync(/*turbopackIgnore: true*/ current)) {
      try {
        const real = realpathSync(/*turbopackIgnore: true*/ current);
        return missingSegments.length > 0
          ? path.join(real, ...missingSegments.reverse())
          : real;
      } catch {
        return resolved;
      }
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return resolved;
    }
    missingSegments.push(path.basename(current));
    current = parent;
  }
}

function isRelativeContained(parentDir: string, targetPath: string): boolean {
  const rel = path.relative(parentDir, targetPath);
  return (
    rel === "" ||
    (rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel))
  );
}

export function isPathInsideDir(targetPath: string, parentDir: string): boolean {
  const resolvedParent = path.resolve(parentDir);
  const resolvedTarget = path.resolve(targetPath);
  if (isRelativeContained(resolvedParent, resolvedTarget)) {
    return true;
  }
  return isRelativeContained(
    canonicalizePath(resolvedParent),
    canonicalizePath(resolvedTarget),
  );
}

export function resolveLocalDownloadsDir(
  cwd: string = process.cwd(),
  env: DownloadsEnv = process.env,
  options?: { allowPublic?: boolean },
): string {
  const configured = env.DOWNLOADS_LOCAL_DIR?.trim();
  const resolved = configured
    ? path.resolve(cwd, configured)
    : path.resolve(cwd, ".local-downloads");

  if (!options?.allowPublic && isPathInsideDir(resolved, path.resolve(cwd, "public"))) {
    throw new DownloadsStorageConfigError(
      `Refusing to use DOWNLOADS_LOCAL_DIR inside public/ (${resolved}): static assets bypass auth gating.`,
    );
  }
  return resolved;
}

export function resolveR2ConfigFromEnv(
  env: DownloadsEnv = process.env,
): R2Config | null {
  const accountId = env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY?.trim();
  const bucket = env.R2_BUCKET?.trim();

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    return null;
  }

  const rawTtl = env.R2_PRESIGN_TTL_SECONDS?.trim();
  const parsedTtl = rawTtl ? Number(rawTtl) : undefined;

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    endpoint: env.R2_ENDPOINT?.trim() || undefined,
    keyPrefix: env.R2_KEY_PREFIX?.trim() || "downloads",
    presignTtlSeconds:
      typeof parsedTtl === "number" && Number.isFinite(parsedTtl) ? parsedTtl : undefined,
  };
}

export function resolveStorageMode(
  env: DownloadsEnv = process.env,
): "r2" | "local" {
  const isVercel = env.VERCEL === "1";
  const explicit = env.DOWNLOADS_STORAGE_MODE?.trim().toLowerCase();
  const r2Config = resolveR2ConfigFromEnv(env);

  if (explicit && explicit !== "r2" && explicit !== "local") {
    throw new DownloadsStorageConfigError("Invalid DOWNLOADS_STORAGE_MODE.");
  }

  if (isVercel) {
    if (explicit === "local") {
      throw new DownloadsStorageConfigError(
        "Local download storage mode is not allowed on Vercel.",
      );
    }
    if (!r2Config) {
      throw new DownloadsStorageConfigError(
        "Private R2 download storage is not configured.",
      );
    }
    return "r2";
  }

  if (explicit === "local") {
    return "local";
  }

  if (explicit === "r2") {
    if (!r2Config) {
      throw new DownloadsStorageConfigError(
        "Private R2 download storage is not configured.",
      );
    }
    return "r2";
  }

  if (r2Config) {
    return "r2";
  }

  if (env.NODE_ENV === "production") {
    throw new DownloadsStorageConfigError(
      "Private R2 download storage is not configured.",
    );
  }

  return "local";
}

export function resolveSafeLocalHtmlPath(slug: string, dir: string): string | null {
  if (!DOWNLOAD_SLUG_RE.test(slug)) {
    return null;
  }

  const resolvedDir = path.resolve(dir);
  if (!existsSync(/*turbopackIgnore: true*/ resolvedDir)) {
    return null;
  }

  try {
    const realRoot = realpathSync(/*turbopackIgnore: true*/ resolvedDir);
    const expectedFilename = `${slug}.html`;
    const candidate = path.resolve(realRoot, expectedFilename);
    const rel = path.relative(realRoot, candidate);
    if (rel !== expectedFilename || path.isAbsolute(rel) || rel.startsWith("..")) {
      return null;
    }

    const realCandidate = realpathSync(/*turbopackIgnore: true*/ candidate);
    const realRel = path.relative(realRoot, realCandidate);
    if (!realRel || path.isAbsolute(realRel) || realRel === ".." || realRel.startsWith(`..${path.sep}`)) {
      return null;
    }

    return statSync(/*turbopackIgnore: true*/ realCandidate).isFile() ? realCandidate : null;
  } catch {
    return null;
  }
}

export async function headTemplateDownload(
  slug: string,
  options?: { env?: DownloadsEnv; fetchImpl?: typeof fetch; cwd?: string },
): Promise<{ exists: boolean; contentLength: number | null; etag: string | null }> {
  if (!DOWNLOAD_SLUG_RE.test(slug)) {
    return { exists: false, contentLength: null, etag: null };
  }

  const env = options?.env ?? process.env;
  if (downloadsBucket) {
    const object = await downloadsBucket.head(bucketKey(slug, env));
    return { exists: Boolean(object?.size), contentLength: object?.size || null, etag: null };
  }
  const mode = resolveStorageMode(env);

  if (mode === "local") {
    const dir = resolveLocalDownloadsDir(options?.cwd, env);
    const filePath = resolveSafeLocalHtmlPath(slug, dir);
    if (!filePath) {
      return { exists: false, contentLength: null, etag: null };
    }
    const stat = statSync(/*turbopackIgnore: true*/ filePath);
    return { exists: true, contentLength: stat.size, etag: null };
  }

  const r2Config = resolveR2ConfigFromEnv(env);
  if (!r2Config) {
    throw new DownloadsStorageConfigError(
      "Private R2 download storage is not configured.",
    );
  }

  const head = await createR2Client(r2Config, options?.fetchImpl).headObject(slug);
  return {
    exists: head.exists,
    contentLength: head.contentLength,
    etag: head.etag,
  };
}

export async function resolveTemplateDownloadResponse(
  slug: string,
  options?: {
    env?: DownloadsEnv;
    fetchImpl?: typeof fetch;
    now?: Date;
    cwd?: string;
  },
): Promise<
  | { kind: "redirect"; url: string }
  | { kind: "stream"; stream: ReadableStream<Uint8Array>; contentLength: number }
  | { kind: "not_found" }
> {
  if (!DOWNLOAD_SLUG_RE.test(slug)) {
    return { kind: "not_found" };
  }

  const env = options?.env ?? process.env;
  if (downloadsBucket) {
    const object = await downloadsBucket.get(bucketKey(slug, env));
    return object?.size ? { kind: "stream", stream: object.body, contentLength: object.size } : { kind: "not_found" };
  }
  const mode = resolveStorageMode(env);

  if (mode === "local") {
    const dir = resolveLocalDownloadsDir(options?.cwd, env);
    const filePath = resolveSafeLocalHtmlPath(slug, dir);
    if (!filePath) {
      return { kind: "not_found" };
    }
    const stat = statSync(/*turbopackIgnore: true*/ filePath);
    const stream = Readable.toWeb(
      createReadStream(/*turbopackIgnore: true*/ filePath),
    ) as ReadableStream<Uint8Array>;
    return { kind: "stream", stream, contentLength: stat.size };
  }

  const r2Config = resolveR2ConfigFromEnv(env);
  if (!r2Config) {
    throw new DownloadsStorageConfigError(
      "Private R2 download storage is not configured.",
    );
  }

  const client = createR2Client(r2Config, options?.fetchImpl);
  const head = await client.headObject(slug);
  if (!head.exists) {
    return { kind: "not_found" };
  }
  return { kind: "redirect", url: client.presignGetUrl(slug, options?.now) };
}
