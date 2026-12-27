# Webflow MCP Import Prompt: Clearwater Plumbing (clearwater)

Import the **Clearwater Plumbing** (Local Plumbing & Home Services) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/clearwater
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/clearwater-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/clearwater

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "clearwater" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "clearwater", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/clearwater-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Clearwater Plumbing Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Navy` | `--navy` | `#092c3a` | `static_value` |
| `Color / Deep` | `--deep` | `#071d29` | `static_value` |
| `Color / Blue` | `--blue` | `#187da2` | `static_value` |
| `Color / Sky` | `--sky` | `#bce7ee` | `static_value` |
| `Color / Cream` | `--cream` | `#f7f8f4` | `static_value` |
| `Color / Ink` | `--ink` | `#183540` | `static_value` |
| `Color / Muted` | `--muted` | `#64777c` | `static_value` |
| `Color / Orange` | `--orange` | `#ffb763` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / DM Sans` | `--font-cw-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / Manrope` | `--font-cw-display` | `Manrope` | Google Font: `Manrope` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Radius` | `--radius` | `22px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Clearwater Plumbing` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `clearwater.webp` (image/webp) — https://www.openlanding.page/gallery/clearwater.webp (Gallery preview capture)
- `cta-bg.webp` (image/webp) — https://www.openlanding.page/templates/clearwater/cta-bg.webp (Template media asset)
- `hero-bg.webp` (image/webp) — https://www.openlanding.page/templates/clearwater/hero-bg.webp (Template media asset)
- `intro-visual.webp` (image/webp) — https://www.openlanding.page/templates/clearwater/intro-visual.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/clearwater/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header** (`section-1`, mode: `native-whtml`): Transparent overlay navigation with rotated aqua wave mark (`≈`), section anchors (`About`, `Services`, `Reviews`, `Contact`), rounded white booking CTA, and responsive mobile drawer toggle.
2. **Hero** (`section-2`, mode: `native-whtml`): Full-viewport photographic hero with dark navy gradient scrim, oversized display headline (`Good people. Great plumbing.`), primary amber CTA opening the booking modal, service jump link, and trust metrics (`24/7`, `5.0 ★`).
3. **About / Intro** (`section-3`, mode: `native-whtml`): Two-column overview with key stats (`10+`, `1,000+`, `100%`) and rounded technician photo with floating callout card.
4. **Services** (`section-4`, mode: `native-whtml`): 6-card grid (`Leak detection & repair`, `Drain cleaning`, `Water heaters`, `Fixture installation`, `Pipe replacement`, `Emergency plumbing`) with inline SVG icons and direct booking triggers.
5. **The Clearwater Difference** (`section-5`, mode: `native-whtml`): Dark navy two-column section with four numbered pillars (`01`–`04`).
6. **Reviews & Closing CTA** (`section-6`, mode: `native-whtml`): Three 5-star testimonial cards, full-bleed photographic CTA banner, and three-column midnight footer.
7. **Accessible Booking Modal** (`section-7`, mode: `native-whtml`): Focus-trapped dialog with Escape/backdrop dismissal, service selector, date picker (`min` set to today), and demo-only confirmation state without network calls.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Clearwater Plumbing Scoped Styles** (`clearwater-styles-1`, placement: `head`, 12913 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
