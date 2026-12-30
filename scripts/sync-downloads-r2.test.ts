import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { R2Client } from "../src/lib/downloads/r2-client";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { watermarkHtml } from "./standalone/watermark";
import { syncDownloadsToR2, enableSyncedDownloads } from "./sync-downloads-r2";
import { fetchImportedHtmlFromR2, readR2SnapshotMeta, writeR2SnapshotMeta } from "./fetch-imported-html";
import { parseExportCliArgs, resolveSlugsToEnableDownload } from "./export-templates";
import { patchImportedFavicons } from "./patch-imported-favicons";

const tempDirs: string[] = [];
let originalDownloadsLocalDir: string | undefined;

beforeEach(() => {
  originalDownloadsLocalDir = process.env.DOWNLOADS_LOCAL_DIR;
  delete process.env.DOWNLOADS_LOCAL_DIR;
});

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
  if (originalDownloadsLocalDir === undefined) {
    delete process.env.DOWNLOADS_LOCAL_DIR;
  } else {
    process.env.DOWNLOADS_LOCAL_DIR = originalDownloadsLocalDir;
  }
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

  it("captures ETag atomically from GET without assigning a later HEAD ETag to older HTML", async () => {
    const cwd = makeTempDir("olp-atomic-etag-");
    const htmlA = "<!doctype html><html><head><title>A</title></head><body><h1>Version A</h1></body></html>";
    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: 100,
        contentType: "text/html; charset=utf-8",
        etag: '"etag-B-newer"',
        sha256: null,
      })),
      getObject: vi.fn(async () => ({
        text: htmlA,
        etag: '"etag-A"',
        sha256: null,
      })),
      getObjectText: vi.fn(async () => htmlA),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    const res = await fetchImportedHtmlFromR2({
      cwd,
      slugs: ["auven"],
      force: true,
      client,
    });
    expect(res.downloaded).toEqual(["auven"]);
    expect(client.headObject).not.toHaveBeenCalled();

    const cacheFile = path.join(resolveImportedHtmlCacheDir(cwd), "auven.html");
    expect(readR2SnapshotMeta(cacheFile)).toEqual({
      baseSha256: sha256(htmlA),
      baseEtag: '"etag-A"',
    });
  });

  it("enables hasDownload for both uploaded and unchanged skipped slugs, and export CLI requires upload or explicit flag", () => {
    const calls: string[] = [];
    const enabled = enableSyncedDownloads(
      { uploaded: ["calder"], skipped: ["koji"] },
      ".",
      (slug) => {
        calls.push(slug);
        return true;
      },
    );
    expect(enabled).toEqual(["calder", "koji"]);
    expect(calls).toEqual(["calder", "koji"]);

    expect(
      resolveSlugsToEnableDownload({ slugs: ["calder"], upload: false, enableDownload: false }),
    ).toEqual([]);
    expect(
      resolveSlugsToEnableDownload({ slugs: ["calder"], upload: false, enableDownload: true }),
    ).toEqual(["calder"]);
    expect(
      resolveSlugsToEnableDownload({
        slugs: ["calder", "koji"],
        upload: true,
        enableDownload: false,
        syncResult: { uploaded: ["calder"], skipped: ["koji"] },
      }),
    ).toEqual(["calder", "koji"]);

    expect(() => parseExportCliArgs(["--output", "public/..bundles", "calder"], "/repo")).toThrow(
      /public\//i,
    );
  });

  it("rebases ancestry metadata on both local and cache copies after upload so consecutive favicon edits sync without --force", async () => {
    const cwd = makeTempDir("olp-rebase-");
    const svgA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>`;
    const svgB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#222"/><circle cx="32" cy="32" r="18" fill="#0f0"/></svg>`;
    const initialHtml = makeValidHtml("echolog", "Echolog");

    let remoteHtml = initialHtml;
    let remoteEtag = '"etag-1"';
    let remoteSha = sha256(initialHtml);

    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: Buffer.byteLength(remoteHtml),
        contentType: "text/html; charset=utf-8",
        etag: remoteEtag,
        sha256: remoteSha,
      })),
      getObject: vi.fn(async () => ({
        text: remoteHtml,
        etag: remoteEtag,
        sha256: remoteSha,
      })),
      getObjectText: vi.fn(async () => remoteHtml),
      putObjectHtml: vi.fn(async (_slug, body, digest, _sig, opts) => {
        if (opts?.ifMatch && opts.ifMatch !== remoteEtag) {
          throw new Error("412");
        }
        remoteHtml = typeof body === "string" ? body : body.toString("utf8");
        remoteSha = digest;
        remoteEtag = `"etag-${remoteSha.slice(0, 8)}"`;
        return { etag: remoteEtag };
      }),
      presignGetUrl: vi.fn(),
    };

    // 1. Fetch snapshot A
    await fetchImportedHtmlFromR2({ cwd, slugs: ["echolog"], force: true, client });

    // 2. Patch favicon A -> B and sync
    const iconDir = path.join(cwd, "assets", "imported-favicons");
    mkdirSync(iconDir, { recursive: true });
    writeFileSync(path.join(iconDir, "echolog.svg"), svgA, "utf8");
    await patchImportedFavicons({ root: cwd, slugs: ["echolog"], logger: { log: () => {}, warn: () => {} } });

    const localDir = path.join(cwd, ".local-downloads");
    const firstSync = await syncDownloadsToR2({ fromDir: localDir, cwd, slugs: ["echolog"], client });
    expect(firstSync.uploaded).toEqual(["echolog"]);

    // 3. Edit favicon B -> C, patch again, and sync WITHOUT --force
    writeFileSync(path.join(iconDir, "echolog.svg"), svgB, "utf8");
    await patchImportedFavicons({ root: cwd, slugs: ["echolog"], logger: { log: () => {}, warn: () => {} } });

    const secondSync = await syncDownloadsToR2({ fromDir: localDir, cwd, slugs: ["echolog"], client });
    expect(secondSync.uploaded).toEqual(["echolog"]);
  });

  it("deduplicates repeated slugs before scheduling conditional uploads", async () => {
    const dir = makeTempDir("olp-dedupe-");
    const html = makeValidHtml("calder", "Calder");
    writeFileSync(path.join(dir, "calder.html"), html, "utf8");

    let remoteEtag = '"etag-initial"';
    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: 100,
        contentType: "text/html; charset=utf-8",
        etag: remoteEtag,
        sha256: "old-remote-sha",
      })),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async (_slug, _body, _digest, _sig, opts) => {
        if (opts?.ifMatch !== remoteEtag) {
          throw new Error("412 Precondition Failed");
        }
        remoteEtag = '"etag-updated"';
        return { etag: remoteEtag };
      }),
      presignGetUrl: vi.fn(),
    };

    const result = await syncDownloadsToR2({
      fromDir: dir,
      cwd: dir,
      slugs: ["calder", "calder"],
      client,
    });
    expect(result.uploaded).toEqual(["calder"]);
    expect(client.putObjectHtml).toHaveBeenCalledTimes(1);
  });

  it("rechecks cached HTML before committing HEAD ancestry metadata so concurrent fetches cannot assign stale ancestry", async () => {
    const cwd = makeTempDir("olp-race-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    mkdirSync(cacheDir, { recursive: true });
    const htmlA = makeValidHtml("auven", "Version A");
    const htmlB = makeValidHtml("auven", "Version B");
    const cacheFile = path.join(cacheDir, "auven.html");
    writeFileSync(cacheFile, htmlA, "utf8");

    let releaseHeadA!: () => void;
    const headAGate = new Promise<void>((resolve) => {
      releaseHeadA = resolve;
    });
    let headStarted!: () => void;
    const headStartedPromise = new Promise<void>((resolve) => {
      headStarted = resolve;
    });

    const clientA: R2Client = {
      headObject: vi.fn(async () => {
        headStarted();
        await headAGate;
        return {
          exists: true,
          contentLength: Buffer.byteLength(htmlA),
          contentType: "text/html; charset=utf-8",
          etag: '"etag-A"',
          sha256: sha256(htmlA),
        };
      }),
      getObject: vi.fn(),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    const clientB: R2Client = {
      headObject: vi.fn(),
      getObject: vi.fn(async () => ({
        text: htmlB,
        etag: '"etag-B"',
        sha256: sha256(htmlB),
      })),
      getObjectText: vi.fn(async () => htmlB),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    const fetchA = fetchImportedHtmlFromR2({ cwd, slugs: ["auven"], client: clientA });
    await headStartedPromise;
    await fetchImportedHtmlFromR2({ cwd, slugs: ["auven"], force: true, client: clientB });
    releaseHeadA();
    await fetchA;

    expect(readFileSync(cacheFile, "utf8")).toBe(htmlB);
    expect(readR2SnapshotMeta(cacheFile)).toEqual({
      baseSha256: sha256(htmlB),
      baseEtag: '"etag-B"',
    });
  });

  it("does not overwrite replacement source ancestry when a concurrent fetch replaces the file during PUT", async () => {
    const cwd = makeTempDir("olp-put-race-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    mkdirSync(cacheDir, { recursive: true });
    const htmlA = makeValidHtml("auven", "Remote A");
    const htmlB = makeValidHtml("auven", "Local B");
    const sourceFile = path.join(cacheDir, "auven.html");
    writeFileSync(sourceFile, htmlB, "utf8");
    writeR2SnapshotMeta(sourceFile, { baseSha256: sha256(htmlA), baseEtag: '"etag-A"' });

    const client: R2Client = {
      headObject: vi.fn(async () => ({
        exists: true,
        contentLength: Buffer.byteLength(htmlA),
        contentType: "text/html; charset=utf-8",
        etag: '"etag-A"',
        sha256: sha256(htmlA),
      })),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(async () => {
        // Simulate concurrent forced fetch replacing sourceFile with htmlA + A's sidecar while PUT is pending.
        writeFileSync(sourceFile, htmlA, "utf8");
        writeR2SnapshotMeta(sourceFile, { baseSha256: sha256(htmlA), baseEtag: '"etag-A"' });
        return { etag: '"etag-B"' };
      }),
      presignGetUrl: vi.fn(),
    };

    const res = await syncDownloadsToR2({ fromDir: cacheDir, cwd, slugs: ["auven"], client });
    expect(res.uploaded).toEqual(["auven"]);
    // Replaced source must retain A's ancestry, not B's uploaded ancestry.
    expect(readFileSync(sourceFile, "utf8")).toBe(htmlA);
    expect(readR2SnapshotMeta(sourceFile)).toEqual({
      baseSha256: sha256(htmlA),
      baseEtag: '"etag-A"',
    });
  });

  it("captures HTML and ancestry together before awaiting HEAD so concurrent cache replacement cannot authorize stale uploads", async () => {
    const cwd = makeTempDir("olp-head-race-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    mkdirSync(cacheDir, { recursive: true });
    const htmlA = makeValidHtml("auven", "Base A");
    const htmlB = makeValidHtml("auven", "Stale Edited B");
    const htmlC = makeValidHtml("auven", "Newer Remote C");
    const sourceFile = path.join(cacheDir, "auven.html");
    writeFileSync(sourceFile, htmlB, "utf8");
    writeR2SnapshotMeta(sourceFile, { baseSha256: sha256(htmlA), baseEtag: '"etag-A"' });

    const client: R2Client = {
      headObject: vi.fn(async () => {
        // While HEAD is awaited, a concurrent fetch replaces both HTML and sidecar with remote C.
        writeFileSync(sourceFile, htmlC, "utf8");
        writeR2SnapshotMeta(sourceFile, { baseSha256: sha256(htmlC), baseEtag: '"etag-C"' });
        return {
          exists: true,
          contentLength: Buffer.byteLength(htmlC),
          contentType: "text/html; charset=utf-8",
          etag: '"etag-C"',
          sha256: sha256(htmlC),
        };
      }),
      getObjectText: vi.fn(),
      putObjectHtml: vi.fn(),
      presignGetUrl: vi.fn(),
    };

    await expect(
      syncDownloadsToR2({ fromDir: cacheDir, cwd, slugs: ["auven"], client }),
    ).rejects.toThrow(/stale local snapshot/i);
    expect(client.putObjectHtml).not.toHaveBeenCalled();
  });
});
