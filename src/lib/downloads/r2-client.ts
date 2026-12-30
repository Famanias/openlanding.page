import { createHash, createHmac } from "node:crypto";

export const DOWNLOAD_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHA256_HEX_RE = /^[a-f0-9]{64}$/;
const EMPTY_PAYLOAD_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const REGION = "auto";
const SERVICE = "s3";
const MAX_ATTEMPTS = 3;
const HEAD_TIMEOUT_MS = 10_000;
const IO_TIMEOUT_MS = 120_000;

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  endpoint?: string;
  keyPrefix?: string;
  presignTtlSeconds?: number;
}

export interface R2HeadResult {
  exists: boolean;
  contentLength: number | null;
  contentType: string | null;
  etag: string | null;
  sha256: string | null;
}

export interface R2GetResult {
  text: string;
  etag: string | null;
  sha256: string | null;
}

export interface R2PutResult {
  etag: string | null;
}

export interface R2Client {
  headObject(slug: string, signal?: AbortSignal): Promise<R2HeadResult>;
  getObject?(slug: string, signal?: AbortSignal): Promise<R2GetResult | null>;
  getObjectText(slug: string, signal?: AbortSignal): Promise<string | null>;
  putObjectHtml(
    slug: string,
    body: Buffer | string,
    sha256Hex: string,
    signal?: AbortSignal,
    options?: { ifMatch?: string },
  ): Promise<R2PutResult | void>;
  presignGetUrl(slug: string, now?: Date): string;
}

export function encodeRfc3986(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function assertValidSlug(slug: string): void {
  if (!DOWNLOAD_SLUG_PATTERN.test(slug)) {
    throw new Error(`Invalid template download slug: ${slug}`);
  }
}

export function buildObjectKey(slug: string, prefix = "downloads"): string {
  assertValidSlug(slug);
  const cleanPrefix = prefix.trim().replace(/^\/+|\/+$/g, "");
  return cleanPrefix ? `${cleanPrefix}/${slug}.html` : `${slug}.html`;
}

function resolveObjectUrl(config: R2Config, slug: string): {
  url: URL;
  canonicalUri: string;
} {
  const bucket = config.bucket.trim().replace(/^\/+|\/+$/g, "");
  if (!bucket || bucket.includes("/") || bucket.includes("..")) {
    throw new Error("Invalid R2 bucket name.");
  }
  const baseEndpoint = (
    config.endpoint?.trim() ||
    `https://${config.accountId.trim()}.r2.cloudflarestorage.com`
  ).replace(/\/+$/, "");

  const objectKey = buildObjectKey(slug, config.keyPrefix ?? "downloads");
  const url = new URL(`${baseEndpoint}/${bucket}/${objectKey}`);
  const canonicalUri = url.pathname
    .split("/")
    .map((segment) => (segment ? encodeRfc3986(decodeURIComponent(segment)) : ""))
    .join("/");
  return { url, canonicalUri: canonicalUri.startsWith("/") ? canonicalUri : `/${canonicalUri}` };
}

function formatAmzTimestamps(now: Date): { amzDate: string; dateStamp: string } {
  const iso = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  return { amzDate: iso, dateStamp: iso.slice(0, 8) };
}

function sha256Hex(input: string): string {
  return createHash("sha256").update(input).digest("hex");
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

function deriveSigningKey(secretAccessKey: string, dateStamp: string): Buffer {
  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, REGION);
  const kService = hmacSha256(kRegion, SERVICE);
  return hmacSha256(kService, "aws4_request");
}

function clampTtl(raw: number | undefined): number {
  if (typeof raw !== "number" || !Number.isFinite(raw)) return 60;
  return Math.min(300, Math.max(15, Math.round(raw)));
}

export function presignGetObjectUrl(
  config: R2Config,
  slug: string,
  options?: { now?: Date; expiresSeconds?: number },
): string {
  const { url, canonicalUri } = resolveObjectUrl(config, slug);
  const { amzDate, dateStamp } = formatAmzTimestamps(options?.now ?? new Date());
  const expires = clampTtl(options?.expiresSeconds ?? config.presignTtlSeconds);
  const credentialScope = `${dateStamp}/${REGION}/${SERVICE}/aws4_request`;

  const queryPairs: Array<[string, string]> = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${config.accessKeyId}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(expires)],
    ["X-Amz-SignedHeaders", "host"],
    ["response-cache-control", "private, no-store"],
    ["response-content-disposition", `attachment; filename="${slug}.html"`],
    ["response-content-type", "text/html; charset=utf-8"],
  ];

  const canonicalQuery = queryPairs
    .map(([k, v]) => [encodeRfc3986(k), encodeRfc3986(v)] as const)
    .sort(([aKey, aVal], [bKey, bVal]) =>
      aKey < bKey ? -1 : aKey > bKey ? 1 : aVal < bVal ? -1 : aVal > bVal ? 1 : 0,
    )
    .map(([k, v]) => `${k}=${v}`)
    .join("&");

  const canonicalRequest = [
    "GET",
    canonicalUri,
    canonicalQuery,
    `host:${url.host}\n`,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const signature = hmacSha256(
    deriveSigningKey(config.secretAccessKey, dateStamp),
    stringToSign,
  ).toString("hex");

  return `${url.origin}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

function buildSignedHeaders(params: {
  config: R2Config;
  method: "HEAD" | "GET" | "PUT";
  host: string;
  canonicalUri: string;
  payloadHash: string;
  extraHeaders?: Record<string, string>;
  now?: Date;
}): Record<string, string> {
  const { amzDate, dateStamp } = formatAmzTimestamps(params.now ?? new Date());
  const credentialScope = `${dateStamp}/${REGION}/${SERVICE}/aws4_request`;

  const requestHeaders: Record<string, string> = {
    "x-amz-content-sha256": params.payloadHash,
    "x-amz-date": amzDate,
  };
  for (const [key, value] of Object.entries(params.extraHeaders ?? {})) {
    requestHeaders[key.toLowerCase()] = value.trim();
  }

  // Sign host plus every x-amz-* header in strict lexicographical order.
  const headersToSign: Array<[string, string]> = [["host", params.host]];
  for (const [key, value] of Object.entries(requestHeaders)) {
    if (key.startsWith("x-amz-")) {
      headersToSign.push([key, value]);
    }
  }
  headersToSign.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));

  const canonicalHeaders = headersToSign.map(([k, v]) => `${k}:${v}\n`).join("");
  const signedHeaders = headersToSign.map(([k]) => k).join(";");

  const canonicalRequest = [
    params.method,
    params.canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    params.payloadHash,
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const signature = hmacSha256(
    deriveSigningKey(params.config.secretAccessKey, dateStamp),
    stringToSign,
  ).toString("hex");

  return {
    ...requestHeaders,
    authorization: `AWS4-HMAC-SHA256 Credential=${params.config.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status <= 599);
}

function combineSignal(signal: AbortSignal | undefined, timeoutMs: number): AbortSignal {
  const timeout = AbortSignal.timeout(timeoutMs);
  return signal ? AbortSignal.any([signal, timeout]) : timeout;
}

async function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) throw signal.reason ?? new Error("Aborted");
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason ?? new Error("Aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

async function fetchWithRetry(
  fetchImpl: typeof fetch,
  method: "HEAD" | "GET" | "PUT",
  url: string,
  buildInit: () => RequestInit,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<{ response: Response; hadAmbiguousAttempt: boolean }> {
  let lastError: unknown;
  let hadAmbiguousAttempt = false;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetchImpl(url, {
        ...buildInit(),
        signal: combineSignal(signal, timeoutMs),
      });
      if (!isRetryableStatus(response.status) || attempt === MAX_ATTEMPTS) {
        return { response, hadAmbiguousAttempt };
      }
      hadAmbiguousAttempt = true;
      // Drain body on retryable failure so sockets can be reused cleanly.
      await response.body?.cancel().catch(() => {});
    } catch (err) {
      if (signal?.aborted) throw err;
      lastError = err;
      hadAmbiguousAttempt = true;
      if (attempt === MAX_ATTEMPTS) {
        throw new Error(`R2 ${method} request failed after ${MAX_ATTEMPTS} attempts.`);
      }
    }
    await sleep(50 * 2 ** (attempt - 1), signal);
  }
  throw lastError instanceof Error
    ? new Error(`R2 ${method} request failed.`)
    : new Error(`R2 ${method} request failed.`);
}

export function createR2Client(config: R2Config, fetchImpl: typeof fetch = fetch): R2Client {
  const client: R2Client = {
    async headObject(slug: string, signal?: AbortSignal): Promise<R2HeadResult> {
      const { url, canonicalUri } = resolveObjectUrl(config, slug);
      const { response } = await fetchWithRetry(
        fetchImpl,
        "HEAD",
        url.toString(),
        () => ({
          method: "HEAD",
          headers: {
            ...buildSignedHeaders({
              config,
              method: "HEAD",
              host: url.host,
              canonicalUri,
              payloadHash: EMPTY_PAYLOAD_SHA256,
            }),
            // Request uncompressed metadata so Cloudflare R2 returns Content-Length on text/html.
            "accept-encoding": "identity",
          },
        }),
        HEAD_TIMEOUT_MS,
        signal,
      );

      if (response.status === 404) {
        return { exists: false, contentLength: null, contentType: null, etag: null, sha256: null };
      }
      if (!response.ok) {
        throw new Error(`R2 HEAD failed for "${slug}" with status ${response.status}.`);
      }

      const rawLength = response.headers.get("content-length");
      const parsedLength = rawLength !== null ? Number(rawLength) : NaN;
      return {
        exists: true,
        contentLength: Number.isFinite(parsedLength) ? parsedLength : null,
        contentType: response.headers.get("content-type"),
        etag: response.headers.get("etag"),
        sha256: response.headers.get("x-amz-meta-sha256"),
      };
    },

    async getObject(slug: string, signal?: AbortSignal): Promise<R2GetResult | null> {
      const { url, canonicalUri } = resolveObjectUrl(config, slug);
      const { response } = await fetchWithRetry(
        fetchImpl,
        "GET",
        url.toString(),
        () => ({
          method: "GET",
          headers: buildSignedHeaders({
            config,
            method: "GET",
            host: url.host,
            canonicalUri,
            payloadHash: EMPTY_PAYLOAD_SHA256,
          }),
        }),
        IO_TIMEOUT_MS,
        signal,
      );

      if (response.status === 404) return null;
      if (!response.ok) {
        throw new Error(`R2 GET failed for "${slug}" with status ${response.status}.`);
      }
      const etag = response.headers.get("etag");
      const sha256 = response.headers.get("x-amz-meta-sha256");
      const text = await response.text();
      return { text, etag, sha256 };
    },

    async getObjectText(slug: string, signal?: AbortSignal): Promise<string | null> {
      const obj = await client.getObject!(slug, signal);
      return obj ? obj.text : null;
    },

    async putObjectHtml(
      slug: string,
      body: Buffer | string,
      sha256HexInput: string,
      signal?: AbortSignal,
      options?: { ifMatch?: string },
    ): Promise<R2PutResult> {
      const normalizedSha = sha256HexInput.trim().toLowerCase();
      if (!SHA256_HEX_RE.test(normalizedSha)) {
        throw new Error(`Invalid sha256 digest for "${slug}".`);
      }
      const { url, canonicalUri } = resolveObjectUrl(config, slug);
      const payload: BodyInit =
        typeof body === "string" ? body : new Uint8Array(body);
      const ifMatch = options?.ifMatch?.trim();

      const { response, hadAmbiguousAttempt } = await fetchWithRetry(
        fetchImpl,
        "PUT",
        url.toString(),
        () => ({
          method: "PUT",
          headers: buildSignedHeaders({
            config,
            method: "PUT",
            host: url.host,
            canonicalUri,
            payloadHash: normalizedSha,
            extraHeaders: {
              "content-type": "text/html; charset=utf-8",
              "content-disposition": `attachment; filename="${slug}.html"`,
              "cache-control": "private, no-store",
              "x-amz-meta-sha256": normalizedSha,
              "x-amz-meta-slug": slug,
              "x-amz-meta-watermarked": "true",
              ...(ifMatch ? { "if-match": ifMatch } : {}),
            },
          }),
          body: payload,
        }),
        IO_TIMEOUT_MS,
        signal,
      );

      if (response.status === 412) {
        if (ifMatch && hadAmbiguousAttempt) {
          try {
            const head = await client.headObject(slug, signal);
            if (head.exists && head.sha256?.toLowerCase() === normalizedSha) {
              return { etag: head.etag };
            }
          } catch {
            // Preserve the precondition conflict when reconciliation cannot verify the commit.
          }
        }
        throw new Error(
          `R2 PUT precondition failed (412) for "${slug}": remote object changed concurrently.`,
        );
      }
      if (!response.ok) {
        throw new Error(`R2 PUT failed for "${slug}" with status ${response.status}.`);
      }
      return { etag: response.headers.get("etag") };
    },

    presignGetUrl(slug: string, now?: Date): string {
      return presignGetObjectUrl(config, slug, { now });
    },
  };
  return client;
}
