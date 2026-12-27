# Webflow MCP Import Prompt: Midnight Herbarium (herbanium)

Import the **Midnight Herbarium** (Botanical Hero Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/herbanium
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/herbanium-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/herbanium

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "herbanium" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "herbanium", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/herbanium-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Midnight Herbarium Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0D2744` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `Midnight Herbarium` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `herbanium.webp` (image/webp) — https://www.openlanding.page/gallery/herbanium.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/herbanium/preview-1600.webp (Template media asset)
- `image_1e1075a1.png` (image/png) — https://www.openlanding.page/templates/herbanium/aistudio/image_1e1075a1.png (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Full-Viewport Cyanotype Canvas (`MidnightHerbariumBackground.tsx`)** (`section-1`, mode: `hybrid-embed`): High-DPI HTML5 Canvas / procedural renderer driven by `lib/herbarium/viewport.ts` and `lib/herbarium/animation.ts`, pausing cleanly when hidden or under `prefers-reduced-motion: reduce`.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Deterministic Botanical Composition (`lib/herbarium/prng.ts`, `composition.ts`, `botanicalRenderer.ts`)** (`section-2`, mode: `native-whtml`): Seeded pseudo-random generator arranging multi-layered fern fronds, pressed stems, seed pods, and delicate leaf venation with depth-ordered opacity and organic sway.
3. **Sensitized Paper & Chemical Grain (`lib/herbarium/paperTexture.ts`)** (`section-3`, mode: `hybrid-embed`): Procedural offscreen cotton-paper fiber and emulsion wash texture composited beneath the botanical silhouettes so the canvas feels like a physical sun-exposed print rather than flat digital vectors.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Dual Color-Wheel Control (`DualColorWheelControl.tsx`)** (`section-4`, mode: `native-whtml`): Minimal, unobtrusive interactive control allowing visitors to shift the cyanotype bath and highlight tones in real time without cluttering the full-bleed artwork.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Midnight Herbarium Interactive Runtime Bridge** (`herbanium-runtime-1`, placement: `footer`, 282 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
