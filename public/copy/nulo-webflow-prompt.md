# Webflow MCP Import Prompt: NULO (nulo)

Import the **NULO** (Optical Lab & Eyewear) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/nulo
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/nulo-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/nulo

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "nulo" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "nulo", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/nulo-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`NULO Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Nulo Paper` | `--color-nulo-paper` | `#F5F8F4` | `static_value` |
| `Color / Nulo Ink` | `--color-nulo-ink` | `#14232B` | `static_value` |
| `Color / Nulo Lilac` | `--color-nulo-lilac` | `#B8B3FF` | `static_value` |
| `Color / Nulo Peach` | `--color-nulo-peach` | `#FFB49D` | `static_value` |
| `Color / Nulo Mint` | `--color-nulo-mint` | `#9ADBD1` | `static_value` |
| `Color / Nulo Paper` | `--nulo-paper` | `#F5F8F4` | `static_value` |
| `Color / Nulo Ink` | `--nulo-ink` | `#14232B` | `static_value` |
| `Color / Nulo Lilac` | `--nulo-lilac` | `#B8B3FF` | `static_value` |
| `Color / Nulo Peach` | `--nulo-peach` | `#FFB49D` | `static_value` |
| `Color / Nulo Mint` | `--nulo-mint` | `#9ADBD1` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Nulo Display` | `--font-nulo-display` | `DM Mono` | Google Font: `DM Mono` |
| `Font / Nulo Body` | `--font-nulo-body` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Nulo Mono` | `--font-nulo-mono` | `Space Mono` | Google Font: `Space Mono` |
| `Font / DM Mono` | `--font-dm-mono` | `DM Mono` | Google Font: `DM Mono` |
| `Font / Plus Jakarta Sans` | `--font-jakarta` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Space Mono` | `--font-space-mono` | `Space Mono` | Google Font: `Space Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Nulo Shift` | `--nulo-shift` | `28px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `NULO` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `nulo.webp` (image/webp) — https://www.openlanding.page/gallery/nulo.webp (Gallery preview capture)
- `preview.svg` (image/svg+xml) — https://www.openlanding.page/templates/nulo/preview.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Main Landing Page** (`section-1`, mode: `hybrid-embed`): Build an isolated Next.js 16 App Router + React 19 + TypeScript + Tailwind v4 template at `/nulo` for a fictional optical lab called NULO. The central idea is: an optical lab is a calibration bench, so the page becomes a focus dial. Drag th
   - *Custom-code island note:* Uses custom motion or 3D runtime dependencies alongside native Webflow layout elements.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **NULO Scoped Styles (Part 1/2)** (`nulo-styles-1`, placement: `head`, 44990 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **NULO Scoped Styles (Part 2/2)** (`nulo-styles-2`, placement: `head`, 334 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **NULO Interactive Runtime Bridge** (`nulo-runtime-1`, placement: `footer`, 341 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
