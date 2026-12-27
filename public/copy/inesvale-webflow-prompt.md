# Webflow MCP Import Prompt: Ines Vale (inesvale)

Import the **Ines Vale** (Fine Art & Editorial Photography) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/inesvale
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/inesvale-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/inesvale

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "inesvale" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "inesvale", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/inesvale-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Ines Vale Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Ivory` | `--ivory` | `#F2ECE0` | `static_value` |
| `Color / Ivory Soft` | `--ivory-soft` | `#F7F4ED` | `static_value` |
| `Color / Ink` | `--ink` | `#201C19` | `static_value` |
| `Color / Rust` | `--rust` | `#A65D46` | `static_value` |
| `Color / Slate` | `--slate` | `#6D8795` | `static_value` |
| `Color / Muted` | `--muted` | `#79756F` | `static_value` |
| `Color / Rule` | `--rule` | `#BFB7AC` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Cormorant Garamond` | `--font-cormorant` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Plus Jakarta Sans` | `--font-jakarta` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Ines Vale` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `inesvale.webp` (image/webp) — https://www.openlanding.page/gallery/inesvale.webp (Gallery preview capture)
- `after-light-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/after-light-01.webp (Template media asset)
- `architecture-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/architecture-01.webp (Template media asset)
- `architecture-02.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/architecture-02.webp (Template media asset)
- `architecture-03.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/architecture-03.webp (Template media asset)
- `artist-portrait.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/artist-portrait.webp (Template media asset)
- `distance-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/distance-01.webp (Template media asset)
- `distance-02.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/distance-02.webp (Template media asset)
- `distance-03.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/distance-03.webp (Template media asset)
- `portrait-study-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/portrait-study-01.webp (Template media asset)
- `portrait-study-02.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/portrait-study-02.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/preview-1600.webp (Template media asset)
- `quiet-coast-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/quiet-coast-01.webp (Template media asset)
- `quiet-coast-02.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/quiet-coast-02.webp (Template media asset)
- `quiet-coast-03.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/quiet-coast-03.webp (Template media asset)
- `still-life-01.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/still-life-01.webp (Template media asset)
- `still-life-02.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/still-life-02.webp (Template media asset)
- `still-life-03.webp` (image/webp) — https://www.openlanding.page/templates/inesvale/still-life-03.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Navigation** (`section-1`, mode: `native-whtml`): 3-zone layout with animated viewfinder calibration rule, uppercase wordmark, section anchors, and inquiry shortcut. Includes accessible mobile menu sheet.
2. **Hero Stage (The Beauty Between Moments)** (`section-2`, mode: `native-whtml`): Interactive shutter-wipe carousel with directional curtain transitions, contact sheet quick-selector, camera equipment tags, and keyboard arrow controls.
3. **Selected Stories** (`section-3`, mode: `native-whtml`): Curated project stories with monograph slide-out drawer reader for deep essays and high-resolution photo plates.
4. **Archival Gallery** (`section-4`, mode: `native-whtml`): Category-filtered photographic archive (All, Portraits, Places, Architecture, Details) with plate numbers and fullscreen archival lightbox with keyboard navigation.
5. **A Closer Look** (`section-5`, mode: `native-whtml`): Sticky 3-step editorial process study (Observe, Wait, Remember) exploring light, timing, and memory.
6. **Artist Monograph** (`section-6`, mode: `native-whtml`): Biographical introduction to Ines Vale, darkroom principles, and studio representation.
7. **Field Notes** (`section-7`, mode: `native-whtml`): Dispatches and journal observations from field expeditions.
8. **Inquire & Acquisition** (`section-8`, mode: `native-whtml`): Accessible commission inquiry form with instant client validation and mailto link generation.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Ines Vale Scoped Styles** (`inesvale-styles-1`, placement: `head`, 4063 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Ines Vale Interactive Runtime Bridge** (`inesvale-runtime-1`, placement: `footer`, 273 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
