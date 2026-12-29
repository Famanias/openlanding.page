import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { R2Client } from "../src/lib/downloads/r2-client";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { watermarkHtml } from "./standalone/watermark";
import { syncDownloadsToR2 } from "./sync-downloads-r2";
import { fetchImportedHtmlFromR2, writeR2SnapshotMeta } from "./fetch-imported-html";

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function makeValidHtml(slug: string, heading = "Demo"): string {
  return watermarkHtml(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${heading}</title></head><body><h1>${heading}</h1></body></html>`,
    { slug },
  );
}

function sha256(content: string): string {
  return createHash("sha256").update(content).digest("hex");
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe("syncDownloadsToR2", () => {
  it("skips unchanged SHA-256 files and uploads missing or changed files", async () => {
    const dir = makeTempDir("olp-sync-");
    const calderHtml = makeValidHtml("calder", "Calder");
    const kojiHtml = makeValidHtml("koji", "Koji");
    writeFileSync(path.join(dir, "calder.html"), calderHtml, "utf8");
    writeFileSync(path.join(dir, "koji.html"), kojiHtml, "utf8");

    const client: R2Client = {
      headObject: vi.fn(async (slug) => {
        if (slug === "calder") {
          return {
            exists: true,
            contentLength: Buffer.byteLength(calderHtml),
            contentType: "text/html; charset=utf-8",
            etag: '"1"',
            sha256: sha256(calderHtml),
          };
        }
        return { exists: false, contentLength: null, contentType: null, etag: null, sha256: null };
      }),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {}),
      presignGetUrl: vi.fn(),
    };

    const result = await syncDownloadsToR2({
      fromDir: dir,
      slugs: ["calder", "koji"],
      client,
    });

    expect(result.skipped).toEqual(["calder"]);
    expect(result.uploaded).toEqual(["koji"]);
    expect(client.putObjectHtml).toHaveBeenCalledTimes(1);
    expect(client.putObjectHtml).toHaveBeenCalledWith(
      "koji",
      expect.any(Buffer),
      sha256(kojiHtml),
    );
  });

  it("uploads matching SHA-256 files when force is true", async () => {
    const dir = makeTempDir("olp-force-");
    const calderHtml = makeValidHtml("calder", "Calder");
    writeFileSync(path.join(dir, "calder.html"), calderHtml, "utf8");

    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: Buffer.byteLength(calderHtml),
        contentType: "text/html; charset=utf-8",
        etag: '"1"',
        sha256: sha256(calderHtml),
      })),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {}),
      presignGetUrl: vi.fn(),
    };

    const result = await syncDownloadsToR2({
      fromDir: dir,
      slugs: ["calder"],
      force: true,
      client,
    });

    expect(result.uploaded).toEqual(["calder"]);
    expect(client.putObjectHtml).toHaveBeenCalledTimes(1);
  });

  it("refuses stale snapshot overwrite when remote R2 object drifted unless force is set, and sends If-Match on live overwrite", async () => {
    const dir = makeTempDir("olp-stale-");
    const patchedHtml = makeValidHtml("calder", "Calder Patched");
    const filePath = path.join(dir, "calder.html");
    writeFileSync(filePath, patchedHtml, "utf8");
    writeR2SnapshotMeta(filePath, { baseSha256: "1".repeat(64), baseEtag: '"etag-old"' });

    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: 500,
        contentType: "text/html; charset=utf-8",
        etag: '"etag-newer"',
        sha256: "2".repeat(64),
      })),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {}),
      presignGetUrl: vi.fn(),
    };

    await expect(
      syncDownloadsToR2({ fromDir: dir, slugs: ["calder"], client }),
    ).rejects.toThrow(/stale local snapshot/i);
    expect(client.putObjectHtml).not.toHaveBeenCalled();

    // Matching ancestry succeeds and passes If-Match from the HEAD response.
    writeR2SnapshotMeta(filePath, { baseSha256: "2".repeat(64), baseEtag: '"etag-newer"' });
    const ok = await syncDownloadsToR2({ fromDir: dir, slugs: ["calder"], client });
    expect(ok.uploaded).toEqual(["calder"]);
    expect(client.putObjectHtml).toHaveBeenCalledWith(
      "calder",
      expect.any(Buffer),
      sha256(patchedHtml),
      undefined,
      { ifMatch: '"etag-newer"' },
    );
  });

  it("rejects unwatermarked HTML before calling putObjectHtml", async () => {
    const dir = makeTempDir("olp-bad-");
    writeFileSync(
      path.join(dir, "calder.html"),
      "<!DOCTYPE html><html><head></head><body><h1>Unwatermarked</h1></body></html>",
      "utf8",
    );

    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: false,
        contentLength: null,
        contentType: null,
        etag: null,
        sha256: null,
      })),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {}),
      presignGetUrl: vi.fn(),
    };

    await expect(
      syncDownloadsToR2({ fromDir: dir, slugs: ["calder"], client }),
    ).rejects.toThrow(/watermark/i);
    expect(client.putObjectHtml).not.toHaveBeenCalled();
  });

  it("performs zero putObjectHtml calls on dryRun while reporting planned uploads and skips", async () => {
    const dir = makeTempDir("olp-dry-");
    const calderHtml = makeValidHtml("calder", "Calder");
    const kojiHtml = makeValidHtml("koji", "Koji");
    writeFileSync(path.join(dir, "calder.html"), calderHtml, "utf8");
    writeFileSync(path.join(dir, "koji.html"), kojiHtml, "utf8");

    const client: R2Client = {
      headObject: vi.fn(async (slug) =>
        slug === "calder"
          ? {
              exists: true,
              contentLength: Buffer.byteLength(calderHtml),
              contentType: "text/html; charset=utf-8",
              etag: '"1"',
              sha256: sha256(calderHtml),
            }
          : { exists: false, contentLength: null, contentType: null, etag: null, sha256: null },
      ),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {}),
      presignGetUrl: vi.fn(),
    };

    const result = await syncDownloadsToR2({
      fromDir: dir,
      slugs: ["calder", "koji"],
      dryRun: true,
      client,
    });

    expect(result.skipped).toEqual(["calder"]);
    expect(result.uploaded).toEqual(["koji"]);
    expect(client.putObjectHtml).not.toHaveBeenCalled();
  });

  it("verifies all requested slugs exist in R2 with contentLength > 0 and fails listing missing slugs", async () => {
    const client: R2Client = {
      headObject: vi.fn(async (slug) =>
        slug === "calder"
          ? {
              exists: true,
              contentLength: 1024,
              contentType: "text/html; charset=utf-8",
              etag: '"1"',
              sha256: "a".repeat(64),
            }
          : { exists: false, contentLength: null, contentType: null, etag: null, sha256: null },
      ),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    await expect(
      syncDownloadsToR2({
        fromDir: ".",
        slugs: ["calder", "koji"],
        verify: true,
        client,
      }),
    ).rejects.toThrow(/koji/);

    const ok = await syncDownloadsToR2({
      fromDir: ".",
      slugs: ["calder"],
      verify: true,
      client,
    });
    expect(ok.verified).toEqual(["calder"]);
    expect(ok.missing).toEqual([]);
  });

  it("verifies when R2 omits Content-Length on HEAD but returns etag/sha256, and still rejects 0-byte objects", async () => {
    const client: R2Client = {
      headObject: vi.fn(async (slug) =>
        slug === "albedo"
          ? {
              exists: true,
              contentLength: null,
              contentType: "text/html; charset=utf-8",
              etag: 'W/"abc"',
              sha256: "b".repeat(64),
            }
          : {
              exists: true,
              contentLength: 0,
              contentType: "text/html; charset=utf-8",
              etag: '"0"',
              sha256: "c".repeat(64),
            },
      ),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    const ok = await syncDownloadsToR2({
      fromDir: ".",
      slugs: ["albedo"],
      verify: true,
      client,
    });
    expect(ok.verified).toEqual(["albedo"]);

    await expect(
      syncDownloadsToR2({
        fromDir: ".",
        slugs: ["empty-slug"],
        verify: true,
        client,
      }),
    ).rejects.toThrow(/empty-slug/);
  });
});

describe("fetchImportedHtmlFromR2", () => {
  it("downloads missing or changed imported HTML into cache dir and skips unchanged SHA-256", async () => {
    const cwd = makeTempDir("olp-fetch-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    mkdirSync(cacheDir, { recursive: true });

    const auvenHtml = "<!doctype html><html><body><h1>Auven</h1></body></html>";
    const axiosHtml = "<!doctype html><html><body><h1>Axios</h1></body></html>";
    writeFileSync(path.join(cacheDir, "auven.html"), auvenHtml, "utf8");

    const client: R2Client = {
      headObject: vi.fn(async (slug) => ({
        exists: true,
        contentLength: 100,
        contentType: "text/html; charset=utf-8",
        etag: '"1"',
        sha256: slug === "auven" ? sha256(auvenHtml) : sha256(axiosHtml),
      })),
      getObjectText: vi.fn(async (slug) => (slug === "axios" ? axiosHtml : auvenHtml)),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    const result = await fetchImportedHtmlFromR2({
      cwd,
      slugs: ["auven", "axios"],
      client,
    });

    expect(result.skipped).toEqual(["auven"]);
    expect(result.downloaded).toEqual(["axios"]);
    expect(result.fallbackUsed).toBe(false);
    expect(client.getObjectText).toHaveBeenCalledTimes(1);
    expect(existsSync(path.join(cacheDir, "axios.html"))).toBe(true);
    expect(readFileSync(path.join(cacheDir, "axios.html"), "utf8")).toBe(axiosHtml);
  });

  it("throws when R2 credentials are missing on VERCEL=1 or strict mode", async () => {
    const cwd = makeTempDir("olp-strict-");

    await expect(
      fetchImportedHtmlFromR2({
        cwd,
        slugs: ["auven"],
        env: { VERCEL: "1", DOWNLOADS_ALLOW_FIXTURE_FALLBACK: "1" },
        client: null,
      }),
    ).rejects.toThrow(/R2/);

    await expect(
      fetchImportedHtmlFromR2({
        cwd,
        slugs: ["auven"],
        env: { DOWNLOADS_ALLOW_FIXTURE_FALLBACK: "1" },
        strict: true,
        client: null,
      }),
    ).rejects.toThrow(/R2/);
  });

  it("warns and returns cleanly off Vercel when DOWNLOADS_ALLOW_FIXTURE_FALLBACK=1", async () => {
    const cwd = makeTempDir("olp-fallback-");
    const warn = vi.fn();

    const result = await fetchImportedHtmlFromR2({
      cwd,
      slugs: ["auven"],
      env: { DOWNLOADS_ALLOW_FIXTURE_FALLBACK: "1" },
      client: null,
      logger: { log: vi.fn(), warn },
    });

    expect(result).toEqual({ downloaded: [], skipped: [], fallbackUsed: true });
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
