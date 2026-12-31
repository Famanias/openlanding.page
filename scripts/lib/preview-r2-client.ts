import { createHash, createHmac } from "node:crypto";
import { buildPreviewObjectKey } from "../../src/app/(index)/data/preview-videos";

const SHA256_RE = /^[a-f0-9]{64}$/;
const EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const DEFAULT_BUCKET = "openlanding-previews";
const PRIVATE_BUCKETS = new Set(["openlanding-downloads-private", "openlanding-community-private"]);
const MAX_ATTEMPTS = 3;

export interface PreviewsR2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  sessionToken?: string;
  endpoint?: string;
}

export interface PreviewsR2HeadResult {
  exists: boolean;
  sha256: string | null;
  etag: string | null;
  contentLength: number | null;
  contentType: string | null;
}

export interface PreviewsR2Client {
  headVideo(slug: string, sha256Hex: string, signal?: AbortSignal): Promise<PreviewsR2HeadResult>;
  putVideo(slug: string, body: Buffer, sha256Hex: string, signal?: AbortSignal): Promise<{ etag: string | null }>;
}

export function resolvePreviewsR2Config(
  env: Readonly<Record<string, string | undefined>> = process.env,
): PreviewsR2Config | null {
  const bucket = (env.R2_PREVIEWS_BUCKET?.trim() || DEFAULT_BUCKET).replace(/^\/+|\/+$/g, "");
  if (PRIVATE_BUCKETS.has(bucket)) {
    throw new Error(`Refusing to target private R2 bucket "${bucket}" from preview video uploader.`);
  }
  const accountId = env.R2_PREVIEWS_ACCOUNT_ID?.trim() || env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = env.R2_PREVIEWS_ACCESS_KEY_ID?.trim();
  const secretAccessKey = env.R2_PREVIEWS_SECRET_ACCESS_KEY?.trim();
  if (!accountId || !accessKeyId || !secretAccessKey) return null;
  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    sessionToken: env.R2_PREVIEWS_SESSION_TOKEN?.trim() || undefined,
    endpoint: env.R2_PREVIEWS_ENDPOINT?.trim() || undefined,
  };
}

function hmac(key: Buffer | string, data: string): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

function signHeaders(
  config: PreviewsR2Config,
  method: "HEAD" | "PUT",
  url: URL,
  payloadHash: string,
  extra: Record<string, string> = {},
): Record<string, string> {
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const headers: Record<string, string> = {
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
    ...(config.sessionToken ? { "x-amz-security-token": config.sessionToken } : {}),
  };
  for (const [k, v] of Object.entries(extra)) headers[k.toLowerCase()] = v.trim();

  const toSign: Array<[string, string]> = [["host", url.host]];
  for (const [k, v] of Object.entries(headers)) {
    if (k.startsWith("x-amz-")) toSign.push([k, v]);
  }
  toSign.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  const canonicalHeaders = toSign.map(([k, v]) => `${k}:${v}\n`).join("");
  const signedHeaders = toSign.map(([k]) => k).join(";");
  const canonicalReq = [method, url.pathname, "", canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const reqHash = createHash("sha256").update(canonicalReq).digest("hex");
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, reqHash].join("\n");
  const signingKey = hmac(hmac(hmac(hmac(`AWS4${config.secretAccessKey}`, dateStamp), "auto"), "s3"), "aws4_request");
  const signature = hmac(signingKey, stringToSign).toString("hex");
  return {
    ...headers,
    authorization: `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}

async function fetchRetry(
  fetchImpl: typeof fetch,
  url: string,
  buildInit: () => RequestInit,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<Response> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const timeout = AbortSignal.timeout(timeoutMs);
      const res = await fetchImpl(url, { ...buildInit(), signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
      if ((res.status !== 429 && res.status < 500) || attempt === MAX_ATTEMPTS) return res;
      await res.body?.cancel().catch(() => {});
    } catch (err) {
      if (signal?.aborted || attempt === MAX_ATTEMPTS) throw err;
    }
    await new Promise((r) => setTimeout(r, 50 * 2 ** (attempt - 1)));
  }
  throw new Error("R2 preview request failed after retries.");
}

export function createPreviewsR2Client(
  config: PreviewsR2Config,
  fetchImpl: typeof fetch = fetch,
): PreviewsR2Client {
  if (PRIVATE_BUCKETS.has(config.bucket)) {
    throw new Error(`Refusing to target private R2 bucket "${config.bucket}".`);
  }
  const base = (config.endpoint?.trim() || `https://${config.accountId.trim()}.r2.cloudflarestorage.com`).replace(/\/+$/, "");
  if (new URL(base).protocol !== "https:") throw new Error("R2_PREVIEWS_ENDPOINT must use https.");
  const objectUrl = (slug: string, sha256Hex: string) =>
    new URL(`${base}/${config.bucket}/${buildPreviewObjectKey(slug, sha256Hex.slice(0, 8))}`);

  return {
    async headVideo(slug, sha256Hex, signal) {
      const url = objectUrl(slug, sha256Hex);
      const res = await fetchRetry(
        fetchImpl,
        url.toString(),
        () => ({ method: "HEAD", headers: signHeaders(config, "HEAD", url, EMPTY_SHA256) }),
        10_000,
        signal,
      );
      if (res.status === 404) {
        return { exists: false, sha256: null, etag: null, contentLength: null, contentType: null };
      }
      if (!res.ok) throw new Error(`R2 HEAD failed for "${slug}" (${res.status}).`);
      const len = Number(res.headers.get("content-length"));
      return {
        exists: true,
        sha256: res.headers.get("x-amz-meta-sha256"),
        etag: res.headers.get("etag"),
        contentLength: Number.isFinite(len) ? len : null,
        contentType: res.headers.get("content-type"),
      };
    },

    async putVideo(slug, body, sha256Hex, signal) {
      const sha = sha256Hex.trim().toLowerCase();
      if (!SHA256_RE.test(sha)) throw new Error(`Invalid sha256 digest for "${slug}".`);
      const url = objectUrl(slug, sha);
      const res = await fetchRetry(
        fetchImpl,
        url.toString(),
        () => ({
          method: "PUT",
          headers: signHeaders(config, "PUT", url, sha, {
            "content-type": "video/mp4",
            "cache-control": "public, max-age=31536000, immutable",
            "x-amz-meta-sha256": sha,
            "x-amz-meta-slug": slug,
          }),
          body: new Uint8Array(body),
        }),
        120_000,
        signal,
      );
      if (!res.ok) throw new Error(`R2 PUT failed for "${slug}" (${res.status}).`);
      return { etag: res.headers.get("etag") };
    },
  };
}
