# Webflow MCP Import Prompt: VECTOR/90 (vector)

Import the **VECTOR/90** (Developer Tools) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/vector
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/vector-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/vector

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "vector" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "vector", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/vector-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`VECTOR/90 Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Vector Black` | `--color-vector-black` | `#030706` | `static_value` |
| `Color / Vector Deep` | `--color-vector-deep` | `#071713` | `static_value` |
| `Color / Vector Cyan` | `--color-vector-cyan` | `#51F6D3` | `static_value` |
| `Color / Vector Green` | `--color-vector-green` | `#B8FF57` | `static_value` |
| `Color / Vector Mute` | `--color-vector-mute` | `#51F6D3` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#123B38` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Vector Mono` | `--font-vector-mono` | `ui-monospace` | Fallback: `SFMono-Regular, Menlo, Consolas, monospace` |
| `Font / Vector Display` | `--font-vector-display` | `Arial` | Fallback: `Helvetica, sans-serif` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Vector Gutter` | `--vector-gutter` | `clamp(20px, 5vw, 84px)` | `custom_value` |
| `Size / Vector Topbar` | `--vector-topbar` | `72px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `VECTOR/90` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `vector.webp` (image/webp) — https://www.openlanding.page/gallery/vector.webp (Gallery preview capture)
- `vector-preview.svg` (image/svg+xml) — https://www.openlanding.page/templates/vector/vector-preview.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Hero (`section.vector-hero`, `<main id="top">`)** (`section-1`, mode: `native-whtml`): — `min-height: 138svh` two-column grid (`minmax(0, 1fr) 240px`): left `.vector-hero-copy` with `"Runtime intelligence / Build 0.9.4"`, uppercase `<h1>` `"Make the invisible stack visible."` (`visible.` in `#B8FF57`), lead copy, `"Initialize view ↘"` (`.vector-button-primary` to `#system`), and `"All systems nominal"` live dot; right `.vector-readout` (`data-vector-depth="-0.05"`) displaying `FIELD READOUT` `06.42` (`latency / ms`) and `PACKETS OBSERVED` `18,432` (`last 60 seconds`); plus bottom-left `.vector-coordinates` (`X 003.14 / Y 090.00 / Z 001.20`) and bottom-right `"SCROLL TO MOVE THROUGH THE MODEL ↓"`.
2. **System (`section#system.vector-section-terminal`)** (`section-2`, mode: `native-whtml`): — `01 — System` split grid (`minmax(0, .75fr) minmax(0, 1.25fr)`) on `#030706` (`rgba(3,7,6,.84)`): heading `"Every service leaves a shape."` and trace description paired with `.vector-terminal` (`box-shadow: 9px 9px 0 rgba(184,255,87,.18)`) titled `vector://runtime/trace` showing `$ vector trace --service api-gateway` (`edge-router 12ms`, `auth-service 08ms`, `[warn] cache-layer 61ms`, `billing-worker 14ms`, `path resolved / 04 hops`, `anomaly isolated / cache-layer`) with `::first-line` highlighted in `#B8FF57`.
3. **Runtime (`section#runtime.vector-section-runtime`)** (`section-3`, mode: `native-whtml`): — `02 — Runtime` band on `#071713` (`rgba(7,23,19,.9)`) pairing an oversized `02` `.vector-big-index` + `"MODEL THE MOTION"` aside with `"Observe the system while it is still moving."` and a 1px-ruled 3-column `.vector-runtime-list` (`01 Map / every dependency`, `02 Replay / every incident`, `03 Resolve / before impact`).
4. **Signal (`section#signal.vector-section-signal`)** (`section-4`, mode: `native-whtml`): — `03 — Signal` split band (`minmax(0, 1fr) minmax(250px, .8fr)`) featuring `"The signal is in the edges."`, `"Read the protocol ↗"` button to `#contact`, and a 3-column `.vector-signal-stats` strip (`99.98%` `requests resolved`, `04×` `faster incident review`, `00°` `blind spots`).
5. **Access & Footer (`section#contact.vector-contact`)** (`section-5`, mode: `native-whtml`): — `04 — Access` closing band (`min-height: 80svh`, `#071713`) with `"Enter the system."`, `"hello@vector90.dev ↗"` mailto CTA, `.vector-contact-panel` (`VECTOR/90` / `READY` / `private beta / 2026` + 7-segment `.vector-progress` bar with 4th cyan cell `#51F6D3`), and `.vector-footer` (`© 1996—2026 VECTOR SYSTEMS`, `BUILD 0.9.4 / ALL SIGNALS CLEAR`, `"Back to top ↑"`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **VECTOR/90 Scoped Styles** (`vector-styles-1`, placement: `head`, 12514 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **VECTOR/90 Interactive Runtime Bridge** (`vector-runtime-1`, placement: `footer`, 346 / 45000 chars): Loads three in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
