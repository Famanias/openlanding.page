import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "../site";
import type { WebflowAssetEntry } from "../webflow/manifest";

export interface ExtractedStandaloneTemplate {
  wrapperClasses: string;
  rootStateClasses: string;
  canvasClasses: string;
  extractedCss: string | null;
  headerHtml: string | null;
  footerHtml: string | null;
  contentSections: string[];
  fallbackBodyHtml: string | null;
}

export interface ShopifySsrSnapshot {
  slug: string;
  rootStateClasses: string;
  canvasClasses: string;
  extractedCss: string;
  headerHtml: string | null;
  footerHtml: string | null;
  contentSections: string[];
  fallbackBodyHtml: string | null;
}

const ROOT_STATE_CLASS_RE = /^(?:dark|light|hero-entered|is-loaded|is-ready|loaded)$/i;
const READY_STATE_CLASSES = ["is-loaded", "hero-entered", "is-ready"] as const;

/**
 * Scan top-level balanced tags (e.g. <section>...</section>) without splitting nested tags of the same name.
 */
export function extractTopLevelTags(html: string, tagName: string): string[] {
  const results: string[] = [];
  const tokenRe = new RegExp(`<(\\/?)${tagName}(?=[\\s>/])[^>]*>`, "gi");
  let depth = 0;
  let startIndex = -1;

  for (const match of html.matchAll(tokenRe)) {
    const isClose = match[1] === "/";
    const idx = match.index ?? 0;
    if (!isClose) {
      if (depth === 0) startIndex = idx;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0 && startIndex !== -1) {
        results.push(html.slice(startIndex, idx + match[0].length));
        startIndex = -1;
      }
    }
  }
  return results;
}

function decodeBasicEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/gi, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html: string): string {
  return decodeBasicEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function inferSectionTitleFromHtml(sectionHtml: string, fallbackIndex: number): string {
  const openTag = /^<section\b([^>]*)>/i.exec(sectionHtml)?.[1] ?? "";
  const ariaLabel = /\baria-label=["']([^"']+)["']/i.exec(openTag)?.[1];
  if (ariaLabel && ariaLabel.trim()) {
    return decodeBasicEntities(ariaLabel).trim();
  }

  const headingMatch = /<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/i.exec(sectionHtml);
  if (headingMatch) {
    const text = stripTags(headingMatch[1]);
    if (text && text.length >= 2) return text;
  }

  const idMatch = /\bid=["']([^"']+)["']/i.exec(openTag)?.[1];
  if (idMatch && idMatch.trim()) {
    return idMatch
      .trim()
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  return `Section ${fallbackIndex}`;
}

export function inferSectionSummaryFromHtml(sectionHtml: string, fallback: string): string {
  const pMatch = /<p\b[^>]*>([\s\S]*?)<\/p>/i.exec(sectionHtml);
  if (pMatch) {
    const text = stripTags(pMatch[1]);
    if (text.length >= 12) {
      return text.length > 220 ? `${text.slice(0, 217).trimEnd()}...` : text;
    }
  }
  return fallback;
}

function deduplicateImageAssets(assets: readonly WebflowAssetEntry[]): WebflowAssetEntry[] {
  const candidates = assets.filter(
    (a) =>
      a.contentType.startsWith("image/") &&
      !/^data:/i.test(a.publicPath) &&
      !/\/gallery\/|preview-1600/i.test(a.publicPath)
  );

  // Deduplicate by filename stem (ignoring extension), preferring .webp then .png.
  const byStem = new Map<string, WebflowAssetEntry>();
  const rank = (fileName: string): number => {
    const lower = fileName.toLowerCase();
    if (lower.endsWith(".webp")) return 3;
    if (lower.endsWith(".png")) return 2;
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return 1;
    return 0;
  };

  for (const asset of candidates) {
    const stem = asset.fileName.replace(/\.[^.]+$/, "").toLowerCase();
    const existing = byStem.get(stem);
    if (!existing || rank(asset.fileName) > rank(existing.fileName)) {
      byStem.set(stem, asset);
    }
  }

  return [...byStem.values()];
}

export function sanitizeExtractedHtml(html: string, assets: readonly WebflowAssetEntry[]): string {
  const imageAssets = deduplicateImageAssets(assets);
  let assetIdx = 0;

  let clean = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/\{\{/g, "&#123;&#123;")
    .replace(/\}\}/g, "&#125;&#125;")
    .replace(/\{%/g, "&#123;%")
    .replace(/%\}/g, "%&#125;");

  // Replace embedded data:image/ or data:font/ URLs with canonical template asset URLs or about:blank.
  clean = clean.replace(/data:(?:image|font)\/[^"')>\s]+/gi, (match) => {
    if (/^data:image\//i.test(match) && imageAssets.length > 0) {
      const asset = imageAssets[assetIdx % imageAssets.length];
      assetIdx += 1;
      return asset.publicPath.startsWith("/") ? `${SITE_URL}${asset.publicPath}` : asset.publicPath;
    }
    return "about:blank";
  });

  // Rewrite root-relative src="/..." and href="/..." (preserving //...) to canonical SITE_URL.
  clean = clean.replace(
    /\b(src|href|poster)=(["'])(\/(?!\/)[^"']*)\2/gi,
    (_m, attr: string, quote: string, relPath: string) => `${attr}=${quote}${SITE_URL}${relPath}${quote}`
  );

  return clean.trim();
}

function splitWrapperClasses(
  rawClasses: Array<string | undefined | null>,
  extractedCss: string | null
): { rootStateClasses: string; canvasClasses: string; wrapperClasses: string } {
  const rootSet = new Set<string>();
  const canvasSet = new Set<string>();

  for (const raw of rawClasses) {
    if (!raw) continue;
    for (const token of raw.split(/\s+/)) {
      const cls = token.trim();
      if (!cls) continue;
      if (ROOT_STATE_CLASS_RE.test(cls)) rootSet.add(cls);
      else canvasSet.add(cls);
    }
  }

  if (extractedCss) {
    for (const cls of READY_STATE_CLASSES) {
      if (new RegExp(`\\.${cls}\\b`).test(extractedCss)) {
        rootSet.add(cls);
      }
    }
  }

  const rootStateClasses = [...rootSet].join(" ");
  const canvasClasses = [...canvasSet].join(" ");
  const wrapperClasses = [rootStateClasses, canvasClasses].filter(Boolean).join(" ");
  return { rootStateClasses, canvasClasses, wrapperClasses };
}

export function extractFromHtmlDocument(
  rawHtml: string,
  extractedCss: string | null,
  assets: readonly WebflowAssetEntry[] = []
): ExtractedStandaloneTemplate | null {
  const bodyMatch = /<body([^>]*)>([\s\S]*?)<\/body>/i.exec(rawHtml);
  if (!bodyMatch) return null;

  const htmlTagMatch = /<html([^>]*)>/i.exec(rawHtml);
  const htmlClassMatch = /\bclass=["']([^"']+)["']/i.exec(htmlTagMatch?.[1] ?? "");
  const bodyAttrs = bodyMatch[1] ?? "";
  const bodyClassMatch = /\bclass=["']([^"']+)["']/i.exec(bodyAttrs);
  const bodyContent = bodyMatch[2].replace(/<script\b[\s\S]*?<\/script>/gi, "");

  const rootMatch = /<div\b[^>]*id=["']standalone-root["'][^>]*>\s*<div\b[^>]*class=["']([^"']+)["']/i.exec(
    bodyContent
  );

  const { rootStateClasses, canvasClasses, wrapperClasses } = splitWrapperClasses(
    [htmlClassMatch?.[1], bodyClassMatch?.[1], rootMatch?.[1]],
    extractedCss
  );

  const headers = extractTopLevelTags(bodyContent, "header");
  const footers = extractTopLevelTags(bodyContent, "footer");

  const mainMatch = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(bodyContent);
  const mainSections = mainMatch ? extractTopLevelTags(mainMatch[1], "section") : [];
  const allBodySections = extractTopLevelTags(bodyContent, "section");
  const rawSections = allBodySections.length > mainSections.length ? allBodySections : mainSections;
  const contentScope = mainMatch ? mainMatch[1] : bodyContent;

  const contentSections = rawSections.map((s) => sanitizeExtractedHtml(s, assets)).filter(Boolean);
  const headerHtml = headers[0] ? sanitizeExtractedHtml(headers[0], assets) : null;
  const footerHtml =
    footers.length > 0 ? sanitizeExtractedHtml(footers[footers.length - 1], assets) : null;

  const isClientOnlyStub =
    contentSections.length === 0 &&
    /<div\b[^>]*id=["']root["'][^>]*>/i.test(contentScope) &&
    contentScope.trim().length < 1500;

  const fallbackBodyHtml =
    contentSections.length === 0 && !isClientOnlyStub
      ? sanitizeExtractedHtml(contentScope, assets) || null
      : null;

  return {
    wrapperClasses,
    rootStateClasses,
    canvasClasses,
    extractedCss,
    headerHtml,
    footerHtml,
    contentSections,
    fallbackBodyHtml,
  };
}

/**
 * Tier 1: Extract directly from Next.js pre-rendered `.next/server/app/<slug>.html` + linked CSS chunks.
 */
export function loadFromNextSsr(
  slug: string,
  assets: readonly WebflowAssetEntry[] = [],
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

/**
 * Tier 2: Load committed compact SSR snapshot from `public/copy/shopify-ssr/<slug>.json`.
 */
export function loadFromSsrSnapshot(slug: string, cwd = process.cwd()): ExtractedStandaloneTemplate | null {
  const snapPath = path.join(cwd, "public", "copy", "shopify-ssr", `${slug}.json`);
  if (!fs.existsSync(snapPath)) return null;

  try {
    const snap = JSON.parse(fs.readFileSync(snapPath, "utf8")) as ShopifySsrSnapshot;
    const wrapperClasses = [snap.rootStateClasses, snap.canvasClasses].filter(Boolean).join(" ");
    return {
      wrapperClasses,
      rootStateClasses: snap.rootStateClasses ?? "",
      canvasClasses: snap.canvasClasses ?? "",
      extractedCss: snap.extractedCss || null,
      headerHtml: snap.headerHtml ?? null,
      footerHtml: snap.footerHtml ?? null,
      contentSections: Array.isArray(snap.contentSections) ? snap.contentSections : [],
      fallbackBodyHtml: snap.fallbackBodyHtml ?? null,
    };
  } catch {
    return null;
  }
}

/**
 * Tier 3: Extract from standalone `public/downloads/<slug>.html`.
 */
export function loadFromStandaloneDownload(
  slug: string,
  assets: readonly WebflowAssetEntry[] = [],
  cwd = process.cwd()
): ExtractedStandaloneTemplate | null {
  const htmlPath = path.join(cwd, "public", "downloads", `${slug}.html`);
  if (!fs.existsSync(htmlPath)) return null;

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

export function loadStandaloneTemplateHtml(
  slug: string,
  assets: readonly WebflowAssetEntry[] = []
): ExtractedStandaloneTemplate | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  // Tier 1: Next.js SSR build output (.next/server/app/<slug>.html + .next/static CSS)
  const fromNext = loadFromNextSsr(normalized, assets);
  if (fromNext) return fromNext;

  // Tier 2: Committed compact SSR snapshot (public/copy/shopify-ssr/<slug>.json)
  const fromSnap = loadFromSsrSnapshot(normalized);
  if (fromSnap) return fromSnap;

  // Tier 3: Standalone HTML download (public/downloads/<slug>.html)
  return loadFromStandaloneDownload(normalized, assets);
}
