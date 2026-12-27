# Webflow MCP Import Prompt: Breaker (breaker)

Import the **Breaker** (Autonomous On-Call & Coding Agents) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/breaker
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/breaker-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/breaker

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "breaker" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "breaker", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/breaker-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Breaker Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Enamel` | `--color-enamel` | `#e9e7e1` | `static_value` |
| `Color / Steel` | `--color-steel` | `#d7d5ce` | `static_value` |
| `Color / Ink` | `--color-ink` | `#121417` | `static_value` |
| `Color / Muted` | `--color-muted` | `#52575f` | `static_value` |
| `Color / Paper` | `--color-paper` | `#faf9f6` | `static_value` |
| `Color / Fault` | `--color-fault` | `#e84112` | `static_value` |
| `Color / Fault Ink` | `--color-fault-ink` | `#b62e08` | `static_value` |
| `Color / Live` | `--color-live` | `#0e7c42` | `static_value` |
| `Color / Copper` | `--color-copper` | `#b87344` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Archivo` | Google Font: `Archivo` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Archivo` | `--font-bk-sans` | `Archivo` | Google Font: `Archivo` |
| `Font / IBM Plex Mono` | `--font-bk-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Breaker` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `breaker.webp` (image/webp) — https://www.openlanding.page/gallery/breaker.webp (Gallery preview capture)
- `breaker-down-240.avif` (image/avif) — https://www.openlanding.page/templates/breaker/breaker-down-240.avif (Template media asset)
- `breaker-down-240.webp` (image/webp) — https://www.openlanding.page/templates/breaker/breaker-down-240.webp (Template media asset)
- `breaker-down-480.avif` (image/avif) — https://www.openlanding.page/templates/breaker/breaker-down-480.avif (Template media asset)
- `breaker-down-480.webp` (image/webp) — https://www.openlanding.page/templates/breaker/breaker-down-480.webp (Template media asset)
- `breaker-up-240.avif` (image/avif) — https://www.openlanding.page/templates/breaker/breaker-up-240.avif (Template media asset)
- `breaker-up-240.webp` (image/webp) — https://www.openlanding.page/templates/breaker/breaker-up-240.webp (Template media asset)
- `breaker-up-480.avif` (image/avif) — https://www.openlanding.page/templates/breaker/breaker-up-480.avif (Template media asset)
- `breaker-up-480.webp` (image/webp) — https://www.openlanding.page/templates/breaker/breaker-up-480.webp (Template media asset)
- `cabinet-calm-1600.avif` (image/avif) — https://www.openlanding.page/templates/breaker/cabinet-calm-1600.avif (Template media asset)
- `cabinet-calm-1600.webp` (image/webp) — https://www.openlanding.page/templates/breaker/cabinet-calm-1600.webp (Template media asset)
- `cabinet-calm-800.avif` (image/avif) — https://www.openlanding.page/templates/breaker/cabinet-calm-800.avif (Template media asset)
- `cabinet-calm-800.webp` (image/webp) — https://www.openlanding.page/templates/breaker/cabinet-calm-800.webp (Template media asset)
- `dip-rail-1600.avif` (image/avif) — https://www.openlanding.page/templates/breaker/dip-rail-1600.avif (Template media asset)
- `dip-rail-1600.webp` (image/webp) — https://www.openlanding.page/templates/breaker/dip-rail-1600.webp (Template media asset)
- `dip-rail-800.avif` (image/avif) — https://www.openlanding.page/templates/breaker/dip-rail-800.avif (Template media asset)
- `dip-rail-800.webp` (image/webp) — https://www.openlanding.page/templates/breaker/dip-rail-800.webp (Template media asset)
- `fuse-module-240.avif` (image/avif) — https://www.openlanding.page/templates/breaker/fuse-module-240.avif (Template media asset)
- `fuse-module-240.webp` (image/webp) — https://www.openlanding.page/templates/breaker/fuse-module-240.webp (Template media asset)
- `fuse-module-480.avif` (image/avif) — https://www.openlanding.page/templates/breaker/fuse-module-480.avif (Template media asset)
- `fuse-module-480.webp` (image/webp) — https://www.openlanding.page/templates/breaker/fuse-module-480.webp (Template media asset)
- `panel-bay-1600.avif` (image/avif) — https://www.openlanding.page/templates/breaker/panel-bay-1600.avif (Template media asset)
- `panel-bay-1600.webp` (image/webp) — https://www.openlanding.page/templates/breaker/panel-bay-1600.webp (Template media asset)
- `panel-bay-800.avif` (image/avif) — https://www.openlanding.page/templates/breaker/panel-bay-800.avif (Template media asset)
- `panel-bay-800.webp` (image/webp) — https://www.openlanding.page/templates/breaker/panel-bay-800.webp (Template media asset)
- `panel-door-1600.avif` (image/avif) — https://www.openlanding.page/templates/breaker/panel-door-1600.avif (Template media asset)
- `panel-door-1600.webp` (image/webp) — https://www.openlanding.page/templates/breaker/panel-door-1600.webp (Template media asset)
- `panel-door-800.avif` (image/avif) — https://www.openlanding.page/templates/breaker/panel-door-800.avif (Template media asset)
- `panel-door-800.webp` (image/webp) — https://www.openlanding.page/templates/breaker/panel-door-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/breaker/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header** (`section-1`, mode: `native-whtml`): Fixed bar with the inline SVG breaker mark + `BREAKER` lockup, a live five-LED circuit busbar strip (`API`, `AUTH`, `BILLING`, `QUEUE`, `EDGE`) synchronized with the scroll sequence, rolling mono nav links, and a machined `Connect repo` CTA.
2. **The 03:14 Panel Reset (hero + pinned 410svh scroll track)** (`section-2`, mode: `hybrid-embed`): Editorial headline and live phase readout beside a 3D perspective steel cabinet (`perspective: 1800px`). Scroll drives four pure mathematical phases (`panel/stage.ts`): door hinge swing (`0° → 108°`), Busbar #3 orange fault trace, copper fuse cartridge seating + 4-line surgical diff + `42/42` test counter, and mechanical breaker restoration (`03:15 UTC · 0 ENGINEERS PAGED`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Interactive Trip Lab** (`section-3`, mode: `native-whtml`): Four clickable studio-photographed circuit breakers (`Null Guard`, `Pool Leak`, `Retry Storm`, `Schema Drift`). Click any green switch to trip it down into safety orange, watch Breaker run its 3-step trace (`Reproduce → Patch → Verify`), inspect the diff, and throw the switch back ON (or enable `Auto-throw after verify`).
4. **Hardware DIP-Switch Guardrails** (`section-4`, mode: `native-whtml`): Four tactile mechanical DIP switches (`Draft PR Only`, `5% Canary Gate`, `15s Auto-Rollback`, `Ephemeral Sandbox`) mounted over a photographed brushed-aluminum faceplate, updating live posture code, time to green, blast radius, and pager policy (`guardrails/policy.ts`).
5. **Connect & Footer** (`section-5`, mode: `native-whtml`): Wide sunlit control-room cabinet photograph with clean enamel wall space on the left for a host selector (`GitHub`, `GitLab`, `GitHub + Linear`) and client-validated work email input that stamps a deterministic local demo serial ticket (`BK-GH-XXXX`) without network calls, above a dark charcoal colophon footer with oversized `BREAKER` display wordmark.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Breaker Scoped Styles** (`breaker-styles-1`, placement: `head`, 36581 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Breaker Interactive Runtime Bridge** (`breaker-runtime-1`, placement: `footer`, 344 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
