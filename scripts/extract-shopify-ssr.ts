import fs from "node:fs";
import path from "node:path";
import { sanitizeCssDataUrls } from "../src/lib/shopify/css-scoper";
import { loadFromNextSsr, type ShopifySsrSnapshot } from "../src/lib/shopify/standalone-html";

const SPA_STUB_SLUGS = ["halodesk", "inesvale", "nicopark", "poppypatch", "razorline", "riff"] as const;

const outDir = path.join(process.cwd(), "public", "copy", "shopify-ssr");
fs.mkdirSync(outDir, { recursive: true });

for (const slug of SPA_STUB_SLUGS) {
  const extracted = loadFromNextSsr(slug, []);
  if (!extracted || extracted.contentSections.length === 0) {
    console.error(`Failed to extract SSR HTML for ${slug}. Run "npm run build" first.`);
    process.exit(1);
  }

  const snapshot: ShopifySsrSnapshot = {
    slug,
    rootStateClasses: extracted.rootStateClasses,
    canvasClasses: extracted.canvasClasses,
    extractedCss: extracted.extractedCss ? sanitizeCssDataUrls(extracted.extractedCss) : "",
    headerHtml: extracted.headerHtml,
    footerHtml: extracted.footerHtml,
    contentSections: extracted.contentSections,
    fallbackBodyHtml: extracted.fallbackBodyHtml,
  };

  const outPath = path.join(outDir, `${slug}.json`);
  const json = JSON.stringify(snapshot);
  fs.writeFileSync(outPath, json, "utf8");
  console.log(
    `wrote ${path.relative(process.cwd(), outPath)}: ${snapshot.contentSections.length} sections, ${Math.round(json.length / 1024)} KB`
  );
}
