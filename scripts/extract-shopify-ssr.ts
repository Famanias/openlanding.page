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

type WebflowAssets = NonNullable<Parameters<typeof extractFromHtmlDocument>[2]>;

function loadFromNextSsr(
  slug: string,
  assets: WebflowAssets = [],
  cwd = process.cwd()
): ExtractedStandaloneTemplate | null {
  const ssrHtmlPath = path.join(cwd, ".next", "server", "app", `${slug}.html`);
  if (!fs.existsSync(ssrHtmlPath)) return null;

  let rawHtml: string;
  try {
    rawHtml = fs.readFileSync(ssrHtmlPath, "utf8");
  } catch {
    return null;
  }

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
  if (extracted.contentSections.length === 0 && (!extracted.fallbackBodyHtml || extracted.fallbackBodyHtml.length < 1500)) {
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

  const styleBlocks = [...raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1].trim())
    .filter(Boolean);
  const extractedCss = styleBlocks.length > 0 ? styleBlocks.join("\n\n") : null;

  return extractFromHtmlDocument(raw, extractedCss, assets);
}

const slugIdx = process.argv.indexOf("--slug");
let targetSlug: string | undefined;
if (slugIdx !== -1) {
  targetSlug = process.argv[slugIdx + 1]?.trim().toLowerCase();
  if (!targetSlug || targetSlug.startsWith("--")) {
    console.error("Missing value for --slug");
    process.exit(1);
  }
}

const templates = targetSlug
  ? PUBLIC_TEMPLATES.filter((template) => template.slug === targetSlug)
  : PUBLIC_TEMPLATES;

if (targetSlug && templates.length === 0) {
  console.error(`Unknown template slug: ${targetSlug}`);
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "copy", "shopify-ssr");
fs.mkdirSync(outDir, { recursive: true });

let written = 0;
let unchanged = 0;
const failures: string[] = [];

for (const template of templates) {
  const slug = template.slug;
  const webflow = loadOrBuildWebflowManifest(slug);
  const assets = webflow?.assets ?? [];
  const extracted = loadFromNextSsr(slug, assets) ?? loadFromStandaloneDownload(slug, assets);

  if (!extracted || (extracted.contentSections.length === 0 && !extracted.fallbackBodyHtml)) {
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

console.log(`shopify-ssr snapshots: ${written} written, ${unchanged} unchanged (${templates.length} total)`);
