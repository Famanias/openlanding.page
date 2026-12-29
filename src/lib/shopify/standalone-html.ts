import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "../site";
import type { WebflowAssetEntry } from "../webflow/manifest";

export interface ExtractedStandaloneTemplate {
  wrapperClasses: string;
  rootStateClasses: string;
  canvasClasses: string;
  extractedCss: string | null;
  noscriptCss?: string | null;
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
  noscriptCss?: string;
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

export function canonicalizeAssetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return trimmed;
  const decodedAmp = trimmed.replace(/&amp;/gi, "&");
  const nextImageMatch = /^(?:https?:\/\/[^/]+)?\/_next\/image\?(.*)$/i.exec(decodedAmp);
  if (nextImageMatch) {
    const params = new URLSearchParams(nextImageMatch[1]);
    const inner = params.get("url")?.trim();
    if (inner) {
      if (inner.startsWith("/") && !inner.startsWith("//")) {
        return `${SITE_URL}${inner}`;
      }
      if (/^https?:\/\//i.test(inner)) {
        return inner;
      }
    }
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return `${SITE_URL}${trimmed}`;
  }
  return trimmed;
}

export function canonicalizeSrcSet(rawSrcSet: string): string | null {
  const candidates = rawSrcSet
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (candidates.length === 0) return null;

  let allNextImage = true;
  const rewritten: Array<{ url: string; descriptor: string }> = [];

  for (const candidate of candidates) {
    const spaceIdx = candidate.search(/\s/);
    const rawUrl = spaceIdx === -1 ? candidate : candidate.slice(0, spaceIdx);
    const descriptor = spaceIdx === -1 ? "" : candidate.slice(spaceIdx).trim();
    if (!/(?:^|\/)_next\/image\?/i.test(rawUrl)) {
      allNextImage = false;
    }
    rewritten.push({
      url: canonicalizeAssetUrl(rawUrl),
      descriptor,
    });
  }

  // Drop synthetic /_next/image srcset lists when every candidate unwraps to the same static asset URL.
  if (allNextImage) {
    const uniqueUrls = new Set(rewritten.map((entry) => entry.url));
    if (uniqueUrls.size === 1) {
      return null;
    }
  }

  return rewritten
    .map((entry) => (entry.descriptor ? `${entry.url} ${entry.descriptor}` : entry.url))
    .join(", ");
}

const SKIP_STATIC_REVEAL_TAGS = new Set([
  "script",
  "style",
  "input",
  "select",
  "textarea",
  "option",
  "source",
  "link",
  "meta",
  "br",
  "hr",
]);

const HIDDEN_OPACITY_STYLE_RE = /(?:^|;)\s*opacity\s*:\s*(?:0(?:\.0+)?|0\.00\d*)\s*(?:;|$)/i;
const FULL_CLIP_STYLE_RE =
  /(?:^|;)\s*clip-path\s*:\s*inset\(\s*(?:100%|0%?\s+100%|0%?\s+0%?\s+100%|0%?\s+0%?\s+0%?\s+100%)/i;

function markStaticRevealElements(html: string): string {
  return html.replace(/<([a-z][a-z0-9-]*)(\b[^>]*?)(\/?)>/gi, (full, tag: string, attrs: string, selfClose: string) => {
    if (SKIP_STATIC_REVEAL_TAGS.has(tag.toLowerCase())) return full;
    if (/\bdata-ol-static-reveal\b/i.test(attrs)) return full;
    if (/\baria-hidden\s*=\s*["']true["']/i.test(attrs)) return full;
    if (/\bhidden(?:\s*=|\s|$)/i.test(attrs)) return full;
    if (/\bdata-layer-state\s*=\s*["']hidden["']/i.test(attrs)) return full;

    const styleMatch = /\bstyle\s*=\s*(["'])([^"']*)\1/i.exec(attrs);
    if (!styleMatch) return full;
    const styleVal = styleMatch[2];
    if (/(?:^|;)\s*display\s*:\s*none\b/i.test(styleVal)) return full;
    if (!HIDDEN_OPACITY_STYLE_RE.test(styleVal) && !FULL_CLIP_STYLE_RE.test(styleVal)) {
      return full;
    }

    return `<${tag}${attrs} data-ol-static-reveal=""${selfClose}>`;
  });
}

export function sanitizeExtractedHtml(html: string, assets: readonly WebflowAssetEntry[]): string {
  const imageAssets = deduplicateImageAssets(assets);
  let assetIdx = 0;

  let clean = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<noscript\b[^>]*>\s*<style\b[\s\S]*?<\/style>\s*<\/noscript>/gi, "")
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

  // Canonicalize src/poster (including unwrapping /_next/image?url=...) and root-relative href="/...".
  clean = clean.replace(
    /\b(src|poster)=(["'])([^"']*)\2/gi,
    (_m, attr: string, quote: string, rawPath: string) =>
      `${attr}=${quote}${canonicalizeAssetUrl(rawPath)}${quote}`
  );
  clean = clean.replace(
    /\b(href)=(["'])(\/(?!\/)[^"']*)\2/gi,
    (_m, attr: string, quote: string, relPath: string) => `${attr}=${quote}${SITE_URL}${relPath}${quote}`
  );

  // Canonicalize responsive srcSet/srcset attributes on <img> and <source>, dropping redundant /_next/image lists.
  clean = clean.replace(
    /\s+\b(srcset)=(["'])([^"']*)\2/gi,
    (_m, attr: string, quote: string, rawVal: string) => {
      const rewritten = canonicalizeSrcSet(rawVal);
      return rewritten ? ` ${attr}=${quote}${rewritten}${quote}` : "";
    }
  );

  clean = markStaticRevealElements(clean);

  return clean.trim();
}

export function injectCanvasStaticFallback(
  fallbackBodyHtml: string | null,
  slug: string,
  title: string,
  cwd = process.cwd()
): string | null {
  if (!fallbackBodyHtml) return fallbackBodyHtml;
  if (!/<canvas\b/i.test(fallbackBodyHtml) || /<img\b/i.test(fallbackBodyHtml)) {
    return fallbackBodyHtml;
  }

  const templatePreview = path.join(cwd, "public", "templates", slug, "preview-1600.webp");
  const galleryPreview = path.join(cwd, "public", "gallery", `${slug}.webp`);
  let previewUrl: string | null = null;
  if (fs.existsSync(templatePreview)) {
    previewUrl = `${SITE_URL}/templates/${slug}/preview-1600.webp`;
  } else if (fs.existsSync(galleryPreview)) {
    previewUrl = `${SITE_URL}/gallery/${slug}.webp`;
  }
  if (!previewUrl) return fallbackBodyHtml;

  const safeAlt = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const imgTag = `<img src="${previewUrl}" alt="${safeAlt} static artwork" class="ol-static-canvas-fallback" loading="eager" decoding="async" />`;

  // Remove non-functional fixed floating controls from static canvas fallbacks.
  let staticHtml = fallbackBodyHtml
    .replace(/<aside\b[^>]*\bclass=(["'])[^"']*\bfixed\b[^"']*\1[^>]*>[\s\S]*?<\/aside>/gi, "")
    .replace(
      /<div\b[^>]*\bclass=(["'])[^"']*\bfixed\b[^"']*\1[^>]*>\s*<button\b[\s\S]*?<\/button>\s*<\/div>/gi,
      ""
    )
    .trim();

  // If the markup has bare <canvas> elements at root, wrap them in a section-contained stage.
  if (
    /^\s*<canvas\b/i.test(
      staticHtml.replace(/^(?:<!--[\s\S]*?-->|<div\b[^>]*hidden[^>]*>[\s\S]*?<\/div>|\s)*/i, "")
    )
  ) {
    return `<div class="ol-static-canvas-stage">${staticHtml}${imgTag}</div>`;
  }

  // Constrain viewport-fixed or full-screen sticky canvas wrappers to their Shopify section.
  staticHtml = staticHtml.replace(
    /<div\b([^>]*)\bclass=(["'])([^"']*)\2([^>]*)>(?=\s*<canvas\b)/i,
    (full, before: string, quote: string, rawClasses: string, after: string) => {
      const tokens = rawClasses.split(/\s+/).filter(Boolean);
      const filtered = tokens.filter(
        (t) => t !== "fixed" && t !== "sticky" && t !== "inset-0" && t !== "h-screen" && t !== "w-screen"
      );
      if (!filtered.includes("relative")) filtered.unshift("relative");
      if (!filtered.includes("w-full")) filtered.push("w-full");
      if (!filtered.includes("ol-static-canvas-stage")) filtered.push("ol-static-canvas-stage");
      return `<div${before}class=${quote}${filtered.join(" ")}${quote}${after}>`;
    }
  );

  return staticHtml.replace(/(<canvas\b[^>]*><\/canvas>)/i, `$1${imgTag}`);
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
  assets: readonly WebflowAssetEntry[] = [],
  noscriptCss: string | null = null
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
  const rawHeader = headers[0] ?? null;
  const rawFooter = footers.length > 0 ? footers[footers.length - 1] : null;

  const mainMatch = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(bodyContent);
  const mainSections = mainMatch ? extractTopLevelTags(mainMatch[1], "section") : [];
  const allBodySections = extractTopLevelTags(bodyContent, "section");
  const rawSections = allBodySections.length > mainSections.length ? allBodySections : mainSections;
  const contentScope = mainMatch ? mainMatch[1] : bodyContent;

  const contentSections = rawSections
    .map((sec) => {
      let cleaned = sec;
      if (rawHeader && cleaned.includes(rawHeader)) {
        cleaned = cleaned.replace(rawHeader, "");
      }
      if (rawFooter && cleaned.includes(rawFooter)) {
        cleaned = cleaned.replace(rawFooter, "");
      }
      const sanitized = sanitizeExtractedHtml(cleaned, assets);
      const inner = sanitized.replace(/^<section\b[^>]*>/i, "").replace(/<\/section>\s*$/i, "").trim();
      return inner ? sanitized : "";
    })
    .filter(Boolean);
  const headerHtml = rawHeader ? sanitizeExtractedHtml(rawHeader, assets) : null;
  const footerHtml = rawFooter ? sanitizeExtractedHtml(rawFooter, assets) : null;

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
    ...(noscriptCss ? { noscriptCss } : {}),
    headerHtml,
    footerHtml,
    contentSections,
    fallbackBodyHtml,
  };
}

/**
 * Load committed compact SSR snapshot from `public/copy/shopify-ssr/<slug>.json`.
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
      noscriptCss: snap.noscriptCss || null,
      headerHtml: snap.headerHtml ?? null,
      footerHtml: snap.footerHtml ?? null,
      contentSections: Array.isArray(snap.contentSections) ? snap.contentSections : [],
      fallbackBodyHtml: snap.fallbackBodyHtml ?? null,
    };
  } catch {
    return null;
  }
}

export function loadStandaloneTemplateHtml(
  slug: string,
  _assets: readonly WebflowAssetEntry[] = []
): ExtractedStandaloneTemplate | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  return loadFromSsrSnapshot(normalized);
}
