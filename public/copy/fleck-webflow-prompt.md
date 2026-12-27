# Webflow MCP Import Prompt: Fleck (fleck)

Import the **Fleck** (Fintech & Round-Up Savings) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/fleck
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/fleck-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/fleck

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "fleck" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "fleck", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/fleck-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Fleck Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#FFF1A6` | `static_value` |
| `Color / Orange` | `--color-orange` | `#FF5A1F` | `static_value` |
| `Color / Blue` | `--color-blue` | `#1C3FE0` | `static_value` |
| `Color / Navy` | `--color-navy` | `#14144A` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Mona` | `--font-mona` | `Mona Sans` | Google Font: `Mona Sans` |
| `Font / Mona Sans` | `--font-fk-mona` | `Mona Sans` | Google Font: `Mona Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Pad` | `--pad` | `clamp(1.25rem, 2.6vw, 2.75rem)` | `custom_value` |
| `Size / Fk Dot` | `--fk-dot` | `0px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Fleck` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `fleck.webp` (image/webp) — https://www.openlanding.page/gallery/fleck.webp (Gallery preview capture)
- `goal-boat-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/goal-boat-still.avif (Template media asset)
- `goal-boat-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-boat-still.webp (Template media asset)
- `goal-boat.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-boat.webp (Template media asset)
- `goal-greenhouse-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/goal-greenhouse-still.avif (Template media asset)
- `goal-greenhouse-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-greenhouse-still.webp (Template media asset)
- `goal-greenhouse.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-greenhouse.webp (Template media asset)
- `goal-piano-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/goal-piano-still.avif (Template media asset)
- `goal-piano-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-piano-still.webp (Template media asset)
- `goal-piano.webp` (image/webp) — https://www.openlanding.page/templates/fleck/goal-piano.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/fleck/preview-1600.webp (Template media asset)
- `sea-tall-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/sea-tall-still.avif (Template media asset)
- `sea-tall-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/sea-tall-still.webp (Template media asset)
- `sea-tall.webp` (image/webp) — https://www.openlanding.page/templates/fleck/sea-tall.webp (Template media asset)
- `sea-wide-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/sea-wide-still.avif (Template media asset)
- `sea-wide-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/sea-wide-still.webp (Template media asset)
- `sea-wide.webp` (image/webp) — https://www.openlanding.page/templates/fleck/sea-wide.webp (Template media asset)
- `shop-tall-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/shop-tall-still.avif (Template media asset)
- `shop-tall-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/shop-tall-still.webp (Template media asset)
- `shop-tall.webp` (image/webp) — https://www.openlanding.page/templates/fleck/shop-tall.webp (Template media asset)
- `shop-wide-still.avif` (image/avif) — https://www.openlanding.page/templates/fleck/shop-wide-still.avif (Template media asset)
- `shop-wide-still.webp` (image/webp) — https://www.openlanding.page/templates/fleck/shop-wide-still.webp (Template media asset)
- `shop-wide.webp` (image/webp) — https://www.openlanding.page/templates/fleck/shop-wide.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **The picture (hero)** (`section-1`, mode: `native-whtml`): A small sailing boat in front of a huge sun. The sky is empty paper with the headline on it. One dot in the sun's glow is labelled "35¢, coffee". "Start saving".
2. **One dot** (`section-2`, mode: `native-whtml`): Scrolling dives through the print into that dot until it is the only thing left, filling the middle of the screen: "Coffee is $4.65", "35¢ saved", "You pay $5".
3. **The rain** (`section-3`, mode: `native-whtml`): The paper is blank again. Dots fall and land: the sea first, then the sun, then the boat. A large counter climbs from $0 to $1,240 with the month and the latest purchase. "Paid for. One boat, 2,480 dots, 27 months."
4. **Goals** (`section-4`, mode: `native-whtml`): Boat, Greenhouse or Piano; the dots break apart and become the new one. "Round up to the nearest" $1, $2, $5 or $10 makes the dots bigger and the wait shorter. "Yours in 2 years, 3 months."
5. **Every dot** (`section-5`, mode: `native-whtml`): A coffee, bread, oranges and milk in coarse dots. Point at, tap or ask for a dot to see what it was: "62¢, stamps".
6. **The small print** (`section-6`, mode: `native-whtml`): A halftone gradient climbs the page until it is solid tangerine. Free. Yours. Apart.
7. **First dot** (`section-7`, mode: `native-whtml`): An email form on blank paper above the wordmark, printed in both inks. Submitting drops one dot down the page; when it lands the wordmark is printed again.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Fleck Scoped Styles** (`fleck-styles-1`, placement: `head`, 25682 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Fleck Interactive Runtime Bridge** (`fleck-runtime-1`, placement: `footer`, 342 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
