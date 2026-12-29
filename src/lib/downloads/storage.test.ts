import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DownloadsStorageConfigError,
  headTemplateDownload,
  isPathInsideDir,
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
  resolveSafeLocalHtmlPath,
  resolveStorageMode,
  resolveTemplateDownloadResponse,
} from "./storage";

const R2_ENV = {
  R2_ACCOUNT_ID: "acct1234",
  R2_ACCESS_KEY_ID: "key1234",
  R2_SECRET_ACCESS_KEY: "secret1234",
  R2_BUCKET: "openlanding-downloads-private",
};

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("downloads storage", () => {
  it("resolves storage mode automatically and enforces fail-closed on Vercel", () => {
    expect(resolveStorageMode({ ...R2_ENV, NODE_ENV: "test" })).toBe("r2");
    expect(resolveStorageMode({ NODE_ENV: "test" })).toBe("local");
    expect(resolveStorageMode({ NODE_ENV: "development" })).toBe("local");
    expect(
      resolveStorageMode({
        NODE_ENV: "production",
        DOWNLOADS_STORAGE_MODE: "local",
      }),
    ).toBe("local");

    expect(() =>
      resolveStorageMode({ VERCEL: "1", NODE_ENV: "production" }),
    ).toThrow(DownloadsStorageConfigError);

    expect(() =>
      resolveStorageMode({
        VERCEL: "1",
        R2_ACCOUNT_ID: "acct",
        R2_BUCKET: "bucket",
      }),
    ).toThrow(DownloadsStorageConfigError);

    expect(() =>
      resolveStorageMode({
        ...R2_ENV,
        VERCEL: "1",
        DOWNLOADS_STORAGE_MODE: "local",
      }),
    ).toThrow(DownloadsStorageConfigError);

    expect(
      resolveStorageMode({ ...R2_ENV, VERCEL: "1", NODE_ENV: "production" }),
    ).toBe("r2");
  });

  it("parses R2 config from env only when all 4 required vars are present", () => {
    expect(resolveR2ConfigFromEnv({})).toBeNull();
    expect(
      resolveR2ConfigFromEnv({
        ...R2_ENV,
        R2_KEY_PREFIX: "custom",
        R2_PRESIGN_TTL_SECONDS: "90",
        R2_ENDPOINT: "http://127.0.0.1:9000",
      }),
    ).toEqual({
      accountId: "acct1234",
      accessKeyId: "key1234",
      secretAccessKey: "secret1234",
      bucket: "openlanding-downloads-private",
      keyPrefix: "custom",
      presignTtlSeconds: 90,
      endpoint: "http://127.0.0.1:9000",
    });
  });

  it("resolves local downloads directory from env or default and blocks public/", () => {
    expect(resolveLocalDownloadsDir("/repo", {})).toBe(
      path.resolve("/repo", ".local-downloads"),
    );
    expect(
      resolveLocalDownloadsDir("/repo", { DOWNLOADS_LOCAL_DIR: "custom-dl" }),
    ).toBe(path.resolve("/repo", "custom-dl"));

    for (const bad of ["public", "public/downloads", "public/bundles", "public/..bundles", "../repo/public/tmp"]) {
      expect(
        () => resolveLocalDownloadsDir("/repo", { DOWNLOADS_LOCAL_DIR: bad }),
        bad,
      ).toThrow(DownloadsStorageConfigError);
    }
    expect(isPathInsideDir("/repo/public/..bundles", "/repo/public")).toBe(true);
    expect(isPathInsideDir("/repo/public-extra", "/repo/public")).toBe(false);
    expect(
      resolveLocalDownloadsDir("/repo", { DOWNLOADS_LOCAL_DIR: "public/downloads" }, { allowPublic: true }),
    ).toBe(path.resolve("/repo", "public/downloads"));

    // Symlinked/junctioned .local-downloads pointing into public/bundles must be rejected.
    const repoDir = makeTempDir("olp-symlink-repo-");
    const publicBundles = path.join(repoDir, "public", "bundles");
    mkdirSync(publicBundles, { recursive: true });
    const linkedLocal = path.join(repoDir, ".local-downloads");
    let dirLinkCreated = false;
    try {
      symlinkSync(publicBundles, linkedLocal, process.platform === "win32" ? "junction" : "dir");
      dirLinkCreated = true;
    } catch {
      // Skip if platform disallows directory links.
    }
    if (dirLinkCreated) {
      expect(() => resolveLocalDownloadsDir(repoDir, {})).toThrow(DownloadsStorageConfigError);
      expect(() =>
        resolveLocalDownloadsDir(repoDir, { DOWNLOADS_LOCAL_DIR: ".local-downloads/nested" }),
      ).toThrow(DownloadsStorageConfigError);
    }
  });

  it("rejects traversal, malformed slugs, and escaping symlinks in resolveSafeLocalHtmlPath", () => {
    const baseDir = makeTempDir("olp-dl-");
    const outsideDir = makeTempDir("olp-out-");
    const validPath = path.join(baseDir, "calder.html");
    const outsideSecret = path.join(outsideDir, "secret.html");

    writeFileSync(validPath, "<h1>Calder</h1>", "utf8");
    writeFileSync(outsideSecret, "<h1>Secret</h1>", "utf8");

    expect(resolveSafeLocalHtmlPath("calder", baseDir)).toBeTruthy();
    expect(resolveSafeLocalHtmlPath("../etc", baseDir)).toBeNull();
    expect(resolveSafeLocalHtmlPath("calder.html", baseDir)).toBeNull();
    expect(resolveSafeLocalHtmlPath("%2e%2e", baseDir)).toBeNull();
    expect(resolveSafeLocalHtmlPath("missing", baseDir)).toBeNull();

    const symlinkPath = path.join(baseDir, "escape.html");
    let fileLinkCreated = false;
    try {
      symlinkSync(outsideSecret, symlinkPath);
      fileLinkCreated = true;
    } catch {
      // On Windows without Developer Mode / symlink privilege, symlink creation can fail with EPERM.
    }
    if (fileLinkCreated) {
      expect(resolveSafeLocalHtmlPath("escape", baseDir)).toBeNull();
    }
  });

  it("streams real file bytes in local mode and returns not_found when absent", async () => {
    const dir = makeTempDir("olp-local-");
    const html = "<!doctype html><html><body><h1>Calder</h1></body></html>";
    writeFileSync(path.join(dir, "calder.html"), html, "utf8");
    const env: NodeJS.ProcessEnv = {
      NODE_ENV: "test",
      DOWNLOADS_STORAGE_MODE: "local",
      DOWNLOADS_LOCAL_DIR: dir,
    };

    const head = await headTemplateDownload("calder", { env });
    expect(head).toEqual({
      exists: true,
      contentLength: Buffer.byteLength(html),
      etag: null,
    });

    const missingHead = await headTemplateDownload("unknown-slug", { env });
    expect(missingHead).toEqual({ exists: false, contentLength: null, etag: null });

    const res = await resolveTemplateDownloadResponse("calder", { env });
    expect(res.kind).toBe("stream");
    if (res.kind === "stream") {
      expect(res.contentLength).toBe(Buffer.byteLength(html));
      const text = await new Response(res.stream).text();
      expect(text).toBe(html);
    }

    const missing = await resolveTemplateDownloadResponse("missing", { env });
    expect(missing).toEqual({ kind: "not_found" });
  });

  it("checks headObject and returns presigned redirect URL in r2 mode", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(null, { status: 200, headers: { "content-length": "512" } }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 404 }));

    const now = new Date("2026-12-20T00:00:00Z");
    const found = await resolveTemplateDownloadResponse("calder", {
      env: { ...R2_ENV, NODE_ENV: "test" },
      fetchImpl: fetchMock,
      now,
    });

    expect(found.kind).toBe("redirect");
    if (found.kind === "redirect") {
      const parsed = new URL(found.url);
      expect(parsed.origin).toBe("https://acct1234.r2.cloudflarestorage.com");
      expect(parsed.pathname).toBe("/openlanding-downloads-private/downloads/calder.html");
      expect(parsed.searchParams.get("X-Amz-Date")).toBe("20261220T000000Z");
    }

    const missing = await resolveTemplateDownloadResponse("calder", {
      env: { ...R2_ENV, NODE_ENV: "test" },
      fetchImpl: fetchMock,
      now,
    });
    expect(missing).toEqual({ kind: "not_found" });
  });
});
