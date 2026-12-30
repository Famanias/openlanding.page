# Webflow MCP Import Prompt: Kivver (kivver)

Import the **Kivver** (Licensed Care Directory) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/kivver
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/kivver-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/kivver

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "kivver" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "kivver", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/kivver-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Kivver Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Nile` | `--nile` | `#a6d3bb` | `static_value` |
| `Color / Plum` | `--plum` | `#3a1236` | `static_value` |
| `Color / Cherry` | `--cherry` | `#c13244` | `static_value` |
| `Color / Cherry Deep` | `--cherry-deep` | `#97222f` | `static_value` |
| `Color / Butter` | `--butter` | `#f0cf77` | `static_value` |
| `Color / Cloth` | `--cloth` | `#fff8ec` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#E3F1E6` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#CFE8D8` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#8ABF9F` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#DFB854` | `static_value` |
| `Color / Palette 11` | `--color-palette-11` | `#EEDFD3` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Caprasimo` | `--font-kv-display` | `Caprasimo` | Google Font: `Caprasimo` |
| `Font / Lexend` | `--font-kv-text` | `Lexend` | Google Font: `Lexend` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Edge` | `--edge` | `clamp(1.1rem, 3.2vw, 3rem)` | `custom_value` |
| `Size / Bar` | `--bar` | `3.5rem` | `static_value` |
| `Size / Box` | `--box` | `calc(var(--size, 44px) * 1.7)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Kivver` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `kivver.webp` (image/webp) — https://www.openlanding.page/gallery/kivver.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/kivver/preview-1600.webp (Template media asset)
- `still-back.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-back.webp (Template media asset)
- `still-find.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-find.webp (Template media asset)
- `still-front.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-front.webp (Template media asset)
- `still-room.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-room.webp (Template media asset)
- `still-sew.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-sew.webp (Template media asset)
- `still-tall.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still-tall.webp (Template media asset)
- `still.webp` (image/webp) — https://www.openlanding.page/templates/kivver/still.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **See both sides** (`section-1`, mode: `native-whtml`): Low over the hills. Pull the quilt anywhere and let go.
2. **What must it have?** (`section-2`, mode: `native-whtml`): From above. Tick a need: homes that fit fill with stuffing and get a pin, the others go flat. Names on hover, and a plain list.
3. **The patch in your hand** (`section-3`, mode: `native-whtml`): Drag sideways, use the button, or keep scrolling to turn it over. Next and previous swap patches.
4. **Run a care home?** (`section-4`, mode: `native-whtml`): A needle sews a new house onto the empty patch as you scroll.
5. **There's a room ready** (`section-5`, mode: `native-whtml`): The room around the quilt.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Kivver Scoped Styles** (`kivver-styles-1`, placement: `head`, 21117 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Kivver Interactive Runtime Bridge** (`kivver-runtime-1`, placement: `footer`, 424 / 45000 chars): Loads three, lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
