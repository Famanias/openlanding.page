# Webflow MCP Import Prompt: All Hands (allhands)

Import the **All Hands** (Full-Stack Developer Portfolio) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/allhands
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/allhands-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/allhands

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "allhands" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "allhands", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/allhands-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`All Hands Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Green` | `--color-green` | `#2fb457` | `static_value` |
| `Color / Ink` | `--color-ink` | `#0e120e` | `static_value` |
| `Color / Paper` | `--color-paper` | `#f6f7f1` | `static_value` |
| `Color / Lilac` | `--color-lilac` | `#c9b2ff` | `static_value` |
| `Color / White` | `--color-white` | `#ffffff` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Gothic` | `--font-gothic` | `Special Gothic` | Google Font: `Special Gothic` |
| `Font / Special Gothic` | `--font-ah-gothic` | `Special Gothic` | Google Font: `Special Gothic` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Pad` | `--pad` | `clamp(16px, 2.4vw, 44px)` | `custom_value` |
| `Size / Hf` | `--hf` | `min(69svh, 60vw)` | `custom_value` |
| `Size / W` | `--w` | `calc(var(--hf) * 0.3785)` | `custom_value` |
| `Size / Aw` | `--aw` | `calc(var(--w) * 1.44)` | `custom_value` |
| `Size / Bw` | `--bw` | `min(66vw, 110svh)` | `custom_value` |
| `Size / Hw` | `--hw` | `min(46vw, 92svh)` | `custom_value` |
| `Size / Col` | `--col` | `calc((100vw - var(--w) * 0.98) / 2.5)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `All Hands` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `allhands.webp` (image/webp) — https://www.openlanding.page/gallery/allhands.webp (Gallery preview capture)
- `arm-ai-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-ai-1500.avif (Template media asset)
- `arm-ai-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-ai-1500.webp (Template media asset)
- `arm-ai-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-ai-800.avif (Template media asset)
- `arm-ai-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-ai-800.webp (Template media asset)
- `arm-auto-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-auto-1500.avif (Template media asset)
- `arm-auto-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-auto-1500.webp (Template media asset)
- `arm-auto-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-auto-800.avif (Template media asset)
- `arm-auto-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-auto-800.webp (Template media asset)
- `arm-design-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-design-1500.avif (Template media asset)
- `arm-design-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-design-1500.webp (Template media asset)
- `arm-design-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-design-800.avif (Template media asset)
- `arm-design-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-design-800.webp (Template media asset)
- `arm-dev-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-dev-1500.avif (Template media asset)
- `arm-dev-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-dev-1500.webp (Template media asset)
- `arm-dev-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-dev-800.avif (Template media asset)
- `arm-dev-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-dev-800.webp (Template media asset)
- `arm-search-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-search-1500.avif (Template media asset)
- `arm-search-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-search-1500.webp (Template media asset)
- `arm-search-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-search-800.avif (Template media asset)
- `arm-search-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-search-800.webp (Template media asset)
- `arm-shake-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-shake-1500.avif (Template media asset)
- `arm-shake-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-shake-1500.webp (Template media asset)
- `arm-shake-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-shake-800.avif (Template media asset)
- `arm-shake-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-shake-800.webp (Template media asset)
- `arm-tv-1500.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-tv-1500.avif (Template media asset)
- `arm-tv-1500.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-tv-1500.webp (Template media asset)
- `arm-tv-800.avif` (image/avif) — https://www.openlanding.page/templates/allhands/arm-tv-800.avif (Template media asset)
- `arm-tv-800.webp` (image/webp) — https://www.openlanding.page/templates/allhands/arm-tv-800.webp (Template media asset)
- `board-1400.avif` (image/avif) — https://www.openlanding.page/templates/allhands/board-1400.avif (Template media asset)
- `board-1400.webp` (image/webp) — https://www.openlanding.page/templates/allhands/board-1400.webp (Template media asset)
- `board-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/board-700.avif (Template media asset)
- `board-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/board-700.webp (Template media asset)
- `man-ai-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-ai-480.avif (Template media asset)
- `man-ai-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-ai-480.webp (Template media asset)
- `man-ai-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-ai-950.avif (Template media asset)
- `man-ai-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-ai-950.webp (Template media asset)
- `man-auto-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-auto-480.avif (Template media asset)
- `man-auto-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-auto-480.webp (Template media asset)
- `man-auto-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-auto-950.avif (Template media asset)
- `man-auto-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-auto-950.webp (Template media asset)
- `man-design-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-design-480.avif (Template media asset)
- `man-design-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-design-480.webp (Template media asset)
- `man-design-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-design-950.avif (Template media asset)
- `man-design-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-design-950.webp (Template media asset)
- `man-dev-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-dev-480.avif (Template media asset)
- `man-dev-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-dev-480.webp (Template media asset)
- `man-dev-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-dev-950.avif (Template media asset)
- `man-dev-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-dev-950.webp (Template media asset)
- `man-front-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-front-480.avif (Template media asset)
- `man-front-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-front-480.webp (Template media asset)
- `man-front-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-front-950.avif (Template media asset)
- `man-front-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-front-950.webp (Template media asset)
- `man-search-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-search-480.avif (Template media asset)
- `man-search-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-search-480.webp (Template media asset)
- `man-search-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-search-950.avif (Template media asset)
- `man-search-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-search-950.webp (Template media asset)
- `man-tv-480.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-tv-480.avif (Template media asset)
- `man-tv-480.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-tv-480.webp (Template media asset)
- `man-tv-950.avif` (image/avif) — https://www.openlanding.page/templates/allhands/man-tv-950.avif (Template media asset)
- `man-tv-950.webp` (image/webp) — https://www.openlanding.page/templates/allhands/man-tv-950.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/allhands/preview-1600.webp (Template media asset)
- `work-fernlens-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-fernlens-1300.avif (Template media asset)
- `work-fernlens-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-fernlens-1300.webp (Template media asset)
- `work-fernlens-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-fernlens-700.avif (Template media asset)
- `work-fernlens-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-fernlens-700.webp (Template media asset)
- `work-hushnote-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-hushnote-1300.avif (Template media asset)
- `work-hushnote-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-hushnote-1300.webp (Template media asset)
- `work-hushnote-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-hushnote-700.avif (Template media asset)
- `work-hushnote-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-hushnote-700.webp (Template media asset)
- `work-loosesorts-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-loosesorts-1300.avif (Template media asset)
- `work-loosesorts-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-loosesorts-1300.webp (Template media asset)
- `work-loosesorts-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-loosesorts-700.avif (Template media asset)
- `work-loosesorts-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-loosesorts-700.webp (Template media asset)
- `work-paychaser-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-paychaser-1300.avif (Template media asset)
- `work-paychaser-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-paychaser-1300.webp (Template media asset)
- `work-paychaser-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-paychaser-700.avif (Template media asset)
- `work-paychaser-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-paychaser-700.webp (Template media asset)
- `work-plotwise-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-plotwise-1300.avif (Template media asset)
- `work-plotwise-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-plotwise-1300.webp (Template media asset)
- `work-plotwise-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-plotwise-700.avif (Template media asset)
- `work-plotwise-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-plotwise-700.webp (Template media asset)
- `work-tidewright-1300.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-tidewright-1300.avif (Template media asset)
- `work-tidewright-1300.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-tidewright-1300.webp (Template media asset)
- `work-tidewright-700.avif` (image/avif) — https://www.openlanding.page/templates/allhands/work-tidewright-700.avif (Template media asset)
- `work-tidewright-700.webp` (image/webp) — https://www.openlanding.page/templates/allhands/work-tidewright-700.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **The staff photo** (`section-1`, mode: `native-whtml`): "Meet the team." across the full width, six men standing in front of it. Hovering one makes him hop and shows his department. A header card reads "Sam Avila, Staff: 6".
2. **One guy** (`section-2`, mode: `native-whtml`): They shuffle in, the count drops to 1, "It's one guy." rises either side of him, and the arms swing out with their department names.
3. **Work** (`section-3`, mode: `native-whtml`): On lilac, two hands hold up a board with a product screenshot; each new board lands in front of the last. Beside it: the project, one line, and a credit list where every name is Sam. Then four smaller projects.
4. **Org chart** (`section-4`, mode: `native-whtml`): "Everyone reports to Sam." Lines draw down to six portraits, all him. Point at or press one for its tools.
5. **Record** (`section-5`, mode: `native-whtml`): "Seven jobs. Same guy." Seven rows of dates, titles and employers. The man at the side changes tools to match the row you point at. One line of schooling and a button to ask for the full record.
6. **Contact** (`section-6`, mode: `native-whtml`): Six hands reach in from the edges for a handshake around "Hire one. Get six." and the email address, with the current time where Sam lives.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **All Hands Scoped Styles** (`allhands-styles-1`, placement: `head`, 22512 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **All Hands Interactive Runtime Bridge** (`allhands-runtime-1`, placement: `footer`, 346 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
