# Webflow MCP Import Prompt: Axios Photography (axios)

Import the **Axios Photography** (Photography & Videography) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/axios
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/axios-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/axios.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "axios" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "axios", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/axios-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Axios Photography Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#FFFCF7` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F7F0E6` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#EBDFCD` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#2A221D` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#6A5A4E` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#9C6A2B` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#EDBE7A` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#EED8CB` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `Axios Photography` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `axios.webp` (image/webp) — https://www.openlanding.page/gallery/axios.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/axios/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Rotating Scenic Hero** (`section-1`, mode: `native-whtml`): Five crossfading `16:9` golden-hour New Jersey landscapes behind a protective bottom/left cream paper scrim, with descender-safe masked line-rise headlines, parallax motion, and reduced-motion/offscreen auto-pause.
2. **3D Z-Axis Photo Tunnel & Hover Outline Swap** (`section-2`, mode: `hybrid-embed`): Scroll-driven perspective contact-sheet tunnel with category filter pills, damped cursor parallax, and hollow-outline milestone title swap behind hovered/focused frames.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Concave-Cylinder Reel Wheel & 9:16 Modal** (`section-3`, mode: `native-whtml`): Rounded trapezoidal cylinder carousel (`clip-path: path(...)`) with 1:1 drag, velocity-sampled fling momentum, arrow nudging, and a dedicated `9:16` click-to-load Reel player `<dialog>` shared across `#home` and `#video`.
4. **Hairline Rate Ledger & Interactive Session Builder** (`section-4`, mode: `native-whtml`): `#home` pairs a 5-row fine-print rate ledger with a synced optical-crossfade preview plate; `#packages` offers 3 category tabs, selectable hairline tier rows, interactive add-ons, and a sticky live estimate + 30% retainer card passing `#contact?session=...&addons=...` straight into the booking form.
5. **Split Story Lightbox & Editorial Handoffs** (`section-5`, mode: `native-whtml`): Native `<dialog>` lightbox with filmstrip thumbnails and `01 / XX` paging, reviews carousel, Instagram strip, angled booking ribbon, FAQ accordion, and validated inquiry form.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- No external JS runtime blocks required; all layout and styling fit inside native Webflow styles.
