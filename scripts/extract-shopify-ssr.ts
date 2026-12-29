import fs from "node:fs";
import path from "node:path";
import { PUBLIC_TEMPLATES } from "../src/lib/seo";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import { sanitizeCssDataUrls } from "../src/lib/shopify/css-scoper";
import {
  extractFromHtmlDocument,
  type ExtractedStandaloneTemplate,
  type ShopifySsrSnapshot,
} from "../src/lib/shopify/standalone-html";
import { loadOrBuildWebflowManifest } from "../src/lib/webflow/loader";
import { resolveRouteDir } from "./template-files";

type WebflowAssets = NonNullable<Parameters<typeof extractFromHtmlDocument>[2]>;

function loadFromNextSsr(
  slug: string,
  assets: WebflowAssets = [],
  cwd = process.cwd()
): ExtractedStandaloneTemplate | null {
  const routeDir = resolveRouteDir(slug);
  const ssrHtmlPath = path.join(cwd, ".next", "server", "app", `${routeDir}.html`);
  if (!fs.existsSync(ssrHtmlPath)) return null;

  let rawHtml: string;
  try {
    rawHtml = fs.readFileSync(ssrHtmlPath, "utf8");
  } catch {
    return null;
  }
  if (rawHtml.includes("Offline CI fixture")) return null;

  const nextRoot = path.resolve(cwd, ".next");
  const cssParts: string[] = [];

  for (const match of rawHtml.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi)) {
    const href = match[1];
    if (!href.startsWith("/_next/static/")) continue;
    const rel = href.replace(/^\/_next\//, "");
    const resolved = path.resolve(nextRoot, rel);
    if (!resolved.startsWith(nextRoot + path.sep) || !fs.existsSync(resolved)) continue;
    try {
      const css = fs.readFileSync(resolved, "utf8").trim();
      if (css) cssParts.push(css);
    } catch {
      // Ignore unreadable chunk
    }
  }

  for (const match of rawHtml.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const css = match[1].trim();
    if (css) cssParts.push(css);
  }

  const extractedCss = cssParts.length > 0 ? cssParts.join("\n\n") : null;
  const extracted = extractFromHtmlDocument(rawHtml, extractedCss, assets);
  if (!extracted) return null;
  const hasStageMarkup =
    Boolean(extracted.fallbackBodyHtml) &&
    (extracted.fallbackBodyHtml!.length >= 1500 || /<canvas\b/i.test(extracted.fallbackBodyHtml!));
  if (extracted.contentSections.length === 0 && !hasStageMarkup) {
    return null;
  }
  return extracted;
}

function loadFromStandaloneDownload(
  slug: string,
  assets: WebflowAssets = [],
  cwd = process.cwd()
): ExtractedStandaloneTemplate | null {
  const htmlPath = [
    path.join(resolveImportedHtmlCacheDir(cwd), `${slug}.html`),
    path.join(resolveLocalDownloadsDir(cwd), `${slug}.html`),
  ].find((candidate) => fs.existsSync(candidate));
  if (!htmlPath) return null;

  let raw: string;
  try {
    raw = fs.readFileSync(htmlPath, "utf8");
  } catch {
    return null;
  }
  if (raw.includes("Offline CI fixture")) return null;

  const styleBlocks = [...raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1].trim())
    .filter(Boolean);
  const extractedCss = styleBlocks.length > 0 ? styleBlocks.join("\n\n") : null;

  return extractFromHtmlDocument(raw, extractedCss, assets);
}

const outDir = path.join(process.cwd(), "public", "copy", "shopify-ssr");
fs.mkdirSync(outDir, { recursive: true });

const requestedSlugs = new Set(process.argv.slice(2).filter((arg) => !arg.startsWith("--")));
const targets =
  requestedSlugs.size > 0
    ? PUBLIC_TEMPLATES.filter((t) => requestedSlugs.has(t.slug))
    : PUBLIC_TEMPLATES;

let written = 0;
let unchanged = 0;
const failures: string[] = [];

for (const template of targets) {
  const slug = template.slug;
  const webflow = loadOrBuildWebflowManifest(slug);
  const assets = webflow?.assets ?? [];
  const extracted = loadFromNextSsr(slug, assets) ?? loadFromStandaloneDownload(slug, assets);

  if (!extracted || (extracted.contentSections.length === 0 && !extracted.fallbackBodyHtml)) {
    // Keep an already-committed snapshot when running offline without imported R2 HTML.
    if (requestedSlugs.size === 0 && fs.existsSync(path.join(outDir, `${slug}.json`))) {
      unchanged += 1;
      continue;
    }
    failures.push(slug);
    continue;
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
  const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : null;
  if (existing === json) {
    unchanged += 1;
    continue;
  }

  fs.writeFileSync(outPath, json, "utf8");
  written += 1;
}

if (failures.length > 0) {
  console.error(`Failed to extract SSR/standalone HTML for ${failures.length} templates: ${failures.join(", ")}`);
  process.exit(1);
}

console.log(`shopify-ssr snapshots: ${written} written, ${unchanged} unchanged (${PUBLIC_TEMPLATES.length} total)`);
