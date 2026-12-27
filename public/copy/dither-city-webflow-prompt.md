# Webflow MCP Import Prompt: DITHER//CITY (dither-city)

Import the **DITHER//CITY** (Sci-Fi WebGL Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/dither-city
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/dither-city-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/dither-city

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "dither-city" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "dither-city", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/dither-city-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`DITHER//CITY Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Doto` | Google Font: `Doto` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Doto` | `--font-doto` | `Doto` | Google Font: `Doto` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `DITHER//CITY` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `dither-city.webp` (image/webp) — https://www.openlanding.page/gallery/dither-city.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/dither-city/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Left-Zone Hero Overlay (`HeroOverlay.tsx`)** (`section-1`, mode: `hybrid-embed`): — Top gradient bar (`from-[#0A0B09]/85`) displaying `"OpenLanding / Sector 09"` and a `"Hide Overlay"` / `"Show Overlay"` toggle (`aria-pressed`), paired with an AnimatePresence left-anchored `<motion.main>` (`max-w-[38rem]`) featuring eyebrow `"Procedural WebGL Megastructure Canvas"`, Doto `<h1>` `"DITHER//CITY"` (`text-[clamp(2.75rem,6.2vw,5.25rem)]`), body copy `"Monolithic brutalist towers, orbital ring horizons, and real-time Bayer screen-tone shading built for atmospheric web surfaces."`, and CTA `"Inspect Shader Controls"` that opens the bottom-right inspector.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Procedural Megacity & Ringed Planet (`CityScene.tsx`, `BuildingGenerator.ts`, `BuildingCluster.tsx`, `RingedPlanet.tsx`, `Atmosphere.tsx`)** (`section-2`, mode: `hybrid-embed`): — Deterministic `generateCityGeometry(204907)` builds 6 architectural classes (`industrial_monolith`, `brutalist_monolith`, `scaffolding_tower`, `antenna_spire`, `sculptural_dome_tower`, `distant_silhouette`) merged into 5 buffers (`mainGeometry`, `darkDetailGeometry`, `scaffoldGeometry`, `accentGeometry`, `distantGeometry`). Strictly enforces left negative space (`x >= -2.5` for foreground/midground; tall `tower-d-hero-megastructure` framing the right), backed by a tilted 3D ringed planet (`planetOffset`, `planetScale` adapted on portrait) and atmospheric haze.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Bayer Dither & Dual-Polarity Halftone Pass (`DitherShader.ts`, `HalftoneShader.ts`)** (`section-3`, mode: `hybrid-embed`): — Single-pass fullscreen orthographic shader reading `tDiffuse` with `~0.75px` screen-print green registration shift, `leftShadow` vignette across the left 35% text zone, `paperGrain`, `bayer8` 5-level ordered dithering, `computeHalftoneScreen` (`45°`, `3.25px` base cell), `computeAccentHalftone` (`30°`, `2.9px` cell) for selective `#A8F23A` glows, and a radial dark vignette.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Collapsible Shader Inspector Dock (`SceneDebugPanel.tsx`)** (`section-4`, mode: `hybrid-embed`): — Bottom-right trigger `"Inspector / {fps} fps · {drawCalls} calls"` expanding into a sharp-cornered drawer (`bg-[#0A0B09]/95`, `border-[#50524A]`) showing FPS / Draw Calls / Triangles, `Reset Camera`, 6 toggles (`Ambient Motion`, `Mouse Parallax`, `Dither Shader`, `Halftone Screen`, `Wireframe`, `Hero Overlay`), 8 `.dither-slider` controls (`Green Accent Intensity`, `Dither Resolution`, `Dither Strength`, `Halftone Dot Scale`, `Contrast`, `Paper Grain`, `Fog Density`, `Scroll Camera Preview`), and `Render Quality` (`auto`, `high`, `medium`, `low`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **DITHER//CITY Scoped Styles** (`dither-city-styles-1`, placement: `head`, 939 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **DITHER//CITY Interactive Runtime Bridge** (`dither-city-runtime-1`, placement: `footer`, 276 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
