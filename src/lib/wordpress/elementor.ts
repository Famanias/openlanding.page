import { createHash } from "node:crypto";
import { stripDataUrls } from "../webflow/manifest";
import {
  BG_TOKEN_HINT_RE,
  type WordPressSectionSpec,
  type WordPressTemplateManifest,
  contrastRatioHex,
  parseHexColor,
} from "./manifest";

export const ELEMENTOR_SCHEMA_VERSION = "0.4" as const;

export interface ElementorElementNode {
  id: string;
  elType: "container" | "widget";
  widgetType?: "heading" | "text-editor" | "button" | "image" | "html";
  isInner: boolean;
  settings: Record<string, unknown>;
  elements: ElementorElementNode[];
}

export interface ElementorTemplateJson {
  title: string;
  type: "page";
  version: typeof ELEMENTOR_SCHEMA_VERSION;
  page_settings: Record<string, unknown>;
  content: ElementorElementNode[];
}

export function deterministicElementorId(seed: string): string {
  return createHash("sha256").update(seed).digest("hex").slice(0, 8);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeStyleTagContent(css: string): string {
  // Use CSS hex escape `\3c ` so embedded `</style>`, `<script>`, or `<!--`
  // cannot break out of `<style>` without corrupting CSS comments or strings.
  return stripDataUrls(css).replace(/<(?=\/?(?:style|script)|!--)/gi, "\\3c ");
}

function escapeScriptTagContent(js: string): string {
  return stripDataUrls(js).replace(/<\/script/gi, "<\\/script");
}

function resolvePaletteColor(
  presetOrColor: string,
  palette: WordPressTemplateManifest["themeJson"]["settings"]["color"]["palette"],
  fallback: string
): string {
  const trimmed = presetOrColor.trim();
  const presetMatch = /^var\(--wp--preset--color--([a-z0-9-]+)\)$/i.exec(trimmed);
  if (presetMatch) {
    const found = palette.find((item) => item.slug === presetMatch[1]);
    if (found) return found.color;
  }
  if (trimmed && !trimmed.startsWith("var(")) {
    return trimmed;
  }
  return fallback;
}

function resolvePrimaryFontFamily(wpManifest: WordPressTemplateManifest): string {
  const fontFamilies = wpManifest.themeJson.settings.typography.fontFamilies;
  const presetMatch = /^var\(--wp--preset--font-family--([a-z0-9-]+)\)$/i.exec(
    wpManifest.themeJson.styles.typography.fontFamily.trim()
  );
  const matched = presetMatch
    ? fontFamilies.find((font) => font.slug === presetMatch[1])
    : fontFamilies[0];
  const rawFamily = (matched ?? fontFamilies[0])?.fontFamily ?? "system-ui";
  const primary = rawFamily.split(",")[0]?.trim().replace(/^['"]|['"]$/g, "");
  return primary || "system-ui";
}

function isSameColor(a: string, b: string): boolean {
  const rgbA = parseHexColor(a);
  const rgbB = parseHexColor(b);
  if (rgbA && rgbB) {
    return rgbA[0] === rgbB[0] && rgbA[1] === rgbB[1] && rgbA[2] === rgbB[2];
  }
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

function selectButtonTextColorWithRatio(
  accentColor: string,
  resolvedBgColor: string,
  resolvedTextColor: string
): { color: string; ratio: number } {
  const primaryCandidates = [resolvedBgColor, resolvedTextColor, "#ffffff", "#111111"];
  let bestColor = resolvedBgColor;
  let bestRatio = -1;

  for (const candidate of primaryCandidates) {
    const ratio = contrastRatioHex(accentColor, candidate);
    if (ratio !== null && ratio > bestRatio) {
      bestRatio = ratio;
      bestColor = candidate;
    }
  }

  // Fallback to pure black only if mid-luminance accent fails 4.5:1 against #111111 and #ffffff.
  if (bestRatio >= 0 && bestRatio < 4.5) {
    const blackRatio = contrastRatioHex(accentColor, "#000000");
    if (blackRatio !== null && blackRatio > bestRatio) {
      bestRatio = blackRatio;
      bestColor = "#000000";
    }
  }

  return { color: bestColor, ratio: bestRatio };
}

function selectAccentColor(
  palette: WordPressTemplateManifest["themeJson"]["settings"]["color"]["palette"],
  resolvedBgColor: string,
  resolvedTextColor: string
): string {
  const hexCandidates = palette.filter(
    (item) =>
      parseHexColor(item.color) !== null &&
      !isSameColor(item.color, resolvedBgColor) &&
      !isSameColor(item.color, resolvedTextColor)
  );

  if (hexCandidates.length === 0) {
    return resolvedTextColor;
  }

  const minBgContrast = hexCandidates.filter(
    (item) => (contrastRatioHex(item.color, resolvedBgColor) ?? 0) >= 3
  );

  if (minBgContrast.length > 0) {
    const accessibleButtonPool = minBgContrast.filter(
      (item) =>
        selectButtonTextColorWithRatio(item.color, resolvedBgColor, resolvedTextColor).ratio >= 4.5
    );
    const pool = accessibleButtonPool.length > 0 ? accessibleButtonPool : minBgContrast;
    return (pool.find((item) => !BG_TOKEN_HINT_RE.test(item.slug)) ?? pool[0]).color;
  }

  let bestCandidate = hexCandidates[0];
  let bestBgRatio = contrastRatioHex(bestCandidate.color, resolvedBgColor) ?? 0;
  for (const candidate of hexCandidates.slice(1)) {
    const ratio = contrastRatioHex(candidate.color, resolvedBgColor) ?? 0;
    if (ratio > bestBgRatio) {
      bestBgRatio = ratio;
      bestCandidate = candidate;
    }
  }

  return bestCandidate.color;
}

function sanitizePublicAssetUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed || /^data:/i.test(trimmed)) {
    return "about:blank";
  }
  return trimmed;
}

function buildSetupContainer(wpManifest: WordPressTemplateManifest): ElementorElementNode | null {
  const headCss = wpManifest.customCodeBlocks
    .filter((block) => block.location === "head")
    .map((block) => block.code.trim())
    .filter(Boolean)
    .join("\n\n");

  const htmlParts: string[] = [];
  if (wpManifest.googleFontsUrl) {
    htmlParts.push(`<link rel="stylesheet" href="${escapeHtml(wpManifest.googleFontsUrl)}" />`);
  }
  if (headCss) {
    htmlParts.push(`<style>\n${escapeStyleTagContent(headCss)}\n</style>`);
  }

  if (htmlParts.length === 0) {
    return null;
  }

  return {
    id: deterministicElementorId(`${wpManifest.slug}:setup:container`),
    elType: "container",
    isInner: false,
    settings: {
      content_width: "full",
      padding: { unit: "px", top: "0", right: "0", bottom: "0", left: "0", isLinked: true },
      _title: `${wpManifest.title} — Fonts & Styles`,
    },
    elements: [
      {
        id: deterministicElementorId(`${wpManifest.slug}:setup:html`),
        elType: "widget",
        widgetType: "html",
        isInner: false,
        settings: {
          html: htmlParts.join("\n"),
        },
        elements: [],
      },
    ],
  };
}

function buildSectionContainer(params: {
  wpManifest: WordPressTemplateManifest;
  section: WordPressSectionSpec;
  bgColor: string;
  textColor: string;
  accentColor: string;
  buttonTextColor: string;
  fontFamily: string;
  footerJs: string;
  includeFooterBridge: boolean;
}): ElementorElementNode {
  const {
    wpManifest,
    section,
    bgColor,
    textColor,
    accentColor,
    buttonTextColor,
    fontFamily,
    footerJs,
    includeFooterBridge,
  } = params;
  const seedBase = `${wpManifest.slug}:${section.id}`;

  const elements: ElementorElementNode[] = [
    {
      id: deterministicElementorId(`${seedBase}:heading`),
      elType: "widget",
      widgetType: "heading",
      isInner: false,
      settings: {
        title: escapeHtml(section.title),
        header_size: section.index === 1 ? "h1" : "h2",
        title_color: textColor,
        typography_typography: "custom",
        typography_font_family: fontFamily,
      },
      elements: [],
    },
    {
      id: deterministicElementorId(`${seedBase}:text`),
      elType: "widget",
      widgetType: "text-editor",
      isInner: false,
      settings: {
        editor: `<p>${escapeHtml(section.summary)}</p>`,
        text_color: textColor,
        typography_typography: "custom",
        typography_font_family: fontFamily,
      },
      elements: [],
    },
  ];

  if (section.index === 1) {
    const ctaTargetId = wpManifest.sections[1]?.id ?? wpManifest.sections[0]?.id ?? section.id;
    elements.push({
      id: deterministicElementorId(`${seedBase}:button`),
      elType: "widget",
      widgetType: "button",
      isInner: false,
      settings: {
        text: "Get Started",
        link: { url: `#${ctaTargetId}`, is_external: "", nofollow: "" },
        background_color: accentColor,
        button_text_color: buttonTextColor,
        typography_typography: "custom",
        typography_font_family: fontFamily,
      },
      elements: [],
    });

    const heroAsset = wpManifest.assets[0];
    if (heroAsset) {
      elements.push({
        id: deterministicElementorId(`${seedBase}:image`),
        elType: "widget",
        widgetType: "image",
        isInner: false,
        settings: {
          image: {
            url: sanitizePublicAssetUrl(heroAsset.publicPath),
            id: "",
          },
          image_size: "full",
          caption_source: "none",
        },
        elements: [],
      });
    }
  }

  if (section.deliveryMode === "hybrid-html-block") {
    const embedStage = `<div data-openlanding-embed="${escapeHtml(
      `${wpManifest.slug}-${section.id}`
    )}" class="olp-embed-stage"></div>`;
    const htmlContent =
      includeFooterBridge && footerJs
        ? `${embedStage}\n<script type="module">\n${escapeScriptTagContent(footerJs)}\n</script>`
        : embedStage;

    elements.push({
      id: deterministicElementorId(`${seedBase}:hybrid-html`),
      elType: "widget",
      widgetType: "html",
      isInner: false,
      settings: {
        html: htmlContent,
      },
      elements: [],
    });
  }

  return {
    id: deterministicElementorId(`${seedBase}:container`),
    elType: "container",
    isInner: false,
    settings: {
      _element_id: section.id,
      content_width: "boxed",
      flex_direction: "column",
      flex_gap: { column: "20", row: "20", isLinked: true, unit: "px" },
      background_background: "classic",
      background_color: bgColor,
      padding: { unit: "px", top: "72", right: "24", bottom: "72", left: "24", isLinked: false },
      _title: `${section.index}. ${section.title}`,
    },
    elements,
  };
}

export function buildElementorTemplateJson(
  wpManifest: WordPressTemplateManifest
): ElementorTemplateJson {
  const palette = wpManifest.themeJson.settings.color.palette;
  const resolvedBgColor = resolvePaletteColor(
    wpManifest.themeJson.styles.color.background,
    palette,
    palette[0]?.color ?? "#ffffff"
  );
  const resolvedTextColor = resolvePaletteColor(
    wpManifest.themeJson.styles.color.text,
    palette,
    palette[1]?.color ?? "#111111"
  );
  const accentColor = selectAccentColor(palette, resolvedBgColor, resolvedTextColor);
  const buttonTextColor = selectButtonTextColorWithRatio(
    accentColor,
    resolvedBgColor,
    resolvedTextColor
  ).color;
  const primaryFontFamily = resolvePrimaryFontFamily(wpManifest);

  const footerJs = wpManifest.customCodeBlocks
    .filter((block) => block.location === "footer")
    .map((block) => block.code.trim())
    .filter(Boolean)
    .join("\n\n");

  const content: ElementorElementNode[] = [];
  const setupContainer = buildSetupContainer(wpManifest);
  if (setupContainer) {
    content.push(setupContainer);
  }

  let emittedFooterBridge = false;
  for (const section of wpManifest.sections) {
    const isHybrid = section.deliveryMode === "hybrid-html-block";
    const includeFooterBridge = isHybrid && !emittedFooterBridge && Boolean(footerJs);
    if (includeFooterBridge) {
      emittedFooterBridge = true;
    }

    content.push(
      buildSectionContainer({
        wpManifest,
        section,
        bgColor: resolvedBgColor,
        textColor: resolvedTextColor,
        accentColor,
        buttonTextColor,
        fontFamily: primaryFontFamily,
        footerJs,
        includeFooterBridge,
      })
    );
  }

  return {
    title: `${wpManifest.title} — OpenLandingPage`,
    type: "page",
    version: ELEMENTOR_SCHEMA_VERSION,
    page_settings: {
      hide_title: "yes",
      template: "elementor_canvas",
      background_background: "classic",
      background_color: resolvedBgColor,
    },
    content,
  };
}

export function buildElementorPromptMarkdown(wpManifest: WordPressTemplateManifest): string {
  const paletteRows = wpManifest.themeJson.settings.color.palette
    .map((c) => `| \`${c.slug}\` | ${c.name} | \`${c.color}\` |`)
    .join("\n");

  const fontRows = wpManifest.themeJson.settings.typography.fontFamilies
    .map((f) => `| \`${f.slug}\` | ${f.name} | \`${f.fontFamily}\` |`)
    .join("\n");

  const sectionLines = wpManifest.sections
    .map((s) => {
      const modeNote =
        s.deliveryMode === "hybrid-html-block"
          ? "Flexbox Container + `html` widget stage (`[data-openlanding-embed]`)"
          : "Native Elementor `heading` + `text-editor` widgets";
      return `${s.index}. **${s.title}** (${modeNote}): ${s.summary}${
        s.customCodeReason ? `\n   - *Interactive embed note:* ${s.customCodeReason}` : ""
      }`;
    })
    .join("\n");

  const assetLines = wpManifest.assets
    .map((a) => `- \`${a.fileName}\` (${a.contentType}) — ${a.publicPath} (${a.role})`)
    .join("\n");

  return `# Elementor Import Playbook: ${wpManifest.title} (${wpManifest.slug})

Import the **${wpManifest.title}** (${wpManifest.industry}) landing page into WordPress + Elementor (Free or Pro) using the Elementor \`version: "${ELEMENTOR_SCHEMA_VERSION}"\` Flexbox Container template JSON.

- **Live Reference:** ${wpManifest.liveUrl}
- **Downloadable Elementor JSON:** ${wpManifest.elementorJsonUrl}
- **WordPress Block Theme ZIP:** ${wpManifest.themeZipUrl}

---

## 1. Prerequisites & Elementor Import Steps (WP Admin)

1. Ensure **Flexbox Container** is active in **Elementor -> Settings -> Features** (enabled by default in modern Elementor releases).
2. Download the template JSON from ${wpManifest.elementorJsonUrl}.
3. In WordPress Admin, open **Templates -> Saved Templates -> Import Templates** and upload the downloaded \`.json\` file.
4. Create or edit your target page, click **Edit with Elementor**, open **Page Settings** (bottom-left gear icon), and set **Page Layout** to \`elementor_canvas\` so the full-bleed landing page renders without theme chrome.
5. Open the **Templates** folder icon on the canvas, switch to **My Templates**, and insert **${wpManifest.title} — OpenLandingPage**.

---

## 2. OpenLanding MCP Workflow

If an AI assistant is connected to the **OpenLanding MCP** server:
- Call \`get_elementor_template({ slug: "${wpManifest.slug}" })\` to retrieve the complete Elementor \`version: "${ELEMENTOR_SCHEMA_VERSION}"\` page JSON.
- Call \`get_wordpress_manifest({ slug: "${wpManifest.slug}" })\` for the full \`theme.json\` v3 token graph and asset list.

---

## 3. Global Design Tokens (Site Settings -> Global Colors & Fonts)

Styles are pre-injected via the opening \`html\` widget (compatible with Elementor Free and Pro). To align Site Settings globally:

### Color Tokens
| Slug | Name | Hex / Value |
|---|---|---|
${paletteRows}

### Font Tokens${wpManifest.googleFontsUrl ? `\n- **Google Fonts Stylesheet:** ${wpManifest.googleFontsUrl}` : ""}
| Slug | Name | \`fontFamily\` |
|---|---|---|
${fontRows}

---

## 4. Section Customization Plan

Each section is structured as a top-level Flexbox \`container\` using only free Elementor widgets (\`heading\`, \`text-editor\`, \`button\`, \`image\`, \`html\`):

${sectionLines}

---

## 5. Media Assets

Replace or sideload these template assets into your WordPress Media Library and relink them in the Elementor \`image\` widget:
${assetLines}
`;
}
