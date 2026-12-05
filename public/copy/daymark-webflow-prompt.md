# Webflow MCP Import Prompt: DAYMARK (daymark)

Import the **DAYMARK** (Residential solar) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/daymark
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/daymark-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/daymark.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "daymark" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "daymark", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/daymark-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`DAYMARK Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--paper` | `#F0E8D9` | `static_value` |
| `Color / Ink` | `--ink` | `#252821` | `static_value` |
| `Color / Copper` | `--copper` | `#C46D48` | `static_value` |
| `Color / Blue` | `--blue` | `#2C4EEA` | `static_value` |
| `Color / Sun` | `--sun` | `#F6D873` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `DAYMARK` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `daymark.webp` (image/webp) — https://www.openlanding.page/gallery/daymark.webp (Gallery preview capture)
- `01-home-hero.webp` (image/webp) — https://www.openlanding.page/assets/daymark/01-home-hero.webp (Template media asset)
- `02-roof-aerial.webp` (image/webp) — https://www.openlanding.page/assets/daymark/02-roof-aerial.webp (Template media asset)
- `03-solar-detail.webp` (image/webp) — https://www.openlanding.page/assets/daymark/03-solar-detail.webp (Template media asset)
- `04-site-visit.webp` (image/webp) — https://www.openlanding.page/assets/daymark/04-site-visit.webp (Template media asset)
- `05-evening-house.webp` (image/webp) — https://www.openlanding.page/assets/daymark/05-evening-house.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Top Navigation & Diagonal Split Hero (`DaymarkPage.tsx`)** (`section-1`, mode: `native-whtml`): — Section `#top` (`height: calc(100svh - 68px)`, `min-height: 650px`) pairing left `.dm-hero-copy` (`"SOLAR, CONSIDERED / 01—04"`, `"A brighter way to power home."`, `"Explore your roof ↗"` blue CTA to `#study`, `"See the approach ↗"` text link to `#approach`) with `.dm-hero-image` (`clip-path: polygon(18% 0, 100% 0, 100% 100%, 0 100%)` over `/assets/daymark/01-home-hero.webp`) overlaid with `<Track minutes={600} />` and bottom footer strip (`RESIDENTIAL SOLAR DESIGN` / `FOLLOW THE LIGHT ↓`).
2. **Sticky Daylight & Sun-Path Study (`SunPathStudy`)** (`section-2`, mode: `native-whtml`): — `180vh` section `#study` housing a `100vh` sticky `.dm-study-inner` frame labeled `"01 / THE SUN STUDY"` · `"ILLUSTRATIVE · NOT A SOLAR ASSESSMENT"`: left copy (`"A DAY, IN LIGHT"`, `"Every roof has a rhythm."`) with `"Daily path"` / `"Seasonal variation"` tabs and 4 season buttons (`Spring`, `Summer`, `Autumn`, `Winter`); right `.dm-study-visual` over `01-home-hero.webp` combining dynamic warm copper overlay (`.dm-warm`), dynamic SVG shadow polygon (`.dm-shadow`), `<Track />` quadratic Bezier arc + sun dot + halo, and 3 clickable circular roof zone pins (`01` Main roof at `63%, 40%`, `02` West wing at `40%, 50%`, `03` East edge at `81%, 43%`); and bottom `.dm-instrument` control bar showing daypart (`MORNING LIGHT` / `MIDDAY` / `LATE AFTERNOON`), `HH:MM` readout, `−`/`+` 15-minute step buttons, `<input type="range" min="360" max="1080" step="15" aria-label="Time of day" />`, and `aria-live="polite"` zone note.
3. **Ruled Architectural Approach (`#approach`)** (`section-3`, mode: `native-whtml`): — `"02 / THE APPROACH"` · `"FROM FIRST LIGHT TO A THOUGHTFUL PLAN"`, `"A little more considered. Every step of the way."`, followed by 3 horizontal ruled `.dm-strip` rows (`01 / Survey` + `02-roof-aerial.webp`, `02 / Shape` + `03-solar-detail.webp`, `03 / Review` + `04-site-visit.webp`).
4. **Qualitative Project Factors (`ProjectFactors`)** (`section-4`, mode: `native-whtml`): — Dark `--ink` section `#factors` (`"03 / A STARTING POINT"`, `"Consider the whole picture."`) with 3 native `<select>` controls (`01 / Roof orientation`: `South-facing` / `East or west-facing` / `Not sure yet`; `02 / Surrounding shade`: `Little shade` / `Some shade` / `Significant shade` / `Not sure yet`; `03 / Your priorities`: `Everyday living` / `Future flexibility` / `Understanding options`) updating the `aria-live="polite"` `"YOUR ILLUSTRATIVE BRIEF"` readout.
5. **In the Field Editorial Band (`.dm-field`)** (`section-5`, mode: `native-whtml`): — Two-column spread pairing `/assets/daymark/04-site-visit.webp` (`680px` desktop height) with `"IN THE FIELD / DAYMARK JOURNAL"`, `"Good ideas start on the ground."`, and `"Meet us at the beginning ↗"` link to `#consultation`.
6. **Consultation Invitation & Native Dialog (`Consultation`)** (`section-6`, mode: `native-whtml`): — Copper section `#consultation` (`"04 / THE NEXT CHAPTER"`, `"Let’s find your place in the sun."`, `"Start a conversation ↗"`, `"Fictional service · inquiry demonstration"`) opening a native `<dialog className="dm-dialog">` (backdrop click & `Escape` dismissible) containing `Name`, `Email`, and `What are you imagining?` fields and a `"Preview inquiry ↗"` button that swaps locally to `"DEMONSTRATION COMPLETE"` / `"Thank you for imagining with us."` stating `"Your inquiry was not sent. This is a local demonstration with no backend."`.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **DAYMARK Scoped Styles** (`daymark-styles-1`, placement: `head`, 10704 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
