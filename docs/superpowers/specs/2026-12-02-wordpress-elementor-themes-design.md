# WordPress Block Themes, Elementor & Downloadable Theme Zip Design Specification

## 1. Intent & Why

Visitors to `openlanding.page` can currently copy a Next.js/HTML rebuild prompt, copy a Webflow MCP import prompt, or connect `/api/mcp` for Webflow imports. WordPress powers over 40% of the web, and agencies, freelancers, and AI coding agents want to bring any of the 122 MIT-licensed templates directly into:

1. **WordPress Block Themes (Gutenberg / Full Site Editing)** — via an AI coding agent (Claude Code, Cursor, Codex) working in `wp-content/themes/` or paired with the official **WordPress MCP Adapter** (`WordPress/mcp-adapter` + Abilities API).
2. **Elementor** — via an importable Elementor `version: "0.4"` Flexbox Container `.json` template (`Templates -> Saved Templates -> Import Templates`) plus an AI customization playbook.
3. **One-click Downloadable WordPress Block Theme `.zip`** — uploadable straight into `Appearance -> Themes -> Add New -> Upload Theme -> Activate` with `theme.json` v3 design tokens, Google Fonts enqueue, scoped custom CSS/JS, editable Gutenberg block patterns, the bundled Elementor `.json`, and the template preview `screenshot.webp`.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Derive all WordPress Block Theme manifests, `theme.json` v3 files, Elementor v0.4 JSON templates, and `.zip` archives **on demand** from the existing `public/copy/<slug>-webflow.json` manifest (5.88 MB across all 122 templates), adding **zero** committed generated files under `public/copy/` or `public/downloads/`.
- Produce valid, upload-ready WordPress 6.6+ Block Theme `.zip` files rooted at `openlanding-<slug>/`, containing `style.css`, `theme.json` (v3), `functions.php`, `templates/index.html`, `templates/front-page.html`, `parts/header.html`, `parts/footer.html`, `patterns/section-*.php`, `assets/template.css` (when CSS exists), `assets/runtime.js` (when runtime deps exist), `elementor/<slug>-elementor.json`, `screenshot.webp` (when gallery capture exists), and `README.md`.
- Produce deterministic, valid Elementor `version: "0.4"` (`type: "page"`) Flexbox Container JSON using only **free core Elementor widgets** (`container`, `heading`, `text-editor`, `button`, `image`, `html`) so templates import cleanly without requiring Elementor Pro.
- Extend `/api/mcp` with 5 read-only tools (`get_template_prompt`, `get_wordpress_manifest`, `get_wordpress_section`, `get_wordpress_prompt`, `get_elementor_template`) while keeping all 4 existing Webflow/catalog tools 100% backward-compatible.
- Surface WordPress and Elementor prompts and direct downloads in `McpSetupDialog` (balanced 2×2 prompt grid + direct download row), `TemplateDetailView`, `/mcp`, `llms.txt`, and `docs/wordpress-elementor.md`.

### Non-Goals
- Writing directly to a remote WordPress site from `openlanding.page` servers (users either upload the `.zip` / `.json` in WP Admin or let their local AI agent write to `wp-content/themes/` or their own authenticated WordPress MCP Adapter).
- Supporting legacy classic PHP themes, Divi, WPBakery, or Bricks proprietary JSON formats in v1.
- Bundling `public/downloads/<slug>.html` (1.15 GB total, 9.4 MB average) into dynamic `.zip` themes — doing so would breach Vercel's 250 MB serverless bundle limit and 4.5 MB response payload limit.

### Anti-Goals
- Adding any new npm dependencies (`jszip` `^3.10.2` and `@types/jszip` are already installed in `package.json`).
- Leaking base64 `data:` URLs into any WordPress manifest, `theme.json`, Elementor JSON, or `.zip` text file.
- Unescaped template titles, descriptions, CSS, or section summaries breaking generated PHP (`functions.php`, `patterns/*.php`), CSS docblocks (`style.css`), or Gutenberg block comments (`<!-- wp:... -->`).
- Importing `jszip` or `src/lib/wordpress/*` into any client component bundle.

## 3. Global Constraints

- **Zero new dependencies:** Reuse installed `jszip` (`^3.10.2`), `node:crypto`, `node:fs`, and `node:path`.
- **Zero generated repo bloat:** Do NOT commit generated WordPress/Elementor files to `public/copy/` or `public/downloads/`.
- **Vercel payload safety:** Never read or trace `public/downloads/` in any API route; every generated `.zip` must stay well under 4.5 MB (target `< 500 KB` including `screenshot.webp`), and no text file inside a manifest, Elementor JSON, or `.zip` may contain `data:` URLs.
- **Strict slug allowlisting:** Every WordPress API route and MCP tool must normalize slugs to lowercase, match `/^[a-z0-9-]+$/`, and verify membership in `TEMPLATES` (rejecting unknown, archived, or path-traversal slugs with `404` on HTTP routes and `isError: true` in MCP).
- **Backward compatibility:** Existing `/api/mcp` tool names (`list_templates`, `get_webflow_manifest`, `get_webflow_section`, `get_webflow_prompt`), existing `/copy/<slug>-*` static paths, and existing template isolation checks (`bun run check`) must remain unbroken.
- **WordPress & Elementor standards:** `theme.json` must conform to `version: 3` (`https://schemas.wp.org/trunk/theme.json`) for WordPress 6.6+; Elementor exports must conform to `version: "0.4"`, `type: "page"` with deterministic 8-char lowercase hex element IDs and free-tier widgets only.
- **Client bundle isolation:** Client components (`McpSetupDialog.tsx`, `CopyPromptButton.tsx`, `DownloadHtmlLink.tsx`, `TemplateCard.tsx`) must never import `src/lib/wordpress/*`, `src/lib/webflow/manifest`, or `jszip`.

## 4. Architecture & Data Contracts

### 4.1 WordPress Block Theme Manifest (`src/lib/wordpress/manifest.ts`)
- Builds `WordPressTemplateManifest` purely from an existing `WebflowTemplateManifest`:
  - `themeSlug` & `textDomain`: `"openlanding-" + manifest.slug`
  - `googleFontsUrl`: Google Fonts CSS2 URL for extracted `googleFont` families, or `null` when none exist
  - `themeJson`: valid v3 `theme.json` (`settings.appearanceTools: true`, `settings.useRootPaddingAwareAlignments: true`, `settings.layout`, `settings.color.palette` skipping `var(` / `color-mix(` expressions with `#ffffff`/`#111111` fallback, contrast-checked `styles.color` `>= 4.5:1` over `#hex` tokens, `settings.typography.fontFamilies` skipping unresolved `var(` entries with system-sans fallback, `settings.spacing.spacingSizes` with 4-step fallback, `styles.typography` referencing preset vars)
  - `normalizeWordPressCss`: strips inline `data:` URLs (including quoted SVGs with inner `)`), rewrites `@theme` / `@theme inline` / `@theme static` to `:root`, rewrites root-relative `url(/...)` asset paths to `${SITE_URL}/...`, and appends `:root` aliases for resolved `next/font/google` CSS variables
  - `sections`: maps each `WebflowSectionSpec` to `WordPressSectionSpec` with `patternSlug: "${themeSlug}/section-${index}"`, `deliveryMode: "native-blocks" | "hybrid-html-block"`, and `suggestedBlocks`
  - Public endpoint URLs: `wordpressPromptUrl`, `themeZipUrl`, `elementorJsonUrl`
- Renders `buildWordPressPromptMarkdown(wpManifest)` covering both local AI agent theme authoring (`wp-content/themes/<themeSlug>/`) and live editing via the official WordPress MCP Adapter (`WordPress/mcp-adapter` + Abilities API).

### 4.2 Elementor v0.4 Template Generator (`src/lib/wordpress/elementor.ts`)
- Builds `ElementorTemplateJson` (`title`, `type: "page"`, `version: "0.4"`, `page_settings`, `content`) purely from `WordPressTemplateManifest`.
- Uses deterministic 8-char lowercase hex IDs (`deterministicElementorId(seed)` via SHA-256) unique across all containers and widgets.
- Emits an opening full-width setup container with an `html` widget containing the Google Fonts `<link>` (if present) and normalized `<style>` block (stripped of `data:` URLs, escaping `<` before `/?style`, `/?script`, or `<!--` with CSS-safe `\3c `), so custom tokens/styles work on **Elementor Free** as well as Pro without duplicating CSS in `page_settings.custom_css`.
- Emits one Flexbox Container (`elType: "container"`, `isInner: false`) per section using only free widgets (`heading`, `text-editor`, `button`, `image`, `html`).
- Renders `buildElementorPromptMarkdown(wpManifest)` with import instructions (`Templates -> Saved Templates -> Import Templates`) and section customization steps.

### 4.3 Downloadable WordPress Block Theme `.zip` (`src/lib/wordpress/theme-zip.ts`)
- Escaping utilities (`escapePhpSingleQuoted`, `escapeDocblockValue`, `escapeHtmlText`, `serializeWpBlockAttrs`) prevent PHP parse errors, comment breakouts (`*/`, `<?`, `?>`), and Gutenberg block comment corruption (`-->`).
- Builds `WordPressThemeFileMap` rooted under `openlanding-<slug>/`:
  - `style.css`, `theme.json`, `functions.php` (using `init` and `wp_enqueue_scripts` hooks)
  - `templates/index.html`, `templates/front-page.html`
  - `parts/header.html`, `parts/footer.html`
  - `patterns/section-1.php` .. `patterns/section-N.php` (docblock-escaped headers and core WP 6.6+ block markup classes)
  - `assets/template.css` (when head CSS exists), `assets/runtime.js` (when footer runtime exists)
  - `elementor/<slug>-elementor.json`
  - `screenshot.webp` (when `screenshotBytes` provided and `<= 250 KB`)
  - `README.md` (MIT license notice + install instructions for Gutenberg, Elementor, and WordPress MCP Adapter)
- Compresses via `JSZip` (`DEFLATE`, level 6) and returns `Uint8Array`.

### 4.4 Shared Server Loaders & HTTP Routes (`src/lib/webflow/loader.ts`, `src/lib/wordpress/loader.ts`, `src/app/api/wordpress/[slug]/*`)
- `src/lib/webflow/loader.ts` owns `loadOrBuildWebflowManifest(slug)` (re-exported from `src/lib/mcp/openlanding-mcp.ts` for backward compatibility) so `src/lib/wordpress/loader.ts` and `src/lib/mcp/openlanding-mcp.ts` form a clean acyclic dependency graph.
- `loadWordPressManifest(slug)` validates slug against `TEMPLATES` via `loadOrBuildWebflowManifest(slug)` and derives `WordPressTemplateManifest`.
- `loadGalleryScreenshotBytes(slug)` reads `public/gallery/<slug>.webp` only after slug validation, returning `undefined` gracefully if missing.
- Endpoints:
  - `GET /api/wordpress/[slug]/prompt` (`?format=block-theme|elementor`, default `block-theme`, `400` JSON on invalid `format`) -> `text/markdown; charset=utf-8`
  - `GET /api/wordpress/[slug]/elementor` (`?download=1` adds attachment `Content-Disposition`) -> `application/json; charset=utf-8`
  - `GET /api/wordpress/[slug]/theme` -> `application/zip`, `Content-Disposition: attachment; filename="openlanding-<slug>-wp-theme.zip"`
- All three routes return `404` JSON for invalid/unknown slugs and include `Cache-Control: public, max-age=3600, s-maxage=86400` and `X-Content-Type-Options: nosniff`.

### 4.5 Expanded OpenLanding MCP Server (`src/lib/mcp/openlanding-mcp.ts`)
- Expands `MCP_TOOLS` from 4 to 9 read-only tools:
  1. `list_templates` (existing; enriched with `codePromptUrl`, `wordpressPromptUrl`, `wordpressThemeZipUrl`, `elementorJsonUrl`)
  2. `get_template_prompt(slug)` — Next.js/React/HTML `PROMPT.md`
  3. `get_webflow_manifest(slug)` (existing)
  4. `get_webflow_section(slug, sectionId)` (existing)
  5. `get_webflow_prompt(slug)` (existing)
  6. `get_wordpress_manifest(slug)`
  7. `get_wordpress_section(slug, sectionId)`
  8. `get_wordpress_prompt(slug, builder?)` (`"block-theme"` default or `"elementor"`; `isError: true` on invalid `builder`)
  9. `get_elementor_template(slug)`

### 4.6 Frontend UI, `/mcp`, `llms.txt`, and Docs
- `McpSetupDialog`: 2×2 prompt option grid mapped from one option array + shared handler (`Copy code prompt`, `Copy Webflow prompt`, `Copy WordPress prompt`, `Copy Elementor prompt`) + compact WordPress downloads row (`WordPress Theme (.zip)`, `Elementor (.json)`, without calling `trackDownload`).
- `TemplateDetailView` & `detail-content.ts`: reuses parameterized `CopyPromptButton` for WordPress Block Theme & Elementor prompts, adds plain server-rendered `<a download>` links for `Download WordPress Theme (.zip)` & `Download Elementor (.json)` (leaving `DownloadHtmlLink` untouched for HTML-only tracking), and adds a 6th FAQ entry for WordPress & Elementor.
- `/mcp` page & `McpToolPicker`: reflects Next.js + Webflow + WordPress + Elementor workflows, WordPress MCP Adapter pairing note, and WordPress/Elementor example prompt.
- `src/lib/seo.ts`: documents WordPress Block Theme `.zip` and Elementor `.json` endpoints in `llms.txt`.
- `docs/wordpress-elementor.md`: concise reference doc for the WordPress/Elementor architecture and endpoints.
