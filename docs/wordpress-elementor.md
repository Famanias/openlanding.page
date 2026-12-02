# WordPress Block Theme & Elementor Exports

OpenLandingPage exposes WordPress 6.6+ Block Themes (`theme.json` v3) and Elementor (`0.4` Flexbox Container) exports for every public gallery template through on-demand HTTP routes and the stateless `/api/mcp` server.

## On-Demand Architecture & Vercel Bundle-Size Rationale

Rather than pre-generating four additional static artifacts per template in `public/copy/` (which already holds 366 files across 122 templates at ~5.9 MB), WordPress and Elementor outputs are derived at request time from the existing `public/copy/<slug>-webflow.json` manifest (or built in memory via `buildWebflowManifest` for any allowlisted public slug):

1. `src/lib/webflow/loader.ts` (`loadOrBuildWebflowManifest`) validates the slug against `^[a-z0-9-]+$` and `findTemplate(TEMPLATES, normalized)` so archived, reserved, or path-traversal slugs return `null` (`404`).
2. `src/lib/wordpress/loader.ts` (`loadWordPressManifest`) converts the Webflow manifest in memory via `buildWordPressManifest` (`src/lib/wordpress/manifest.ts`) into `theme.json` v3 tokens (palette with WCAG `>= 4.5:1` contrast fallback, `fontFamilies`, `spacingSizes`, Google Fonts URL), normalized CSS (`@theme` blocks rewritten to `:root`, root-relative `url(/...)` rewritten to `SITE_URL`), and Gutenberg section pattern specs.
3. `src/lib/wordpress/elementor.ts` (`buildElementorTemplateJson`) maps tokens and sections into Elementor `0.4` Flexbox Container JSON using only free widgets (`heading`, `text-editor`, `button`, `image`, `html`) and `elementor_canvas` page settings (no Pro-only `custom_css`).
4. `src/lib/wordpress/theme-zip.ts` (`buildWordPressThemeZip`) packages a ready-to-upload WordPress Block Theme `.zip` (`style.css`, `theme.json`, `functions.php`, `templates/index.html`, `templates/front-page.html`, `parts/header.html`, `parts/footer.html`, `patterns/section-*.php`, optional `assets/template.css` and `assets/runtime.js`, bundled `elementor/<slug>-elementor.json`, `README.md`, and `screenshot.webp` capped at `MAX_SCREENSHOT_BYTES = 250 * 1024`).

All three HTTP routes return `cache-control: public, max-age=3600, s-maxage=86400` and `x-content-type-options: nosniff`, allowing CDN edge caching without bloating git history, Next.js static output, or serverless deployment bundles.

### Client Bundle Isolation

Client components (`CopyPromptButton.tsx`, `CopyWebflowPromptButton.tsx`, `DownloadHtmlLink.tsx`, `McpSetupDialog.tsx`, `TemplateCard.tsx`) never import `src/lib/webflow/manifest`, `src/lib/wordpress/*`, `jszip`, or runtime `src/app/(index)/data/templates`:

- Prompt copy buttons fetch plain Markdown from `/api/wordpress/<slug>/prompt` using `fetchPromptText`.
- Theme `.zip` and Elementor `.json` downloads use plain `<a href=... download=...>` links and do not call `trackDownload` or hit `/api/downloads/<slug>`, keeping standalone HTML rate limits and analytics isolated.

## HTTP Endpoints

| Route | Method & Query | Response |
|---|---|---|
| `/api/wordpress/[slug]/prompt` | `GET` (`?format=block-theme` default, or `?format=elementor`) | `text/markdown; charset=utf-8` playbook (`400` on invalid `format`, `404` on invalid/unknown slug) |
| `/api/wordpress/[slug]/elementor` | `GET` (`?download=1` optional) | Elementor `0.4` JSON (`application/json; charset=utf-8`; adds `content-disposition: attachment; filename="<slug>-elementor.json"` when `download=1`) |
| `/api/wordpress/[slug]/theme` | `GET` | `application/zip` with `content-disposition: attachment; filename="openlanding-<slug>-wp-theme.zip"` |

## MCP Tools (`/api/mcp`)

In addition to Next.js and Webflow tools, `/api/mcp` exposes:

- `list_templates`: includes `wordpressPromptUrl`, `wordpressThemeZipUrl`, and `elementorJsonUrl` on each public template entry.
- `get_wordpress_manifest(slug)`: returns the full `WordPressTemplateManifest` (`themeJson`, `googleFontsUrl`, `assets`, `sections`, `customCodeBlocks`).
- `get_wordpress_section(slug, sectionId)`: returns one Gutenberg section spec (`patternSlug`, `deliveryMode`, `suggestedBlocks`, `cssSelectors`), `themeJson`, and scoped `customCodeBlocks` (`head` only for `native-blocks`; full blocks for `hybrid-html-block`).
- `get_wordpress_prompt(slug, builder?)`: returns the Block Theme (`"block-theme"`, default) or Elementor (`"elementor"`) Markdown playbook (`builder` validated; unknown values return an MCP tool error).
- `get_elementor_template(slug)`: returns the complete Elementor `0.4` Flexbox Container page template JSON.

Agents can pair `/api/mcp` with the official **WordPress MCP Adapter** (`WordPress/mcp-adapter` + Abilities API) to build directly against a live WordPress site, or generate standalone `.zip` / `.json` imports.

## Escaping & Sanitization Guarantees

- **No embedded `data:` URIs:** `stripDataUrls` and `sanitizePublicAssetUrl` strip `data:` image/font/asset URLs from normalized CSS, JS, and Elementor `image` widgets (`about:blank` fallback).
- **PHP string & docblock safety (`src/lib/wordpress/theme-zip.ts`):**
  - `escapePhpSingleQuoted` strips `\0`, breaks `?>` (`? >`), and escapes `\` and `'`.
  - `escapeDocblockValue` strips `\0`, flattens line breaks, and breaks `*/`, `<?`, and `?>` in `style.css` and `patterns/*.php` headers.
  - `escapeHtmlText` strips `\0`, neutralizes PHP tags (`<?`, `?>`), and entity-escapes HTML special characters (`&`, `<`, `>`, `"`, `'`).
  - `serializeWpBlockAttrs` escapes `--` (`\u002d\u002d`), `<` (`\u003c`), and `>` (`\u003e`) inside `<!-- wp:... {...} -->` comment attributes so untrusted text cannot terminate a Gutenberg block delimiter.
- **Elementor widget & embed safety (`src/lib/wordpress/elementor.ts`):**
  - `escapeHtml` escapes widget text and `data-openlanding-embed` attributes.
  - `escapeStyleTagContent` CSS-hex-escapes `\3c ` before `</style>`, `<script>`, or `<!--` inside `<style>` tags without breaking CSS comments or quoted strings.
  - `escapeScriptTagContent` escapes `</script` to `<\/script` inside hybrid `<script type="module">` blocks.
