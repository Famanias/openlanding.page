# Webflow MCP Import Prompt: Course & Grade (coursegrade)

Import the **Course & Grade** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/coursegrade
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/coursegrade-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/coursegrade.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "coursegrade" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "coursegrade", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/coursegrade-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Course & Grade Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Limestone` | `--color-limestone` | `#F5F3EE` | `static_value` |
| `Color / Gravel` | `--color-gravel` | `#E6E4DC` | `static_value` |
| `Color / Basalt` | `--color-basalt` | `#131714` | `static_value` |
| `Color / Loam` | `--color-loam` | `#1E2420` | `static_value` |
| `Color / Lichen` | `--color-lichen` | `#626961` | `static_value` |
| `Color / Terracotta` | `--color-terracotta` | `#B8532A` | `static_value` |
| `Color / Moss` | `--color-moss` | `#2B6E4F` | `static_value` |
| `Color / Frost` | `--color-frost` | `#3B6E8C` | `static_value` |
| `Color / Bg Limestone` | `--bg-limestone` | `#F5F3EE` | `static_value` |
| `Color / Bg Gravel` | `--bg-gravel` | `#E6E4DC` | `static_value` |
| `Color / Bg Basalt` | `--bg-basalt` | `#131714` | `static_value` |
| `Color / Bg Loam` | `--bg-loam` | `#1E2420` | `static_value` |
| `Color / Ink Basalt` | `--ink-basalt` | `#131714` | `static_value` |
| `Color / Ink Limestone` | `--ink-limestone` | `#F5F3EE` | `static_value` |
| `Color / Muted Lichen` | `--muted-lichen` | `#626961` | `static_value` |
| `Color / Accent Terracotta` | `--accent-terracotta` | `#B8532A` | `static_value` |
| `Color / Accent Moss` | `--accent-moss` | `#2B6E4F` | `static_value` |
| `Color / Accent Frost` | `--accent-frost` | `#3B6E8C` | `static_value` |
| `Color / Rule Hairline Light` | `--rule-hairline-light` | `rgba(19, 23, 20, 0.14)` | `static_value` |
| `Color / Rule Hairline Dark` | `--rule-hairline-dark` | `rgba(245, 243, 238, 0.14)` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#9A411E` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `var(--font-serif)` | Fallback: `Source Serif 4, Georgia, serif` |
| `Font / Sans` | `--font-sans` | `var(--font-sans)` | Fallback: `Inter Tight, system-ui, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-mono)` | Fallback: `Geist Mono, ui-monospace, monospace` |
| `Font / Source Serif 4` | `--font-source-serif-4` | `Source Serif 4` | Google Font: `Source Serif 4` |
| `Font / Inter Tight` | `--font-inter-tight` | `Inter Tight` | Google Font: `Inter Tight` |
| `Font / Geist Mono` | `--font-geist-mono` | `Geist Mono` | Google Font: `Geist Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Course & Grade` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `coursegrade.webp` (image/webp) — https://www.openlanding.page/gallery/coursegrade.webp (Gallery preview capture)
- `hero-bluestone-terrace.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/hero-bluestone-terrace.jpg (Template media asset)
- `macro-laser-grade.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/macro-laser-grade.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/coursegrade/preview-1600.webp (Template media asset)
- `service-bluestone-patio.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/service-bluestone-patio.jpg (Template media asset)
- `service-french-drain.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/service-french-drain.jpg (Template media asset)
- `service-retaining-wall.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/service-retaining-wall.jpg (Template media asset)
- `subgrade-stone-base.jpg` (image/jpeg) — https://www.openlanding.page/templates/coursegrade/subgrade-stone-base.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Main Landing Page** (`section-1`, mode: `native-whtml`): Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Course & Grade Scoped Styles** (`coursegrade-styles-1`, placement: `head`, 12972 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Course & Grade Interactive Runtime Bridge** (`coursegrade-runtime-1`, placement: `footer`, 278 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
