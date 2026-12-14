import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { buildShopifyBundleFiles } from "../../src/lib/shopify/bundle-zip";
import { loadShopifyManifest } from "../../src/lib/shopify/loader";

const FALLBACK_HORIZON_BASE_CSS = `
:root { --margin-4xl: 48px; }
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #111111; background: #ffffff; }
@media (min-width: 990px) {
  html:has(.page-wrapper), html:has(.page-wrapper) body { height: 100dvh; overflow: hidden; }
  .page-wrapper { height: 100dvh; overflow-y: auto; }
}
.header { display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 32px; background: #ffffff; border-bottom: 1px solid #e5e5e5; }
.header a { color: rgb(17, 17, 17); font-size: 14px; text-decoration: none; }
.grid { display: grid; grid-template-columns: var(--margin-4xl) repeat(12, minmax(0, 1fr)) var(--margin-4xl); grid-template-areas: 'column-0 column-1 column-2 column-3 column-4 column-5 column-6 column-7 column-8 column-9 column-10 column-11 column-12 column-13'; }
.section { display: grid; grid-template-columns: var(--margin-4xl) repeat(12, minmax(0, 1fr)) var(--margin-4xl); min-height: 48px; }
`;

function loadHorizonBaseCss(): string {
  const liveHorizonPath = "E:/calder-theme-test/assets/base.css";
  if (fs.existsSync(liveHorizonPath)) {
    return `${fs.readFileSync(liveHorizonPath, "utf8")}\n${FALLBACK_HORIZON_BASE_CSS}`;
  }
  return FALLBACK_HORIZON_BASE_CSS;
}

const HORIZON_CSS = loadHorizonBaseCss();
const SCREENSHOT_DIR = path.resolve(
  "E:/orca/workspaces/openlanding.page/.orca-pipeline/task_7fd0e602452f/qa-screenshots"
);

function buildPageHtml(slug: string, assetFiles: Record<string, string>, baseOnly = false): string {
  const manifest = loadShopifyManifest(slug)!;
  const files = buildShopifyBundleFiles(manifest);
  const root = manifest.bundleFolder;

  for (const [k, v] of Object.entries(files)) {
    if (k.startsWith(`${root}/assets/`) && typeof v === "string") {
      assetFiles[k.slice(`${root}/assets/`.length)] = v;
    }
  }

  let sectionsHtml = "";
  if (!baseOnly) {
    const pageJson = JSON.parse(files[`${root}/${manifest.pageTemplatePath}`] as string) as {
      sections: Record<string, { type: string; settings: Record<string, string | number | boolean> }>;
      order: string[];
    };
    sectionsHtml = pageJson.order
      .map((key, idx) => {
        const entry = pageJson.sections[key];
        const rawLiquid = files[`${root}/sections/${entry.type}.liquid`] as string;
        const withoutSchema = rawLiquid.split("{% schema %}")[0];
        const html = withoutSchema
          .replace(/\{\{\s*'([^']+)'\s*\|\s*asset_url\s*\|\s*stylesheet_tag\s*\}\}/g, '<link rel="stylesheet" href="/assets/$1">')
          .replace(/\{\{\s*'([^']+)'\s*\|\s*asset_url\s*\}\}/g, "/assets/$1")
          .replace(/\{%-?\s*if\s+section\.settings\.enable_live_runtime\s*-?%\}/g, "")
          .replace(/\{%-?\s*if\s+section\.settings\.load_google_fonts\s*-?%\}([\s\S]*?)\{%-?\s*endif\s*-?%\}/g, "")
          .replace(/\{%-?\s*if\s+section\.settings\.featured_product[\s\S]*?\{%-?\s*endif\s*-?%\}/g, "")
          .replace(/\{%-?\s*if\s+section\.settings\.show_template_chrome\s*-?%\}false\{%-?\s*else\s*-?%\}true\{%-?\s*endif\s*-?%\}/g, "true")
          .replace(/\{%-?\s*endif\s*-?%\}/g, "")
          .replace(/\{\{\s*section\.id\s*\}\}/g, `sec-${idx + 1}`)
          .replace(/\{\{\s*section\.settings\.enable_live_runtime\s*\}\}/g, "true")
          .replace(/\{\{\s*section\.settings\.background_color\s*\}\}/g, String(entry.settings.background_color ?? manifest.palette.background))
          .replace(/\{\{\s*section\.settings\.text_color\s*\}\}/g, String(entry.settings.text_color ?? manifest.palette.text))
          .replace(/\{\{\s*section\.settings\.accent_color\s*\}\}/g, String(entry.settings.accent_color ?? manifest.palette.accent))
          .replace(/\{\{\s*section\.settings\.padding_top\s*\}\}/g, "0")
          .replace(/\{\{\s*section\.settings\.padding_bottom\s*\}\}/g, "0");

        return `<section id="shopify-section-sec-${idx + 1}" class="shopify-section ol-${slug}-shopify-section">${html}</section>`;
      })
      .join("\n");
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script type="importmap">{"imports":{"@theme/horizon":"data:text/javascript,export default {}"}}</script>
  <style id="horizon-base">${HORIZON_CSS}</style>
</head>
<body>
  <div class="page-wrapper">
    <div id="header-group">
      <header id="header-component" class="header">
        <a id="horizon-brand" href="/">Merchant Store</a>
        <nav><a id="horizon-nav-link" href="/collections/all">Catalog</a></nav>
      </header>
    </div>
    <main id="MainContent" class="content-for-layout">
      ${sectionsHtml}
    </main>
  </div>
</body>
</html>`;
}

test.describe("Shopify Horizon 1:1 3D & Full-Animation Runtime", () => {
  let server: http.Server;
  let baseUrl = "";
  const assetFiles: Record<string, string> = {};

  test.beforeAll(async () => {
    server = http.createServer((req, res) => {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      if (url.pathname.startsWith("/assets/")) {
        const name = url.pathname.slice("/assets/".length);
        const content = assetFiles[name];
        if (content !== undefined) {
          res.writeHead(200, {
            "content-type": name.endsWith(".css")
              ? "text/css; charset=utf-8"
              : "application/javascript; charset=utf-8",
          });
          res.end(content);
          return;
        }
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      if (url.pathname === "/baseline") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(buildPageHtml("synapxe", assetFiles, true));
        return;
      }
      const slugMatch = /^\/pages\/([a-z0-9-]+)$/.exec(url.pathname);
      if (slugMatch) {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(buildPageHtml(slugMatch[1], assetFiles, false));
        return;
      }
      res.writeHead(404);
      res.end("Not found");
    });

    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => {
        const addr = server.address() as { port: number };
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  test.afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  for (const slug of ["synapxe", "lumen", "celestial-horizon", "razorline", "strata", "calder"] as const) {
    test(`${slug}: mounts live 1:1 runtime inside Horizon with header isolation and zero errors`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (err) => pageErrors.push(err.message));

      // 1. Measure baseline Horizon header
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${baseUrl}/baseline`, { waitUntil: "domcontentloaded" });
      const baselineHeader = await page.evaluate(() => {
        const header = document.getElementById("header-component")!;
        const link = document.getElementById("horizon-nav-link")!;
        const cs = getComputedStyle(link);
        return { height: header.getBoundingClientRect().height, fontSize: cs.fontSize, color: cs.color };
      });

      // 2. Load live Shopify page served over real HTTP ESM
      await page.goto(`${baseUrl}/pages/${slug}`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(`[data-ol-template="${slug}"][data-ol-live-ready="true"]`, {
        state: "attached",
        timeout: 10_000,
      });
      await page.waitForTimeout(300);

      // Assert Horizon header is untouched
      const afterHeader = await page.evaluate(() => {
        const header = document.getElementById("header-component")!;
        const link = document.getElementById("horizon-nav-link")!;
        const cs = getComputedStyle(link);
        return { height: header.getBoundingClientRect().height, fontSize: cs.fontSize, color: cs.color };
      });
      expect(Math.abs(afterHeader.height - baselineHeader.height)).toBeLessThanOrEqual(1);
      expect(afterHeader.fontSize).toBe(baselineHeader.fontSize);
      expect(afterHeader.color).toBe(baselineHeader.color);

      // Assert zero horizontal overflow on desktop
      const desktopOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      );
      expect(desktopOverflow).toBe(true);

      // Theme Editor lifecycle check on synapxe
      if (slug === "synapxe") {
        await page.evaluate(() => {
          const sec = document.querySelector(".ol-synapxe-shopify-section");
          sec?.dispatchEvent(new CustomEvent("shopify:section:unload", { bubbles: true }));
        });
        await page.waitForTimeout(100);
        await page.evaluate(() => {
          const sec = document.querySelector(".ol-synapxe-shopify-section");
          sec?.dispatchEvent(new CustomEvent("shopify:section:load", { bubbles: true }));
        });
        await page.waitForTimeout(250);
        const liveRootCount = await page.locator(".ol-synapxe-live-root").count();
        expect(liveRootCount).toBe(1);
      }

      fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `3d-horizon-${slug}-desktop.png`) });

      // Mobile 390x844
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(150);
      const mobileOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      );
      expect(mobileOverflow).toBe(true);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `3d-horizon-${slug}-mobile.png`) });

      expect(pageErrors).toEqual([]);
    });
  }
});
