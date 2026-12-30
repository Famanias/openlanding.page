import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { PUBLIC_TEMPLATES } from "../src/lib/seo";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import { sanitizeCssDataUrls } from "../src/lib/shopify/css-scoper";
import {
  extractFromHtmlDocument,
  injectCanvasStaticFallback,
  type ExtractedStandaloneTemplate,
  type ShopifySsrSnapshot,
} from "../src/lib/shopify/standalone-html";
import { loadOrBuildWebflowManifest } from "../src/lib/webflow/loader";
import { resolveRouteDir } from "./template-files";

type WebflowAssets = NonNullable<Parameters<typeof extractFromHtmlDocument>[2]>;

export function extractInlineStyleBlocks(rawHtml: string): {
  unconditionalCss: string[];
  noscriptCss: string[];
} {
  const noscriptCss: string[] = [];
  const withoutNoscript = rawHtml.replace(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi, (_full, inner: string) => {
    for (const styleMatch of inner.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      const css = styleMatch[1].trim();
      if (css) noscriptCss.push(css);
    }
    return "";
  });

  const unconditionalCss: string[] = [];
  for (const match of withoutNoscript.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const css = match[1].trim();
    if (css) unconditionalCss.push(css);
  }

  return { unconditionalCss, noscriptCss };
}

export function resolveExtractionTargets(rawArgs: readonly string[]) {
  const requested = rawArgs.filter((arg) => !arg.startsWith("--"));
  if (requested.length === 0) {
    return { requestedSlugs: new Set<string>(), targets: PUBLIC_TEMPLATES };
  }

  const known = new Set<string>(PUBLIC_TEMPLATES.map((t) => t.slug));
  const unknown = [...new Set(requested.filter((slug) => !known.has(slug)))];
  if (unknown.length > 0) {
    throw new Error(`Unknown template slug(s): ${unknown.join(", ")}`);
  }

  const requestedSlugs = new Set(requested);
  return {
    requestedSlugs,
    targets: PUBLIC_TEMPLATES.filter((t) => requestedSlugs.has(t.slug)),
  };
}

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

  const { unconditionalCss, noscriptCss } = extractInlineStyleBlocks(rawHtml);
  cssParts.push(...unconditionalCss);

  const extractedCss = cssParts.length > 0 ? cssParts.join("\n\n") : null;
  const extractedNoscriptCss = noscriptCss.length > 0 ? noscriptCss.join("\n\n") : null;
  const extracted = extractFromHtmlDocument(rawHtml, extractedCss, assets, extractedNoscriptCss);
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

  const { unconditionalCss, noscriptCss } = extractInlineStyleBlocks(raw);
  const extractedCss = unconditionalCss.length > 0 ? unconditionalCss.join("\n\n") : null;
  const extractedNoscriptCss = noscriptCss.length > 0 ? noscriptCss.join("\n\n") : null;

  return extractFromHtmlDocument(raw, extractedCss, assets, extractedNoscriptCss);
}

export function runExtractShopifySsr(rawArgs: readonly string[] = process.argv.slice(2), cwd = process.cwd()): void {
  const outDir = path.join(cwd, "public", "copy", "shopify-ssr");
  fs.mkdirSync(outDir, { recursive: true });

  const { requestedSlugs, targets } = resolveExtractionTargets(rawArgs);

  let written = 0;
  let unchanged = 0;
  const failures: string[] = [];

  for (const template of targets) {
    const slug = template.slug;
    const webflow = loadOrBuildWebflowManifest(slug);
    const assets = webflow?.assets ?? [];
    const extracted = loadFromNextSsr(slug, assets, cwd) ?? loadFromStandaloneDownload(slug, assets, cwd);

    if (!extracted || (extracted.contentSections.length === 0 && !extracted.fallbackBodyHtml)) {
      // Keep an already-committed snapshot when running offline without imported R2 HTML.
      if (requestedSlugs.size === 0 && fs.existsSync(path.join(outDir, `${slug}.json`))) {
        unchanged += 1;
        continue;
      }
      failures.push(slug);
      continue;
    }

    const sanitizedNoscriptCss = extracted.noscriptCss ? sanitizeCssDataUrls(extracted.noscriptCss).trim() : "";
    const fallbackBodyHtml = injectCanvasStaticFallback(
      extracted.fallbackBodyHtml,
      slug,
      template.title,
      cwd
    );

    const snapshot: ShopifySsrSnapshot = {
      slug,
      rootStateClasses: extracted.rootStateClasses,
      canvasClasses: extracted.canvasClasses,
      extractedCss: extracted.extractedCss ? sanitizeCssDataUrls(extracted.extractedCss) : "",
      ...(sanitizedNoscriptCss ? { noscriptCss: sanitizedNoscriptCss } : {}),
      headerHtml: extracted.headerHtml,
      footerHtml: extracted.footerHtml,
      contentSections: extracted.contentSections,
      fallbackBodyHtml,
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
    throw new Error(
      `Failed to extract SSR/standalone HTML for ${failures.length} templates: ${failures.join(", ")}`
    );
  }

  console.log(`shopify-ssr snapshots: ${written} written, ${unchanged} unchanged (${targets.length} targeted, ${PUBLIC_TEMPLATES.length} total)`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    runExtractShopifySsr(process.argv.slice(2));
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
