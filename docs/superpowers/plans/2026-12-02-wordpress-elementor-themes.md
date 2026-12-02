# WordPress Block Themes, Elementor & Downloadable Theme Zip Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add WordPress Block Theme (Gutenberg/FSE) support, importable Elementor v0.4 JSON templates, one-click downloadable WordPress Block Theme `.zip` archives, 5 new `/api/mcp` tools (WordPress, Elementor, and Next.js code prompt), and matching gallery/detail/`/mcp` UI — derived on demand with zero repo bloat.

**Architecture:** Reuse the existing build-time `WebflowTemplateManifest` (`public/copy/<slug>-webflow.json`) as the single extracted token/asset/section source, layering three pure TypeScript builders (`src/lib/wordpress/manifest.ts`, `elementor.ts`, `theme-zip.ts`) behind a shared allowlisted loader (`loader.ts`). Expose them over three cacheable Next.js GET route handlers (`/api/wordpress/[slug]/prompt`, `/elementor`, `/theme`) and five new read-only MCP tools in `/api/mcp`, then wire copy/download triggers into `McpSetupDialog`, `TemplateDetailView`, `/mcp`, and `llms.txt` without bundling server builders or `jszip` into client code.

**Tech Stack:** Next.js 16.4 (App Router), React 19, TypeScript 5, `jszip` `^3.10.2` (already installed), Vitest 5, Node `crypto`/`fs`/`path`.

**Spec:** `docs/superpowers/specs/2026-12-02-wordpress-elementor-themes-design.md`

## Global Constraints

- **Zero new dependencies:** Reuse installed `jszip` (`^3.10.2`), `node:crypto`, `node:fs`, and `node:path`.
- **Zero generated repo bloat:** Do NOT commit generated WordPress/Elementor files to `public/copy/` or `public/downloads/`.
- **Vercel payload safety:** Never read or trace `public/downloads/` in any API route; every generated `.zip` must stay well under 4.5 MB (target `< 500 KB` including `screenshot.webp`), and no text file inside a manifest, Elementor JSON, or `.zip` may contain `data:` URLs.
- **Strict slug allowlisting:** Every WordPress API route and MCP tool must normalize slugs to lowercase, match `/^[a-z0-9-]+$/`, and verify membership in `TEMPLATES` (rejecting unknown, archived, or path-traversal slugs with `404` on HTTP routes and `isError: true` in MCP).
- **Backward compatibility:** Existing `/api/mcp` tool names (`list_templates`, `get_webflow_manifest`, `get_webflow_section`, `get_webflow_prompt`), existing `/copy/<slug>-*` static paths, and existing template isolation checks (`bun run check`) must remain unbroken.
- **WordPress & Elementor standards:** `theme.json` must conform to `version: 3` (`https://schemas.wp.org/trunk/theme.json`) for WordPress 6.6+; Elementor exports must conform to `version: "0.4"`, `type: "page"` with deterministic 8-char lowercase hex element IDs and free-tier widgets only.
- **Client bundle isolation:** Client components (`McpSetupDialog.tsx`, `CopyPromptButton.tsx`, `DownloadHtmlLink.tsx`, `TemplateCard.tsx`) must never import `src/lib/wordpress/*`, `src/lib/webflow/manifest`, or `jszip`.

## Review Focus

1. **Adversarial characters in template metadata & section summaries** (`CALDER & ROWE`, `O'Brien`, `*/`, `<?php`, `?>`, `-->`, `</style>`, `</script>`) must never produce PHP parse errors, CSS comment breakouts, broken Gutenberg block delimiters, or premature HTML tag closures — pinned by tests in **Task 2** and **Task 3**.
2. **Path traversal, malformed, empty, or archived slugs** (`../secrets`, `""`, `nonexistent-slug`, `calder/../../etc`) and unknown `?format=` / `builder` values (`divi`) on `/api/wordpress/[slug]/*` routes and `/api/mcp` tools must fail safely with `404`/`400` JSON or MCP `isError: true` without reading outside `public/copy` or `public/gallery`, while uppercase known slugs (`CALDER`) normalize cleanly to lowercase — pinned by tests in **Task 4** and **Task 5**.
3. **Base64/SVG `data:` URLs and oversized `.zip` payloads** must never leak into WordPress manifests, Elementor JSON, or `.zip` archives (including real gallery `screenshot.webp` bytes across all 122 templates), and `public/downloads/` must never be read — pinned by tests in **Task 0**, **Task 1**, **Task 2**, and **Task 3**.
4. **Sparse, non-hex, low-contrast, or Tailwind v4 tokens** (`color-mix(...)`, `oklch(...)`, dark-on-dark palettes, `@theme` / `@theme inline` / `@theme static`, `next/font` `var(--font-*)`, root-relative `url(/...)`) must still yield readable `>= 4.5:1` `theme.json` v3 defaults, working plain CSS, and non-empty Elementor `content` with unique 8-char hex IDs — pinned by tests in **Task 0**, **Task 1**, **Task 2**, and **Task 3**.
5. **Client bundle isolation, download counter separation, and detail rendering** in `McpSetupDialog`, `CopyPromptButton`, and `TemplateDetailView` must never import `jszip` or `src/lib/wordpress/*`, must not call `trackDownload` on WordPress/Elementor links, and must render working download attributes and error alerts — pinned by tests in **Task 6**.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/lib/webflow/manifest.ts` *(Modify)* | Fix `stripDataUrls` to strip quoted SVG `data:` URLs containing inner `)` chars, and parse `variable: "--font-..."` in `next/font/google` calls inside `extractTemplateVariables`. |
| `src/lib/webflow/manifest.test.ts` *(Modify)* | Add regression tests for inline SVG `data:image/svg+xml` URLs with `filter='url(%23n)'` and `next/font/google` `variable:` resolution. |
| `public/copy/*-webflow.json` & `public/gallery/{forum,aurel,xibalba}.webp` *(Regenerate / Recompress)* | Regenerate copy bundles so zero manifests contain `data:image/`; recompress the 3 oversized gallery WebPs (`3.37 MB`, `2.17 MB`, `607 KB`) under `250 KB` via `sharp`. |
| `src/lib/wordpress/manifest.ts` *(Create)* | Pure transformation from `WebflowTemplateManifest` -> `WordPressTemplateManifest`, contrast-aware `theme.json` v3 builder, shared `normalizeWordPressCss` helper (`@theme` -> `:root`, `next/font` aliases, root-relative `url(/...)` rewrite), Google Fonts URL builder, and WordPress Block Theme + MCP Adapter playbook Markdown renderer. |
| `src/lib/wordpress/manifest.test.ts` *(Create)* | Unit tests for `theme.json` v3 token mapping, `>= 4.5:1` contrast selection (including non-hex/low-contrast palettes), `normalizeWordPressCss`, `data:` URL stripping, and playbook output. |
| `src/lib/wordpress/elementor.ts` *(Create)* | Pure Elementor `version: "0.4"` Flexbox Container JSON builder (free widgets only, single `<style>` widget with CSS-safe `\3c ` escaping, no duplicate `page_settings.custom_css`, deterministic 8-char hex IDs) and Elementor Markdown playbook renderer. |
| `src/lib/wordpress/elementor.test.ts` *(Create)* | Unit tests for Elementor v0.4 schema, unique deterministic IDs, CSS-comment-safe `\3c ` escaping, no duplicate `custom_css`, and Elementor playbook. |
| `src/lib/wordpress/theme-zip.ts` *(Create)* | Pure PHP/docblock/HTML/Gutenberg escaping utilities, Block Theme file-map assembler (`style.css`, `theme.json`, hooked `functions.php`, `templates/`, `parts/`, docblock-escaped `patterns/` with core WP block classes, normalized `assets/`, `elementor/`, capped `screenshot.webp`, `README.md`), and `JSZip` `.zip` archive generator. |
| `src/lib/wordpress/theme-zip.test.ts` *(Create)* | Unit tests for adversarial PHP/docblock/comment escaping, `init`/`wp_enqueue_scripts` hooks, core Gutenberg block markup, valid unzip structure, bundled Elementor JSON, and all-122-template real `.zip` size/safety bounds including `screenshot.webp`. |
| `src/lib/webflow/loader.ts` *(Create)* | Shared allowlisted disk/fallback loader for `loadOrBuildWebflowManifest(slug)` (re-exported by `openlanding-mcp.ts`), keeping the module graph acyclic. |
| `src/lib/wordpress/loader.ts` *(Create)* | Shared allowlisted server loader (`loadWordPressManifest`, `loadGalleryScreenshotBytes`) used by both HTTP API routes and `/api/mcp`. |
| `src/app/api/wordpress/[slug]/prompt/route.ts` *(Create)* | `GET /api/wordpress/[slug]/prompt` (`?format=block-theme|elementor`) returning cacheable Markdown (`400` on invalid `format`, `404` on unknown slug). |
| `src/app/api/wordpress/[slug]/elementor/route.ts` *(Create)* | `GET /api/wordpress/[slug]/elementor` (`?download=1`) returning Elementor v0.4 JSON. |
| `src/app/api/wordpress/[slug]/theme/route.ts` *(Create)* | `GET /api/wordpress/[slug]/theme` returning on-demand `openlanding-<slug>-wp-theme.zip`. |
| `src/app/api/wordpress/wordpress-routes.test.ts` *(Create)* | Route handler tests covering 200 responses, headers, format query validation (`400` on invalid format), unzip verification, and 404 slug rejection. |
| `src/lib/mcp/openlanding-mcp.ts` *(Modify)* | Expand `MCP_TOOLS` (4 -> 9 tools), add `loadTemplateCodePrompt`, enrich `list_templates`, reject invalid `builder` values, wire WordPress & Elementor tool calls. |
| `src/app/api/mcp/route.test.ts` *(Modify)* | Verify all 9 MCP tools, new tool outputs, and structured errors for unknown slugs, sections, or `builder` values. |
| `src/app/(index)/components/detail/detail-content.ts` *(Modify)* | Add `wordpressPromptPath`, `wordpressThemeZipPath`, `elementorTemplatePath`, and 6th FAQ entry (WordPress & Elementor). |
| `src/app/(index)/components/detail/CopyPromptButton.tsx` *(Modify)* | Parameterize with optional `href`, `label`, `copiedLabel`, and `errorMessage` props so detail pages reuse one client button for Code, WordPress, and Elementor prompts. |
| `src/app/(index)/components/detail/TemplateDetailView.tsx` *(Modify)* | Render parameterized `CopyPromptButton` instances for WordPress/Elementor and plain server-rendered `<a download>` links (no `trackDownload`) for `.zip`/`.json` in `.detail-actions`. |
| `src/app/(index)/components/McpSetupDialog.tsx` *(Modify)* | Render the 4 prompt options (Code, Webflow, WordPress, Elementor) from one config array + shared copy handler in `.prompt-modal-options`, plus a compact WordPress `.zip` & Elementor `.json` download row without `trackDownload`. |
| `src/app/(index)/components/TemplateCard.tsx` *(Modify)* | Support `"wordpress"` and `"elementor"` copied states from `McpSetupDialog`. |
| `src/app/(index)/mcp/McpToolPicker.tsx` & `page.tsx` *(Modify)* | Update `/mcp` copy, WordPress MCP Adapter pairing guidance, and WordPress/Elementor example prompt. |
| `src/lib/seo.ts` *(Modify)* | Document WordPress `.zip` themes and Elementor `.json` downloads in `llms.txt` header. |
| `docs/wordpress-elementor.md` *(Create)* | Living documentation for WordPress Block Theme, Elementor JSON, `.zip` route, and MCP tools. |

---

### Task 0: Prerequisite Fixes (`stripDataUrls`, `next/font` Variables & Oversized Gallery WebPs)

**Files:**
- Modify: `src/lib/webflow/manifest.ts:88-93` and `177-206`
- Modify: `src/lib/webflow/manifest.test.ts`
- Regenerate: `public/copy/*-webflow.json` (via `npx tsx scripts/generate-copy-bundles.ts`)
- Recompress: `public/gallery/forum.webp`, `public/gallery/aurel.webp`, `public/gallery/xibalba.webp`

- [ ] **Step 1: Add failing tests in `src/lib/webflow/manifest.test.ts`**

Add tests covering:
1. `stripDataUrls` removes quoted inline SVG `data:image/svg+xml` URLs containing inner `)` and quotes (e.g. `background-image: url("data:image/svg+xml,%3Csvg...filter='url(%23n)'...%3C/svg%3E")`) as well as single-quoted and unquoted `data:` URLs.
2. `extractTemplateVariables` resolves semantic `next/font/google` variables (e.g. `const display = Manrope({ variable: "--font-aftercart-display" })` with CSS `@theme inline { --font-ac-display: var(--font-aftercart-display), sans-serif; }`), setting `family: "Manrope"`, `googleFont: "Manrope"`, and preserving an entry with `cssVar: "--font-aftercart-display"` so downstream CSS can emit `:root` aliases without new schema fields.

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/lib/webflow/manifest.test.ts`
Expected: FAIL on both new assertions.

- [ ] **Step 3: Fix `src/lib/webflow/manifest.ts`, regenerate `public/copy/`, and recompress the 3 oversized WebPs**

- In `stripDataUrls` (`src/lib/webflow/manifest.ts:88-93`), replace line 91 with three explicit matchers so inner `)` inside SVG `filter='url(%23n)'` never cuts the match short:
  - `/url\(\s*"data:[^"]*"\s*\)/gi` -> `'url("about:blank")'`
  - `/url\(\s*'data:[^']*'\s*\)/gi` -> `'url("about:blank")'`
  - `/url\(\s*data:[^)\s]+\s*\)/gi` -> `'url("about:blank")'`
- In `extractTemplateVariables` (`src/lib/webflow/manifest.ts:177-206`), when parsing `import { ... } from "next/font/google"`:
  - Capture both original export name and local alias (`orig as local`).
  - Match the font call in `params.layoutSource` (`new RegExp("\\b" + local + "\\s*\\(([\\s\\S]*?)\\)")`) and extract `declaredCssVar` from `variable\s*:\s*["'](--[a-zA-Z0-9_-]+)["']`.
  - Update **all** existing `fonts` where `(declaredCssVar && (f.family.includes(declaredCssVar) || f.cssVar === declaredCssVar))` or `f.family.toLowerCase().includes(slugName) || f.cssVar.toLowerCase().includes(slugName)`: set `f.googleFont = familyName` and, if `f.family.startsWith("var(")`, set `f.family = familyName`.
  - If `declaredCssVar` exists and no entry has `f.cssVar === declaredCssVar` (or if no entry matched at all), append `{ name: \`Font / \${familyName}\`, cssVar: declaredCssVar ?? \`--font-\${slugName}\`, family: familyName, fallback: "system-ui, sans-serif", googleFont: familyName }`.
- Regenerate `public/copy/` bundles: `npx tsx scripts/generate-copy-bundles.ts` (verifying zero `public/copy/*-webflow.json` files contain `data:image/` or `data:font/`).
- Recompress `public/gallery/forum.webp` (3,373 KB), `public/gallery/aurel.webp` (2,174 KB), and `public/gallery/xibalba.webp` (607 KB) using installed `sharp` (`quality: 82`, `effort: 6`, keeping original dimensions) so every file in `public/gallery/*.webp` is `< 250 KB`.

- [ ] **Step 4: Run tests and checks to verify**

Run: `bun run test src/lib/webflow/manifest.test.ts` and `bun run check`
Expected: PASS — zero `data:image/` in `public/copy/*-webflow.json`, all gallery WebPs `< 250 KB`, all existing checks green.

- [ ] **Step 5: Commit**

```bash
git add src/lib/webflow/manifest.ts src/lib/webflow/manifest.test.ts public/copy/ public/gallery/forum.webp public/gallery/aurel.webp public/gallery/xibalba.webp
git commit -m "fix(webflow): strip inline SVG data URLs, resolve next/font variables, and recompress oversized gallery WebPs"
```

---

### Task 1: WordPress Block Theme Manifest, `theme.json` v3 & Playbook

**Files:**
- Create: `src/lib/wordpress/manifest.ts`
- Test: `src/lib/wordpress/manifest.test.ts`

**Interfaces:**
- Consumes: `WebflowTemplateManifest`, `WebflowAssetEntry`, `WebflowCustomCodeBlock`, `stripDataUrls` from `../webflow/manifest`; `SITE_URL` from `../site`.
- Produces (from `src/lib/wordpress/manifest.ts`):
  - `WP_THEME_JSON_SCHEMA = "https://schemas.wp.org/trunk/theme.json"`
  - `WP_THEME_JSON_VERSION = 3 as const`
  - `WordPressThemeJsonPaletteItem`, `WordPressThemeJsonFontFamily`, `WordPressThemeJsonSpacingSize`, `WordPressThemeJson`
  - `WordPressSectionSpec`: `{ id: string; index: number; title: string; summary: string; patternSlug: string; deliveryMode: "native-blocks" | "hybrid-html-block"; suggestedBlocks: string[]; cssSelectors: string[]; customCodeReason?: string }`
  - `WordPressTemplateManifest`: `{ slug: WebflowTemplateManifest["slug"]; themeSlug: string; textDomain: string; title: string; industry: string; description: string; stack: string; liveUrl: string; wordpressPromptUrl: string; themeZipUrl: string; elementorJsonUrl: string; googleFontsUrl: string | null; themeJson: WordPressThemeJson; assets: WebflowAssetEntry[]; sections: WordPressSectionSpec[]; customCodeBlocks: WebflowCustomCodeBlock[] }`
  - `toWpSlug(input: string): string`
  - `buildGoogleFontsUrl(fonts: WebflowTemplateManifest["variables"]["fonts"]): string | null`
  - `normalizeWordPressCss(css: string, fonts: WebflowTemplateManifest["variables"]["fonts"]): string`
  - `buildWordPressThemeJson(manifest: WebflowTemplateManifest): WordPressThemeJson`
  - `buildWordPressManifest(manifest: WebflowTemplateManifest): WordPressTemplateManifest`
  - `buildWordPressPromptMarkdown(wpManifest: WordPressTemplateManifest): string`

- [ ] **Step 1: Write the failing tests in `src/lib/wordpress/manifest.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { buildWebflowManifest } from "../webflow/manifest";
import {
  WP_THEME_JSON_SCHEMA,
  WP_THEME_JSON_VERSION,
  buildGoogleFontsUrl,
  buildWordPressManifest,
  buildWordPressPromptMarkdown,
  buildWordPressThemeJson,
  normalizeWordPressCss,
  toWpSlug,
} from "./manifest";

const baseManifest = () =>
  buildWebflowManifest({
    template: {
      slug: "calder",
      title: "CALDER & ROWE",
      industry: "Law & Advisory",
      description: "A bound brief being drafted.",
      stack: "Next.js 16 · Tailwind v4 · React 19 · Lenis",
      hasDownload: true,
      promptMarkdown: [
        "1. **Hero Brief** — Editorial headline and firm seal.",
        "2. **Pinned Memorandum** — Pinned scroll-scrub track writing margin notes.",
      ].join("\n"),
    },
    palette: ["#070C17", "#F5F0E4", "#C9A55A"],
    dependencies: ["lenis"],
    cssSources: [
      `:root { --color-ink: #070C17; --color-mix-bg: color-mix(in srgb, #070C17 80%, transparent); --font-display: "Instrument Serif", Georgia, serif; --space-hero: clamp(48px, 8vw, 120px); background: url("data:image/png;base64,AAAA"); }`,
    ],
    layoutSource: `import { Instrument_Serif, Inter } from "next/font/google";`,
    assetPaths: ["/gallery/calder.webp", "/templates/calder/preview-1600.webp"],
  });

describe("WordPress manifest & theme.json v3", () => {
  it("builds valid theme.json v3 with unique slugs, skipping expression-only color tokens", () => {
    const themeJson = buildWordPressThemeJson(baseManifest());
    expect(themeJson.$schema).toBe(WP_THEME_JSON_SCHEMA);
    expect(themeJson.version).toBe(WP_THEME_JSON_VERSION);
    expect(themeJson.settings.appearanceTools).toBe(true);
    expect(themeJson.settings.color.palette.some((c) => c.color === "#070C17")).toBe(true);
    expect(themeJson.settings.color.palette.some((c) => c.color.includes("color-mix("))).toBe(false);
    const paletteSlugs = themeJson.settings.color.palette.map((c) => c.slug);
    expect(new Set(paletteSlugs).size).toBe(paletteSlugs.length);
    expect(themeJson.settings.typography.fontFamilies.some((f) => f.fontFamily.includes("Instrument Serif"))).toBe(true);
    expect(themeJson.styles.color.background).toMatch(/^var\(--wp--preset--color--[a-z0-9-]+\)$/);
    expect(themeJson.styles.color.text).toMatch(/^var\(--wp--preset--color--[a-z0-9-]+\)$/);
  });

  it("picks readable >= 4.5:1 text contrast on dark-on-dark, non-hex, and low-contrast palettes and skips var(--font-*) in fontFamilies", () => {
    const darkOnDark = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Dark Pair",
        industry: "Law",
        description: "Test",
        stack: "Next.js",
        hasDownload: true,
        promptMarkdown: "1. **Hero** — Copy.",
      },
      cssSources: [
        `@theme inline { --color-ink: #070C17; --color-midnight: #0E1830; --color-ivory: #F5F0E4; --font-sans: var(--font-sans), sans-serif; }`,
      ],
      layoutSource: `import { Plus_Jakarta_Sans } from "next/font/google"; const f = Plus_Jakarta_Sans({ variable: "--font-sans" });`,
    });
    const tj = buildWordPressThemeJson(darkOnDark);
    expect(tj.styles.color.background).toBe("var(--wp--preset--color--ink)");
    expect(tj.styles.color.text).toBe("var(--wp--preset--color--ivory)");
    expect(tj.settings.typography.fontFamilies.some((f) => f.fontFamily.includes("var("))).toBe(false);

    const oklchFirst = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Oklch First",
        industry: "Demo",
        description: "Test",
        stack: "Next.js",
        hasDownload: true,
        promptMarkdown: "1. **Hero** — Copy.",
      },
      cssSources: [`:root { --color-error: oklch(52% 0.19 27); --color-tomato: #D94C32; }`],
    });
    const tj2 = buildWordPressThemeJson(oklchFirst);
    expect(tj2.styles.color.background).toBe("var(--wp--preset--color--tomato)");
    expect(tj2.styles.color.text).toMatch(/^var\(--wp--preset--color--(base|contrast)\)$/);
  });

  it("normalizes @theme/@theme inline/@theme static blocks, root-relative url(/...) paths, and next/font aliases", () => {
    const css = [
      `@theme inline { --color-bg: #111; --font-sans: var(--font-sans), sans-serif; }`,
      `@theme static { --font-body: var(--font-custom-body), sans-serif; }`,
      `@theme { --color-accent: #c9a55a; }`,
      `.hero { background-image: url('/templates/aerune/hero.webp'); }`,
      `.cdn { background-image: url("//cdn.example.com/a.webp"); }`,
    ].join("\n");
    const out = normalizeWordPressCss(css, [
      { name: "Font / Plus Jakarta Sans", cssVar: "--font-sans", family: "Plus Jakarta Sans", fallback: "sans-serif", googleFont: "Plus Jakarta Sans" },
      { name: "Font / Inter Tight", cssVar: "--font-custom-body", family: "Inter Tight", fallback: "sans-serif", googleFont: "Inter Tight" },
    ]);
    expect(out).not.toMatch(/@theme\b/);
    expect(out).toContain(":root {");
    expect(out).toContain("https://www.openlanding.page/templates/aerune/hero.webp");
    expect(out).toContain('url("//cdn.example.com/a.webp")');
    expect(out).toContain('--font-sans: "Plus Jakarta Sans", sans-serif;');
    expect(out).toContain('--font-custom-body: "Inter Tight", sans-serif;');
  });

  it("falls back cleanly when a template has sparse or expression-only tokens", () => {
    const sparse = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Sparse",
        industry: "Demo",
        description: "Minimal",
        stack: "HTML",
        hasDownload: false,
        promptMarkdown: "Simple landing page without numbered headings.",
      },
      cssSources: [`:root { --color-a: var(--missing); --color-b: color-mix(in oklch, red, blue); }`],
    });
    const themeJson = buildWordPressThemeJson(sparse);
    expect(themeJson.settings.color.palette.length).toBeGreaterThanOrEqual(2);
    expect(themeJson.settings.typography.fontFamilies.length).toBeGreaterThanOrEqual(1);
    expect(themeJson.settings.spacing.spacingSizes.length).toBeGreaterThanOrEqual(1);
    expect(buildGoogleFontsUrl(sparse.variables.fonts)).toBeNull();
  });

  it("maps sections to Gutenberg delivery modes, strips data URLs, and builds Google Fonts URL", () => {
    const wp = buildWordPressManifest(baseManifest());
    expect(wp.themeSlug).toBe("openlanding-calder");
    expect(wp.textDomain).toBe("openlanding-calder");
    expect(wp.themeZipUrl).toBe("https://www.openlanding.page/api/wordpress/calder/theme");
    expect(wp.elementorJsonUrl).toBe("https://www.openlanding.page/api/wordpress/calder/elementor");
    expect(wp.googleFontsUrl).toContain("https://fonts.googleapis.com/css2?");
    expect(wp.googleFontsUrl).toContain("Instrument+Serif");
    expect(wp.sections[0].deliveryMode).toBe("native-blocks");
    expect(wp.sections[0].patternSlug).toBe("openlanding-calder/section-1");
    expect(wp.sections[1].deliveryMode).toBe("hybrid-html-block");
    expect(JSON.stringify(wp)).not.toContain("data:image/png;base64");
    expect(toWpSlug("Color / Ink & Gold!!")).toBe("color-ink-gold");
  });

  it("renders a WordPress Block Theme + MCP Adapter playbook referencing tools and downloads", () => {
    const wp = buildWordPressManifest(baseManifest());
    const md = buildWordPressPromptMarkdown(wp);
    expect(md).toContain("theme.json");
    expect(md).toContain("WordPress/mcp-adapter");
    expect(md).toContain("get_wordpress_manifest");
    expect(md).toContain("get_wordpress_section");
    expect(md).toContain(wp.themeZipUrl);
    expect(md).toContain(wp.elementorJsonUrl);
    expect(md).toContain("openlanding-calder/section-1");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/lib/wordpress/manifest.test.ts`
Expected: FAIL because `./manifest` does not exist yet.

- [ ] **Step 3: Implement `src/lib/wordpress/manifest.ts`**

Implement the exact exported constants, types, and pure functions from the **Interfaces** block:
- `toWpSlug(input)`: lowercase, replace non-`[a-z0-9]+` with `-`, trim leading/trailing `-`, fallback to `"token"`.
- `buildGoogleFontsUrl(fonts)`: deduplicate non-empty `googleFont` names, encode spaces as `+` with `:wght@400;500;600;700`, return `https://fonts.googleapis.com/css2?family=...&display=swap` (or `null` if none).
- `normalizeWordPressCss(css, fonts)`:
  - Run `stripDataUrls(css)`.
  - Rewrite Tailwind v4 theme blocks (`/@theme(?:\s+(?:inline|static))?\s*\{/g` -> `:root {`).
  - Rewrite root-relative asset URLs excluding protocol-relative `//`: `/url\(\s*(['"]?)(\/(?!\/)[^)'"]+)\1\s*\)/g` -> `url($1${SITE_URL}$2$1)`.
  - Append a `:root { ... }` block declaring `${font.cssVar}: "${font.googleFont}", ${font.fallback};` for each `font` with a `googleFont` whose `cssVar` appears as `var(${font.cssVar})` in the CSS (appending after the template CSS both defines `next/font` variables for indirect refs and breaks self-referential `@theme inline` cycles like `--font-sans: var(--font-sans)`).
- `buildWordPressThemeJson(manifest)`:
  - Build `palette` from `manifest.variables.colors` excluding entries where `isCustomExpression` is true or `/var\(|color-mix\(/i.test(value)`; assign unique slugs (`dedupeSlug`); if fewer than 2 valid colors remain, fill with `{ slug: "base", color: "#ffffff", name: "Base" }` and `{ slug: "contrast", color: "#111111", name: "Contrast" }`.
  - Choose readable `styles.color` via WCAG 2.1 relative-luminance contrast over `#hex` entries: pick the first `#hex` palette entry (preferring a token whose `cssVar` matches `/bg|background|paper|base|surface|canvas/i` when present, else first `#hex`, falling back to `{ slug: "base", color: "#ffffff" }` if none is `#hex`) as `background`; then pick the `#hex` palette entry with the highest contrast ratio against `background`. If the best ratio is `< 4.5`, ensure `#ffffff` (`slug: "base"`) or `#111111` (`slug: "contrast"`), whichever has higher contrast against `background`, exists in `palette` and reference it for `styles.color.text`.
  - Build `fontFamilies` from `manifest.variables.fonts`, skipping any entry whose `family` still contains `var(` and deduplicating by normalized `fontFamily` and unique slug; if empty, add `{ slug: "system-sans", name: "System Sans", fontFamily: "system-ui, -apple-system, sans-serif" }`.
  - Build `spacingSizes` from `manifest.variables.sizes` excluding values containing `var(` or `calc(` (keeping lengths and `clamp(...)`), deduplicating slugs; fallback to 4-step scale (`sm: "1rem"`, `md: "2rem"`, `lg: "4rem"`, `xl: "6rem"`) when empty.
  - Set `layout: { contentSize: "720px", wideSize: "1280px" }`, `styles.color` referencing the chosen high-contrast preset slugs (`var(--wp--preset--color--<slug>)`), and `styles.typography.fontFamily` referencing the first resolved font slug (`var(--wp--preset--font-family--<slug>)`).
- `buildWordPressManifest(manifest)`: derive `themeSlug`/`textDomain` (`openlanding-${manifest.slug}`), map `native-whtml` -> `"native-blocks"` (`["core/group", "core/heading", "core/paragraph", "core/buttons", "core/image"]`) and `hybrid-embed` -> `"hybrid-html-block"` (`["core/group", "core/html"]`), defensively normalize `head` blocks via `normalizeWordPressCss` and strip `data:` URLs on remaining `customCodeBlocks`, and populate `wordpressPromptUrl`, `themeZipUrl`, and `elementorJsonUrl` using `SITE_URL` (no unused `elementorPromptUrl` field).
- `buildWordPressPromptMarkdown(wpManifest)`: concise Markdown playbook documenting both local AI coding agent authoring (`wp-content/themes/${wpManifest.themeSlug}/`) and live site editing via `WordPress/mcp-adapter` (Abilities API) paired with OpenLanding MCP (`get_wordpress_manifest`, `get_wordpress_section`), plus direct `.zip`/`.json` links, `theme.json` tokens, Google Fonts, assets, and section patterns.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test src/lib/wordpress/manifest.test.ts`
Expected: PASS (6 tests passed).

- [ ] **Step 5: Commit**

```bash
git add src/lib/wordpress/manifest.ts src/lib/wordpress/manifest.test.ts
git commit -m "feat(wordpress): add Block Theme manifest, theme.json v3 builder, and MCP playbook"
```

---

### Task 2: Elementor v0.4 Flexbox Container JSON Generator & Playbook

**Files:**
- Create: `src/lib/wordpress/elementor.ts`
- Test: `src/lib/wordpress/elementor.test.ts`

**Interfaces:**
- Consumes: `WordPressTemplateManifest` from `./manifest`; `stripDataUrls` from `../webflow/manifest`; `createHash` from `node:crypto`.
- Produces (from `src/lib/wordpress/elementor.ts`):
  - `ELEMENTOR_SCHEMA_VERSION = "0.4" as const`
  - `ElementorElementNode`: `{ id: string; elType: "container" | "widget"; widgetType?: "heading" | "text-editor" | "button" | "image" | "html"; isInner: boolean; settings: Record<string, unknown>; elements: ElementorElementNode[] }`
  - `ElementorTemplateJson`: `{ title: string; type: "page"; version: "0.4"; page_settings: Record<string, unknown>; content: ElementorElementNode[] }`
  - `deterministicElementorId(seed: string): string`
  - `buildElementorTemplateJson(wpManifest: WordPressTemplateManifest): ElementorTemplateJson`
  - `buildElementorPromptMarkdown(wpManifest: WordPressTemplateManifest): string`

- [ ] **Step 1: Write the failing tests in `src/lib/wordpress/elementor.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { buildWebflowManifest } from "../webflow/manifest";
import { buildWordPressManifest } from "./manifest";
import {
  ELEMENTOR_SCHEMA_VERSION,
  buildElementorPromptMarkdown,
  buildElementorTemplateJson,
  deterministicElementorId,
  type ElementorElementNode,
} from "./elementor";

function collectNodes(nodes: ElementorElementNode[]): ElementorElementNode[] {
  return nodes.flatMap((n) => [n, ...collectNodes(n.elements)]);
}

const makeWpManifest = (overrides?: Partial<{ title: string; promptMarkdown: string; css: string }>) =>
  buildWordPressManifest(
    buildWebflowManifest({
      template: {
        slug: "calder",
        title: overrides?.title ?? "CALDER & ROWE",
        industry: "Law & Advisory",
        description: "Firm's editorial brief.",
        stack: "Next.js 16 · Tailwind v4 · Lenis",
        hasDownload: true,
        promptMarkdown:
          overrides?.promptMarkdown ??
          [
            "1. **Hero Brief** — Editorial headline for O'Brien & Co.",
            "2. **Pinned Memorandum** — Pinned scroll-scrub canvas track.",
          ].join("\n"),
      },
      palette: ["#070C17", "#F5F0E4", "#C9A55A"],
      dependencies: ["lenis"],
      cssSources: [
        overrides?.css ??
          `:root { --color-ink: #070C17; } .hero { background: url("data:image/png;base64,BBBB"); } /* </style><script>alert(1)</script> */`,
      ],
      layoutSource: `import { Instrument_Serif } from "next/font/google";`,
      assetPaths: ["/gallery/calder.webp"],
    }),
  );

describe("Elementor v0.4 template builder", () => {
  it("produces deterministic, valid Elementor 0.4 Flexbox Container JSON using only free widgets", () => {
    const wp = makeWpManifest();
    const first = buildElementorTemplateJson(wp);
    const second = buildElementorTemplateJson(wp);

    expect(first).toEqual(second);
    expect(first.version).toBe(ELEMENTOR_SCHEMA_VERSION);
    expect(first.type).toBe("page");
    expect(first.page_settings.hide_title).toBe("yes");
    expect(first.page_settings.template).toBe("elementor_canvas");
    expect(first.page_settings.custom_css).toBeUndefined();
    expect(first.content.length).toBeGreaterThanOrEqual(wp.sections.length);

    const allNodes = collectNodes(first.content);
    const ids = allNodes.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[0-9a-f]{8}$/);

    const allowedWidgets = new Set(["heading", "text-editor", "button", "image", "html"]);
    for (const node of allNodes) {
      if (node.elType === "widget") {
        expect(allowedWidgets.has(node.widgetType ?? "")).toBe(true);
      }
    }
    expect(deterministicElementorId("calder:0")).toMatch(/^[0-9a-f]{8}$/);
  });

  it("strips data URLs, escapes style/script tags with CSS-safe \\3c without breaking comments, and escapes HTML in summaries", () => {
    const wp = makeWpManifest({
      promptMarkdown: "1. **Hero <script>x</script>** — Summary with </style> and O'Brien & Co.",
      css: `/* </style><script>alert(1)</script> */ .x::after { content: "</style><script>bad()</script>"; background: url("data:image/svg+xml;base64,AAAA"); }`,
    });
    const json = buildElementorTemplateJson(wp);
    const serialized = JSON.stringify(json);
    expect(serialized).not.toContain("data:image/svg+xml;base64");
    expect(json.page_settings.custom_css).toBeUndefined();

    const htmlWidgets = collectNodes(json.content).filter((n) => n.widgetType === "html");
    expect(htmlWidgets.length).toBeGreaterThanOrEqual(1);
    const setupHtml = String(htmlWidgets[0].settings.html ?? "");
    const styleCloseCount = (setupHtml.match(/<\/style>/gi) ?? []).length;
    expect(styleCloseCount).toBe(1);
    expect(setupHtml).not.toContain("<script>bad()");
    expect(setupHtml).not.toContain("/* <script */");
    expect((setupHtml.match(/\/\*/g) ?? []).length).toBe((setupHtml.match(/\*\//g) ?? []).length);
    expect(setupHtml).toContain("\\3c ");

    const textWidgets = collectNodes(json.content).filter((n) => n.widgetType === "text-editor");
    expect(String(textWidgets[0].settings.editor)).toContain("&amp;");
    expect(String(textWidgets[0].settings.editor)).not.toContain("</style>");
  });

  it("renders an Elementor import playbook mentioning Templates -> Import Templates and MCP tool", () => {
    const wp = makeWpManifest();
    const md = buildElementorPromptMarkdown(wp);
    expect(md).toContain("Import Templates");
    expect(md).toContain("elementor_canvas");
    expect(md).toContain("get_elementor_template");
    expect(md).toContain(wp.elementorJsonUrl);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/lib/wordpress/elementor.test.ts`
Expected: FAIL because `./elementor` does not exist yet.

- [ ] **Step 3: Implement `src/lib/wordpress/elementor.ts`**

Implement the exact exported symbol signatures from the **Interfaces** block:
- `deterministicElementorId(seed)`: `createHash("sha256").update(seed).digest("hex").slice(0, 8)`.
- Escape helpers:
  - HTML text escaping (`&`, `<`, `>`, `"`, `'`) for `text-editor` paragraph content.
  - Inside `<style>...</style>`: run `stripDataUrls` (head blocks from `wpManifest` are already normalized via `normalizeWordPressCss`), then replace `/<(?=\/?(?:style|script)|!--)/gi` with `"\\3c "` (CSS hex escape for `<` with trailing space) so closing `</style>`, `<script>`, `</script>`, and `<!--` can never break out of `<style>`, close CSS comments early, or corrupt CSS string values.
  - Inside `<script type="module">...</script>`: replace `/<\/script/gi` with `<\\/script`.
- `buildElementorTemplateJson(wpManifest)`:
  - Root fields: `title: "${wpManifest.title} — OpenLandingPage"`, `type: "page"`, `version: "0.4"`, `page_settings: { hide_title: "yes", template: "elementor_canvas", background_background: "classic", background_color: resolvedBgColor }` (resolve `resolvedBgColor` from `wpManifest.themeJson.styles.color.background` in `palette`, falling back to `palette[0]?.color ?? "#ffffff"`, and omit `custom_css` from `page_settings` so full CSS is not stored twice; the opening `html` widget works on both Elementor Free and Pro).
  - If `wpManifest.googleFontsUrl` or head CSS exists, prepend a full-width setup `container` (`isInner: false`) containing one `html` widget carrying the Google Fonts `<link rel="stylesheet">` and scoped `<style>` block (ensuring styles work on Elementor Free).
  - For each section in `wpManifest.sections`: emit a top-level `container` (`isInner: false`, `flex_direction: "column"`, `background_color` & typography derived from `themeJson`):
    - Always include `heading` (`header_size: section.index === 1 ? "h1" : "h2"`) and `text-editor` (`editor: "<p>...</p>"`).
    - On section 1, include `button` (`text: "Get Started"`) and, if `wpManifest.assets[0]` exists, `image` (`settings.image: { url: wpManifest.assets[0].publicPath, id: "" }`).
    - For `deliveryMode === "hybrid-html-block"`, also append an `html` widget mounting `<div data-openlanding-embed="${wpManifest.slug}-${section.id}" class="olp-embed-stage"></div>` (and, on the first hybrid section, a module `<script type="module">` bridge from footer `customCodeBlocks` if present).
- `buildElementorPromptMarkdown(wpManifest)`: step-by-step Elementor import playbook covering `Templates -> Saved Templates -> Import Templates`, `elementor_canvas` page layout, `get_elementor_template`, color/font tokens, and section customization.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test src/lib/wordpress/elementor.test.ts`
Expected: PASS (3 tests passed).

- [ ] **Step 5: Commit**

```bash
git add src/lib/wordpress/elementor.ts src/lib/wordpress/elementor.test.ts
git commit -m "feat(wordpress): add Elementor v0.4 Flexbox Container JSON generator and playbook"
```

---

### Task 3: Downloadable WordPress Block Theme `.zip` Builder

**Files:**
- Create: `src/lib/wordpress/theme-zip.ts`
- Test: `src/lib/wordpress/theme-zip.test.ts`

**Interfaces:**
- Consumes: `WordPressTemplateManifest` from `./manifest`; `ElementorTemplateJson`, `buildElementorTemplateJson` from `./elementor`; `stripDataUrls` from `../webflow/manifest`; `JSZip` from `jszip`.
- Produces (from `src/lib/wordpress/theme-zip.ts`):
  - `MAX_SCREENSHOT_BYTES = 250 * 1024`
  - `escapePhpSingleQuoted(value: string): string`
  - `escapeDocblockValue(value: string): string`
  - `escapeHtmlText(value: string): string`
  - `serializeWpBlockAttrs(attrs: Record<string, unknown>): string`
  - `WordPressThemeFileMap = Record<string, string | Uint8Array>`
  - `buildWordPressThemeFiles(wpManifest: WordPressTemplateManifest, options?: { screenshotBytes?: Uint8Array; elementorJson?: ElementorTemplateJson }): WordPressThemeFileMap`
  - `buildWordPressThemeZip(wpManifest: WordPressTemplateManifest, options?: { screenshotBytes?: Uint8Array; elementorJson?: ElementorTemplateJson }): Promise<Uint8Array>`

- [ ] **Step 1: Write the failing tests in `src/lib/wordpress/theme-zip.test.ts`**

```ts
import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { loadOrBuildWebflowManifest } from "../mcp/openlanding-mcp";
import { buildWebflowManifest } from "../webflow/manifest";
import { buildWordPressManifest } from "./manifest";
import {
  MAX_SCREENSHOT_BYTES,
  buildWordPressThemeFiles,
  buildWordPressThemeZip,
  escapeDocblockValue,
  escapeHtmlText,
  escapePhpSingleQuoted,
  serializeWpBlockAttrs,
} from "./theme-zip";

describe("WordPress Block Theme zip builder", () => {
  it("escapes adversarial characters in PHP strings, docblocks, HTML, and Gutenberg block JSON", () => {
    const evil = `O'Brien */ <?php echo 'pwn'; ?> --> <script>alert(1)</script>\r\nnext`;
    const phpEscaped = escapePhpSingleQuoted(evil);
    expect(phpEscaped).toContain("\\'");
    expect(phpEscaped).not.toContain("?>");

    const docEscaped = escapeDocblockValue(evil);
    expect(docEscaped).not.toContain("*/");
    expect(docEscaped).not.toContain("<?");
    expect(docEscaped).not.toContain("?>");
    expect(docEscaped).not.toMatch(/[\r\n]/);

    const htmlEscaped = escapeHtmlText(evil);
    expect(htmlEscaped).not.toContain("<script>");
    expect(htmlEscaped).not.toContain("<?");
    expect(htmlEscaped).not.toContain("?>");

    const blockAttrs = serializeWpBlockAttrs({ className: "a-->b", note: "<?php" });
    expect(blockAttrs).not.toContain("--");
    expect(blockAttrs).not.toContain("<?");
    expect(JSON.parse(blockAttrs)).toEqual({ className: "a-->b", note: "<?php" });
  });

  it("builds a complete, unzippable WordPress Block Theme with bundled Elementor JSON and screenshot", async () => {
    const wp = buildWordPressManifest(
      buildWebflowManifest({
        template: {
          slug: "calder",
          title: "CALDER & ROWE's */ <?php ?>",
          industry: "Law & Advisory",
          description: "Firm's brief --> test",
          stack: "Next.js 16 · Lenis",
          hasDownload: true,
          promptMarkdown: "1. **Hero */ Brief** — Lead */ <?php copy.\n2. **Pinned Track** — Pinned scroll-scrub stage.",
        },
        palette: ["#070C17", "#F5F0E4"],
        dependencies: ["lenis"],
        cssSources: [`:root { --color-ink: #070C17; } .hero { background: url("data:image/png;base64,AAAA"); }`],
        layoutSource: `import { Instrument_Serif } from "next/font/google";`,
      }),
    );

    const fakeScreenshot = new Uint8Array([0x52, 0x49, 0x46, 0x46]);
    const zipBytes = await buildWordPressThemeZip(wp, { screenshotBytes: fakeScreenshot });
    expect(zipBytes.byteLength).toBeGreaterThan(500);
    expect(zipBytes.byteLength).toBeLessThan(500 * 1024);

    const zip = await JSZip.loadAsync(zipBytes);
    const names = Object.keys(zip.files);
    const root = "openlanding-calder/";
    expect(names.every((name) => name.startsWith(root))).toBe(true);
    for (const required of [
      `${root}style.css`,
      `${root}theme.json`,
      `${root}functions.php`,
      `${root}templates/index.html`,
      `${root}templates/front-page.html`,
      `${root}parts/header.html`,
      `${root}parts/footer.html`,
      `${root}patterns/section-1.php`,
      `${root}patterns/section-2.php`,
      `${root}assets/template.css`,
      `${root}assets/runtime.js`,
      `${root}elementor/calder-elementor.json`,
      `${root}screenshot.webp`,
      `${root}README.md`,
    ]) {
      expect(zip.file(required), required).not.toBeNull();
    }

    const themeJson = JSON.parse(await zip.file(`${root}theme.json`)!.async("string"));
    expect(themeJson.version).toBe(3);

    const elementor = JSON.parse(await zip.file(`${root}elementor/calder-elementor.json`)!.async("string"));
    expect(elementor.version).toBe("0.4");

    const pattern1 = await zip.file(`${root}patterns/section-1.php`)!.async("string");
    expect(pattern1.startsWith("<?php")).toBe(true);
    expect(pattern1.indexOf("<?php", 5)).toBe(-1);
    expect(pattern1).toContain("Slug: openlanding-calder/section-1");
    expect((pattern1.slice(0, pattern1.indexOf("?>")).match(/\*\//g) ?? []).length).toBe(1);
    expect(pattern1).toContain('class="wp-block-group');
    expect(pattern1).toContain('class="wp-block-heading"');
    expect(pattern1).toContain('class="wp-block-buttons"');

    const css = await zip.file(`${root}assets/template.css`)!.async("string");
    expect(css).not.toContain("data:image/png;base64");

    const functionsPhp = await zip.file(`${root}functions.php`)!.async("string");
    expect(functionsPhp).toContain("add_action( 'init'");
    expect(functionsPhp).toContain("add_action( 'wp_enqueue_scripts'");
    expect(functionsPhp).toContain("wp_enqueue_style");
    expect(functionsPhp).toContain("wp_enqueue_script");
  });

  it("omits screenshot.webp when missing or > 250 KB, and keeps all 122 real zips (with screenshots) under 500 KB with zero data: URLs", async () => {
    const sampleWp = buildWordPressManifest(loadOrBuildWebflowManifest("calder")!);
    expect(buildWordPressThemeFiles(sampleWp)["openlanding-calder/screenshot.webp"]).toBeUndefined();
    expect(
      buildWordPressThemeFiles(sampleWp, { screenshotBytes: new Uint8Array(MAX_SCREENSHOT_BYTES + 1) })[
        "openlanding-calder/screenshot.webp"
      ],
    ).toBeUndefined();

    for (const t of TEMPLATES) {
      const webflow = loadOrBuildWebflowManifest(t.slug)!;
      const wp = buildWordPressManifest(webflow);
      const screenshotPath = path.join(process.cwd(), "public", "gallery", `${t.slug}.webp`);
      const screenshotBytes = fs.existsSync(screenshotPath) ? new Uint8Array(fs.readFileSync(screenshotPath)) : undefined;
      const files = buildWordPressThemeFiles(wp, { screenshotBytes });
      expect(files[`openlanding-${t.slug}/screenshot.webp`], t.slug).toBeDefined();
      for (const [filePath, content] of Object.entries(files)) {
        const str = typeof content === "string" ? content : "";
        expect(str, filePath).not.toContain("data:image/");
        expect(str, filePath).not.toContain("data:font/");
      }
      const zipBytes = await buildWordPressThemeZip(wp, { screenshotBytes });
      expect(zipBytes.byteLength, t.slug).toBeLessThan(500 * 1024);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/lib/wordpress/theme-zip.test.ts`
Expected: FAIL because `./theme-zip` does not exist yet.

- [ ] **Step 3: Implement `src/lib/wordpress/theme-zip.ts`**

Implement the exact exported functions from the **Interfaces** block:
- Escaping helpers:
  - `escapePhpSingleQuoted(value)`: remove `\0`, replace `?>` with `? >`, escape `\` -> `\\` and `'` -> `\'`.
  - `escapeDocblockValue(value)`: collapse `[\r\n]+` to spaces, replace `*/` with `* /`, replace `<?` with `< ?` and `?>` with `? >`, trim.
  - `escapeHtmlText(value)`: replace `<?` / `?>` before escaping `&`, `<`, `>`, `"`, `'` to HTML entities.
  - `serializeWpBlockAttrs(attrs)`: `JSON.stringify(attrs).replace(/--/g, "\\u002d\\u002d").replace(/</g, "\\u003c").replace(/>/g, "\\u003e")`.
- `buildWordPressThemeFiles(wpManifest, options)`:
  - Root prefix `${wpManifest.themeSlug}/`.
  - `style.css`: WordPress theme header comment with `Theme Name`, `Theme URI` (`wpManifest.liveUrl`), `Author: OpenLandingPage`, `Author URI: https://www.openlanding.page`, `Description`, `Version: 1.0.0`, `Requires at least: 6.6`, `Requires PHP: 7.4`, `License: MIT`, `License URI: https://opensource.org/licenses/MIT`, `Text Domain: ${wpManifest.textDomain}` — all interpolated strings sanitized via `escapeDocblockValue`.
  - `theme.json`: `JSON.stringify(wpManifest.themeJson, null, 2) + "\n"`.
  - `functions.php`: wrap `register_block_pattern_category` in `add_action( 'init', ... )` and wrap `wp_enqueue_style` (Google Fonts if present, `assets/template.css` if head CSS blocks exist) and `wp_enqueue_script` (`assets/runtime.js` with `add_filter( 'script_loader_tag', ... )` adding `type="module"` if footer JS blocks exist) in `add_action( 'wp_enqueue_scripts', ... )` — all PHP strings sanitized via `escapePhpSingleQuoted`, function prefixes derived from `wpManifest.themeSlug.replace(/[^a-z0-9_]/g, "_")`.
  - `templates/index.html` & `templates/front-page.html`: valid FSE block templates composing `<!-- wp:template-part {"slug":"header","area":"header"} /-->`, every `<!-- wp:pattern {"slug":"${s.patternSlug}"} /-->`, and `<!-- wp:template-part {"slug":"footer","area":"footer"} /-->`.
  - `parts/header.html` & `parts/footer.html`: clean editable Gutenberg header (`wp:site-title`, `wp:navigation`) and footer (`wp:paragraph`).
  - `patterns/section-${s.index}.php`: auto-registered PHP pattern header (`Title`, `Slug`, `Categories`, `Description`) with `Title:` and `Description:` sanitized via `escapeDocblockValue`, followed by core-valid Gutenberg block markup matching WordPress 6.6+ serialization (`<!-- wp:group ... --><div class="wp-block-group">`, `<!-- wp:heading {"level":1|2} --><h1|h2 class="wp-block-heading">`, `<!-- wp:paragraph --><p>`, plus `<!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button">...</a></div><!-- /wp:button --></div><!-- /wp:buttons -->` on section 1 and `<!-- wp:html -->` mount container on `hybrid-html-block` sections) with all text escaped via `escapeHtmlText` and block attributes serialized via `serializeWpBlockAttrs`.
  - `assets/template.css` (joined head blocks — already normalized via `normalizeWordPressCss`, defensively running `stripDataUrls` — when non-empty) and `assets/runtime.js` (joined stripped footer blocks when non-empty).
  - `elementor/${wpManifest.slug}-elementor.json`: `JSON.stringify(options?.elementorJson ?? buildElementorTemplateJson(wpManifest), null, 2) + "\n"`.
  - `screenshot.webp`: added only when `options?.screenshotBytes && options.screenshotBytes.byteLength > 0 && options.screenshotBytes.byteLength <= MAX_SCREENSHOT_BYTES` (`250 * 1024`).
  - `README.md`: MIT license notice + upload/activation steps for WordPress Block Themes, Elementor JSON import, and WordPress MCP Adapter.
- `buildWordPressThemeZip`: add all entries from `buildWordPressThemeFiles` into a `new JSZip()` and return `zip.generateAsync({ type: "uint8array", compression: "DEFLATE", compressionOptions: { level: 6 } })`.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test src/lib/wordpress/theme-zip.test.ts`
Expected: PASS (3 tests passed, including the all-122-templates check).

- [ ] **Step 5: Commit**

```bash
git add src/lib/wordpress/theme-zip.ts src/lib/wordpress/theme-zip.test.ts
git commit -m "feat(wordpress): add downloadable Block Theme zip builder with Elementor bundle"
```

---

### Task 4: Shared WordPress Loader & On-Demand HTTP API Routes

**Files:**
- Create: `src/lib/webflow/loader.ts`
- Modify: `src/lib/mcp/openlanding-mcp.ts:97-115` (import & re-export `loadOrBuildWebflowManifest` from `../webflow/loader` to avoid circular imports)
- Create: `src/lib/wordpress/loader.ts`
- Create: `src/app/api/wordpress/[slug]/prompt/route.ts`
- Create: `src/app/api/wordpress/[slug]/elementor/route.ts`
- Create: `src/app/api/wordpress/[slug]/theme/route.ts`
- Test: `src/app/api/wordpress/wordpress-routes.test.ts`

**Interfaces:**
- Consumes: `buildWebflowManifest`, `WebflowTemplateManifest` from `../webflow/manifest`; `TEMPLATES` from `../../app/(index)/data/templates`; `findTemplate` from `../../app/(index)/components/detail/detail-content`; `buildWordPressManifest`, `buildWordPressPromptMarkdown`, `WordPressTemplateManifest` from `./manifest`; `buildElementorTemplateJson`, `buildElementorPromptMarkdown` from `./elementor`; `buildWordPressThemeZip` from `./theme-zip`.
- Produces (from `src/lib/webflow/loader.ts`, re-exported by `src/lib/mcp/openlanding-mcp.ts`):
  - `loadOrBuildWebflowManifest(slug: string): WebflowTemplateManifest | null`
- Produces (from `src/lib/wordpress/loader.ts`):
  - `loadWordPressManifest(slug: string): WordPressTemplateManifest | null`
  - `loadGalleryScreenshotBytes(slug: string): Uint8Array | undefined`
- Produces (HTTP routes):
  - `GET /api/wordpress/[slug]/prompt` (`?format=block-theme|elementor`) -> `200` `text/markdown; charset=utf-8` | `400` JSON (invalid `format`) | `404` JSON
  - `GET /api/wordpress/[slug]/elementor` (`?download=1`) -> `200` `application/json; charset=utf-8` | `404` JSON
  - `GET /api/wordpress/[slug]/theme` -> `200` `application/zip` (`Content-Disposition: attachment; filename="openlanding-<slug>-wp-theme.zip"`) | `404` JSON

- [ ] **Step 1: Write the failing route tests in `src/app/api/wordpress/wordpress-routes.test.ts`**

```ts
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { GET as getPrompt } from "./[slug]/prompt/route";
import { GET as getElementor } from "./[slug]/elementor/route";
import { GET as getTheme } from "./[slug]/theme/route";

const ctx = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("/api/wordpress/[slug] routes", () => {
  it("serves Block Theme and Elementor Markdown prompts with cache headers", async () => {
    const wpRes = await getPrompt(new Request("http://localhost/api/wordpress/calder/prompt"), ctx("calder"));
    expect(wpRes.status).toBe(200);
    expect(wpRes.headers.get("content-type")).toContain("text/markdown");
    expect(wpRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await wpRes.text()).toContain("theme.json");

    const elRes = await getPrompt(
      new Request("http://localhost/api/wordpress/calder/prompt?format=elementor"),
      ctx("calder"),
    );
    expect(elRes.status).toBe(200);
    expect(await elRes.text()).toContain("Import Templates");

    const badFormat = await getPrompt(
      new Request("http://localhost/api/wordpress/calder/prompt?format=divi"),
      ctx("calder"),
    );
    expect(badFormat.status).toBe(400);
  });

  it("serves Elementor v0.4 JSON inline by default and as attachment with ?download=1", async () => {
    const inlineRes = await getElementor(new Request("http://localhost/api/wordpress/calder/elementor"), ctx("calder"));
    expect(inlineRes.status).toBe(200);
    expect(inlineRes.headers.get("content-type")).toContain("application/json");
    expect(inlineRes.headers.get("content-disposition")).toBeNull();
    const json = await inlineRes.json();
    expect(json.version).toBe("0.4");
    expect(json.type).toBe("page");

    const dlRes = await getElementor(
      new Request("http://localhost/api/wordpress/calder/elementor?download=1"),
      ctx("calder"),
    );
    expect(dlRes.status).toBe(200);
    expect(dlRes.headers.get("content-disposition")).toBe('attachment; filename="calder-elementor.json"');
  });

  it("serves a valid downloadable WordPress Block Theme zip including screenshot.webp", async () => {
    const res = await getTheme(new Request("http://localhost/api/wordpress/calder/theme"), ctx("calder"));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/zip");
    expect(res.headers.get("content-disposition")).toBe('attachment; filename="openlanding-calder-wp-theme.zip"');
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");

    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(bytes.byteLength).toBeLessThan(1024 * 1024);
    const zip = await JSZip.loadAsync(bytes);
    expect(zip.file("openlanding-calder/theme.json")).not.toBeNull();
    expect(zip.file("openlanding-calder/screenshot.webp")).not.toBeNull();
    expect(zip.file("openlanding-calder/elementor/calder-elementor.json")).not.toBeNull();
  });

  it("normalizes uppercase known slugs and rejects unknown, empty, and path-traversal slugs with 404 across all three routes", async () => {
    const upperRes = await getPrompt(new Request("http://localhost/api/wordpress/CALDER/prompt"), ctx("CALDER"));
    expect(upperRes.status).toBe(200);

    for (const badSlug of ["../secrets", "nonexistent-slug", "", "calder/../../etc"]) {
      for (const [handler, url] of [
        [getPrompt, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/prompt`],
        [getElementor, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/elementor`],
        [getTheme, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/theme`],
      ] as const) {
        const res = await handler(new Request(url), ctx(badSlug));
        expect(res.status, `${url}`).toBe(404);
      }
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/app/api/wordpress/wordpress-routes.test.ts`
Expected: FAIL because routes and `loader.ts` do not exist yet.

- [ ] **Step 3: Implement `src/lib/webflow/loader.ts`, `src/lib/wordpress/loader.ts`, and the three route handlers**

- `src/lib/webflow/loader.ts`: extract the existing `loadOrBuildWebflowManifest(slug)` body from `src/lib/mcp/openlanding-mcp.ts` (and `export { loadOrBuildWebflowManifest } from "../webflow/loader"` inside `openlanding-mcp.ts`).
- `src/lib/wordpress/loader.ts`:
  - `loadWordPressManifest(slug)`: calls `loadOrBuildWebflowManifest(slug)` from `../webflow/loader`; returns `null` if absent, else `buildWordPressManifest(webflow)`.
  - `loadGalleryScreenshotBytes(slug)`: normalizes and verifies `/^[a-z0-9-]+$/`; reads `path.join(process.cwd(), "public", "gallery", `${normalized}.webp`)` if present and returns `new Uint8Array(buf)` or `undefined`. Never reads `public/downloads/`.
- Route handlers (`prompt/route.ts`, `elementor/route.ts`, `theme/route.ts`):
  - Shared headers: `"cache-control": "public, max-age=3600, s-maxage=86400"`, `"x-content-type-options": "nosniff"`.
  - Unknown slug returns `NextResponse.json({ error: "Unknown template slug" }, { status: 404 })`.
  - In `prompt/route.ts`, if the `format` query param is provided and not `"block-theme"` or `"elementor"`, return `NextResponse.json({ error: "Invalid format. Expected 'block-theme' or 'elementor'." }, { status: 400 })` (omitted `format` defaults to `"block-theme"`).
  - `theme/route.ts` wraps `Buffer.from(zipBytes)` in `new NextResponse(Buffer.from(zipBytes), { status: 200, headers })` with `"content-type": "application/zip"` and `"content-disposition": 'attachment; filename="openlanding-${wpManifest.slug}-wp-theme.zip"'`.

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test src/app/api/wordpress/wordpress-routes.test.ts src/app/api/mcp/route.test.ts`
Expected: PASS (all route and MCP tests green).

- [ ] **Step 5: Commit**

```bash
git add src/lib/webflow/loader.ts src/lib/mcp/openlanding-mcp.ts src/lib/wordpress/loader.ts src/app/api/wordpress/
git commit -m "feat(wordpress): add on-demand prompt, Elementor JSON, and Block Theme zip API routes"
```

---

### Task 5: Expand OpenLanding MCP Server (`/api/mcp`) with WordPress, Elementor & Code Prompt Tools

**Files:**
- Modify: `src/lib/mcp/openlanding-mcp.ts:1-295`
- Modify: `src/app/api/mcp/route.test.ts:1-174`

**Interfaces:**
- Consumes: `loadWordPressManifest` from `../wordpress/loader`; `buildWordPressPromptMarkdown` from `../wordpress/manifest`; `buildElementorTemplateJson`, `buildElementorPromptMarkdown` from `../wordpress/elementor`.
- Produces (from `src/lib/mcp/openlanding-mcp.ts`):
  - `loadTemplateCodePrompt(slug: string): string | null`
  - `MCP_TOOLS` (9 tools: `list_templates`, `get_template_prompt`, `get_webflow_manifest`, `get_webflow_section`, `get_webflow_prompt`, `get_wordpress_manifest`, `get_wordpress_section`, `get_wordpress_prompt`, `get_elementor_template`)
  - Enriched `list_templates` records adding `codePromptUrl`, `wordpressPromptUrl`, `wordpressThemeZipUrl`, `elementorJsonUrl` while keeping all existing keys unchanged.

- [ ] **Step 1: Add failing assertions for the 5 new MCP tools in `src/app/api/mcp/route.test.ts`**

Update the tool-count check (`expect(listJson.result.tools).toHaveLength(9)`), include all 9 names in the GET `info.tools` assertion, and add:

```ts
  it("executes get_template_prompt, get_wordpress_manifest, get_wordpress_section, get_wordpress_prompt, and get_elementor_template", async () => {
    const callTool = async (name: string, args: Record<string, unknown>) => {
      const res = await POST(
        new Request("http://localhost/api/mcp", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 20, method: "tools/call", params: { name, arguments: args } }),
        }),
      );
      return res.json();
    };

    const listOut = await callTool("list_templates", { query: "calder", limit: 5 });
    expect(JSON.parse(listOut.result.content[0].text)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          slug: "calder",
          codePromptUrl: "https://www.openlanding.page/copy/calder-prompt.md",
          wordpressThemeZipUrl: "https://www.openlanding.page/api/wordpress/calder/theme",
          elementorJsonUrl: "https://www.openlanding.page/api/wordpress/calder/elementor",
        }),
      ]),
    );

    const codePrompt = await callTool("get_template_prompt", { slug: "calder" });
    expect(codePrompt.result.isError).toBeFalsy();
    expect(codePrompt.result.content[0].text.length).toBeGreaterThan(100);

    const wpManifestOut = await callTool("get_wordpress_manifest", { slug: "calder" });
    const wpManifest = JSON.parse(wpManifestOut.result.content[0].text);
    expect(wpManifest.themeJson.version).toBe(3);

    const wpSectionOut = await callTool("get_wordpress_section", {
      slug: "calder",
      sectionId: wpManifest.sections[0].id,
    });
    expect(wpSectionOut.result.isError).toBeFalsy();
    expect(JSON.parse(wpSectionOut.result.content[0].text).section.patternSlug).toBe("openlanding-calder/section-1");

    const wpPrompt = await callTool("get_wordpress_prompt", { slug: "calder" });
    expect(wpPrompt.result.content[0].text).toContain("theme.json");

    const elPrompt = await callTool("get_wordpress_prompt", { slug: "calder", builder: "elementor" });
    expect(elPrompt.result.content[0].text).toContain("Import Templates");

    const elTemplate = JSON.parse((await callTool("get_elementor_template", { slug: "calder" })).result.content[0].text);
    expect(elTemplate.version).toBe("0.4");
    expect(elTemplate.type).toBe("page");

    const badSlug = await callTool("get_wordpress_manifest", { slug: "../bad" });
    expect(badSlug.result.isError).toBe(true);
    const badSection = await callTool("get_wordpress_section", { slug: "calder", sectionId: "section-999" });
    expect(badSection.result.isError).toBe(true);
    const badBuilder = await callTool("get_wordpress_prompt", { slug: "calder", builder: "divi" });
    expect(badBuilder.result.isError).toBe(true);
  });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun run test src/app/api/mcp/route.test.ts`
Expected: FAIL because `MCP_TOOLS` still has 4 tools and the new tool names return `Unknown tool`.

- [ ] **Step 3: Implement the 5 new tools in `src/lib/mcp/openlanding-mcp.ts`**

- Add `loadTemplateCodePrompt(slug)`: validate `/^[a-z0-9-]+$/` + `findTemplate(TEMPLATES, normalized)`, read `public/copy/${normalized}-prompt.md` if present, else fallback to `template.promptMarkdown`.
- Add the 5 tool schemas to `MCP_TOOLS`:
  - `get_template_prompt` (`slug*`)
  - `get_wordpress_manifest` (`slug*`)
  - `get_wordpress_section` (`slug*`, `sectionId*`)
  - `get_wordpress_prompt` (`slug*`, `builder?: "block-theme" | "elementor"`)
  - `get_elementor_template` (`slug*`)
- In `executeToolCall`:
  - Enrich `list_templates` items with `codePromptUrl`, `wordpressPromptUrl`, `wordpressThemeZipUrl`, `elementorJsonUrl`.
  - Implement cases for the 5 new tools, returning `toolError(...)` for missing/unknown slugs, invalid `sectionId` (listing valid section IDs, mirroring `get_webflow_section`), or invalid `builder` in `get_wordpress_prompt` (when `args.builder !== undefined` and not `"block-theme"` or `"elementor"`).
  - For `get_wordpress_section`, return `{ slug, themeSlug, title, section, themeJson, customCodeBlocks }` (filtering to `head` blocks for `native-blocks` sections and all blocks for `hybrid-html-block` sections).
- Update `initialize.result.instructions` to cover Next.js/React (`get_template_prompt`), Webflow (`get_webflow_*`), WordPress Block Themes (`get_wordpress_*`), and Elementor (`get_elementor_template`).

- [ ] **Step 4: Run test to verify it passes**

Run: `bun run test src/app/api/mcp/route.test.ts`
Expected: PASS (all tests in `route.test.ts` pass).

- [ ] **Step 5: Commit**

```bash
git add src/lib/mcp/openlanding-mcp.ts src/app/api/mcp/route.test.ts
git commit -m "feat(mcp): add WordPress, Elementor, and Next.js code prompt tools to /api/mcp"
```

---

### Task 6: Frontend UI (`McpSetupDialog`, Detail Page, `/mcp`), `llms.txt` & Docs

**Files:**
- Modify: `src/app/(index)/components/detail/detail-content.ts:122-197`
- Modify: `src/app/(index)/components/detail/CopyPromptButton.tsx:1-45`
- Modify: `src/app/(index)/components/detail/TemplateDetailView.tsx:1-70`
- Modify: `src/app/(index)/components/McpSetupDialog.tsx:1-268`
- Modify: `src/app/(index)/components/TemplateCard.tsx:20-58`
- Modify: `src/app/(index)/mcp/McpToolPicker.tsx:50-190`
- Modify: `src/app/(index)/mcp/page.tsx:66-82`
- Modify: `src/lib/seo.ts:38-55`
- Create: `docs/wordpress-elementor.md`
- Modify Tests:
  - `src/app/(index)/components/detail/detail-content.test.ts`
  - `src/app/(index)/landing-page-templates/[slug]/page.test.tsx`
  - `src/app/(index)/components/TemplateCard.test.tsx`
  - `src/app/(index)/mcp/page.test.tsx`
  - `src/lib/seo.test.ts`

**Interfaces:**
- Consumes: `/api/wordpress/<slug>/prompt` (`?format=block-theme|elementor`), `/api/wordpress/<slug>/theme`, `/api/wordpress/<slug>/elementor?download=1`; `fetchPromptText` from `./CopyPromptButton`.
- Produces:
  - `detail-content.ts`:
    - `wordpressPromptPath(slug: string, format?: "block-theme" | "elementor"): string`
    - `wordpressThemeZipPath(slug: string): string`
    - `elementorTemplatePath(slug: string, download?: boolean): string`
  - `CopyPromptButton.tsx`:
    - `CopyPromptButton({ slug, href, label = "Copy prompt", copiedLabel = "Copied prompt", errorMessage = "Couldn't copy. Open the Markdown prompt instead.", className = "" })` (defaults to `promptPath(slug)` when `href` is omitted; no new `CopyWordPressPromptButton.tsx` file)
  - `McpSetupDialog.tsx`:
    - `PromptCopyKind = "prompt" | "webflow" | "wordpress" | "elementor" | "mcp"`

- [ ] **Step 1: Add failing UI, FAQ, detail-page, client-isolation, `/mcp`, and `llms.txt` assertions**

Add these exact assertions to the five test files:
1. In `src/app/(index)/components/detail/detail-content.test.ts`, update the FAQ test to expect 6 questions ending with `"Can I use CALDER & ROWE in WordPress or Elementor?"` (checking `.zip`, `Elementor`, `/api/mcp`) and add (importing `fetchPromptText` from `./CopyPromptButton`):
```ts
  it("fetches WordPress and Elementor prompts without bundling server builders or jszip on the client", async () => {
    expect(wordpressPromptPath("calder")).toBe("/api/wordpress/calder/prompt");
    expect(wordpressPromptPath("calder", "elementor")).toBe("/api/wordpress/calder/prompt?format=elementor");
    expect(wordpressThemeZipPath("calder")).toBe("/api/wordpress/calder/theme");
    expect(elementorTemplatePath("calder", true)).toBe("/api/wordpress/calder/elementor?download=1");

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("# WordPress Block Theme", { status: 200 }))
      .mockResolvedValueOnce(new Response("# Elementor Playbook", { status: 200 }))
      .mockResolvedValueOnce(new Response("boom", { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await fetchPromptText(wordpressPromptPath("calder"))).toContain("WordPress Block Theme");
    expect(await fetchPromptText(wordpressPromptPath("calder", "elementor"))).toContain("Elementor Playbook");
    await expect(fetchPromptText(wordpressPromptPath("calder"))).rejects.toThrow("500");

    for (const rel of ["CopyPromptButton.tsx", "CopyWebflowPromptButton.tsx", "DownloadHtmlLink.tsx", "../McpSetupDialog.tsx", "../TemplateCard.tsx"]) {
      const src = fs.readFileSync(path.resolve(import.meta.dirname, rel), "utf8");
      expect(src, rel).not.toContain("webflow/manifest");
      expect(src, rel).not.toContain("lib/wordpress");
      expect(src, rel).not.toContain("jszip");
    }
  });
```
2. In `src/app/(index)/landing-page-templates/[slug]/page.test.tsx` (lines 59–91), extend the `calder` detail render assertions with:
```ts
    expect(html).toContain("Copy WordPress prompt");
    expect(html).toContain("Copy Elementor prompt");
    expect(html).toContain('href="/api/wordpress/calder/theme"');
    expect(html).toContain('download="openlanding-calder-wp-theme.zip"');
    expect(html).toContain('href="/api/wordpress/calder/elementor?download=1"');
    expect(html).toContain('download="calder-elementor.json"');
```
3. In `src/app/(index)/components/TemplateCard.test.tsx`, extend the open `McpSetupDialog` assertions with:
```ts
    expect(openDialogHtml).toContain("Copy WordPress prompt");
    expect(openDialogHtml).toContain("Copy Elementor prompt");
    expect(openDialogHtml).toContain('href="/api/wordpress/snoot/theme"');
    expect(openDialogHtml).toContain('href="/api/wordpress/snoot/elementor?download=1"');
    expect(openDialogHtml).toContain("WordPress Theme (.zip)");
    expect(openDialogHtml).toContain("Elementor (.json)");
```
4. In `src/app/(index)/mcp/page.test.tsx`, add:
```ts
    expect(html).toContain("WordPress");
    expect(html).toContain("Elementor");
    expect(html).toContain("WordPress MCP Adapter");
    expect(html).toContain("get_wordpress_manifest");
```
5. In `src/lib/seo.test.ts`, add:
```ts
    expect(txt).toContain("/api/wordpress/<slug>/theme");
    expect(txt).toContain("/api/wordpress/<slug>/elementor");
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `bun run test "src/app/(index)/components/detail/detail-content.test.ts" "src/app/(index)/landing-page-templates/[slug]/page.test.tsx" "src/app/(index)/components/TemplateCard.test.tsx" "src/app/(index)/mcp/page.test.tsx" src/lib/seo.test.ts`
Expected: FAIL on the newly added assertions.

- [ ] **Step 3: Implement UI, `/mcp`, `llms.txt`, and `docs/wordpress-elementor.md`**

- `detail-content.ts`: add `wordpressPromptPath`, `wordpressThemeZipPath`, `elementorTemplatePath`, and 6th FAQ entry (`"Can I use ${t.title} in WordPress or Elementor?"`).
- `CopyPromptButton.tsx`: accept optional `href`, `label`, `copiedLabel`, and `errorMessage` props (defaulting to existing behavior) so WordPress and Elementor prompt buttons reuse the exact same client island without creating a third copy.
- `TemplateDetailView.tsx`: add two parameterized `CopyPromptButton` instances (`Copy WordPress prompt` -> `wordpressPromptPath(t.slug)` and `Copy Elementor prompt` -> `wordpressPromptPath(t.slug, "elementor")`) and two plain server-rendered `<a href={...} download={...} className="detail-action">` links (`Download WordPress Theme (.zip)` -> `wordpressThemeZipPath(t.slug)` with `download="openlanding-${t.slug}-wp-theme.zip"`, and `Download Elementor (.json)` -> `elementorTemplatePath(t.slug, true)` with `download="${t.slug}-elementor.json"`) — leaving `DownloadHtmlLink.tsx` untouched so WordPress/Elementor downloads never pollute `/api/downloads/<slug>` or hit its 3/day HTML rate limit.
- `McpSetupDialog.tsx`:
  - Export `PromptCopyKind = "prompt" | "webflow" | "wordpress" | "elementor" | "mcp"`.
  - Render the 4 option buttons in `.prompt-modal-options` by mapping over one option config array (`prompt`, `webflow`, `wordpress`, `elementor`) backed by a single shared `handleCopyPrompt(option)` handler: Code (`Next.js`), Webflow (`Webflow MCP`), WordPress (`Block Theme · MCP`), Elementor (`Elementor JSON`).
  - Below the grid (when `template` is set), render a compact download row with two plain `<a href=... download=...>` links (`WordPress Theme (.zip)` -> `wordpressThemeZipPath(template.slug)`, `Elementor (.json)` -> `elementorTemplatePath(template.slug, true)`) without calling `trackDownload`.
- `TemplateCard.tsx`: widen `copiedAction` to `PromptCopyKind | "template" | null` and include `"wordpress"` / `"elementor"` in `isPromptCopied` and `copyButtonLabel`.
- `src/app/(index)/mcp/McpToolPicker.tsx` & `page.tsx`: update hero intro to mention Next.js, Webflow, WordPress Block Themes, and Elementor; update Step 03 to note pairing with either the official Webflow MCP or the official WordPress MCP Adapter (`WordPress/mcp-adapter` + Abilities API); add a WordPress / Elementor example prompt to `EXAMPLE_PROMPTS`.
- `src/lib/seo.ts`: add one bullet in `HEADER` documenting `/api/wordpress/<slug>/theme` (WordPress Block Theme `.zip`) and `/api/wordpress/<slug>/elementor` (Elementor `.json`).
- `docs/wordpress-elementor.md`: concise reference doc explaining the on-demand architecture, endpoints, MCP tools, escaping guarantees, and Vercel bundle-size rationale.

- [ ] **Step 4: Run full verification suite**

Run: `bun run test`
Expected: PASS — all unit tests green.

Run: `bun run check`
Expected: PASS — template isolation, palette, and media checks pass.

Run: `npx tsc --noEmit`
Expected: Exit 0 with zero TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add "src/app/(index)/components/" "src/app/(index)/landing-page-templates/" "src/app/(index)/mcp/" src/lib/seo.ts src/lib/seo.test.ts docs/wordpress-elementor.md
git commit -m "feat(wordpress): wire WordPress/Elementor prompts, theme zip downloads, /mcp guide, and docs"
```
