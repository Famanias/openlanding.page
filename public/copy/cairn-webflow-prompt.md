# Webflow MCP Import Prompt: cairn (cairn)

Import the **cairn** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/cairn
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/cairn-webflow.json

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "cairn" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "cairn", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/cairn-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`cairn Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#111827` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#1D5BBF` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#132D54` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `Newsreader` | Google Font: `Newsreader` |
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / Newsreader` | `--font-newsreader` | `Newsreader` | Google Font: `Newsreader` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `cairn` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `cairn.webp` (image/webp) — https://www.openlanding.page/gallery/cairn.webp (Gallery preview capture)
- `basecamp-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/basecamp-1600.avif (Template media asset)
- `basecamp-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/basecamp-1600.webp (Template media asset)
- `basecamp-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/basecamp-800.avif (Template media asset)
- `basecamp-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/basecamp-800.webp (Template media asset)
- `deployment-hydro-spillway.jpg` (image/jpeg) — https://www.openlanding.page/templates/cairn/deployment-hydro-spillway.jpg (Template media asset)
- `deployment-substation-ridge.jpg` (image/jpeg) — https://www.openlanding.page/templates/cairn/deployment-substation-ridge.jpg (Template media asset)
- `fabric-down-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/fabric-down-1600.avif (Template media asset)
- `fabric-down-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/fabric-down-1600.webp (Template media asset)
- `fabric-down-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/fabric-down-800.avif (Template media asset)
- `fabric-down-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/fabric-down-800.webp (Template media asset)
- `fabric-shell-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/fabric-shell-1600.avif (Template media asset)
- `fabric-shell-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/fabric-shell-1600.webp (Template media asset)
- `fabric-shell-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/fabric-shell-800.avif (Template media asset)
- `fabric-shell-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/fabric-shell-800.webp (Template media asset)
- `hero-coastal-ridge.jpg` (image/jpeg) — https://www.openlanding.page/templates/cairn/hero-coastal-ridge.jpg (Template media asset)
- `hero-k2-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/hero-k2-1600.avif (Template media asset)
- `hero-k2-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/hero-k2-1600.webp (Template media asset)
- `hero-k2-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/hero-k2-800.avif (Template media asset)
- `hero-k2-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/hero-k2-800.webp (Template media asset)
- `lookbook-1-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-1-1600.avif (Template media asset)
- `lookbook-1-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-1-1600.webp (Template media asset)
- `lookbook-1-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-1-800.avif (Template media asset)
- `lookbook-1-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-1-800.webp (Template media asset)
- `lookbook-2-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-2-1600.avif (Template media asset)
- `lookbook-2-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-2-1600.webp (Template media asset)
- `lookbook-2-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-2-800.avif (Template media asset)
- `lookbook-2-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-2-800.webp (Template media asset)
- `lookbook-3-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-3-1600.avif (Template media asset)
- `lookbook-3-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-3-1600.webp (Template media asset)
- `lookbook-3-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-3-800.avif (Template media asset)
- `lookbook-3-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-3-800.webp (Template media asset)
- `lookbook-4-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-4-1600.avif (Template media asset)
- `lookbook-4-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-4-1600.webp (Template media asset)
- `lookbook-4-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/lookbook-4-800.avif (Template media asset)
- `lookbook-4-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/lookbook-4-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/preview-1600.webp (Template media asset)
- `product-base-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-base-1600.avif (Template media asset)
- `product-base-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-base-1600.webp (Template media asset)
- `product-base-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-base-800.avif (Template media asset)
- `product-base-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-base-800.webp (Template media asset)
- `product-down-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-down-1600.avif (Template media asset)
- `product-down-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-down-1600.webp (Template media asset)
- `product-down-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-down-800.avif (Template media asset)
- `product-down-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-down-800.webp (Template media asset)
- `product-hands-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-hands-1600.avif (Template media asset)
- `product-hands-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-hands-1600.webp (Template media asset)
- `product-hands-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-hands-800.avif (Template media asset)
- `product-hands-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-hands-800.webp (Template media asset)
- `product-mid-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-mid-1600.avif (Template media asset)
- `product-mid-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-mid-1600.webp (Template media asset)
- `product-mid-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-mid-800.avif (Template media asset)
- `product-mid-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-mid-800.webp (Template media asset)
- `product-shell-black-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-black-1600.avif (Template media asset)
- `product-shell-black-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-black-1600.webp (Template media asset)
- `product-shell-black-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-black-800.avif (Template media asset)
- `product-shell-black-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-black-800.webp (Template media asset)
- `product-shell-navy-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-navy-1600.avif (Template media asset)
- `product-shell-navy-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-navy-1600.webp (Template media asset)
- `product-shell-navy-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-navy-800.avif (Template media asset)
- `product-shell-navy-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-navy-800.webp (Template media asset)
- `product-shell-white-1600.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-white-1600.avif (Template media asset)
- `product-shell-white-1600.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-white-1600.webp (Template media asset)
- `product-shell-white-800.avif` (image/avif) — https://www.openlanding.page/templates/cairn/product-shell-white-800.avif (Template media asset)
- `product-shell-white-800.webp` (image/webp) — https://www.openlanding.page/templates/cairn/product-shell-white-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Main Landing Page** (`section-1`, mode: `native-whtml`): Autonomous legged and wheeled inspection fleets patrolling energy substations, hydroelectric dams, and remote coastal corridors.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **cairn Scoped Styles** (`cairn-styles-1`, placement: `head`, 258 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **cairn Interactive Runtime Bridge** (`cairn-runtime-1`, placement: `footer`, 269 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
