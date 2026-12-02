# Webflow MCP Import Prompt: solway (solway)

Import the **solway** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/solway
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/solway-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/solway.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "solway" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "solway", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/solway-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`solway Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0A0B0A` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F2EC` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#5C6350` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `var(--font-cormorant)` | Fallback: `Georgia, Times New Roman, serif` |
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `solway` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `solway.webp` (image/webp) — https://www.openlanding.page/gallery/solway.webp (Gallery preview capture)
- `hero-highland-twilight.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/hero-highland-twilight.jpg (Template media asset)
- `horizon-prefooter-dusk.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/horizon-prefooter-dusk.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/solway/preview-1600.webp (Template media asset)
- `sanctuary-aurland-ridge.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-aurland-ridge.jpg (Template media asset)
- `sanctuary-harris-machair.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-harris-machair.jpg (Template media asset)
- `sanctuary-kalsoy-cliff.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-kalsoy-cliff.jpg (Template media asset)
- `sanctuary-torridon-bothy.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-torridon-bothy.jpg (Template media asset)
- `solway-emblem.svg` (image/svg+xml) — https://www.openlanding.page/templates/solway/solway-emblem.svg (Template media asset)
- `image_a1cbad15.png` (image/png) — https://www.openlanding.page/templates/solway/aistudio/image_a1cbad15.png (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Main Landing Page** (`section-1`, mode: `native-whtml`): A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **solway Scoped Styles** (`solway-styles-1`, placement: `head`, 471 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **solway Interactive Runtime Bridge** (`solway-runtime-1`, placement: `footer`, 270 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
