# Webflow MCP Import Prompt: TRACE (trace)

Import the **TRACE** (Urban Systems) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/trace
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/trace-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/trace

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "trace" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "trace", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/trace-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`TRACE Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Trace Ink` | `--color-trace-ink` | `#081115` | `static_value` |
| `Color / Trace Paper` | `--color-trace-paper` | `#e7ece7` | `static_value` |
| `Color / Trace Accent` | `--color-trace-accent` | `#c9f458` | `static_value` |
| `Color / Trace Muted` | `--color-trace-muted` | `#849694` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Trace Display` | `--font-trace-display` | `Space Grotesk` | Google Font: `Space Grotesk` |
| `Font / Trace Mono` | `--font-trace-mono` | `DM Mono` | Google Font: `DM Mono` |
| `Font / DM Mono` | `--font-trace-mono-source` | `DM Mono` | Google Font: `DM Mono` |
| `Font / Space Grotesk` | `--font-trace-sans` | `Space Grotesk` | Google Font: `Space Grotesk` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Trace Gutter` | `--trace-gutter` | `clamp(20px, 5vw, 84px)` | `custom_value` |
| `Size / Trace Topbar` | `--trace-topbar` | `76px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `TRACE` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `trace.webp` (image/webp) — https://www.openlanding.page/gallery/trace.webp (Gallery preview capture)
- `trace-preview.svg` (image/svg+xml) — https://www.openlanding.page/templates/trace/trace-preview.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Hero (`section.trace-hero`, `<main id="top">`)** (`section-1`, mode: `native-whtml`): — `min-height: 138svh` grid (`minmax(0, 1.1fr) minmax(230px, .9fr)`): `"Spatial intelligence / Issue 01"` kicker (`data-trace-depth="-0.02"`), `.trace-hero-copy` (`data-trace-depth="-0.06"`) with `"/ 00 — orientation"`, `<h1>` `"Read what the city is becoming."` (`becoming.` in `#C9F458`), lead copy, `"Enter the field ↓"` solid `#C9F458` CTA to `#signal`, right `.trace-hero-note` (`"Scroll to change the lens"`, `data-trace-depth="-0.12"`), bottom-left coordinates `"35°41′22″N / 139°41′30″E"` (`data-trace-depth="-0.15"`), and vertical right stamp `"SIGNAL / SHAPE / SYSTEM"` (`data-trace-depth="-0.03"`).
2. **Signal (`section#signal.trace-section-dark`)** (`section-2`, mode: `native-whtml`): — `01 — Signal` dark band (`rgba(8,17,21,.9)`): left `"The invisible becomes legible."` (`legible.` in `#C9F458`) paired with right `.trace-section-body` showing `4.8m` `.trace-large-number`, body copy on movement/heat/dwell/drift, and a 3-column `.trace-readout` (`OBSERVED 12,406`, `RESOLVED 08.3%`, `LATENCY 00:42`), anchored by an oversized slash `.trace-band` (`data-trace-depth="-0.08"`).
3. **Shape (`section#shape.trace-section-paper`)** (`section-3`, mode: `native-whtml`): — `02 — Shape` high-contrast `#E7ECE7` paper chapter pairing sticky left `.trace-shape-heading` (`"A map is a choice about attention."`, `attention.` in `#849694`) with a ruled `.trace-method-list` of three rows (`01 Find the pulse`, `02 Model the friction`, `03 Make the next move`) and rotated background `.trace-contour` labels (`CONTOUR / 240`, `180`, `120` at `data-trace-depth="-0.18"`).
4. **System (`section#system.trace-section-system`)** (`section-4`, mode: `native-whtml`): — `03 — System` dark band (`min-height: 122svh`) pairing `"The future is a field."` + `"See the field guide ↗"` outline button (`#contact`) with `.trace-system-stats` (`01 Observe / Signals, joined`, `02 Simulate / Moves, before they land`, `03 Align / People, in sequence`) and vertical `"TRACE / FIELD 01"` `.trace-system-stamp` (`data-trace-depth="-0.22"`).
5. **Contact & Footer (`section#contact.trace-section-cta`)** (`section-5`, mode: `native-whtml`): — `04 — Contact` full-signal `#C9F458` closing chapter (`min-height: 86svh`, `#081115` ink): `"Make the next move visible."` (underlined `visible.`), `"Bring us the messy version. We’ll bring a clearer field of view."`, solid ink `"hello@trace.field ↗"` mailto button, and `.trace-footer` (`© 2026 TRACE FIELDWORKS`, `Tokyo / Rotterdam / Everywhere`, `"Back to top ↑"`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **TRACE Scoped Styles** (`trace-styles-1`, placement: `head`, 13303 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **TRACE Interactive Runtime Bridge** (`trace-runtime-1`, placement: `footer`, 342 / 45000 chars): Loads three in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
