import JSZip from "jszip";
import { stripDataUrls } from "../webflow/manifest";
import { type ElementorTemplateJson, buildElementorTemplateJson } from "./elementor";
import type { WordPressSectionSpec, WordPressTemplateManifest } from "./manifest";

export const MAX_SCREENSHOT_BYTES = 250 * 1024;

export type WordPressThemeFileMap = Record<string, string | Uint8Array>;

export interface BuildWordPressThemeOptions {
  screenshotBytes?: Uint8Array;
  elementorJson?: ElementorTemplateJson;
}

export function escapePhpSingleQuoted(value: string): string {
  return value
    .replace(/\0/g, "")
    .replace(/\?>/g, "? >")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'");
}

export function escapeDocblockValue(value: string): string {
  return value
    .replace(/\0/g, "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\*\//g, "* /")
    .replace(/<\?/g, "< ?")
    .replace(/\?>/g, "? >")
    .trim();
}

export function escapeHtmlText(value: string): string {
  return value
    .replace(/\0/g, "")
    .replace(/<\?/g, "< ?")
    .replace(/\?>/g, "? >")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function serializeWpBlockAttrs(attrs: Record<string, unknown>): string {
  return JSON.stringify(attrs)
    .replace(/--/g, "\\u002d\\u002d")
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");
}

function buildThemeStyleCss(wpManifest: WordPressTemplateManifest): string {
  return `/*
Theme Name: ${escapeDocblockValue(wpManifest.title)}
Theme URI: ${escapeDocblockValue(wpManifest.liveUrl)}
Author: OpenLandingPage
Author URI: https://www.openlanding.page
Description: ${escapeDocblockValue(wpManifest.description)}
Version: 1.0.0
Requires at least: 6.6
Tested up to: 6.7
Requires PHP: 7.4
License: MIT
License URI: https://opensource.org/licenses/MIT
Text Domain: ${escapeDocblockValue(wpManifest.textDomain)}
*/

.olp-embed-stage {
  position: relative;
  width: 100%;
  min-height: 320px;
}
`;
}

function buildFunctionsPhp(params: {
  wpManifest: WordPressTemplateManifest;
  hasTemplateCss: boolean;
  hasRuntimeJs: boolean;
}): string {
  const { wpManifest, hasTemplateCss, hasRuntimeJs } = params;
  const rawPrefix = wpManifest.themeSlug.toLowerCase().replace(/[^a-z0-9_]/g, "_");
  const fnPrefix = /^[a-z_]/.test(rawPrefix) ? rawPrefix : `olp_${rawPrefix}`;
  const escapedSlug = escapePhpSingleQuoted(wpManifest.themeSlug);
  const escapedTitle = escapePhpSingleQuoted(wpManifest.title);

  const enqueueLines: string[] = [
    `\twp_enqueue_style( '${escapedSlug}-style', get_stylesheet_uri(), array(), '1.0.0' );`,
  ];

  if (wpManifest.googleFontsUrl) {
    enqueueLines.push(
      `\twp_enqueue_style( '${escapedSlug}-fonts', '${escapePhpSingleQuoted(
        wpManifest.googleFontsUrl
      )}', array(), null );`
    );
  }

  if (hasTemplateCss) {
    enqueueLines.push(
      `\twp_enqueue_style( '${escapedSlug}-template', get_theme_file_uri( '/assets/template.css' ), array(), '1.0.0' );`
    );
  }

  if (hasRuntimeJs) {
    enqueueLines.push(
      `\twp_enqueue_script( '${escapedSlug}-runtime', get_theme_file_uri( '/assets/runtime.js' ), array(), '1.0.0', true );`
    );
  }

  const moduleFilterBlock = hasRuntimeJs
    ? `
function ${fnPrefix}_module_script_tag( $tag, $handle, $src ) {
\tif ( '${escapedSlug}-runtime' !== $handle ) {
\t\treturn $tag;
\t}
\treturn '<script type="module" src="' . esc_url( $src ) . '"></script>' . "\\n";
}
add_filter( 'script_loader_tag', '${fnPrefix}_module_script_tag', 10, 3 );
`
    : "";

  return `<?php
/**
 * ${escapeDocblockValue(wpManifest.title)} theme setup and asset hooks.
 *
 * @package ${escapeDocblockValue(wpManifest.themeSlug)}
 */

if ( ! defined( 'ABSPATH' ) ) {
\texit;
}

function ${fnPrefix}_register_pattern_category() {
\tif ( function_exists( 'register_block_pattern_category' ) ) {
\t\tregister_block_pattern_category(
\t\t\t'${escapedSlug}',
\t\t\tarray( 'label' => '${escapedTitle}' )
\t\t);
\t}
}
add_action( 'init', '${fnPrefix}_register_pattern_category' );

function ${fnPrefix}_enqueue_assets() {
${enqueueLines.join("\n")}
}
add_action( 'wp_enqueue_scripts', '${fnPrefix}_enqueue_assets' );
${moduleFilterBlock}`;
}

function buildHeaderPart(): string {
  return `<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:group {"align":"wide","layout":{"type":"flex","justifyContent":"space-between","flexWrap":"wrap"}} -->
<div class="wp-block-group alignwide">
<!-- wp:site-title {"level":0} /-->
<!-- wp:navigation {"layout":{"type":"flex","justifyContent":"right"}} /-->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:group -->
`;
}

function buildFooterPart(wpManifest: WordPressTemplateManifest): string {
  return `<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">${escapeHtmlText(
    wpManifest.title
  )} &mdash; Built with OpenLandingPage (MIT License)</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
`;
}

function buildBlockTemplateHtml(wpManifest: WordPressTemplateManifest): string {
  const patternRefs = wpManifest.sections
    .map(
      (section) =>
        `<!-- wp:pattern ${serializeWpBlockAttrs({ slug: section.patternSlug })} /-->`
    )
    .join("\n");

  return `<!-- wp:template-part {"slug":"header","area":"header"} /-->

<!-- wp:group {"anchor":"content","tagName":"main","layout":{"type":"default"}} -->
<main class="wp-block-group" id="content">
${patternRefs}
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","area":"footer"} /-->
`;
}

function buildPatternPhp(
  wpManifest: WordPressTemplateManifest,
  section: WordPressSectionSpec
): string {
  const headingLevel = section.index === 1 ? 1 : 2;
  const headingTag = headingLevel === 1 ? "h1" : "h2";
  const groupAttrs = serializeWpBlockAttrs({
    anchor: section.id,
    layout: { type: "constrained" },
  });
  const headingAttrs = serializeWpBlockAttrs({ level: headingLevel });

  const innerBlocks: string[] = [
    `<!-- wp:heading ${headingAttrs} -->`,
    `<${headingTag} class="wp-block-heading">${escapeHtmlText(
      section.title
    )}</${headingTag}>`,
    `<!-- /wp:heading -->`,
    "",
    `<!-- wp:paragraph -->`,
    `<p>${escapeHtmlText(section.summary)}</p>`,
    `<!-- /wp:paragraph -->`,
  ];

  if (section.index === 1) {
    const ctaTarget = `#${escapeHtmlText(wpManifest.sections[1]?.id ?? "content")}`;
    innerBlocks.push(
      "",
      `<!-- wp:buttons -->`,
      `<div class="wp-block-buttons"><!-- wp:button -->`,
      `<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="${ctaTarget}">Explore</a></div>`,
      `<!-- /wp:button --></div>`,
      `<!-- /wp:buttons -->`
    );
  }

  if (section.deliveryMode === "hybrid-html-block") {
    const embedId = escapeHtmlText(`${wpManifest.slug}-${section.id}`);
    innerBlocks.push(
      "",
      `<!-- wp:html -->`,
      `<div data-openlanding-embed="${embedId}" class="olp-embed-stage"></div>`,
      `<!-- /wp:html -->`
    );
  }

  return `<?php
/**
 * Title: ${escapeDocblockValue(section.title)}
 * Slug: ${escapeDocblockValue(section.patternSlug)}
 * Categories: ${escapeDocblockValue(wpManifest.themeSlug)}
 * Description: ${escapeDocblockValue(section.summary)}
 */
?>
<!-- wp:group ${groupAttrs} -->
<div id="${escapeHtmlText(section.id)}" class="wp-block-group">
${innerBlocks.join("\n")}
</div>
<!-- /wp:group -->
`;
}

function buildReadmeMd(wpManifest: WordPressTemplateManifest): string {
  return `# ${wpManifest.title} — WordPress Block Theme (${wpManifest.themeSlug})

- **Industry:** ${wpManifest.industry}
- **Live Reference:** ${wpManifest.liveUrl}
- **Theme Slug / Text Domain:** \`${wpManifest.themeSlug}\`
- **License:** MIT (https://opensource.org/licenses/MIT)

## 1. Upload & Activate as a WordPress Block Theme (WordPress 6.6+)

1. In WordPress Admin, open **Appearance > Themes > Add New Theme > Upload Theme**.
2. Upload this \`.zip\` archive (\`${wpManifest.themeSlug}.zip\`) and click **Install Now**, then **Activate**.
3. Open **Appearance > Editor** (Site Editor) to customize \`theme.json\` v3 global colors, fonts, spacing, and each \`patterns/section-*.php\` block pattern.

## 2. Import the Bundled Elementor Template JSON

This package also includes \`elementor/${wpManifest.slug}-elementor.json\` (Elementor \`0.4\` Flexbox Container schema):

1. Open **Templates > Saved Templates > Import Templates** in WordPress Admin.
2. Upload \`elementor/${wpManifest.slug}-elementor.json\`.
3. Edit a page with Elementor, set **Page Layout** to \`elementor_canvas\`, and insert the imported template from **My Templates**.

## 3. WordPress MCP Adapter Workflow

Connect **OpenLanding MCP** alongside **\`WordPress/mcp-adapter\`** to inspect tokens and sections programmatically:
- \`get_wordpress_manifest({ slug: "${wpManifest.slug}" })\`
- \`get_wordpress_section({ slug: "${wpManifest.slug}", sectionId: "section-1" })\`
- \`get_elementor_template({ slug: "${wpManifest.slug}" })\`
`;
}

export function buildWordPressThemeFiles(
  wpManifest: WordPressTemplateManifest,
  options?: BuildWordPressThemeOptions
): WordPressThemeFileMap {
  const root = `${wpManifest.themeSlug}/`;
  const templateCss = stripDataUrls(
    wpManifest.customCodeBlocks
      .filter((block) => block.location === "head")
      .map((block) => block.code.trim())
      .filter(Boolean)
      .join("\n\n")
  ).trim();

  const runtimeJs = stripDataUrls(
    wpManifest.customCodeBlocks
      .filter((block) => block.location === "footer")
      .map((block) => block.code.trim())
      .filter(Boolean)
      .join("\n\n")
  ).trim();

  const elementorJson =
    options?.elementorJson ?? buildElementorTemplateJson(wpManifest);

  const files: WordPressThemeFileMap = {
    [`${root}style.css`]: buildThemeStyleCss(wpManifest),
    [`${root}theme.json`]: `${JSON.stringify(wpManifest.themeJson, null, 2)}\n`,
    [`${root}functions.php`]: buildFunctionsPhp({
      wpManifest,
      hasTemplateCss: templateCss.length > 0,
      hasRuntimeJs: runtimeJs.length > 0,
    }),
    [`${root}templates/index.html`]: buildBlockTemplateHtml(wpManifest),
    [`${root}templates/front-page.html`]: buildBlockTemplateHtml(wpManifest),
    [`${root}parts/header.html`]: buildHeaderPart(),
    [`${root}parts/footer.html`]: buildFooterPart(wpManifest),
  };

  for (const section of wpManifest.sections) {
    files[`${root}patterns/section-${section.index}.php`] = buildPatternPhp(
      wpManifest,
      section
    );
  }

  if (templateCss.length > 0) {
    files[`${root}assets/template.css`] = `${templateCss}\n`;
  }

  if (runtimeJs.length > 0) {
    files[`${root}assets/runtime.js`] = `${runtimeJs}\n`;
  }

  files[`${root}elementor/${wpManifest.slug}-elementor.json`] = `${JSON.stringify(
    elementorJson,
    null,
    2
  )}\n`;

  const screenshotBytes = options?.screenshotBytes;
  if (
    screenshotBytes &&
    screenshotBytes.byteLength > 0 &&
    screenshotBytes.byteLength <= MAX_SCREENSHOT_BYTES
  ) {
    files[`${root}screenshot.webp`] = screenshotBytes;
  }

  files[`${root}README.md`] = buildReadmeMd(wpManifest);

  return files;
}

export async function buildWordPressThemeZip(
  wpManifest: WordPressTemplateManifest,
  options?: BuildWordPressThemeOptions
): Promise<Uint8Array> {
  const files = buildWordPressThemeFiles(wpManifest, options);
  const zip = new JSZip();

  for (const [filePath, content] of Object.entries(files)) {
    zip.file(filePath, content);
  }

  return zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}
