import { SITE_URL } from "../site";
import {
  type WebflowAssetEntry,
  type WebflowCustomCodeBlock,
  type WebflowTemplateManifest,
  stripDataUrls,
} from "../webflow/manifest";
import {
  BG_TOKEN_HINT_RE,
  buildGoogleFontsUrl,
  contrastRatioHex,
  parseHexColor,
  sanitizeFontFallback,
} from "../wordpress/manifest";

export const SHOPIFY_MAX_SCHEMA_NAME_CHARS = 25 as const;
export const SHOPIFY_MAX_TEMPLATE_SECTIONS = 25 as const;

export type ShopifySectionRole = "content" | "chrome-header" | "chrome-footer";

export interface ShopifyColorToken {
  handle: string;
  name: string;
  cssVar: string;
  hex: string;
}

export interface ShopifyFontToken {
  handle: string;
  name: string;
  cssVar: string;
  fontFamily: string;
  googleFont?: string;
}

export interface ShopifyPaletteSummary {
  background: string;
  text: string;
  accent: string;
  tokens: ShopifyColorToken[];
}

export interface ShopifySectionSpec {
  id: string;
  index: number;
  title: string;
  schemaName: string;
  handle: string;
  sectionType: string;
  filePath: string;
  summary: string;
  role: ShopifySectionRole;
  includedInPageTemplate: boolean;
  deliveryMode: "native-liquid" | "hybrid-liquid-island";
  cssSelectors: string[];
  customCodeReason?: string;
  htmlMarkup?: string;
}

export interface ShopifyTemplateManifest {
  slug: WebflowTemplateManifest["slug"];
  assetPrefix: string;
  wrapperClasses?: string;
  compiledCss?: string;
  bundleFolder: string;
  templateSuffix: string;
  pageTemplatePath: string;
  stylesheetAsset: string;
  scriptAsset: string | null;
  title: string;
  industry: string;
  description: string;
  stack: string;
  liveUrl: string;
  shopifyPromptUrl: string;
  shopifyBundleUrl: string;
  googleFontsUrl: string | null;
  palette: ShopifyPaletteSummary;
  fonts: ShopifyFontToken[];
  assets: WebflowAssetEntry[];
  sections: ShopifySectionSpec[];
  pageTemplateSectionIds: string[];
  excludedChromeSectionIds: string[];
  customCodeBlocks: WebflowCustomCodeBlock[];
}

const GENERIC_FONT_KEYWORDS = new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "ui-rounded",
  "-apple-system",
  "blinkmacsystemfont",
  "inherit",
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function stripTitleAnnotations(title: string): string {
  return title
    .replace(/\(\s*`?[^()]*\.[a-z]{1,6}`?\s*\)/gi, "")
    .replace(/`+/g, "")
    .replace(/^\s*\d+\s*(?:\/\/|[.:)\-–—])\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function toShopifyHandle(input: string, maxLen = 36): string {
  const cleaned = stripTitleAnnotations(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!cleaned) return "section";
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen).replace(/-+$/g, "") || "section";
}

export function formatShopifySchemaName(title: string, index: number): string {
  const cleaned = stripTitleAnnotations(title);
  const fallback = `Section ${index}`;
  const base = cleaned || fallback;
  if (base.length <= SHOPIFY_MAX_SCHEMA_NAME_CHARS) return base;
  return base.slice(0, SHOPIFY_MAX_SCHEMA_NAME_CHARS).trimEnd() || fallback;
}

const HEADER_CHROME_RE = /\b(header|navbar|nav\s*bar|navigation|top\s*bar)\b/i;
const HEADER_CONTENT_RE = /\b(hero|banner|canvas|split|stage|overlay|content|showcase|editorial)\b/i;
const FOOTER_CHROME_RE = /\b(footer|colophon)\b/i;
const FOOTER_CONTENT_RE =
  /\b(cta|inquiry|intake|allocation|newsletter|interlude|orbit|booking|contact|form|callback|reactor|finale)\b/i;

export function classifyShopifySectionRole(title: string): ShopifySectionRole {
  const clean = stripTitleAnnotations(title);
  if (HEADER_CHROME_RE.test(clean) && !HEADER_CONTENT_RE.test(clean)) {
    return "chrome-header";
  }
  if (FOOTER_CHROME_RE.test(clean) && !FOOTER_CONTENT_RE.test(clean)) {
    return "chrome-footer";
  }
  return "content";
}

function dedupeHandle(base: string, used: Set<string>, maxLen = 36): string {
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let suffix = 2;
  while (true) {
    const tail = `-${suffix}`;
    const trimmed = base.slice(0, Math.max(1, maxLen - tail.length)).replace(/-+$/g, "");
    const candidate = `${trimmed}${tail}`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
    suffix += 1;
  }
}

export function resolveShopifyPalette(
  manifest: WebflowTemplateManifest
): ShopifyPaletteSummary {
  const usedHandles = new Set<string>();
  const tokens: ShopifyColorToken[] = [];

  for (const colorVar of manifest.variables.colors) {
    const rawValue = colorVar.value.trim();
    if (!rawValue || colorVar.isCustomExpression || /var\(|color-mix\(/i.test(rawValue)) {
      continue;
    }
    const rgb = parseHexColor(rawValue);
    if (!rgb) continue;
    const hex = rgbToHex(rgb);
    const rawHandle =
      colorVar.cssVar.replace(/^--(?:color-)?/, "") ||
      colorVar.name.replace(/^Color\s*\/\s*/i, "");
    const handle = dedupeHandle(toShopifyHandle(rawHandle), usedHandles);
    const name = colorVar.name.replace(/^Color\s*\/\s*/i, "").trim() || handle;
    tokens.push({ handle, name, cssVar: colorVar.cssVar, hex });
  }

  const bgToken = tokens.find((t) => BG_TOKEN_HINT_RE.test(t.cssVar)) ?? tokens[0];
  const background = bgToken ? bgToken.hex : "#ffffff";

  let text = background;
  let bestRatio = 1;
  for (const candidate of tokens) {
    const ratio = contrastRatioHex(background, candidate.hex) ?? 1;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      text = candidate.hex;
    }
  }

  if (bestRatio < 4.5) {
    const whiteRatio = contrastRatioHex(background, "#ffffff") ?? 1;
    const darkRatio = contrastRatioHex(background, "#111111") ?? 1;
    text = whiteRatio >= darkRatio ? "#ffffff" : "#111111";
  }

  const accentToken = tokens.find(
    (t) =>
      t.hex !== background &&
      t.hex !== text &&
      !/error|danger|destructive/i.test(t.cssVar)
  );
  const accent = accentToken ? accentToken.hex : text;

  return { background, text, accent, tokens };
}

export function normalizeShopifyCss(
  css: string,
  slug: string,
  fonts: WebflowTemplateManifest["variables"]["fonts"]
): string {
  const scopeClass = `.ol-${slug}`;
  let normalized = stripDataUrls(css);

  normalized = normalized.replace(/@theme(?:\s+(?:inline|static))?\s*\{/g, `${scopeClass} {`);

  // Scope top-level :root, html, and body selectors (including body.hero-entered) without touching .body-copy or @keyframes.
  normalized = normalized.replace(
    /(^|[}{;\s,])(?::root|html|body)(?=\s*[{,.#[:])/gm,
    `$1${scopeClass}`
  );

  // Rewrite root-relative asset paths (/...) to canonical origin while preserving protocol-relative (//...) URLs.
  normalized = normalized.replace(
    /url\(\s*(['"]?)(\/(?!\/)[^)'"\s][^)'"]*?)\1\s*\)/g,
    (_match, quote: string, assetPath: string) => `url(${quote}${SITE_URL}${assetPath}${quote})`
  );

  const seenVars = new Set<string>();
  const fontDeclarations: string[] = [];

  for (const font of fonts) {
    const googleFont = font.googleFont?.trim();
    if (!googleFont || seenVars.has(font.cssVar)) continue;
    const varRefRe = new RegExp(`var\\(\\s*${escapeRegExp(font.cssVar)}\\s*(?:,|\\))`);
    if (!varRefRe.test(normalized)) continue;

    seenVars.add(font.cssVar);
    const fallback = sanitizeFontFallback(font.fallback);
    fontDeclarations.push(`  ${font.cssVar}: "${googleFont}", ${fallback};`);
  }

  if (fontDeclarations.length > 0) {
    normalized = `${normalized.trimEnd()}\n\n${scopeClass} {\n${fontDeclarations.join("\n")}\n}`;
  }

  return normalized;
}

function formatShopifyFontFamily(family: string, fallback: string): string {
  const cleanedFamily = family.trim().replace(/^['"]|['"]$/g, "");
  const primary = GENERIC_FONT_KEYWORDS.has(cleanedFamily.toLowerCase())
    ? cleanedFamily
    : `"${cleanedFamily}"`;
  const cleanedFallback = sanitizeFontFallback(fallback);
  if (cleanedFallback.toLowerCase() === cleanedFamily.toLowerCase()) {
    return primary;
  }
  return `${primary}, ${cleanedFallback}`;
}

export function buildShopifyManifest(
  manifest: WebflowTemplateManifest
): ShopifyTemplateManifest {
  const assetPrefix = `ol-${manifest.slug}`;
  const bundleFolder = `openlanding-${manifest.slug}-shopify`;
  const templateSuffix = manifest.slug;
  const pageTemplatePath = `templates/page.${manifest.slug}.json`;
  const stylesheetAsset = `${assetPrefix}.css`;
  const googleFontsUrl = buildGoogleFontsUrl(manifest.variables.fonts);
  const palette = resolveShopifyPalette(manifest);

  const usedFontHandles = new Set<string>();
  const fonts: ShopifyFontToken[] = [];
  for (const fontVar of manifest.variables.fonts) {
    if (!fontVar.family || /var\(/i.test(fontVar.family)) continue;
    const rawHandle = fontVar.cssVar.replace(/^--(?:font-)?/, "") || fontVar.family;
    const handle = dedupeHandle(toShopifyHandle(rawHandle), usedFontHandles);
    const name = fontVar.name.replace(/^Font\s*\/\s*/i, "").trim() || fontVar.family;
    fonts.push({
      handle,
      name,
      cssVar: fontVar.cssVar,
      fontFamily: formatShopifyFontFamily(fontVar.family, fontVar.fallback),
      ...(fontVar.googleFont?.trim() ? { googleFont: fontVar.googleFont.trim() } : {}),
    });
  }

  const usedSectionHandles = new Set<string>();
  const rawSections = manifest.sections.map((section) => {
    const handle = dedupeHandle(toShopifyHandle(section.title || section.id), usedSectionHandles);
    const sectionType = `${assetPrefix}-${handle}`;
    const role = classifyShopifySectionRole(section.title);
    const isHybrid = section.deliveryMode === "hybrid-embed";
    return {
      id: section.id,
      index: section.index,
      title: section.title,
      schemaName: formatShopifySchemaName(section.title, section.index),
      handle,
      sectionType,
      filePath: `sections/${sectionType}.liquid`,
      summary: section.summary,
      role,
      includedInPageTemplate: role === "content",
      deliveryMode: (isHybrid ? "hybrid-liquid-island" : "native-liquid") as
        | "native-liquid"
        | "hybrid-liquid-island",
      cssSelectors: section.cssSelectors,
      ...(section.customCodeReason ? { customCodeReason: section.customCodeReason } : {}),
    };
  });

  // Never emit an empty page template: fall back to all sections if filtering excludes everything.
  const hasContentSection = rawSections.some((s) => s.includedInPageTemplate);
  let includedCount = 0;
  const sections: ShopifySectionSpec[] = rawSections.map((s) => {
    const wantsInclude = hasContentSection ? s.includedInPageTemplate : true;
    const included = wantsInclude && includedCount < SHOPIFY_MAX_TEMPLATE_SECTIONS;
    if (included) includedCount += 1;
    return { ...s, includedInPageTemplate: included };
  });

  const pageTemplateSectionIds = sections
    .filter((s) => s.includedInPageTemplate)
    .map((s) => s.id);
  const excludedChromeSectionIds = sections
    .filter((s) => !s.includedInPageTemplate && s.role !== "content")
    .map((s) => s.id);

  const customCodeBlocks: WebflowCustomCodeBlock[] = manifest.customCodeBlocks.map((block) => {
    const normalizedCode =
      block.location === "head"
        ? normalizeShopifyCss(block.code, manifest.slug, manifest.variables.fonts)
        : stripDataUrls(block.code);
    return {
      ...block,
      code: normalizedCode,
      charCount: normalizedCode.length,
    };
  });

  const hasFooterJs = customCodeBlocks.some(
    (block) => block.location === "footer" && block.code.trim().length > 0
  );
  const scriptAsset = hasFooterJs ? `${assetPrefix}.js` : null;

  const assets: WebflowAssetEntry[] = manifest.assets.map((asset) => ({
    ...asset,
    publicPath: /^data:/i.test(asset.publicPath.trim()) ? "about:blank" : asset.publicPath,
  }));

  return {
    slug: manifest.slug,
    assetPrefix,
    bundleFolder,
    templateSuffix,
    pageTemplatePath,
    stylesheetAsset,
    scriptAsset,
    title: manifest.title,
    industry: manifest.industry,
    description: manifest.description,
    stack: manifest.stack,
    liveUrl: manifest.liveUrl,
    shopifyPromptUrl: `${SITE_URL}/api/shopify/${manifest.slug}/prompt`,
    shopifyBundleUrl: `${SITE_URL}/api/shopify/${manifest.slug}/bundle`,
    googleFontsUrl,
    palette,
    fonts,
    assets,
    sections,
    pageTemplateSectionIds,
    excludedChromeSectionIds,
    customCodeBlocks,
  };
}

export function buildShopifyPromptMarkdown(
  shopifyManifest: ShopifyTemplateManifest
): string {
  const paletteRows =
    shopifyManifest.palette.tokens.length > 0
      ? shopifyManifest.palette.tokens
          .map((c) => `| \`${c.handle}\` | ${c.name} | \`${c.cssVar}\` | \`${c.hex}\` |`)
          .join("\n")
      : `| \`background\` | Background | \`--ol-bg\` | \`${shopifyManifest.palette.background}\` |\n| \`text\` | Text | \`--ol-fg\` | \`${shopifyManifest.palette.text}\` |`;

  const fontRows =
    shopifyManifest.fonts.length > 0
      ? shopifyManifest.fonts
          .map((f) => `| \`${f.handle}\` | ${f.name} | \`${f.cssVar}\` | \`${f.fontFamily}\` |`)
          .join("\n")
      : "| `system` | System Sans | `--font-sans` | `system-ui, sans-serif` |";

  const chromeRows = shopifyManifest.sections
    .map(
      (s) =>
        `| ${s.index} | ${s.title} | \`${s.role}\` | ${
          s.includedInPageTemplate ? "Included" : "Optional (excluded from page JSON)"
        } | \`${s.filePath}\` |`
    )
    .join("\n");

  const assetLines =
    shopifyManifest.assets.length > 0
      ? shopifyManifest.assets
          .map((a) => `- \`${a.fileName}\` (${a.contentType}) — ${a.publicPath} (${a.role})`)
          .join("\n")
      : "- No external image/font assets required.";

  const sectionLines = shopifyManifest.sections
    .map(
      (s) =>
        `${s.index}. **${s.title}** (\`${s.id}\` -> \`${s.filePath}\`, schema: \`"${s.schemaName}"\`, mode: \`${s.deliveryMode}\`): ${s.summary}${
          s.customCodeReason ? `\n   - *Hybrid Liquid island note:* ${s.customCodeReason}` : ""
        }`
    )
    .join("\n");

  const codeBlockLines =
    shopifyManifest.customCodeBlocks.length > 0
      ? shopifyManifest.customCodeBlocks
          .map((b) => `- **${b.title}** (\`${b.id}\`, placement: \`${b.location}\`): ${b.description}`)
          .join("\n")
      : "- No extra runtime scripts required; all scoped styles live in `assets/" +
        shopifyManifest.stylesheetAsset +
        "`.";

  return `# Shopify Online Store 2.0 & MCP Playbook: ${shopifyManifest.title} (${shopifyManifest.slug})

Import the **${shopifyManifest.title}** (${shopifyManifest.industry}) landing page into any Shopify Online Store 2.0 theme as a scoped section overlay without overwriting the merchant's existing \`layout/theme.liquid\`, header, or cart drawer.

- **Live Reference:** ${shopifyManifest.liveUrl}
- **Downloadable OS 2.0 Overlay ZIP:** ${shopifyManifest.shopifyBundleUrl}
- **Page Template Path:** \`${shopifyManifest.pageTemplatePath}\` (template suffix: \`${shopifyManifest.templateSuffix}\`)
- **Scoped Asset Prefix:** \`${shopifyManifest.assetPrefix}\` (\`assets/${shopifyManifest.stylesheetAsset}\`${
    shopifyManifest.scriptAsset ? `, \`assets/${shopifyManifest.scriptAsset}\`` : ""
  })

---

## 0. Choose Your Authoring Path

### Path A — Live Shopify Store via Paired Admin MCP (\`shopify-store-tools\`) + OpenLanding MCP
Configure **OpenLanding MCP** (\`${SITE_URL}/api/mcp\`) alongside **\`npx -y shopify-store-tools@latest\`** with \`SHOPIFY_STORE_DOMAIN\` and \`SHOPIFY_ADMIN_ACCESS_TOKEN\` in your client's \`mcpServers\` JSON:

1. **Inspect store & active theme:** Call \`shopify_get_info\` and \`shopify_theme_active\` to identify the merchant's store and live theme.
2. **Duplicate into a safe draft theme:** Call \`shopify_theme_duplicate_draft\` so all edits happen on an unpublished draft — never edit the live \`MAIN\` theme directly without explicit merchant approval.
3. **Read store catalog context:** Call \`shopify_product_list\` and \`shopify_product_variant_list\` to map real product handles, URLs, and prices. For collections, either bind them directly via each section's native \`featured_collection\` schema picker (\`type: "collection"\`) or read collection handles with a 1-call read-only Admin GraphQL \`collections\` query (using \`SHOPIFY_STORE_DOMAIN\` + \`SHOPIFY_ADMIN_ACCESS_TOKEN\`) or the merchant's Storefront MCP (\`https://<SHOPIFY_STORE_DOMAIN>/api/mcp\` \`search_shop_catalog\`).
4. **Fetch template & upload overlay files:** Call \`get_shopify_manifest({ slug: "${shopifyManifest.slug}" })\` and \`get_shopify_section({ slug: "${shopifyManifest.slug}", sectionId: "section-1" })\` (or \`get_shopify_prompt\`) from OpenLanding MCP. Upload \`assets/${shopifyManifest.stylesheetAsset}\`${
    shopifyManifest.scriptAsset ? `, \`assets/${shopifyManifest.scriptAsset}\`` : ""
  }, each \`sections/${shopifyManifest.assetPrefix}-*.liquid\`, and \`${shopifyManifest.pageTemplatePath}\` via \`shopify_theme_update_file\`. Optionally validate Liquid/schema with \`@shopify/dev-mcp\`.
5. **Create or update the landing page:** Call \`shopify_page_create\` or \`shopify_page_update\` with \`templateSuffix: "${shopifyManifest.templateSuffix}"\`.

### Path B — Zero-Auth \`.zip\` Overlay + Shopify CLI
1. Download and extract \`${shopifyManifest.bundleFolder}.zip\` (${shopifyManifest.shopifyBundleUrl}) into your local Shopify theme repository.
2. Validate with \`shopify theme check\`.
3. Push to a draft theme with \`shopify theme push --unpublished\` (or \`--development\`).
4. In Shopify Admin (**Online Store > Pages**), create or edit a page and assign template \`page.${shopifyManifest.templateSuffix}\`.

---

## 1. Chrome Policy & Page Template Sections

Standalone header/nav and footer/colophon sections are excluded from \`${shopifyManifest.pageTemplatePath}\` by default so they do not duplicate the merchant's existing \`layout/theme.liquid\` chrome, while their \`.liquid\` files are still generated with \`presets\` for optional Theme Editor use. Combined Header+Hero and CTA+Footer sections are preserved.

| # | Section | Role | Page Template | File Path |
|---|---|---|---|---|
${chromeRows}

---

## 2. Scoped Design Tokens (\`.${shopifyManifest.assetPrefix}\`)

- **Default Surface:** \`background: ${shopifyManifest.palette.background}\`, \`text: ${shopifyManifest.palette.text}\`, \`accent: ${shopifyManifest.palette.accent}\`${
    shopifyManifest.googleFontsUrl
      ? `\n- **Google Fonts Stylesheet:** ${shopifyManifest.googleFontsUrl}`
      : ""
  }

### Color Palette
| Handle | Name | CSS Var | Hex |
|---|---|---|---|
${paletteRows}

### Typography
| Handle | Name | CSS Var | \`fontFamily\` |
|---|---|---|---|
${fontRows}

---

## 3. Media Assets

${assetLines}

---

## 4. Sections

${sectionLines}

---

## 5. Scoped Styles & Runtime Scripts

${codeBlockLines}
`;
}
