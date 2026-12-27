# Webflow MCP Import Prompt: TESSERA (tessera)

Import the **TESSERA** (Acoustic Wall Systems) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/tessera
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/tessera-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/tessera

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "tessera" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "tessera", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/tessera-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`TESSERA Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Canvas` | `--bg-canvas` | `#0b0d10` | `static_value` |
| `Color / Bg Elevated` | `--bg-elevated` | `#111419` | `static_value` |
| `Color / Bg Specimen` | `--bg-specimen` | `#161a21` | `static_value` |
| `Color / Border Hairline` | `--border-hairline` | `rgba(226, 232, 240, 0.09)` | `static_value` |
| `Color / Text Primary` | `--text-primary` | `#f1f5f9` | `static_value` |
| `Color / Text Muted` | `--text-muted` | `#94a3b8` | `static_value` |
| `Color / Accent Bronze` | `--accent-bronze` | `#c89d66` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#F8FAFC` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Sans` | `--font-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `TESSERA` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `tessera.webp` (image/webp) — https://www.openlanding.page/gallery/tessera.webp (Gallery preview capture)
- `atrium_installation_hero_1794380180899.jpg` (image/jpeg) — https://www.openlanding.page/templates/tessera/atrium_installation_hero_1794380180899.jpg (Template media asset)
- `material_atelier_craft_1794380184347.jpg` (image/jpeg) — https://www.openlanding.page/templates/tessera/material_atelier_craft_1794380184347.jpg (Template media asset)
- `oslo_chamber_project_1794380181917.jpg` (image/jpeg) — https://www.openlanding.page/templates/tessera/oslo_chamber_project_1794380181917.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/tessera/preview-1600.webp (Template media asset)
- `zurich_kunsthalle_project_1794380183581.jpg` (image/jpeg) — https://www.openlanding.page/templates/tessera/zurich_kunsthalle_project_1794380183581.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Architectural Navbar (`Navbar.tsx`)** (`section-1`, mode: `native-whtml`): — Fixed `h-14 md:h-16` bar with `"TESSERA"` wordmark (`#hero`), 5 active-tracked links (`Philosophy` -> `#philosophy`, `System` -> `#system`, `Materials` -> `#materials`, `Projects` -> `#projects`, `Configurator` -> `#configurator`), `"Plan your space"` CTA (`#inquire`), and Escape-dismissible mobile menu.
2. **Interactive 3D Resonance Wall Hero (`HeroSection.tsx`, `HeroCanvas3D.tsx`, `domain/resonanceWall.ts`)** (`section-2`, mode: `hybrid-embed`): — Section `#hero` rendering a `11 × 6` (`RESONANCE_COLS = 11`, `RESONANCE_ROWS = 6`, `RESONANCE_TILE_PITCH = 0.92`, `RESONANCE_TILE_SIZE = 0.908`) Three.js relief wall across 9 module families (`s-ribbon`, `convex`, `concave`, `fluted-v`, `fluted-h`, `folded`, `crescent`, `recess`, `slit`) sculpted along `evaluateSCurveCenterline` and `sampleGlobalSCurveRelief`. Includes 4 `HERO_COMPOSITIONS` (`Harmonic Wave`, `Cathedral Vault`, `Radial Aperture`, `Tectonic Grid`), 3 `HERO_MATERIAL_MODES` (`01 IVORY PLASTER`, `02 CHARCOAL FELT`, `03 PALE OAK`) synced to the configurator, exploded-view toggle, clickable/draggable per-tile `90°` quarter-turn overrides (`PresetRotationMap` preserved per preset), `H`-key HUD visibility toggle, and a `ResilientImage` fallback (`/templates/tessera/atrium_installation_hero_1794380180899.jpg`) if WebGL is unavailable.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Acoustic Waveform Manifesto (`ManifestoSection.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#philosophy` featuring a scroll-scrubbed SVG standing-wave path (`buildWaveformPath(waveDamping)`) that calms from chaotic reflection to damped harmonic wave, masked `.manifesto-line-inner` typography, and `/templates/tessera/atrium_installation_hero_1794380180899.jpg` framed in `<TiltSurface>`.
4. **Pinned System Chapters (`PinnedChaptersSection.tsx`)** (`section-4`, mode: `hybrid-embed`): — Section `#system` pinned on desktop (`>= 1024px` when motion is allowed; stacked fallback otherwise) across 3 chapters: `01. Form` (`Sculpted to quiet a room.`, `±0.15 mm`, `58 – 82 mm`, `EN 13501 A2-s1`), `02. Function` (`Less echo. Clearer conversation.`, `0.95 NRC`, `0.98 αw`, `-68% RT60`), and `03. Freedom` (`A wall you can change.`, `4 × 90° Axes`, `< 8 Seconds`, `4.2M+ / Wall`) with interactive `FREEDOM_PRESETS` (`Cantilever Sweep`, `Tessellated Vault`, `Monolithic Horizon`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **Material Atelier & Acoustic Audition (`MaterialsSection.tsx`, `utils/acousticAudio.ts`)** (`section-5`, mode: `native-whtml`): — Section `#materials` displaying `/templates/tessera/material_atelier_craft_1794380184347.jpg`, interactive finish rows for all 5 `MATERIAL_FINISHES` (`nrcModifier`, `massPerTileKg`, `roughness`, `metalness`), Web Audio comparison trigger (`playAcousticComparison` for untreated vs. treated room decay), and `"Load into Configurator"` sync.
6. **Architectural Case Studies (`ProjectsSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#projects` showcasing Oslo Chamber (`/templates/tessera/oslo_chamber_project_1794380181917.jpg`) and Zurich Kunsthalle (`/templates/tessera/zurich_kunsthalle_project_1794380183581.jpg`) spreads with one-click buttons that populate `{ shape, material, pattern }` presets in `<ProductConfigurator />` and scroll smoothly to `#configurator`.
7. **Parametric Acoustic Wall Configurator (`ProductConfigurator.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#configurator` allowing selection of 4 `TILE_SHAPES` (`fluted-ridge`, `beveled-prism`, `parabolic-dish`, `slotted-louver`), 5 `MATERIAL_FINISHES`, 4 `ARRANGEMENT_PATTERNS` (`harmonic-wave`, `herringbone`, `radial-aperture`, `acoustic-gradient`), grid size (`columns: 4–10`, `rows: 3–6`), raking `lightAngleDeg` slider, and click-to-rotate individual `<SculptedTileGraphic />` SVGs (`0° -> 90° -> 180° -> 270° -> 0°`). Displays live `nrc`, `sabinsMetric`, `rt60UntreatedSec` -> `rt60TreatedSec` (`rt60ReductionPercent`), `totalMassKg`, `cleatCount`, 6-band `frequencyAbsorption` (`125–4000 Hz`), copyable CSI `09 84 33` text, and `"Transfer Spec to Inquiry"`.
8. **Specification Commission Desk & Footer (`CommissionFooterSection.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#inquire` pre-loaded with `attachedSpecSummary` and `suggestedAreaSqM`, validating `architectName`, `firmOrStudio`, `workEmail`, `projectTypology`, and `targetAreaSqM` (`1..50,000 m²`) via `validateInquiryForm` locally to generate a reference dossier without network transmission.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **TESSERA Scoped Styles** (`tessera-styles-1`, placement: `head`, 2710 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **TESSERA Interactive Runtime Bridge** (`tessera-runtime-1`, placement: `footer`, 271 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
