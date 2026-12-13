import fs from "node:fs";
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

function renderLiquidSectionsHtml(slug: string): {
  css: string;
  js: string | null;
  sectionsHtml: string;
} {
  const manifest = loadShopifyManifest(slug);
  if (!manifest) throw new Error(`Unknown template slug: ${slug}`);
  const files = buildShopifyBundleFiles(manifest);
  const root = manifest.bundleFolder;
  const css = files[`${root}/assets/${manifest.stylesheetAsset}`] as string;
  const js = manifest.scriptAsset
    ? (files[`${root}/assets/${manifest.scriptAsset}`] as string)
    : null;

  const pageJson = JSON.parse(
    files[`${root}/${manifest.pageTemplatePath}`] as string
  ) as {
    sections: Record<string, { type: string; settings: Record<string, string | number | boolean> }>;
    order: string[];
  };

  const renderedBlocks = pageJson.order.map((key, idx) => {
    const entry = pageJson.sections[key];
    const rawLiquid = files[`${root}/sections/${entry.type}.liquid`] as string;
    const withoutSchema = rawLiquid.split("{% schema %}")[0];
    // Strip Liquid asset/script/conditional tags to simulate Shopify's server-rendered section HTML
    const html = withoutSchema
      .replace(/\{\{\s*'[^']+'\s*\|\s*asset_url\s*\|\s*stylesheet_tag\s*\}\}/g, "")
      .replace(/<script[^>]*asset_url[^>]*><\/script>/g, "")
      .replace(/\{%-?\s*if\s+section\.settings\.load_google_fonts\s*-?%\}([\s\S]*?)\{%-?\s*endif\s*-?%\}/g, "")
      .replace(/\{%-?\s*if\s+section\.settings\.featured_product[\s\S]*?\{%-?\s*endif\s*-?%\}/g, "")
      .replace(/\{\{\s*section\.id\s*\}\}/g, `sec-${idx + 1}`)
      .replace(/\{\{\s*section\.settings\.background_color\s*\}\}/g, String(entry.settings.background_color ?? manifest.palette.background))
      .replace(/\{\{\s*section\.settings\.text_color\s*\}\}/g, String(entry.settings.text_color ?? manifest.palette.text))
      .replace(/\{\{\s*section\.settings\.accent_color\s*\}\}/g, String(entry.settings.accent_color ?? manifest.palette.accent))
      .replace(/\{\{\s*section\.settings\.padding_top\s*\}\}/g, "0")
      .replace(/\{\{\s*section\.settings\.padding_bottom\s*\}\}/g, "0");

    return `<section id="shopify-section-sec-${idx + 1}" class="shopify-section ol-${slug}-shopify-section">${html}</section>`;
  });

  return { css, js, sectionsHtml: renderedBlocks.join("\n") };
}

function buildHorizonShellHtml(horizonCss: string, bodyContent = "", overlayCss = "", overlayJs: string | null = null): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style id="horizon-base">${horizonCss}</style>
  ${overlayCss ? `<style id="ol-overlay">${overlayCss}</style>` : ""}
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
      ${bodyContent}
    </main>
  </div>
  ${overlayJs ? `<script type="module">${overlayJs}</script>` : ""}
</body>
</html>`;
}

const HORIZON_CSS = loadHorizonBaseCss();
const SCREENSHOT_DIR = path.resolve(
  "E:/orca/workspaces/openlanding.page/.orca-pipeline/task_761289e50b7a/qa-screenshots"
);

test.describe("Shopify Horizon CSS isolation & visual rendering", () => {
  for (const slug of ["razorline", "synapxe", "strata", "calder"] as const) {
    test(`${slug}: isolates Horizon header and renders cleanly at 1440x900 and 390x844`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      // 1. Measure baseline Horizon header before injecting overlay CSS
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.setContent(buildHorizonShellHtml(HORIZON_CSS), { waitUntil: "domcontentloaded" });
      const baselineHeader = await page.evaluate(() => {
        const header = document.getElementById("header-component")!;
        const link = document.getElementById("horizon-nav-link")!;
        const cs = getComputedStyle(link);
        return {
          height: header.getBoundingClientRect().height,
          fontSize: cs.fontSize,
          color: cs.color,
        };
      });

      // 2. Render template overlay inside Horizon shell
      const { css, js, sectionsHtml } = renderLiquidSectionsHtml(slug);
      await page.setContent(buildHorizonShellHtml(HORIZON_CSS, sectionsHtml, css, js), {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(150);

      // Assert Horizon header is completely unaffected by template CSS
      const afterHeader = await page.evaluate(() => {
        const header = document.getElementById("header-component")!;
        const link = document.getElementById("horizon-nav-link")!;
        const cs = getComputedStyle(link);
        return {
          height: header.getBoundingClientRect().height,
          fontSize: cs.fontSize,
          color: cs.color,
        };
      });
      expect(Math.abs(afterHeader.height - baselineHeader.height)).toBeLessThanOrEqual(1);
      expect(afterHeader.fontSize).toBe(baselineHeader.fontSize);
      expect(afterHeader.color).toBe(baselineHeader.color);

      // Assert zero horizontal overflow on desktop 1440px
      const desktopOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      );
      expect(desktopOverflow).toBe(true);

      // Template-specific assertions at 1440x900
      if (slug === "synapxe") {
        const gridInfo = await page.evaluate(() => {
          const sec = [...document.querySelectorAll("section")].find((s) =>
            s.textContent?.includes("MODULAR LOADOUT ARCHIVE")
          );
          const grid = sec?.querySelector(".grid");
          if (!grid) return null;
          const cols = getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length;
          const cardWidths = [...grid.children].map((c) => c.getBoundingClientRect().width);
          return { cols, minWidth: Math.min(...cardWidths) };
        });
        expect(gridInfo).not.toBeNull();
        expect(gridInfo!.cols).toBeGreaterThanOrEqual(3);
        expect(gridInfo!.cols).toBeLessThanOrEqual(4);
        expect(gridInfo!.minWidth).toBeGreaterThanOrEqual(280);
      }

      if (slug === "strata") {
        const visibleHeadings = await page.evaluate(() => {
          const targets = [
            "FORMED BY EARTH",
            "Some objects fill a room",
          ];
          return targets.map((text) => {
            const el = [...document.querySelectorAll("h1, h2, p")].find((n) =>
              n.textContent?.includes(text)
            );
            if (!el) return { text, found: false, opacity: 0, height: 0 };
            return {
              text,
              found: true,
              opacity: parseFloat(getComputedStyle(el).opacity),
              height: el.getBoundingClientRect().height,
            };
          });
        });
        for (const h of visibleHeadings) {
          expect(h.found, h.text).toBe(true);
          expect(h.opacity, h.text).toBeGreaterThanOrEqual(0.9);
          expect(h.height, h.text).toBeGreaterThan(20);
        }

        // Scroll Horizon's .page-wrapper without console errors
        await page.evaluate(() => {
          const pw = document.querySelector(".page-wrapper");
          if (pw) pw.scrollTop = 1200;
        });
        await page.waitForTimeout(100);
      }

      if (slug === "razorline") {
        const razorInfo = await page.evaluate(() => ({
          sectionCount: document.querySelectorAll(".ol-razorline section").length,
          text: document.body.innerText,
          hasDataUrlImg: [...document.querySelectorAll("img")].some((img) =>
            (img.getAttribute("src") ?? "").startsWith("data:")
          ),
        }));
        expect(razorInfo.sectionCount).toBeGreaterThanOrEqual(7);
        expect(razorInfo.text).toContain("RL-01");
        expect(razorInfo.text).not.toContain("Main Landing Page");
        expect(razorInfo.hasDataUrlImg).toBe(false);
      }

      fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `horizon-${slug}-desktop.png`),
      });

      // 3. Mobile 390x844 check
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(100);
      const mobileOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      );
      expect(mobileOverflow).toBe(true);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `horizon-${slug}-mobile.png`),
      });

      expect(consoleErrors).toEqual([]);
    });
  }
});
