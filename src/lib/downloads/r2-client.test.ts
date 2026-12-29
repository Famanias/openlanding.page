import { createHash, createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  buildObjectKey,
  createR2Client,
  encodeRfc3986,
  presignGetObjectUrl,
  type R2Config,
} from "./r2-client";

const TEST_CONFIG: R2Config = {
  accountId: "acct1234567890",
  accessKeyId: "AKIAEXAMPLEKEYID",
  secretAccessKey: "super-secret-r2-signing-key-value",
  bucket: "openlanding-downloads-private",
};

function computeExpectedPresignSignature(params: {
  secretAccessKey: string;
  dateStamp: string;
  amzDate: string;
  host: string;
  canonicalUri: string;
  canonicalQuery: string;
}): string {
  const canonicalRequest = [
    "GET",
    params.canonicalUri,
    params.canonicalQuery,
    `host:${params.host}\n`,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const scope = `${params.dateStamp}/auto/s3/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    params.amzDate,
    scope,
    createHash("sha256").update(canonicalRequest).digest("hex"),
  ].join("\n");

  const hmac = (key: Buffer | string, data: string) =>
    createHmac("sha256", key).update(data).digest();

  const kDate = hmac(`AWS4${params.secretAccessKey}`, params.dateStamp);
  const kRegion = hmac(kDate, "auto");
  const kService = hmac(kRegion, "s3");
  const kSigning = hmac(kService, "aws4_request");
  return createHmac("sha256", kSigning).update(stringToSign).digest("hex");
}

describe("r2-client", () => {
  it("encodes RFC 3986 characters including ! ' ( ) * spaces quotes and semicolons", () => {
    expect(encodeRfc3986("!'()*")).toBe("%21%27%28%29%2A");
    expect(encodeRfc3986('attachment; filename="calder.html"')).toBe(
      "attachment%3B%20filename%3D%22calder.html%22",
    );
    expect(encodeRfc3986("abc-123_456.789~")).toBe("abc-123_456.789~");
  });

  it("builds object keys with default or custom prefix and rejects invalid slugs", () => {
    expect(buildObjectKey("calder")).toBe("downloads/calder.html");
    expect(buildObjectKey("alpine-reel", "/custom/prefix/")).toBe(
      "custom/prefix/alpine-reel.html",
    );
    expect(buildObjectKey("calder", "")).toBe("calder.html");
    expect(() => buildObjectKey("../etc")).toThrow();
    expect(() => buildObjectKey("calder.html")).toThrow();
    expect(() => buildObjectKey("Calder")).toThrow();
    expect(() => buildObjectKey("-bad")).toThrow();
  });

  it("generates deterministic SigV4 presigned GET URL matching AWS SigV4 vector", () => {
    const now = new Date("2026-12-20T00:00:00Z");
    const signedUrl = presignGetObjectUrl(TEST_CONFIG, "calder", { now });
    const parsed = new URL(signedUrl);

    expect(parsed.origin).toBe("https://acct1234567890.r2.cloudflarestorage.com");
    expect(parsed.pathname).toBe("/openlanding-downloads-private/downloads/calder.html");
    expect(parsed.searchParams.get("X-Amz-Algorithm")).toBe("AWS4-HMAC-SHA256");
    expect(parsed.searchParams.get("X-Amz-Credential")).toBe(
      "AKIAEXAMPLEKEYID/20261220/auto/s3/aws4_request",
    );
    expect(parsed.searchParams.get("X-Amz-Date")).toBe("20261220T000000Z");
    expect(parsed.searchParams.get("X-Amz-Expires")).toBe("60");
    expect(parsed.searchParams.get("X-Amz-SignedHeaders")).toBe("host");
    expect(parsed.searchParams.get("response-cache-control")).toBe("private, no-store");
    expect(parsed.searchParams.get("response-content-disposition")).toBe(
      'attachment; filename="calder.html"',
    );
    expect(parsed.searchParams.get("response-content-type")).toBe(
      "text/html; charset=utf-8",
    );

    const signature = parsed.searchParams.get("X-Amz-Signature");
    expect(signature).toMatch(/^[a-f0-9]{64}$/);

    const canonicalQuery = [
      ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
      ["X-Amz-Credential", "AKIAEXAMPLEKEYID/20261220/auto/s3/aws4_request"],
      ["X-Amz-Date", "20261220T000000Z"],
      ["X-Amz-Expires", "60"],
      ["X-Amz-SignedHeaders", "host"],
      ["response-cache-control", "private, no-store"],
      ["response-content-disposition", 'attachment; filename="calder.html"'],
      ["response-content-type", "text/html; charset=utf-8"],
    ]
      .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
      .sort()
      .join("&");

    const expectedSig = computeExpectedPresignSignature({
      secretAccessKey: TEST_CONFIG.secretAccessKey,
      dateStamp: "20261220",
      amzDate: "20261220T000000Z",
      host: "acct1234567890.r2.cloudflarestorage.com",
      canonicalUri: "/openlanding-downloads-private/downloads/calder.html",
      canonicalQuery,
    });
    expect(signature).toBe(expectedSig);
  });

  it("clamps presigned TTL to 15..300 seconds and rejects invalid slugs", () => {
    const now = new Date("2026-12-20T00:00:00Z");
    const low = new URL(
      presignGetObjectUrl(TEST_CONFIG, "calder", { now, expiresSeconds: 5 }),
    );
    const high = new URL(
      presignGetObjectUrl(TEST_CONFIG, "calder", { now, expiresSeconds: 999 }),
    );
    expect(low.searchParams.get("X-Amz-Expires")).toBe("15");
    expect(high.searchParams.get("X-Amz-Expires")).toBe("300");

    expect(() => presignGetObjectUrl(TEST_CONFIG, "../etc", { now })).toThrow();
    expect(() => presignGetObjectUrl(TEST_CONFIG, "calder.html", { now })).toThrow();
  });

  it("headObject returns metadata on 200, exists:false on 404, and sanitized error on 403/500", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(null, {
          status: 200,
          headers: {
            "content-length": "4210",
            "content-type": "text/html; charset=utf-8",
            etag: '"abc123"',
            "x-amz-meta-sha256": "a".repeat(64),
          },
        }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(
        new Response("AccessDenied for super-secret-r2-signing-key-value", {
          status: 403,
        }),
      );

    const client = createR2Client(TEST_CONFIG, fetchMock);

    const ok = await client.headObject("calder");
    expect(ok).toEqual({
      exists: true,
      contentLength: 4210,
      contentType: "text/html; charset=utf-8",
      etag: '"abc123"',
      sha256: "a".repeat(64),
    });

    const missing = await client.headObject("calder");
    expect(missing).toEqual({
      exists: false,
      contentLength: null,
      contentType: null,
      etag: null,
      sha256: null,
    });

    await expect(client.headObject("calder")).rejects.toThrow(/R2 HEAD failed.*403/);
    try {
      await createR2Client(
        TEST_CONFIG,
        vi.fn<typeof fetch>().mockResolvedValue(new Response(TEST_CONFIG.secretAccessKey, { status: 403 })),
      ).headObject("calder");
    } catch (err) {
      expect(String(err)).not.toContain(TEST_CONFIG.secretAccessKey);
      expect(String(err)).not.toContain(TEST_CONFIG.accessKeyId);
    }
  });

  it("putObjectHtml signs host and all x-amz-* headers lexicographically and retries transient 503/429", async () => {
    const capturedHeaders: Headers[] = [];
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      capturedHeaders.push(new Headers(init?.headers));
      if (capturedHeaders.length === 1) {
        return new Response("throttled", { status: 429 });
      }
      if (capturedHeaders.length === 2) {
        return new Response("unavailable", { status: 503 });
      }
      return new Response(null, { status: 200 });
    });

    const body = "<!doctype html><html><body><h1>Calder</h1></body></html>";
    const sha = createHash("sha256").update(body).digest("hex");
    const client = createR2Client(TEST_CONFIG, fetchMock);

    await client.putObjectHtml("calder", body, sha);

    expect(fetchMock).toHaveBeenCalledTimes(3);
    const headers = capturedHeaders[0];
    expect(headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(headers.get("content-disposition")).toBe('attachment; filename="calder.html"');
    expect(headers.get("cache-control")).toBe("private, no-store");
    expect(headers.get("x-amz-content-sha256")).toBe(sha);
    expect(headers.get("x-amz-meta-sha256")).toBe(sha);
    expect(headers.get("x-amz-meta-slug")).toBe("calder");
    expect(headers.get("x-amz-meta-watermarked")).toBe("true");

    const auth = headers.get("authorization") ?? "";
    expect(auth).toContain(
      "SignedHeaders=host;x-amz-content-sha256;x-amz-date;x-amz-meta-sha256;x-amz-meta-slug;x-amz-meta-watermarked",
    );
    expect(auth).toMatch(/Signature=[a-f0-9]{64}$/);
  });

  it("sends If-Match on conditional putObjectHtml and throws precondition error on 412", async () => {
    let sentIfMatch: string | null = null;
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      sentIfMatch = new Headers(init?.headers).get("if-match");
      return new Response("PreconditionFailed", { status: 412 });
    });

    const body = "<!doctype html><html><body><h1>Calder</h1></body></html>";
    const sha = createHash("sha256").update(body).digest("hex");
    const client = createR2Client(TEST_CONFIG, fetchMock);

    await expect(
      client.putObjectHtml("calder", body, sha, undefined, { ifMatch: '"etag-1"' }),
    ).rejects.toThrow(/412/);
    expect(sentIfMatch).toBe('"etag-1"');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("reconciles ambiguous conditional putObjectHtml retries on 412 when remote SHA-256 matches, and preserves conflicts otherwise", async () => {
    const body = "<!doctype html><html><body><h1>Calder</h1></body></html>";
    const sha = createHash("sha256").update(body).digest("hex");

    // Attempt 1 throws after committing -> Attempt 2 receives 412 -> HEAD confirms matching sha256.
    const matchedFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("socket hang up"))
      .mockResolvedValueOnce(new Response("PreconditionFailed", { status: 412 }))
      .mockResolvedValueOnce(
        new Response(null, {
          status: 200,
          headers: { etag: '"etag-committed"', "x-amz-meta-sha256": sha },
        }),
      );
    const matchedClient = createR2Client(TEST_CONFIG, matchedFetch);
    const res = await matchedClient.putObjectHtml("calder", body, sha, undefined, { ifMatch: '"etag-1"' });
    expect(res).toEqual({ etag: '"etag-committed"' });
    expect(matchedFetch).toHaveBeenCalledTimes(3);

    // Attempt 1 returns 503 -> Attempt 2 receives 412 -> HEAD returns a different sha256 -> conflict preserved.
    const conflictFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("unavailable", { status: 503 }))
      .mockResolvedValueOnce(new Response("PreconditionFailed", { status: 412 }))
      .mockResolvedValueOnce(
        new Response(null, {
          status: 200,
          headers: { etag: '"etag-other"', "x-amz-meta-sha256": "f".repeat(64) },
        }),
      );
    const conflictClient = createR2Client(TEST_CONFIG, conflictFetch);
    await expect(
      conflictClient.putObjectHtml("calder", body, sha, undefined, { ifMatch: '"etag-1"' }),
    ).rejects.toThrow(/412/);
  });

  it("getObject returns body, etag, and sha256 atomically from the same GET response", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response("<h1>Auven</h1>", {
          status: 200,
          headers: { etag: '"etag-a"', "x-amz-meta-sha256": "a".repeat(64) },
        }),
      )
      .mockResolvedValueOnce(new Response("Not found", { status: 404 }));

    const client = createR2Client(TEST_CONFIG, fetchMock);
    expect(await client.getObject!("auven")).toEqual({
      text: "<h1>Auven</h1>",
      etag: '"etag-a"',
      sha256: "a".repeat(64),
    });
    expect(await client.getObject!("auven")).toBeNull();
  });

  it("getObjectText returns text on 200, null on 404, and throws on 500 after retries", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("<h1>Auven</h1>", { status: 200 }))
      .mockResolvedValueOnce(new Response("Not found", { status: 404 }))
      .mockResolvedValue(new Response("Boom", { status: 500 }));

    const client = createR2Client(TEST_CONFIG, fetchMock);
    expect(await client.getObjectText("auven")).toBe("<h1>Auven</h1>");
    expect(await client.getObjectText("auven")).toBeNull();
    await expect(client.getObjectText("auven")).rejects.toThrow(/R2 GET failed.*500/);
  });
});
