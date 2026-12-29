import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readR2SnapshotMeta, writeR2SnapshotMeta } from "./fetch-imported-html";
import { patchImportedFavicons } from "./patch-imported-favicons";
import { validateHtmlFavicon } from "./standalone/favicon";
import { validateWatermarkedDocument } from "./standalone/watermark";

const VALID_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>`;
const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Echolog</title>
</head>
<body>
  <main><h1>Echolog</h1></main>
</body>
</html>
`;

describe("patchImportedFavicons", () => {
  let tmpDir: string;
  let originalDownloadsLocalDir: string | undefined;

  beforeEach(() => {
    originalDownloadsLocalDir = process.env.DOWNLOADS_LOCAL_DIR;
    delete process.env.DOWNLOADS_LOCAL_DIR;
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "patch-imported-test-"));
  });

  afterEach(() => {
    if (originalDownloadsLocalDir === undefined) {
      delete process.env.DOWNLOADS_LOCAL_DIR;
    } else {
      process.env.DOWNLOADS_LOCAL_DIR = originalDownloadsLocalDir;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const write = (rel: string, content: string) => {
    const full = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
  };

  it("atomically writes identical watermarked HTML with inline favicon to both directories and is idempotent", async () => {
    write(".openlanding-page/imported-html/echolog.html", SAMPLE_HTML);
    write("assets/imported-favicons/echolog.svg", VALID_SVG);

    const first = await patchImportedFavicons({
      root: tmpDir,
      slugs: ["echolog"],
      logger: { log: () => {}, warn: () => {} },
    });
    expect(first).toEqual({ patched: ["echolog"], unchanged: [] });

    const cachedHtml = fs.readFileSync(
      path.join(tmpDir, ".openlanding-page/imported-html/echolog.html"),
      "utf8",
    );
    const localHtml = fs.readFileSync(
      path.join(tmpDir, ".local-downloads/echolog.html"),
      "utf8",
    );
    expect(cachedHtml).toBe(localHtml);
    expect(validateWatermarkedDocument(cachedHtml)).toEqual({ ok: true, errors: [] });
    expect(validateHtmlFavicon("echolog", cachedHtml)).toEqual({ ok: true, errors: [] });

    const second = await patchImportedFavicons({
      root: tmpDir,
      slugs: ["echolog"],
      logger: { log: () => {}, warn: () => {} },
    });
    expect(second).toEqual({ patched: [], unchanged: ["echolog"] });
    expect(
      fs.readFileSync(path.join(tmpDir, ".local-downloads/echolog.html"), "utf8"),
    ).toBe(localHtml);
  });

  it("refuses to patch Offline CI fixture HTML", async () => {
    write(
      ".openlanding-page/imported-html/echolog.html",
      "<!DOCTYPE html><html><head></head><body>Offline CI fixture for echolog</body></html>",
    );
    write("assets/imported-favicons/echolog.svg", VALID_SVG);

    await expect(
      patchImportedFavicons({
        root: tmpDir,
        slugs: ["echolog"],
        logger: { log: () => {}, warn: () => {} },
      }),
    ).rejects.toThrow(/Offline CI fixture/i);
  });

  it("throws when duplicate .svg and .png exist in assets/imported-favicons/", async () => {
    write(".openlanding-page/imported-html/echolog.html", SAMPLE_HTML);
    write("assets/imported-favicons/echolog.svg", VALID_SVG);
    write("assets/imported-favicons/echolog.png", "not-real-png");

    await expect(
      patchImportedFavicons({
        root: tmpDir,
        slugs: ["echolog"],
        logger: { log: () => {}, warn: () => {} },
      }),
    ).rejects.toThrow(/Multiple imported favicon/);
  });

  it("does not inherit ancestry metadata from a different local HTML file when cache sidecar is absent", async () => {
    const legacyHtmlA = SAMPLE_HTML.replace("<h1>Echolog</h1>", "<h1>Legacy A</h1>");
    const newerHtmlB = SAMPLE_HTML.replace("<h1>Echolog</h1>", "<h1>Newer B</h1>");
    write(".openlanding-page/imported-html/echolog.html", legacyHtmlA);
    write(".local-downloads/echolog.html", newerHtmlB);
    writeR2SnapshotMeta(path.join(tmpDir, ".local-downloads/echolog.html"), {
      baseSha256: createHash("sha256").update(newerHtmlB, "utf8").digest("hex"),
      baseEtag: '"etag-newer-B"',
    });
    write("assets/imported-favicons/echolog.svg", VALID_SVG);

    await patchImportedFavicons({
      root: tmpDir,
      slugs: ["echolog"],
      logger: { log: () => {}, warn: () => {} },
    });

    const expectedBaseSha = createHash("sha256").update(legacyHtmlA, "utf8").digest("hex");
    expect(
      readR2SnapshotMeta(path.join(tmpDir, ".openlanding-page/imported-html/echolog.html")),
    ).toEqual({ baseSha256: expectedBaseSha });
    expect(readR2SnapshotMeta(path.join(tmpDir, ".local-downloads/echolog.html"))).toEqual({
      baseSha256: expectedBaseSha,
    });
  });
});
