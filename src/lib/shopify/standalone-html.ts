import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "../site";
import type { WebflowAssetEntry } from "../webflow/manifest";

export interface ExtractedStandaloneTemplate {
  wrapperClasses: string;
  extractedCss: string | null;
  headerHtml: string | null;
  footerHtml: string | null;
  contentSections: string[];
  fallbackBodyHtml: string | null;
}

/**
 * Scan top-level balanced tags (e.g. <section>...</section>) without splitting nested tags of the same name.
 */
function extractTopLevelTags(html: string, tagName: string): string[] {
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

function sanitizeExtractedHtml(html: string, assets: readonly WebflowAssetEntry[]): string {
  // Exclude gallery capture screenshots so we never inject a full-page screenshot behind live hero text.
  const imageAssets = assets.filter(
    (a) =>
      a.contentType.startsWith("image/") &&
      !/^data:/i.test(a.publicPath) &&
      !/\/gallery\/|preview-1600/i.test(a.publicPath)
  );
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
      const p = asset.publicPath.startsWith("/") ? `${SITE_URL}${asset.publicPath}` : asset.publicPath;
      return p;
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

export function loadStandaloneTemplateHtml(
  slug: string,
  assets: readonly WebflowAssetEntry[] = []
): ExtractedStandaloneTemplate | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  const htmlPath = path.join(process.cwd(), "public", "downloads", `${normalized}.html`);
  if (!fs.existsSync(htmlPath)) return null;

  let raw: string;
  try {
    raw = fs.readFileSync(htmlPath, "utf8");
  } catch {
    return null;
  }

  const bodyMatch = /<body([^>]*)>([\s\S]*?)<\/body>/i.exec(raw);
  if (!bodyMatch) return null;

  const styleBlocks = [...raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) =>
      m[1]
        .replace(/@font-face\s*\{[^}]*data:font\/[^}]*\}/gi, "")
        .replace(/data:(?:image|font)\/[^"')>\s]+/gi, "about:blank")
        .trim()
    )
    .filter(Boolean);
  const extractedCss = styleBlocks.length > 0 ? styleBlocks.join("\n\n") : null;

  const bodyAttrs = bodyMatch[1] ?? "";
  const bodyClassMatch = /\bclass=["']([^"']+)["']/i.exec(bodyAttrs);
  const bodyContent = bodyMatch[2].replace(/<script\b[\s\S]*?<\/script>/gi, "");

  // Capture outer site wrapper class (e.g. "cr-site") inside #standalone-root if present.
  // Also add ready-state classes (is-loaded, hero-entered, is-ready) when template CSS gates initial hero visibility on them.
  const rootMatch = /<div\b[^>]*id=["']standalone-root["'][^>]*>\s*<div\b[^>]*class=["']([^"']+)["']/i.exec(
    bodyContent
  );
  const readyClasses = ["is-loaded", "hero-entered", "is-ready"].filter(
    (cls) => extractedCss && new RegExp(`\\.${cls}\\b`).test(extractedCss)
  );
  const wrapperClasses = [bodyClassMatch?.[1], rootMatch?.[1], ...readyClasses]
    .filter((v): v is string => Boolean(v && v.trim()))
    .join(" ");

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

  // Avoid emitting a client-only SPA stub (<div id="root"><h1>...</h1></div>) as section HTML.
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
    extractedCss,
    headerHtml,
    footerHtml,
    contentSections,
    fallbackBodyHtml,
  };
}
