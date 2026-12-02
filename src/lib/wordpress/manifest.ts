import { SITE_URL } from "../site";
import {
  type WebflowAssetEntry,
  type WebflowCustomCodeBlock,
  type WebflowTemplateManifest,
  stripDataUrls,
} from "../webflow/manifest";

export const WP_THEME_JSON_SCHEMA = "https://schemas.wp.org/trunk/theme.json";
export const WP_THEME_JSON_VERSION = 3 as const;

export interface WordPressThemeJsonPaletteItem {
  slug: string;
  color: string;
  name: string;
}

export interface WordPressThemeJsonFontFamily {
  slug: string;
  name: string;
  fontFamily: string;
}

export interface WordPressThemeJsonSpacingSize {
  slug: string;
  name: string;
  size: string;
}

export interface WordPressThemeJson {
  $schema: typeof WP_THEME_JSON_SCHEMA;
  version: typeof WP_THEME_JSON_VERSION;
  settings: {
    appearanceTools: true;
    layout: {
      contentSize: string;
      wideSize: string;
    };
    color: {
      palette: WordPressThemeJsonPaletteItem[];
    };
    typography: {
      fontFamilies: WordPressThemeJsonFontFamily[];
    };
    spacing: {
      spacingSizes: WordPressThemeJsonSpacingSize[];
    };
  };
  styles: {
    color: {
      background: string;
      text: string;
    };
    typography: {
      fontFamily: string;
    };
  };
}

export interface WordPressSectionSpec {
  id: string;
  index: number;
  title: string;
  summary: string;
  patternSlug: string;
  deliveryMode: "native-blocks" | "hybrid-html-block";
  suggestedBlocks: string[];
  cssSelectors: string[];
  customCodeReason?: string;
}

export interface WordPressTemplateManifest {
  slug: WebflowTemplateManifest["slug"];
  themeSlug: string;
  textDomain: string;
  title: string;
  industry: string;
  description: string;
  stack: string;
  liveUrl: string;
  wordpressPromptUrl: string;
  themeZipUrl: string;
  elementorJsonUrl: string;
  googleFontsUrl: string | null;
  themeJson: WordPressThemeJson;
  assets: WebflowAssetEntry[];
  sections: WordPressSectionSpec[];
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

export const BG_TOKEN_HINT_RE = /bg|background|paper|base|surface|canvas/i;

export function toWpSlug(input: string): string {
  const slug = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "token";
}

function dedupeSlug(raw: string, used: Set<string>): string {
  const base = toWpSlug(raw);
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let suffix = 2;
  while (used.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  const unique = `${base}-${suffix}`;
  used.add(unique);
  return unique;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Parse a 3-, 4-, 6-, or 8-digit hex color into an RGB tuple, rejecting translucent alpha values.
 */
export function parseHexColor(color: string): [number, number, number] | null {
  const trimmed = color.trim();
  const shortMatch = /^#([0-9a-f]{3})([0-9a-f])?$/i.exec(trimmed);
  if (shortMatch) {
    if (shortMatch[2] && shortMatch[2].toLowerCase() !== "f") {
      return null;
    }
    const [r, g, b] = shortMatch[1].split("").map((ch) => parseInt(ch + ch, 16));
    return [r, g, b];
  }

  const longMatch = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(trimmed);
  if (longMatch) {
    if (longMatch[2] && parseInt(longMatch[2], 16) < 0xf0) {
      return null;
    }
    const hex = longMatch[1];
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }

  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (channel: number): number => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Compute the WCAG 2.1 contrast ratio between two opaque #hex colors, or null if either is non-hex.
 */
export function contrastRatioHex(colorA: string, colorB: string): number | null {
  const rgbA = parseHexColor(colorA);
  const rgbB = parseHexColor(colorB);
  if (!rgbA || !rgbB) return null;
  return contrastRatio(rgbA, rgbB);
}

function sameRgb(
  a: [number, number, number] | null,
  b: [number, number, number]
): boolean {
  return a !== null && a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}

/**
 * Strip unresolved CSS var(...) tokens from a font-family fallback list.
 */
export function sanitizeFontFallback(fallback: string): string {
  const tokens = fallback
    .split(",")
    .map((token) => token.trim())
    .filter((token) => token.length > 0 && !/var\(/i.test(token));
  return tokens.length > 0 ? tokens.join(", ") : "system-ui, sans-serif";
}

function formatFontFamilyValue(family: string, fallback: string): string {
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

export function buildGoogleFontsUrl(
  fonts: WebflowTemplateManifest["variables"]["fonts"]
): string | null {
  const seen = new Set<string>();
  const families: string[] = [];

  for (const font of fonts) {
    const raw = font.googleFont?.trim();
    if (!raw) continue;
    const key = raw.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const encoded = encodeURIComponent(raw).replace(/%20/g, "+");
    families.push(`family=${encoded}:wght@400;500;600;700`);
  }

  if (families.length === 0) return null;
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}

export function normalizeWordPressCss(
  css: string,
  fonts: WebflowTemplateManifest["variables"]["fonts"]
): string {
  let normalized = stripDataUrls(css);

  // Convert Tailwind v4 @theme blocks to standard CSS custom properties in :root.
  normalized = normalized.replace(/@theme(?:\s+(?:inline|static))?\s*\{/g, ":root {");

  // Rewrite root-relative asset paths (/...) to canonical origin while preserving protocol-relative (//...) URLs.
  normalized = normalized.replace(
    /url\(\s*(['"]?)(\/(?!\/)[^)'"\s][^)'"]*?)\1\s*\)/g,
    (_match, quote: string, assetPath: string) => `url(${quote}${SITE_URL}${assetPath}${quote})`
  );

  // Append concrete font variable bindings after template CSS to define next/font vars
  // and break self-referential @theme inline cycles such as --font-sans: var(--font-sans).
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
    normalized = `${normalized.trimEnd()}\n\n:root {\n${fontDeclarations.join("\n")}\n}`;
  }

  return normalized;
}

export function buildWordPressThemeJson(
  manifest: WebflowTemplateManifest
): WordPressThemeJson {
  const usedColorSlugs = new Set<string>();
  const paletteRecords: Array<{
    item: WordPressThemeJsonPaletteItem;
    cssVar: string;
    rgb: [number, number, number] | null;
  }> = [];

  for (const colorVar of manifest.variables.colors) {
    const value = colorVar.value.trim();
    if (!value || colorVar.isCustomExpression || /var\(|color-mix\(/i.test(value)) {
      continue;
    }
    const rawSlug =
      colorVar.cssVar.replace(/^--(?:color-)?/, "") ||
      colorVar.name.replace(/^Color\s*\/\s*/i, "");
    const slug = dedupeSlug(rawSlug, usedColorSlugs);
    const name = colorVar.name.replace(/^Color\s*\/\s*/i, "").trim() || slug;
    paletteRecords.push({
      item: { slug, color: value, name },
      cssVar: colorVar.cssVar,
      rgb: parseHexColor(value),
    });
  }

  if (paletteRecords.length < 2) {
    if (!paletteRecords.some((entry) => sameRgb(entry.rgb, [255, 255, 255]))) {
      const baseSlug = dedupeSlug("base", usedColorSlugs);
      paletteRecords.push({
        item: { slug: baseSlug, color: "#ffffff", name: "Base" },
        cssVar: "--wp-preset-base",
        rgb: [255, 255, 255],
      });
    }
    if (paletteRecords.length < 2) {
      const contrastSlug = dedupeSlug("contrast", usedColorSlugs);
      paletteRecords.push({
        item: { slug: contrastSlug, color: "#111111", name: "Contrast" },
        cssVar: "--wp-preset-contrast",
        rgb: [17, 17, 17],
      });
    }
  }

  let hexRecords = paletteRecords.filter(
    (entry): entry is typeof entry & { rgb: [number, number, number] } => entry.rgb !== null
  );

  let backgroundEntry =
    hexRecords.find((entry) => BG_TOKEN_HINT_RE.test(entry.cssVar)) ?? hexRecords[0];

  if (!backgroundEntry) {
    const baseSlug = dedupeSlug("base", usedColorSlugs);
    const baseEntry = {
      item: { slug: baseSlug, color: "#ffffff", name: "Base" },
      cssVar: "--wp-preset-base",
      rgb: [255, 255, 255] as [number, number, number],
    };
    paletteRecords.push(baseEntry);
    hexRecords = [baseEntry];
    backgroundEntry = baseEntry;
  }

  let bestTextEntry = backgroundEntry;
  let bestRatio = 1;
  for (const candidate of hexRecords) {
    const ratio = contrastRatio(backgroundEntry.rgb, candidate.rgb);
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestTextEntry = candidate;
    }
  }

  if (bestRatio < 4.5) {
    const whiteRgb: [number, number, number] = [255, 255, 255];
    const darkRgb: [number, number, number] = [17, 17, 17];
    const whiteRatio = contrastRatio(backgroundEntry.rgb, whiteRgb);
    const darkRatio = contrastRatio(backgroundEntry.rgb, darkRgb);

    const fallbackSpec =
      whiteRatio >= darkRatio
        ? { slug: "base", color: "#ffffff", name: "Base", rgb: whiteRgb }
        : { slug: "contrast", color: "#111111", name: "Contrast", rgb: darkRgb };

    const existingFallback = paletteRecords.find((entry) =>
      sameRgb(entry.rgb, fallbackSpec.rgb)
    );
    if (existingFallback) {
      bestTextEntry = { ...existingFallback, rgb: fallbackSpec.rgb };
    } else {
      const slug = dedupeSlug(fallbackSpec.slug, usedColorSlugs);
      const added = {
        item: { slug, color: fallbackSpec.color, name: fallbackSpec.name },
        cssVar: `--wp-preset-${slug}`,
        rgb: fallbackSpec.rgb,
      };
      paletteRecords.push(added);
      bestTextEntry = added;
    }
  }

  const usedFontSlugs = new Set<string>();
  const seenFontFamilies = new Set<string>();
  const fontFamilies: WordPressThemeJsonFontFamily[] = [];

  for (const fontVar of manifest.variables.fonts) {
    if (!fontVar.family || /var\(/i.test(fontVar.family)) continue;
    const fontFamily = formatFontFamilyValue(fontVar.family, fontVar.fallback);
    const normalizedFamilyKey = fontFamily
      .toLowerCase()
      .replace(/['"]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (seenFontFamilies.has(normalizedFamilyKey)) continue;
    seenFontFamilies.add(normalizedFamilyKey);

    const rawSlug = fontVar.cssVar.replace(/^--(?:font-)?/, "") || fontVar.family;
    const slug = dedupeSlug(rawSlug, usedFontSlugs);
    const name = fontVar.name.replace(/^Font\s*\/\s*/i, "").trim() || fontVar.family;
    fontFamilies.push({ slug, name, fontFamily });
  }

  if (fontFamilies.length === 0) {
    fontFamilies.push({
      slug: "system-sans",
      name: "System Sans",
      fontFamily: "system-ui, -apple-system, sans-serif",
    });
  }

  const usedSpacingSlugs = new Set<string>();
  const spacingSizes: WordPressThemeJsonSpacingSize[] = [];

  for (const sizeVar of manifest.variables.sizes) {
    const value = sizeVar.value.trim();
    if (!value || /var\(|calc\(/i.test(value)) continue;
    const rawSlug =
      sizeVar.cssVar.replace(/^--(?:size|space|spacing|r)-/, "") ||
      sizeVar.name.replace(/^Size\s*\/\s*/i, "");
    const slug = dedupeSlug(rawSlug, usedSpacingSlugs);
    const name = sizeVar.name.replace(/^Size\s*\/\s*/i, "").trim() || slug;
    spacingSizes.push({ slug, name, size: value });
  }

  if (spacingSizes.length === 0) {
    spacingSizes.push(
      { slug: "sm", name: "Small", size: "1rem" },
      { slug: "md", name: "Medium", size: "2rem" },
      { slug: "lg", name: "Large", size: "4rem" },
      { slug: "xl", name: "Extra Large", size: "6rem" }
    );
  }

  return {
    $schema: WP_THEME_JSON_SCHEMA,
    version: WP_THEME_JSON_VERSION,
    settings: {
      appearanceTools: true,
      layout: {
        contentSize: "720px",
        wideSize: "1280px",
      },
      color: {
        palette: paletteRecords.map((entry) => entry.item),
      },
      typography: {
        fontFamilies,
      },
      spacing: {
        spacingSizes,
      },
    },
    styles: {
      color: {
        background: `var(--wp--preset--color--${backgroundEntry.item.slug})`,
        text: `var(--wp--preset--color--${bestTextEntry.item.slug})`,
      },
      typography: {
        fontFamily: `var(--wp--preset--font-family--${fontFamilies[0].slug})`,
      },
    },
  };
}

const NATIVE_SUGGESTED_BLOCKS = [
  "core/group",
  "core/heading",
  "core/paragraph",
  "core/buttons",
  "core/image",
];

const HYBRID_SUGGESTED_BLOCKS = ["core/group", "core/html"];

export function buildWordPressManifest(
  manifest: WebflowTemplateManifest
): WordPressTemplateManifest {
  const themeSlug = `openlanding-${manifest.slug}`;
  const googleFontsUrl = buildGoogleFontsUrl(manifest.variables.fonts);
  const themeJson = buildWordPressThemeJson(manifest);

  const sections: WordPressSectionSpec[] = manifest.sections.map((section) => {
    const isHybrid = section.deliveryMode === "hybrid-embed";
    return {
      id: section.id,
      index: section.index,
      title: section.title,
      summary: section.summary,
      patternSlug: `${themeSlug}/${section.id}`,
      deliveryMode: isHybrid ? "hybrid-html-block" : "native-blocks",
      suggestedBlocks: isHybrid ? [...HYBRID_SUGGESTED_BLOCKS] : [...NATIVE_SUGGESTED_BLOCKS],
      cssSelectors: section.cssSelectors,
      ...(section.customCodeReason ? { customCodeReason: section.customCodeReason } : {}),
    };
  });

  const customCodeBlocks: WebflowCustomCodeBlock[] = manifest.customCodeBlocks.map((block) => {
    const normalizedCode =
      block.location === "head"
        ? normalizeWordPressCss(block.code, manifest.variables.fonts)
        : stripDataUrls(block.code);
    return {
      ...block,
      code: normalizedCode,
      charCount: normalizedCode.length,
    };
  });

  const assets: WebflowAssetEntry[] = manifest.assets.map((asset) => ({
    ...asset,
    publicPath: /^data:/i.test(asset.publicPath.trim()) ? "about:blank" : asset.publicPath,
  }));

  return {
    slug: manifest.slug,
    themeSlug,
    textDomain: themeSlug,
    title: manifest.title,
    industry: manifest.industry,
    description: manifest.description,
    stack: manifest.stack,
    liveUrl: manifest.liveUrl,
    wordpressPromptUrl: `${SITE_URL}/api/wordpress/${manifest.slug}/prompt`,
    themeZipUrl: `${SITE_URL}/api/wordpress/${manifest.slug}/theme`,
    elementorJsonUrl: `${SITE_URL}/api/wordpress/${manifest.slug}/elementor`,
    googleFontsUrl,
    themeJson,
    assets,
    sections,
    customCodeBlocks,
  };
}

export function buildWordPressPromptMarkdown(wpManifest: WordPressTemplateManifest): string {
  const paletteRows = wpManifest.themeJson.settings.color.palette
    .map((c) => `| \`${c.slug}\` | ${c.name} | \`${c.color}\` |`)
    .join("\n");

  const fontRows = wpManifest.themeJson.settings.typography.fontFamilies
    .map((f) => `| \`${f.slug}\` | ${f.name} | \`${f.fontFamily}\` |`)
    .join("\n");

  const spacingRows = wpManifest.themeJson.settings.spacing.spacingSizes
    .slice(0, 20)
    .map((s) => `| \`${s.slug}\` | ${s.name} | \`${s.size}\` |`)
    .join("\n");

  const assetLines = wpManifest.assets
    .map((a) => `- \`${a.fileName}\` (${a.contentType}) — ${a.publicPath} (${a.role})`)
    .join("\n");

  const sectionLines = wpManifest.sections
    .map(
      (s) =>
        `${s.index}. **${s.title}** (\`${s.patternSlug}\`, mode: \`${s.deliveryMode}\`, blocks: ${s.suggestedBlocks
          .map((b) => `\`${b}\``)
          .join(", ")}): ${s.summary}${
          s.customCodeReason ? `\n   - *Hybrid HTML block note:* ${s.customCodeReason}` : ""
        }`
    )
    .join("\n");

  const codeBlockLines =
    wpManifest.customCodeBlocks.length > 0
      ? wpManifest.customCodeBlocks
          .map((b) => `- **${b.title}** (\`${b.id}\`, placement: \`${b.location}\`): ${b.description}`)
          .join("\n")
      : "- No extra runtime scripts required; all layout and styling live inside `theme.json` and block patterns.";

  return `# WordPress Block Theme & MCP Playbook: ${wpManifest.title} (${wpManifest.slug})

Build or import the **${wpManifest.title}** (${wpManifest.industry}) landing page into WordPress 6.6+ as a full-site-editing Block Theme (\`theme.json\` v3) or an Elementor container export.

- **Live Reference:** ${wpManifest.liveUrl}
- **Downloadable Block Theme ZIP:** ${wpManifest.themeZipUrl}
- **Downloadable Elementor Template JSON:** ${wpManifest.elementorJsonUrl}
- **Theme Slug / Text Domain:** \`${wpManifest.themeSlug}\`

---

## 0. Choose Your Authoring Path

### Path A — Live WordPress Site via \`WordPress/mcp-adapter\` + OpenLanding MCP
1. Connect **OpenLanding MCP** alongside WordPress's official **\`WordPress/mcp-adapter\`** (WordPress Abilities API).
2. Call \`get_wordpress_manifest({ slug: "${wpManifest.slug}" })\` to load the \`theme.json\` v3 token graph, Google Fonts URL, asset list, and section plan.
3. For each section below, call \`get_wordpress_section({ slug: "${wpManifest.slug}", sectionId: "section-1" })\` (and so on) to fetch that section's pattern markup, suggested core blocks, and scoped CSS.
4. Register the theme tokens via Global Styles / \`theme.json\`, sideload assets into the Media Library, and assemble the page with Gutenberg block patterns.

### Path B — Local AI Coding Agent (\`wp-content/themes/${wpManifest.themeSlug}/\`)
1. Download or scaffold \`wp-content/themes/${wpManifest.themeSlug}/\` containing \`style.css\`, \`theme.json\` (v3), \`functions.php\`, \`templates/index.html\`, and \`patterns/*.php\`.
2. Activate the theme in WordPress Admin (**Appearance > Themes**) or via WP-CLI (\`wp theme activate ${wpManifest.themeSlug}\`).

---

## 1. \`theme.json\` v3 Design Tokens

- **Schema:** \`${wpManifest.themeJson.$schema}\` (version \`${wpManifest.themeJson.version}\`)
- **Default Surface:** \`background: ${wpManifest.themeJson.styles.color.background}\`, \`text: ${wpManifest.themeJson.styles.color.text}\`
- **Base Font Family:** \`${wpManifest.themeJson.styles.typography.fontFamily}\`${
    wpManifest.googleFontsUrl ? `\n- **Google Fonts Stylesheet:** ${wpManifest.googleFontsUrl}` : ""
  }

### Color Palette
| Slug | Name | Value |
|---|---|---|
${paletteRows}

### Typography (\`fontFamilies\`)
| Slug | Name | \`fontFamily\` |
|---|---|---|
${fontRows}

### Spacing Scale (\`spacingSizes\`)
| Slug | Name | Size |
|---|---|---|
${spacingRows}

---

## 2. Media Library Assets

Sideload or reference these assets when hydrating \`core/image\` and \`core/cover\` blocks:
${assetLines}

---

## 3. Section-by-Section Gutenberg Pattern Plan

Prefer native \`core/*\` blocks (\`native-blocks\`) so editors can customize copy, colors, and images in the Site Editor; isolate interactive WebGL, Three.js, canvas, or scroll-scrubbed stages inside \`core/html\` blocks (\`hybrid-html-block\`).

${sectionLines}

---

## 4. Enqueued Styles & Runtime Bridges

${codeBlockLines}
`;
}
