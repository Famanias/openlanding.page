# Webflow MCP Import Prompt: Löyly & Alder (lylyalder)

Import the **Löyly & Alder** (Sauna & Wellness) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/lylyalder
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/lylyalder-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/lylyalder

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "lylyalder" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "lylyalder", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/lylyalder-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Löyly & Alder Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#121110` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#1C1A18` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#F4EFE8` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#E6ECF0` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#F6F2EB` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#171615` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#85807A` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#D45B2A` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#2B7A8C` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#C88A52` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `Löyly & Alder` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `lylyalder.webp` (image/webp) — https://www.openlanding.page/gallery/lylyalder.webp (Gallery preview capture)
- `hero-sauna-dusk.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/hero-sauna-dusk.jpg (Template media asset)
- `material-macro.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/material-macro.jpg (Template media asset)
- `model-kuru.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/model-kuru.jpg (Template media asset)
- `model-savu.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/model-savu.jpg (Template media asset)
- `model-sisu.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/model-sisu.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/lylyalder/preview-1600.webp (Template media asset)
- `stove-olivine-steam.jpg` (image/jpeg) — https://www.openlanding.page/templates/lylyalder/stove-olivine-steam.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Hero (`Header.tsx`, `Logo.tsx`, `HeroSection.tsx`, `MagneticButton.tsx`)** (`section-1`, mode: `native-whtml`): Minimal sticky header with custom `Logo` and full-bleed architectural sauna hero paired with scroll-linked thermal atmosphere (`hooks/use-thermal-scroll.ts`).
2. **Thermal Lab (`ThermalLabSection.tsx`, `CountUpMetric.tsx`)** (`section-2`, mode: `native-whtml`): Interactive contrast-therapy study exploring sauna heat (`90 °C`), cold plunge (`4 °C`), and recovery cycles with animated numeric readouts.
3. **Cabin Series & Material Tour (`CabinSeriesSection.tsx`, `MaterialTourSection.tsx`, `SiteImage.tsx`)** (`section-3`, mode: `native-whtml`): Curated architectural sauna models (panoramic glass, barrel, and courtyard suites) paired with tactile material studies of Nordic thermowood, olivine diabase stones, and cedar joinery.
4. **Interactive Suite Configurator & Drawers (`ConfiguratorSection.tsx`, `Drawers.tsx`, `lib/thermal-config.ts`)** (`section-4`, mode: `native-whtml`): Pure, unit-tested configurator (`thermal-config.ts`) for selecting cabin size, stove type, glazing, and cold-plunge pairing with live pricing, footprint specs, and slide-over inquiry/spec drawers.
5. **Installations & Footer (`InstallationsSection.tsx`, `CodedFooter.tsx`)** (`section-5`, mode: `native-whtml`): Lakeside and Nordic architectural installations above a clean colophon footer.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Löyly & Alder Interactive Runtime Bridge** (`lylyalder-runtime-1`, placement: `footer`, 277 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
