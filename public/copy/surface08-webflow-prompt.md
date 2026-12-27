# Webflow MCP Import Prompt: SURFACE/08 (surface08)

Import the **SURFACE/08** (WebGL Shader Showcase) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/surface08
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/surface08-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/surface08

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "surface08" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "surface08", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/surface08-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`SURFACE/08 Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `system-ui` | System font stack |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `SURFACE/08` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `surface08.webp` (image/webp) — https://www.openlanding.page/gallery/surface08.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/surface08/preview-1600.webp (Template media asset)
- `surface08-mark.svg` (image/svg+xml) — https://www.openlanding.page/templates/surface08/surface08-mark.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header Bar (`HeaderBar.tsx`)** (`section-1`, mode: `native-whtml`): — 3-zone top bar (`bg-[#08090d]/70`): left `SURFACE/08` optical prism lockup, center desktop nav showing `INTERACTIVE FIELD NOTES · {indexNumber} {label}`, live `{fps} FPS · {effectiveQuality}` readout (`data-testid="live-fps-readout"`), `Inspect Telemetry` and `Tune Parameters` toggles, and right primary `"Export Source"` button.
2. **Hero Overlay (`HeroOverlay.tsx`)** (`section-2`, mode: `hybrid-embed`): — Left-aligned editorial block (`max-w-xl lg:max-w-2xl`) leaving the right 55–65% open for the reactive shader field: eyebrow (`data-testid="active-surface-badge"` + `PALETTE: {name}`), rule sweep, `<h1>` `"THE BACKGROUND IS ALIVE."`, italic accent `<p data-testid="active-headline-accent">`, supporting copy + `activeEffect.shortDescription`, interaction hint (`data-testid="active-interaction-hint"`), 4 action buttons (`EXPLORE MATERIALS` cycling surfaces, `COPY THIS BACKGROUND`, `TUNE`, `RESET`), inline `PALETTE` swatch selector, and a cursor cue (`"TRY MOVING OR DRAGGING YOUR CURSOR"`) that wipes away after first interaction.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Eight GPU Material Surfaces (`BackgroundSwitcher.tsx`, `effects/`)** (`section-3`, mode: `native-whtml`): — Bottom dock (`MATERIAL GALLERY · KEYS 1–8 TO SWITCH`, collapsible via `Hide Dock` / `Show Dock`) with custom SVG glyphs (`EffectGlyph`) and `role="tablist"` switching across all 8 surfaces (also bound to keys `1`–`8`): `01 CHROMA FLUID` (`LIQUID COLOR`, fluid), `02 FLUTED LIGHT` (`GLASS IN MOTION`, glass), `03 SILK ATMOSPHERE` (`TRANSLUCENT FOLDS`, fabric), `04 GLASS LENS` (`SHIFT PERSPECTIVE`, lens), `05 AURORA FIELD` (`MAGNETIC CURTAINS`, field), `06 CHROMATIC RIBBONS` (`SCULPTURAL WEAVE`, ribbon), `07 BOKEH REACTOR` (`OPTICAL APERTURE`, bokeh), and `08 REFRACTION FIELD` (`CRYSTALLINE FACETS`, facet).
4. **Tune Drawer, Telemetry Inspector & Export Modal (`TunePanel.tsx`, `InspectOverlay.tsx`, `ExportModal.tsx`)** (`section-4`, mode: `native-whtml`): — `TunePanel` adjusts `interaction` (`0–100`, default `70`), `speed` (`0–100`, default `45`), palettes, quality (`auto`, `high`, `balanced`, `low`), Pause/Play, Reset, Fullscreen, Copy, and ZIP download. `InspectOverlay` (`data-testid="inspect-telemetry-overlay"`) reports FPS/frame time, buffer dimensions, DPR, draw calls/tris, VRAM textures/geometries, pointer UV/velocity, and active `TransitionPass` family. `ExportModal` switches between Integration Snippet, Standalone Component Source, and README tabs with clipboard copy and ZIP download.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **SURFACE/08 Interactive Runtime Bridge** (`surface08-runtime-1`, placement: `footer`, 274 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
