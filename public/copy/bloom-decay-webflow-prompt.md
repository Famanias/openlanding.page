# Webflow MCP Import Prompt: BLOOM//DECAY (bloom-decay)

Import the **BLOOM//DECAY** (Generative Floral Canvas) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/bloom-decay
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/bloom-decay-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/bloom-decay

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "bloom-decay" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "bloom-decay", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/bloom-decay-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`BLOOM//DECAY Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Cormorant Garamond` | `--font-serif` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / DM Sans` | `--font-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / IBM Plex Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `BLOOM//DECAY` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `bloom-decay.webp` (image/webp) — https://www.openlanding.page/gallery/bloom-decay.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/bloom-decay/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Phases 01–02 — Empty Paper & First Ink Marks (`0s–4s`, `ANIMATION_PHASES[0..1]`)** (`section-1`, mode: `hybrid-embed`): — `01. The Empty Canvas` (`0–2s`) renders procedural aged ivory fibers, archival stains, and faint paper creases (`paperTexture` toggle); `02. First Ink Marks` (`2–4s`) draws primary cubic-Bezier `STEMS` (`stem`, `woodyBranch`, `root`, `twig`, `umbelRay`) and synchronized SVG hairline contours across the paper.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Phases 03–04 — Pigment Bleed & Bud Formation (`4s–9s`, `ANIMATION_PHASES[2..3]`)** (`section-2`, mode: `native-whtml`): — `03. Pigment Bleed` (`4–7s`) expands deterministic `generateDiffusionField` ink washes (`burgundy`, `roseWash`, `charcoal`, `archivalGray`) outward from center without ever clipping rectangular borders (`arrival > 1.15` at edges); `04. Flower Bud Formation` (`6–9s`) swells calyxes and tight buds at exact `FlowerSpec.anchor` stem tips.
3. **Phase 05 — The Blooming Sequence (`8s–13s`, `ANIMATION_PHASES[4]`)** (`section-3`, mode: `native-whtml`): — `05. The Blooming Sequence` unfolds multi-species botanical blooms (`ruffledPeony`, `openRose`, `spiralRose`, `cuppedRose`, `wildThistle`, `wildAnemone`, `tinyWildflower`) across 10 curated palettes (`charcoalRose`, `dustyPeony`, `burgundyRose`, `sepiaRose`, `cuppedDustyRose`, `obsidianRose`, `wildBurgundy`, `driedAnemone`, `darkSilhouetteFlower`, `sepiaTinyBlossom`) via `petalPainter.ts`.
4. **Phases 06–08 — Botanical Collage, Final Marks & Completed Artwork (`12s–18s`, `ANIMATION_PHASES[5..7]`)** (`section-4`, mode: `native-whtml`): — `06. Botanical Collage Development` (`12–15s`) prints torn archival paper scraps and copperplate engravings (`engravingPainter.ts`); `07. Grunge & Final Pigment Marks` (`14–17s`) adds dry-brush wine streaks, dark splatters, and root filigree; `08. Completed Artwork` (`17–18s`) settles into subtle ambient breathing (`ambientMotion` toggle).
5. **Archival Timeline Controls (`DeveloperControls.tsx`)** (`section-5`, mode: `native-whtml`): — Fixed top-left floating archival card (`w-[336px]`, `#E9E1D3/95`, hideable to a `40×40` corner eye button) displaying `phase.number` + `phase.name` (`data-testid="phase-readout"`), `timeSec / 18s` (`data-testid="time-readout"`), live FPS (`data-testid="fps-readout"`), custom `.archival-range` scrubber (`cubic-bezier(0.16, 1, 0.3, 1)` thumb hover), Play/Pause/Resume, Restart, Complete, and expandable Speed (`0.5×`, `1×`, `2×`, `4×`), Playback Mode (`Auto`, `Scroll`, `Loop`), Stage Quick-Jump (`P01`–`P08`), and 5 layer toggles (`Ambient Motion`, `Pointer Parallax`, `Ink Diffusion`, `Flower Growth`, `Paper Texture`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **BLOOM//DECAY Scoped Styles** (`bloom-decay-styles-1`, placement: `head`, 1342 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **BLOOM//DECAY Interactive Runtime Bridge** (`bloom-decay-runtime-1`, placement: `footer`, 276 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
