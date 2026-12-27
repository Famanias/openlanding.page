# Webflow MCP Import Prompt: Hoick (hoick)

Import the **Hoick** (Home Building Software) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/hoick
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/hoick-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/hoick

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "hoick" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "hoick", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/hoick-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Hoick Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Spruce` | `--color-spruce` | `#17342b` | `static_value` |
| `Color / Frost` | `--color-frost` | `#f4f8f7` | `static_value` |
| `Color / String` | `--color-string` | `#d6156a` | `static_value` |
| `Color / String Deep` | `--color-string-deep` | `#a80c50` | `static_value` |
| `Color / White` | `--color-white` | `#ffffff` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#DBE4E1` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#5597DA` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#CDE3EE` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#FFF0D2` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#1B2A55` | `static_value` |
| `Color / Palette 11` | `--color-palette-11` | `#F3B79B` | `static_value` |
| `Color / Palette 12` | `--color-palette-12` | `#8FC3EA` | `static_value` |
| `Color / Palette 13` | `--color-palette-13` | `#F3A27B` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `Roboto Flex` | Google Font: `Roboto Flex` |
| `Font / Roboto Flex` | `--font-hk` | `Roboto Flex` | Google Font: `Roboto Flex` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Bar` | `--bar` | `3.5rem` | `static_value` |
| `Size / Rise` | `--rise` | `0.55rem` | `static_value` |
| `Size / Horizon` | `--horizon` | `62svh` | `static_value` |
| `Size / Drift` | `--drift` | `0vw` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Hoick` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `hoick.webp` (image/webp) — https://www.openlanding.page/gallery/hoick.webp (Gallery preview capture)
- `art1.webp` (image/webp) — https://www.openlanding.page/templates/hoick/art1.webp (Template media asset)
- `art2.webp` (image/webp) — https://www.openlanding.page/templates/hoick/art2.webp (Template media asset)
- `art3.webp` (image/webp) — https://www.openlanding.page/templates/hoick/art3.webp (Template media asset)
- `art4.webp` (image/webp) — https://www.openlanding.page/templates/hoick/art4.webp (Template media asset)
- `art5.webp` (image/webp) — https://www.openlanding.page/templates/hoick/art5.webp (Template media asset)
- `bark.webp` (image/webp) — https://www.openlanding.page/templates/hoick/bark.webp (Template media asset)
- `brick.webp` (image/webp) — https://www.openlanding.page/templates/hoick/brick.webp (Template media asset)
- `clouds.webp` (image/webp) — https://www.openlanding.page/templates/hoick/clouds.webp (Template media asset)
- `grass.webp` (image/webp) — https://www.openlanding.page/templates/hoick/grass.webp (Template media asset)
- `grasses.webp` (image/webp) — https://www.openlanding.page/templates/hoick/grasses.webp (Template media asset)
- `hydrangea.webp` (image/webp) — https://www.openlanding.page/templates/hoick/hydrangea.webp (Template media asset)
- `lavender.webp` (image/webp) — https://www.openlanding.page/templates/hoick/lavender.webp (Template media asset)
- `leaves.webp` (image/webp) — https://www.openlanding.page/templates/hoick/leaves.webp (Template media asset)
- `linen.webp` (image/webp) — https://www.openlanding.page/templates/hoick/linen.webp (Template media asset)
- `oakfloor.webp` (image/webp) — https://www.openlanding.page/templates/hoick/oakfloor.webp (Template media asset)
- `osb.webp` (image/webp) — https://www.openlanding.page/templates/hoick/osb.webp (Template media asset)
- `paving.webp` (image/webp) — https://www.openlanding.page/templates/hoick/paving.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/hoick/preview-1600.webp (Template media asset)
- `rug.webp` (image/webp) — https://www.openlanding.page/templates/hoick/rug.webp (Template media asset)
- `rug2.webp` (image/webp) — https://www.openlanding.page/templates/hoick/rug2.webp (Template media asset)
- `shrub.webp` (image/webp) — https://www.openlanding.page/templates/hoick/shrub.webp (Template media asset)
- `slate.webp` (image/webp) — https://www.openlanding.page/templates/hoick/slate.webp (Template media asset)
- `still-build.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still-build.webp (Template media asset)
- `still-night.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still-night.webp (Template media asset)
- `still-plan.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still-plan.webp (Template media asset)
- `still-room.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still-room.webp (Template media asset)
- `still-tall.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still-tall.webp (Template media asset)
- `still.webp` (image/webp) — https://www.openlanding.page/templates/hoick/still.webp (Template media asset)
- `stone.webp` (image/webp) — https://www.openlanding.page/templates/hoick/stone.webp (Template media asset)
- `timber.webp` (image/webp) — https://www.openlanding.page/templates/hoick/timber.webp (Template media asset)
- `treeline.webp` (image/webp) — https://www.openlanding.page/templates/hoick/treeline.webp (Template media asset)
- `walnut.webp` (image/webp) — https://www.openlanding.page/templates/hoick/walnut.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Pull the roof** (`section-1`, mode: `hybrid-embed`): The headline stands behind the live 3D house. The handle is a slider and also works with the arrow keys.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Draw it once** (`section-2`, mode: `hybrid-embed`): In the same 3D scene the camera climbs and a cut runs down through the house, pink wherever a wall is sliced. It stops as a floor plan with room sizes.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **The build** (`section-3`, mode: `hybrid-embed`): Still in 3D: the plan stays behind as string on the lawn. Slab, studs, joists, rafters, boards, windows, shingles and siding arrive in the right order, and a list counts them.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Your buyer picks** (`section-4`, mode: `hybrid-embed`): The 3D house changes with every choice: five roofs, three coverings, four claddings, the time of day. Price and quantities follow.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **They stay for dinner** (`section-5`, mode: `hybrid-embed`): The sun goes down over the 3D scene and the windows light up.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
6. **The walk** (`section-6`, mode: `hybrid-embed`): The 3D camera goes through the front door, living room, dining room, kitchen, up the stairs, into the bedroom and out over the balcony at sunrise.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
7. **Sold before it's built** (`section-7`, mode: `hybrid-embed`): The chosen house in 3D, its price, and "Book a demo".
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Hoick Scoped Styles** (`hoick-styles-1`, placement: `head`, 22908 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Hoick Interactive Runtime Bridge** (`hoick-runtime-1`, placement: `footer`, 423 / 45000 chars): Loads three, lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
