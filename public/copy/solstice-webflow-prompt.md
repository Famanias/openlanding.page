# Webflow MCP Import Prompt: Solstice (solstice)

Import the **Solstice** (Painted Desert Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/solstice
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/solstice-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/solstice

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "solstice" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "solstice", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/solstice-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Solstice Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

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
2. **Images & SVGs:** Create an asset folder named `Solstice` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `solstice.webp` (image/webp) — https://www.openlanding.page/gallery/solstice.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/solstice/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Archival Sky & Golden Sun (`DesertSky.tsx`, `DesertSun.tsx`)** (`section-1`, mode: `native-whtml`): — Layer 0 (`sky`: `parallaxX: 3, parallaxY: 2`) renders the chalk-cream sky and paper substrate; Layer 1 (`sun`: `parallaxX: 11, parallaxY: 7, scrollShiftY: -18`) blooms the muted golden solar disc and sun wash (`sunProgress` in Stage 1, `0.02–0.185`).
2. **Distant Ridges & Atmospheric Washes (`DistantRidges.tsx`)** (`section-2`, mode: `native-whtml`): — Layer 2 (`distantRidges`: `parallaxX: 20, parallaxY: 10`) paints diagonal gouache haze bands and far mesas (`distantWashProgress` `0.06–0.26`).
3. **Midground Canyon Strata (`CanyonLayers.tsx`, `LivingBrushOverlay` `"canyonMid"`)** (`section-3`, mode: `native-whtml`): — Layer 3 (`canyonMid`: `parallaxX: 34, parallaxY: 15, scrollScaleDelta: 0.036`) layers stepped sandstone benches (`canyonMidProgress` `0.175–0.45`) overlaid by SVG geological strokes (`x: -40, y: 380, w: 1490, h: 660`) animated via `strokeDashoffset`.
4. **Monumental Right Cliff Wall (`CliffWall.tsx`, `LivingBrushOverlay` `"cliffWall"`)** (`section-4`, mode: `native-whtml`): — Layer 4 (`cliffWall`: `parallaxX: 48, parallaxY: 20, scrollScaleDelta: 0.052`) builds the terraced right cliff monolith and fissure (`cliffWallProgress` `0.22–0.52`) plus SVG cliff contours (`x: 1200, y: 0, w: 800, h: 760`).
5. **Live Atmosphere Canvas (`AtmosphereLayer.tsx`, `DustWashSystem.ts`)** (`section-5`, mode: `hybrid-embed`): — Renders sweeping dust washes, canyon gusts, sun-dust motes, cliff light shifts, heat shimmer, and paper grain (`atmosphere`: `parallaxX: 26, parallaxY: 12`), driven by `DesertWindField` and `CinematicScrollController`.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
6. **Foreground Promontory, Traveler & Flora (`ForegroundLedge.tsx`, `TravelerFigure.tsx`, `DesertVegetation.tsx`)** (`section-6`, mode: `native-whtml`): — Layer 5 (`foreground`: `parallaxX: 64, parallaxY: 26, scrollScaleDelta: 0.072`) anchors the foreground ledge (`x: 540, y: 820, w: 1460, h: 320`), wind-animated desert grasses/shrubs (`VegetationAnimator.ts`), and the articulated solitary traveler (`TravelerAnimator.ts`, responding to wind gusts and scroll acts).
7. **Solstice Developer Controls (`DebugControls.tsx`)** (`section-7`, mode: `hybrid-embed`): — Fixed bottom-right drawer toggled by keyboard `'D'` or trigger button, displaying live FPS (`data-testid="fps-readout"`), `revealStageLabel` (`data-testid="reveal-stage-label"`), `"Pause Ambient"` / `"Play Ambient"`, `"Reset"`, `"Replay Opening"`, `"Skip to Complete"`, `Scrub Creation` slider (`0–8.0s`), 8 system toggles (`Brushstroke Animation`, `Dust & Atmosphere`, `Traveler Animation`, `Vegetation Wind`, `Heat Shimmer`, `Pointer Interaction`, `Paper & Textures`, `Show FPS`), motion/wind/brush intensity sliders, and `Scroll Progress` override.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Solstice Interactive Runtime Bridge** (`solstice-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
