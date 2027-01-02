import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createPreviewsR2Client,
  resolvePreviewsR2Config,
  type PreviewsR2Client,
} from "./lib/preview-r2-client";
import { buildPreviewObjectKey, getPreviewVideoUrl, PREVIEW_VIDEOS } from "../src/app/(index)/data/preview-videos";
import {
  isValidMp4Buffer,
  renderPreviewVideosModule,
  selectManifestEntries,
  syncPreviewVideos,
  verifyPreviewVideosCdn,
} from "./sync-preview-videos";

function atom(type: string, payload: Buffer): Buffer {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(8 + payload.length, 0);
  header.write(type, 4, "ascii");
  return Buffer.concat([header, payload]);
}

const FTYP = atom("ftyp", Buffer.from("isom"));
const MOOV = atom("moov", Buffer.alloc(200));

function makeValidMp4(tag = "v1"): Buffer {
  return Buffer.concat([FTYP, MOOV, atom("mdat", Buffer.alloc(1800, tag))]);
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
    expect(buildPreviewObjectKey("kivver", "deadbeef")).toBe("videos/kivver.deadbeef.mp4");
    expect(buildPreviewObjectKey("alpine-reel", "deadbeef")).toBe("videos/alpine-reel.deadbeef.mp4");
    expect(() => buildPreviewObjectKey("../bad", "deadbeef")).toThrow(/slug/i);
    expect(() => buildPreviewObjectKey("UpperCase", "deadbeef")).toThrow(/slug/i);
    expect(() => buildPreviewObjectKey("kivver", "../bad")).toThrow(/version/i);
  });

  it("refuses to sign or send anything to a non-https endpoint", () => {
    const fetchImpl = vi.fn<typeof fetch>();
    const config = { accountId: "a", bucket: "openlanding-previews", accessKeyId: "k", secretAccessKey: "s" };
    for (const endpoint of ["http://r2.example.com", "http://localhost:9000"]) {
      expect(() => createPreviewsR2Client({ ...config, endpoint }, fetchImpl)).toThrow(/https/i);
    }
    expect(() => createPreviewsR2Client({ ...config, endpoint: "https://r2.example.com" }, fetchImpl)).not.toThrow();
    expect(fetchImpl).not.toHaveBeenCalled();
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

    const head = await client.headVideo("kivver", "a".repeat(64));
    expect(head.exists).toBe(true);
    expect(head.sha256).toBe("a".repeat(64));

    const body = makeValidMp4("retry");
    const sha = createHash("sha256").update(body).digest("hex");
    const put = await client.putVideo("kivver", body, sha);
    expect(put.etag).toBe('"e2"');
    expect(putAttempts).toBe(3);

    const headCall = calls.find((c) => c.method === "HEAD")!;
    expect(headCall.url).toBe(
      "https://acct123.r2.cloudflarestorage.com/openlanding-previews/videos/kivver.aaaaaaaa.mp4",
    );
    expect(headCall.headers["x-amz-security-token"]).toBe("TOK_123");
    expect(headCall.headers.authorization).toContain("x-amz-security-token");

    const putCall = calls.find((c) => c.method === "PUT")!;
    expect(putCall.url).toBe(
      `https://acct123.r2.cloudflarestorage.com/openlanding-previews/videos/kivver.${sha.slice(0, 8)}.mp4`,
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
  it("walks top-level MP4 atoms and rejects truncated, malformed, or incomplete files", () => {
    const valid = makeValidMp4();
    expect(isValidMp4Buffer(valid)).toBe(true);

    const mdat = Buffer.alloc(1800);
    const toEnd = Buffer.concat([FTYP, MOOV, atom("mdat", mdat)]);
    toEnd.writeUInt32BE(0, FTYP.length + MOOV.length); // size 0: runs to end of file
    expect(isValidMp4Buffer(toEnd)).toBe(true);

    const large = (size: bigint) => {
      const header = Buffer.alloc(16);
      header.writeUInt32BE(1, 0); // size 1: 64-bit size follows the type
      header.write("mdat", 4, "ascii");
      header.writeBigUInt64BE(size, 8);
      return Buffer.concat([FTYP, MOOV, header, mdat]);
    };
    expect(isValidMp4Buffer(large(BigInt(16 + mdat.length)))).toBe(true);
    expect(isValidMp4Buffer(large(BigInt(17 + mdat.length)))).toBe(false);
    expect(isValidMp4Buffer(large(BigInt(8)))).toBe(false);

    expect(isValidMp4Buffer(valid.subarray(0, valid.length - 1))).toBe(false); // truncated
    expect(isValidMp4Buffer(Buffer.concat([valid, Buffer.alloc(4)]))).toBe(false); // partial header
    const tinySize = makeValidMp4();
    tinySize.writeUInt32BE(4, FTYP.length);
    expect(isValidMp4Buffer(tinySize)).toBe(false);

    expect(isValidMp4Buffer(Buffer.concat([FTYP, atom("mdat", Buffer.alloc(1800, "moov"))]))).toBe(false);
    expect(isValidMp4Buffer(Buffer.concat([FTYP, MOOV, atom("free", mdat)]))).toBe(false);
    expect(isValidMp4Buffer(Buffer.concat([MOOV, atom("mdat", mdat)]))).toBe(false); // no ftyp
    expect(isValidMp4Buffer(Buffer.concat([FTYP, MOOV, atom("mdat", Buffer.alloc(8))]))).toBe(false); // too small
    expect(isValidMp4Buffer(Buffer.from("<!doctype html>" + "x".repeat(2048)))).toBe(false);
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
    await expect(
      syncPreviewVideos({ fromDir: dir, slugs: ["hoick", "broken"], client, manifestPath, concurrency: 1 }),
    ).rejects.toThrow(/broken/i);
    expect(putVideo).not.toHaveBeenCalled(); // every file is checked before the first upload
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

  it("fails instead of overwriting an object whose full SHA-256 differs, even with force", async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "olp-preview-sync-"));
    tempDirs.push(dir);
    writeFileSync(path.join(dir, "kivver.mp4"), makeValidMp4("kivver"));
    for (const sha256 of ["b".repeat(64), null]) {
      const putVideo = vi.fn(async () => ({ etag: null }));
      const client: PreviewsR2Client = {
        headVideo: async () => ({ exists: true, sha256, etag: null, contentLength: 1, contentType: "video/mp4" }),
        putVideo,
      };
      await expect(
        syncPreviewVideos({ fromDir: dir, slugs: ["kivver"], client, force: true }),
      ).rejects.toThrow(/different content/i);
      expect(putVideo).not.toHaveBeenCalled();
    }
  });

  it("reports every requested slug that is missing from the manifest", () => {
    const manifest = { kivver: "11111111", hoick: "22222222" };
    expect(selectManifestEntries(manifest, ["kivver"])).toEqual({ kivver: "11111111" });
    expect(selectManifestEntries(manifest, null)).toEqual(manifest);
    expect(() => selectManifestEntries(manifest, ["kivver", "marvo", "axios"])).toThrow(/marvo[\s\S]*axios/);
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
    expect(mockFetch).toHaveBeenCalledWith(
      "https://previews.openlanding.page/videos/kivver.11111111.mp4",
      expect.anything(),
    );
    expect(getPreviewVideoUrl("kivver")).toBe(
      `https://previews.openlanding.page/videos/kivver.${PREVIEW_VIDEOS.kivver}.mp4`,
    );
    expect(result.failed).toHaveLength(2);
    expect(result.failed.join("\n")).toContain("hoick");
    expect(result.failed.join("\n")).toContain("marvo");
  });
});
