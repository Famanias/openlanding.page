import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildPreviewObjectKey,
  createPreviewsR2Client,
  resolvePreviewsR2Config,
  type PreviewsR2Client,
} from "./lib/preview-r2-client";
import {
  isValidMp4Buffer,
  renderPreviewVideosModule,
  syncPreviewVideos,
  verifyPreviewVideosCdn,
} from "./sync-preview-videos";

function makeValidMp4(tag = "v1"): Buffer {
  const buf = Buffer.alloc(2048, 0);
  buf.write("ftyp", 4, "ascii");
  buf.write("isom", 8, "ascii");
  buf.write("moov", 64, "ascii");
  buf.write(tag, 128, "utf8");
  return buf;
}

const tempDirs: string[] = [];

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("preview-r2-client", () => {
  it("requires dedicated R2_PREVIEWS_* credentials with zero fallback to private-bucket env vars and guards private buckets", () => {
    expect(
      resolvePreviewsR2Config({
        R2_ACCOUNT_ID: "acct123",
        R2_BUCKET: "openlanding-downloads-private",
        R2_ACCESS_KEY_ID: "private-key",
        R2_SECRET_ACCESS_KEY: "private-secret",
      }),
    ).toBeNull();

    expect(
      resolvePreviewsR2Config({
        R2_ACCOUNT_ID: "acct123",
        R2_BUCKET: "openlanding-downloads-private",
        R2_PREVIEWS_ACCESS_KEY_ID: "pub-key",
        R2_PREVIEWS_SECRET_ACCESS_KEY: "pub-secret",
        R2_PREVIEWS_SESSION_TOKEN: "temp-token",
      }),
    ).toEqual({
      accountId: "acct123",
      bucket: "openlanding-previews",
      accessKeyId: "pub-key",
      secretAccessKey: "pub-secret",
      sessionToken: "temp-token",
      endpoint: undefined,
    });

    expect(() =>
      resolvePreviewsR2Config({
        R2_PREVIEWS_ACCOUNT_ID: "acct123",
        R2_PREVIEWS_BUCKET: "openlanding-downloads-private",
        R2_PREVIEWS_ACCESS_KEY_ID: "pub-key",
        R2_PREVIEWS_SECRET_ACCESS_KEY: "pub-secret",
      }),
    ).toThrow(/private/i);

    expect(() =>
      resolvePreviewsR2Config({
        R2_PREVIEWS_ACCOUNT_ID: "acct123",
        R2_PREVIEWS_BUCKET: "openlanding-community-private",
        R2_PREVIEWS_ACCESS_KEY_ID: "pub-key",
        R2_PREVIEWS_SECRET_ACCESS_KEY: "pub-secret",
      }),
    ).toThrow(/private/i);
  });

  it("builds valid preview object keys and rejects traversal or uppercase slugs", () => {
    expect(buildPreviewObjectKey("kivver")).toBe("videos/kivver.mp4");
    expect(buildPreviewObjectKey("alpine-reel")).toBe("videos/alpine-reel.mp4");
    expect(() => buildPreviewObjectKey("../bad")).toThrow(/slug/i);
    expect(() => buildPreviewObjectKey("UpperCase")).toThrow(/slug/i);
  });

  it("signs x-amz-security-token on both HEAD and PUT, sends immutable video headers, and retries 503 up to 3 attempts", async () => {
    const calls: Array<{ url: string; method: string; headers: Record<string, string> }> = [];
    let putAttempts = 0;

    const mockFetch: typeof fetch = vi.fn(async (input, init) => {
      const method = init?.method ?? "GET";
      const headers = Object.fromEntries(
        Object.entries((init?.headers ?? {}) as Record<string, string>).map(([k, v]) => [
          k.toLowerCase(),
          v,
        ]),
      );
      calls.push({ url: String(input), method, headers });

      if (method === "HEAD") {
        return new Response(null, {
          status: 200,
          headers: {
            "x-amz-meta-sha256": "a".repeat(64),
            "content-length": "4096",
            "content-type": "video/mp4",
            etag: '"e1"',
          },
        });
      }

      putAttempts += 1;
      if (putAttempts < 3) {
        return new Response("busy", { status: 503 });
      }
      return new Response(null, { status: 200, headers: { etag: '"e2"' } });
    });

    const client = createPreviewsR2Client(
      {
        accountId: "acct123",
        bucket: "openlanding-previews",
        accessKeyId: "AKIA_TEST",
        secretAccessKey: "SECRET_TEST",
        sessionToken: "TOK_123",
      },
      mockFetch,
    );

    const head = await client.headVideo("kivver");
    expect(head.exists).toBe(true);
    expect(head.sha256).toBe("a".repeat(64));

    const body = makeValidMp4("retry");
    const sha = createHash("sha256").update(body).digest("hex");
    const put = await client.putVideo("kivver", body, sha);
    expect(put.etag).toBe('"e2"');
    expect(putAttempts).toBe(3);

    const headCall = calls.find((c) => c.method === "HEAD")!;
    expect(headCall.headers["x-amz-security-token"]).toBe("TOK_123");
    expect(headCall.headers.authorization).toContain("x-amz-security-token");

    const putCall = calls.find((c) => c.method === "PUT")!;
    expect(putCall.url).toBe(
      "https://acct123.r2.cloudflarestorage.com/openlanding-previews/videos/kivver.mp4",
    );
    expect(putCall.headers["x-amz-security-token"]).toBe("TOK_123");
    expect(putCall.headers.authorization).toContain("x-amz-security-token");
    expect(putCall.headers["content-type"]).toBe("video/mp4");
    expect(putCall.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    expect(putCall.headers["x-amz-meta-sha256"]).toBe(sha);
    expect(putCall.headers["x-amz-meta-slug"]).toBe("kivver");
  });
});

describe("sync-preview-videos", () => {
  it("validates MP4 buffers strictly (>= 1024 bytes, ftyp at 4..8, contains moov)", () => {
    expect(isValidMp4Buffer(makeValidMp4())).toBe(true);

    const tooSmall = Buffer.alloc(512, 0);
    tooSmall.write("ftyp", 4, "ascii");
    tooSmall.write("moov", 32, "ascii");
    expect(isValidMp4Buffer(tooSmall)).toBe(false);

    const noFtyp = Buffer.alloc(2048, 0);
    noFtyp.write("moov", 64, "ascii");
    expect(isValidMp4Buffer(noFtyp)).toBe(false);

    const noMoov = Buffer.alloc(2048, 0);
    noMoov.write("ftyp", 4, "ascii");
    expect(isValidMp4Buffer(noMoov)).toBe(false);

    const html = Buffer.from("<!doctype html><html><body>" + "x".repeat(2048) + "</body></html>");
    expect(isValidMp4Buffer(html)).toBe(false);
  });

  it("skips unchanged files, uploads changed files, merges sorted manifest, respects dryRun, and blocks manifest write on failure", async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "olp-preview-sync-"));
    tempDirs.push(dir);
    const manifestPath = path.join(dir, "preview-videos.generated.ts");

    const kivverBuf = makeValidMp4("kivver");
    const kivverSha = createHash("sha256").update(kivverBuf).digest("hex");
    const hoickBuf = makeValidMp4("hoick");
    const hoickSha = createHash("sha256").update(hoickBuf).digest("hex");

    writeFileSync(path.join(dir, "kivver.mp4"), kivverBuf);
    writeFileSync(path.join(dir, "hoick.mp4"), hoickBuf);
    writeFileSync(path.join(dir, "broken.mp4"), Buffer.from("not-an-mp4"));
    writeFileSync(manifestPath, renderPreviewVideosModule({ axios: "11111111" }));

    const putVideo = vi.fn(async () => ({ etag: '"ok"' }));
    const client: PreviewsR2Client = {
      headVideo: vi.fn(async (slug) =>
        slug === "kivver"
          ? { exists: true, sha256: kivverSha, etag: '"k"', contentLength: kivverBuf.length, contentType: "video/mp4" }
          : { exists: false, sha256: null, etag: null, contentLength: null, contentType: null },
      ),
      putVideo,
    };

    // Dry run never writes manifest or calls putVideo.
    const dryRes = await syncPreviewVideos({
      fromDir: dir,
      slugs: ["kivver", "hoick"],
      client,
      manifestPath,
      existingManifest: { axios: "11111111" },
      dryRun: true,
    });
    expect(dryRes.skipped).toEqual(["kivver"]);
    expect(dryRes.uploaded).toEqual(["hoick"]);
    expect(dryRes.manifestWritten).toBe(false);
    expect(putVideo).not.toHaveBeenCalled();
    expect(readFileSync(manifestPath, "utf8")).toContain('axios: "11111111"');
    expect(readFileSync(manifestPath, "utf8")).not.toContain("hoick");

    // Partial failure (broken.mp4) must NOT write manifest.
    await expect(
      syncPreviewVideos({
        fromDir: dir,
        slugs: ["kivver", "broken"],
        client,
        manifestPath,
        existingManifest: { axios: "11111111" },
      }),
    ).rejects.toThrow(/broken/i);
    expect(readFileSync(manifestPath, "utf8")).not.toContain("kivver");

    // Full success uploads only changed slug, skips matching SHA, and writes sorted merged manifest.
    const res = await syncPreviewVideos({
      fromDir: dir,
      slugs: ["kivver", "hoick"],
      client,
      manifestPath,
      existingManifest: { axios: "11111111" },
    });
    expect(res.skipped).toEqual(["kivver"]);
    expect(res.uploaded).toEqual(["hoick"]);
    expect(res.manifestWritten).toBe(true);
    expect(putVideo).toHaveBeenCalledTimes(1);
    expect(putVideo).toHaveBeenCalledWith("hoick", hoickBuf, hoickSha);

    const written = readFileSync(manifestPath, "utf8");
    const axiosIdx = written.indexOf("axios");
    const hoickIdx = written.indexOf("hoick");
    const kivverIdx = written.indexOf("kivver");
    expect(axiosIdx).toBeGreaterThan(-1);
    expect(hoickIdx).toBeGreaterThan(axiosIdx);
    expect(kivverIdx).toBeGreaterThan(hoickIdx);
    expect(written).toContain(`hoick: "${hoickSha.slice(0, 8)}"`);
    expect(written).toContain(`kivver: "${kivverSha.slice(0, 8)}"`);

    // force: true uploads even when SHA matches.
    putVideo.mockClear();
    const forced = await syncPreviewVideos({
      fromDir: dir,
      slugs: ["kivver"],
      client,
      manifestPath,
      existingManifest: res.manifest,
      force: true,
    });
    expect(forced.uploaded).toEqual(["kivver"]);
    expect(putVideo).toHaveBeenCalledTimes(1);
  });

  it("verifies live CDN headers (200, video/mp4, content-length > 0, immutable) and reports failures", async () => {
    const mockFetch: typeof fetch = vi.fn(async (input) => {
      const url = String(input);
      if (url.includes("kivver")) {
        return new Response(null, {
          status: 200,
          headers: {
            "content-type": "video/mp4",
            "content-length": "524288",
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      }
      if (url.includes("hoick")) {
        return new Response(null, { status: 404 });
      }
      return new Response(null, {
        status: 200,
        headers: {
          "content-type": "text/html",
          "content-length": "100",
          "cache-control": "public, max-age=31536000, immutable",
        },
      });
    });

    const result = await verifyPreviewVideosCdn(
      { kivver: "11111111", hoick: "22222222", marvo: "33333333" },
      "https://previews.openlanding.page",
      mockFetch,
    );
    expect(result.verified).toEqual(["kivver"]);
    expect(result.failed).toHaveLength(2);
    expect(result.failed.join("\n")).toContain("hoick");
    expect(result.failed.join("\n")).toContain("marvo");
  });
});
