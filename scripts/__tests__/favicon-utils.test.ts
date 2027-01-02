import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { deflateSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  crc32,
  resolveTemplateFavicon,
  validateFaviconBytes,
  validateHtmlFavicon,
} from "../favicon-utils";

const REPO_ROOT = process.cwd();

function makePngChunk(type: string, data: Buffer): Buffer {
  const chunk = Buffer.alloc(12 + data.length);
  chunk.writeUInt32BE(data.length, 0);
  chunk.write(type, 4, 4, "ascii");
  data.copy(chunk, 8);
  chunk.writeUInt32BE(crc32(chunk.subarray(4, 8 + data.length)), 8 + data.length);
  return chunk;
}

function makeMinimalPng(width: number, height: number): Buffer {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6;
  const rawScanlines = Buffer.alloc(height * (1 + width * 4));
  return Buffer.concat([
    sig,
    makePngChunk("IHDR", ihdrData),
    makePngChunk("IDAT", deflateSync(rawScanlines)),
    makePngChunk("IEND", Buffer.alloc(0)),
  ]);
}

const VALID_SVG = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><path d="M16 48L32 16L48 48Z" fill="#FFF"/></svg>`,
  "utf8",
);

describe("favicon-utils", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "favicon-utils-test-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const write = (rel: string, content: string | Buffer) => {
    const full = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  };

  describe("resolveTemplateFavicon", () => {
    it("resolves route icon.svg and icon.png", () => {
      write("src/app/(demo)/demo/icon.svg", VALID_SVG);
      const res = resolveTemplateFavicon("demo", "demo", tmpDir);
      expect(res.mime).toBe("image/svg+xml");
      expect(res.sourcePath).toBe("src/app/(demo)/demo/icon.svg");

      fs.unlinkSync(path.join(tmpDir, "src/app/(demo)/demo/icon.svg"));
      write("src/app/(demo)/demo/icon.png", makeMinimalPng(128, 128));
      const pngRes = resolveTemplateFavicon("demo", "demo", tmpDir);
      expect(pngRes.mime).toBe("image/png");
      expect(pngRes.sourcePath).toBe("src/app/(demo)/demo/icon.png");
    });

    it("throws when both icon.svg and icon.png exist in the route directory", () => {
      write("src/app/(dup)/dup/icon.svg", VALID_SVG);
      write("src/app/(dup)/dup/icon.png", makeMinimalPng(128, 128));
      expect(() => resolveTemplateFavicon("dup", "dup", tmpDir)).toThrow(/Multiple favicon files/);
    });

    it("falls back to layout.tsx metadata.icons when builtRouteHtml is undefined", () => {
      write("public/templates/savepoint/icon.svg", VALID_SVG);
      write(
        "src/app/(savepoint)/layout.tsx",
        `export const metadata = { title: "Savepoint", icons: { icon: "/templates/savepoint/icon.svg" } };`,
      );
      const res = resolveTemplateFavicon("savepoint", "savepoint", tmpDir);
      expect(res.sourcePath).toBe("public/templates/savepoint/icon.svg");
      expect(res.mime).toBe("image/svg+xml");
    });

    it("falls back to builtRouteHtml <link rel=icon> pointing to /templates/...", () => {
      write("public/templates/assemblage/icon.svg", VALID_SVG);
      const built = `<!DOCTYPE html><html><head><link rel="icon" href="/templates/assemblage/icon.svg?v=1"></head><body></body></html>`;
      const res = resolveTemplateFavicon("assemblage", "assemblage", tmpDir, built);
      expect(res.sourcePath).toBe("public/templates/assemblage/icon.svg");
    });

    it("rejects path traversal in layout.tsx metadata.icons", () => {
      write("secret.svg", VALID_SVG);
      write("public/templates/placeholder.txt", "ok");
      write(
        "src/app/(evil)/layout.tsx",
        `export const metadata = { icons: { icon: "/templates/../../secret.svg" } };`,
      );
      expect(() => resolveTemplateFavicon("evil", "evil", tmpDir)).toThrow(/escapes public/);
    });

    it("throws when no favicon is found", () => {
      write("src/app/(empty)/empty/page.tsx", "export default function Page() { return null; }");
      expect(() => resolveTemplateFavicon("empty", "empty", tmpDir)).toThrow(/No favicon found/);
    });
  });

  describe("validateFaviconBytes", () => {
    it("rejects generic 1-2 char ASCII <text> placeholder SVGs", () => {
      const generic = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><text x="32" y="42" font-size="30" fill="#fff" text-anchor="middle">L</text></svg>`,
      );
      const res = validateFaviconBytes("generic", "image/svg+xml", generic);
      expect(res.ok).toBe(false);
      expect(res.errors[0]).toMatch(/generic/i);
    });

    it("rejects OpenLandingPage chevron, currentColor, and CSS var(--)", () => {
      const chevron = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg"><path d="M90.12,46.44,38.22,128"/></svg>`,
      );
      expect(validateFaviconBytes("olp", "image/svg+xml", chevron).ok).toBe(false);

      const cur = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M0 0h10v10z"/></svg>`);
      expect(validateFaviconBytes("cur", "image/svg+xml", cur).ok).toBe(false);

      const cssVar = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg"><rect fill="var(--bg)" width="64" height="64"/></svg>`);
      expect(validateFaviconBytes("var", "image/svg+xml", cssVar).ok).toBe(false);
    });

    it("validates PNG IHDR square dimensions, CRC32, and zip-bomb bounds", () => {
      expect(validateFaviconBytes("ok", "image/png", makeMinimalPng(128, 128)).ok).toBe(true);
      expect(validateFaviconBytes("rect", "image/png", makeMinimalPng(128, 64)).ok).toBe(false);
      expect(validateFaviconBytes("small", "image/png", makeMinimalPng(32, 32)).ok).toBe(false);
      expect(validateFaviconBytes("large", "image/png", makeMinimalPng(512, 512)).ok).toBe(false);

      const badCrcPng = Buffer.from(makeMinimalPng(128, 128));
      badCrcPng[badCrcPng.length - 1] ^= 0xff;
      expect(validateFaviconBytes("badCrc", "image/png", badCrcPng).ok).toBe(false);

      const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
      const ihdrData = Buffer.alloc(13);
      ihdrData.writeUInt32BE(128, 0);
      ihdrData.writeUInt32BE(128, 4);
      const validIhdr = makePngChunk("IHDR", ihdrData);
      const validIend = makePngChunk("IEND", Buffer.alloc(0));
      const bombIdat = makePngChunk("IDAT", deflateSync(Buffer.alloc(4 * 1024 * 1024)));
      const bombPng = Buffer.concat([sig, validIhdr, bombIdat, validIend]);
      expect(bombPng.length).toBeLessThan(100_000);
      expect(validateFaviconBytes("zipBomb", "image/png", bombPng).ok).toBe(false);
    });

    it("passes sanity checks on koji, amaoto, and metal-tv", () => {
      for (const slug of ["koji", "amaoto", "metal-tv"]) {
        const resolved = resolveTemplateFavicon(slug, slug, REPO_ROOT);
        const res = validateFaviconBytes(slug, resolved.mime, resolved.bytes);
        expect(res, `${slug}: ${res.errors.join("; ")}`).toEqual({ ok: true, errors: [] });
      }
    });
  });

  describe("validateHtmlFavicon", () => {
    const dataUri = `data:image/svg+xml;base64,${VALID_SVG.toString("base64")}`;

    it("accepts inline data-URI favicon and ignores link-like text inside <script>, <style>, and <title>", () => {
      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Guide: <link rel="icon" href="/not-a-real-link.ico"></title>
  <script type="text/plain"/>const fake = '<link rel="icon" href="/fake-script.ico">';</script>
  <style media="all"/>/* <link rel="icon" href="/fake-style.ico"> */</style>
  <link rel="icon" type="image/svg+xml" href="${dataUri}">
</head>
<body><h1>Hi</h1></body>
</html>`;
      expect(validateHtmlFavicon("demo", html)).toEqual({ ok: true, errors: [] });
    });

    it("fails when only relative icon href exists", () => {
      const html = `<!DOCTYPE html><html><head><link rel="icon" href="/favicon.ico"></head><body></body></html>`;
      const res = validateHtmlFavicon("demo", html);
      expect(res.ok).toBe(false);
      expect(res.errors[0]).toMatch(/non-inline/);
    });
  });
});
