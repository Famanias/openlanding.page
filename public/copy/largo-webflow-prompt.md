# Webflow MCP Import Prompt: Largo (largo)

Import the **Largo** (Piano Moving & Specialist Removals) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/largo
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/largo-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/largo

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "largo" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "largo", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/largo-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Largo Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Ink` | `--color-ink` | `#1b1012` | `static_value` |
| `Color / Ivory` | `--color-ivory` | `#f6efe4` | `static_value` |
| `Color / Red` | `--color-red` | `#c4271c` | `static_value` |
| `Color / Oxblood` | `--color-oxblood` | `#7d150f` | `static_value` |
| `Color / Stucco` | `--color-stucco` | `#de9a97` | `static_value` |
| `Color / Lacquer` | `--color-lacquer` | `#0d0a0b` | `static_value` |
| `Color / Brass` | `--color-brass` | `#c9a25b` | `static_value` |
| `Color / Dusk` | `--color-dusk` | `#3a3445` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#E9DFCF` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#E2D6C3` | `static_value` |
| `Color / Palette 11` | `--color-palette-11` | `#CDBFA9` | `static_value` |
| `Color / Palette 12` | `--color-palette-12` | `#2C2627` | `static_value` |
| `Color / Palette 13` | `--color-palette-13` | `#000000` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `Roboto Serif` | Google Font: `Roboto Serif` |
| `Font / Roboto Serif` | `--font-lg-serif` | `Roboto Serif` | Google Font: `Roboto Serif` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Ivory` | `--ivory` | `active {
  box-shadow: 0 1px 0 var(--color-ink)` | `custom_value` |
| `Size / Fw` | `--fw` | `max(100vw, 74svh)` | `custom_value` |
| `Size / Pw` | `--pw` | `min(52vw, 78svh)` | `custom_value` |
| `Size / Below` | `--below` | `100svh` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Largo` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `largo.webp` (image/webp) — https://www.openlanding.page/gallery/largo.webp (Gallery preview capture)
- `above-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/above-1100.avif (Template media asset)
- `above-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/above-1100.webp (Template media asset)
- `above-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/above-wide-1500.avif (Template media asset)
- `above-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/above-wide-1500.webp (Template media asset)
- `above-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/above-wide-800.avif (Template media asset)
- `above-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/above-wide-800.webp (Template media asset)
- `blanket-1000.avif` (image/avif) — https://www.openlanding.page/templates/largo/blanket-1000.avif (Template media asset)
- `blanket-1000.webp` (image/webp) — https://www.openlanding.page/templates/largo/blanket-1000.webp (Template media asset)
- `blanket-1800.avif` (image/avif) — https://www.openlanding.page/templates/largo/blanket-1800.avif (Template media asset)
- `blanket-1800.webp` (image/webp) — https://www.openlanding.page/templates/largo/blanket-1800.webp (Template media asset)
- `blanket-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/blanket-tall-1100.avif (Template media asset)
- `blanket-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/blanket-tall-1100.webp (Template media asset)
- `caster-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/caster-1100.avif (Template media asset)
- `caster-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/caster-1100.webp (Template media asset)
- `caster-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/caster-wide-1500.avif (Template media asset)
- `caster-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/caster-wide-1500.webp (Template media asset)
- `caster-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/caster-wide-800.avif (Template media asset)
- `caster-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/caster-wide-800.webp (Template media asset)
- `crew-450.avif` (image/avif) — https://www.openlanding.page/templates/largo/crew-450.avif (Template media asset)
- `crew-450.webp` (image/webp) — https://www.openlanding.page/templates/largo/crew-450.webp (Template media asset)
- `crew-900.avif` (image/avif) — https://www.openlanding.page/templates/largo/crew-900.avif (Template media asset)
- `crew-900.webp` (image/webp) — https://www.openlanding.page/templates/largo/crew-900.webp (Template media asset)
- `dusk-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/dusk-tall-1100.avif (Template media asset)
- `dusk-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/dusk-tall-1100.webp (Template media asset)
- `dusk-wide-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/dusk-wide-1400.avif (Template media asset)
- `dusk-wide-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/dusk-wide-1400.webp (Template media asset)
- `dusk-wide-2400.avif` (image/avif) — https://www.openlanding.page/templates/largo/dusk-wide-2400.avif (Template media asset)
- `dusk-wide-2400.webp` (image/webp) — https://www.openlanding.page/templates/largo/dusk-wide-2400.webp (Template media asset)
- `facade-0-1200.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-0-1200.avif (Template media asset)
- `facade-0-1200.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-0-1200.webp (Template media asset)
- `facade-0-2048.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-0-2048.avif (Template media asset)
- `facade-0-2048.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-0-2048.webp (Template media asset)
- `facade-1-1200.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-1-1200.avif (Template media asset)
- `facade-1-1200.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-1-1200.webp (Template media asset)
- `facade-1-2048.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-1-2048.avif (Template media asset)
- `facade-1-2048.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-1-2048.webp (Template media asset)
- `facade-2-1200.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-2-1200.avif (Template media asset)
- `facade-2-1200.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-2-1200.webp (Template media asset)
- `facade-2-2048.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-2-2048.avif (Template media asset)
- `facade-2-2048.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-2-2048.webp (Template media asset)
- `facade-3-1200.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-3-1200.avif (Template media asset)
- `facade-3-1200.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-3-1200.webp (Template media asset)
- `facade-3-2048.avif` (image/avif) — https://www.openlanding.page/templates/largo/facade-3-2048.avif (Template media asset)
- `facade-3-2048.webp` (image/webp) — https://www.openlanding.page/templates/largo/facade-3-2048.webp (Template media asset)
- `grand-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-1400.avif (Template media asset)
- `grand-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-1400.webp (Template media asset)
- `grand-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-700.avif (Template media asset)
- `grand-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-700.webp (Template media asset)
- `grand-bare-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-bare-1400.avif (Template media asset)
- `grand-bare-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-bare-1400.webp (Template media asset)
- `grand-bare-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-bare-700.avif (Template media asset)
- `grand-bare-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-bare-700.webp (Template media asset)
- `grand-shadow-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-shadow-700.avif (Template media asset)
- `grand-shadow-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-shadow-700.webp (Template media asset)
- `grand-slings-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-slings-1400.avif (Template media asset)
- `grand-slings-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-slings-1400.webp (Template media asset)
- `grand-slings-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/grand-slings-700.avif (Template media asset)
- `grand-slings-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/grand-slings-700.webp (Template media asset)
- `harp-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/harp-1400.avif (Template media asset)
- `harp-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/harp-1400.webp (Template media asset)
- `harp-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/harp-700.avif (Template media asset)
- `harp-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/harp-700.webp (Template media asset)
- `harpsichord-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/harpsichord-1400.avif (Template media asset)
- `harpsichord-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/harpsichord-1400.webp (Template media asset)
- `harpsichord-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/harpsichord-700.avif (Template media asset)
- `harpsichord-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/harpsichord-700.webp (Template media asset)
- `lunch-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/lunch-1100.avif (Template media asset)
- `lunch-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/lunch-1100.webp (Template media asset)
- `lunch-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/lunch-wide-1500.avif (Template media asset)
- `lunch-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/lunch-wide-1500.webp (Template media asset)
- `lunch-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/lunch-wide-800.avif (Template media asset)
- `lunch-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/lunch-wide-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/largo/preview-1600.webp (Template media asset)
- `room-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/room-tall-1100.avif (Template media asset)
- `room-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/room-tall-1100.webp (Template media asset)
- `room-wide-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/room-wide-1400.avif (Template media asset)
- `room-wide-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/room-wide-1400.webp (Template media asset)
- `room-wide-2400.avif` (image/avif) — https://www.openlanding.page/templates/largo/room-wide-2400.avif (Template media asset)
- `room-wide-2400.webp` (image/webp) — https://www.openlanding.page/templates/largo/room-wide-2400.webp (Template media asset)
- `stairs-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/stairs-1100.avif (Template media asset)
- `stairs-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/stairs-1100.webp (Template media asset)
- `stairs-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/stairs-wide-1500.avif (Template media asset)
- `stairs-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/stairs-wide-1500.webp (Template media asset)
- `stairs-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/stairs-wide-800.avif (Template media asset)
- `stairs-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/stairs-wide-800.webp (Template media asset)
- `strap-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/strap-1100.avif (Template media asset)
- `strap-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/strap-1100.webp (Template media asset)
- `strap-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/strap-wide-1500.avif (Template media asset)
- `strap-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/strap-wide-1500.webp (Template media asset)
- `strap-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/strap-wide-800.avif (Template media asset)
- `strap-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/strap-wide-800.webp (Template media asset)
- `tuning-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/tuning-1100.avif (Template media asset)
- `tuning-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/tuning-1100.webp (Template media asset)
- `tuning-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/tuning-wide-1500.avif (Template media asset)
- `tuning-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/tuning-wide-1500.webp (Template media asset)
- `tuning-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/tuning-wide-800.avif (Template media asset)
- `tuning-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/tuning-wide-800.webp (Template media asset)
- `upright-1400.avif` (image/avif) — https://www.openlanding.page/templates/largo/upright-1400.avif (Template media asset)
- `upright-1400.webp` (image/webp) — https://www.openlanding.page/templates/largo/upright-1400.webp (Template media asset)
- `upright-700.avif` (image/avif) — https://www.openlanding.page/templates/largo/upright-700.avif (Template media asset)
- `upright-700.webp` (image/webp) — https://www.openlanding.page/templates/largo/upright-700.webp (Template media asset)
- `wrapped-1100.avif` (image/avif) — https://www.openlanding.page/templates/largo/wrapped-1100.avif (Template media asset)
- `wrapped-1100.webp` (image/webp) — https://www.openlanding.page/templates/largo/wrapped-1100.webp (Template media asset)
- `wrapped-wide-1500.avif` (image/avif) — https://www.openlanding.page/templates/largo/wrapped-wide-1500.avif (Template media asset)
- `wrapped-wide-1500.webp` (image/webp) — https://www.openlanding.page/templates/largo/wrapped-wide-1500.webp (Template media asset)
- `wrapped-wide-800.avif` (image/avif) — https://www.openlanding.page/templates/largo/wrapped-wide-800.avif (Template media asset)
- `wrapped-wide-800.webp` (image/webp) — https://www.openlanding.page/templates/largo/wrapped-wide-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **The pavement (hero)** (`section-1`, mode: `native-whtml`): LARGO painted across the wall in ivory. The piano hangs in front of it, its slings crossing the letters, with a real cast shadow on the stucco. Headline and "Price my piano" at the left; two movers in ivory overalls look up at the right, one holding the red guide rope, which runs out of the top of the screen. Where the logo would be, a small ivory plate shows the tempo, so at rest it reads "♩ = 40 Largo"; the plain logo replaces it indoors.
2. **The climb** (`section-2`, mode: `native-whtml`): Five storeys, each with a line painted on the wall level with a neighbour: Nobody runs. Nobody shouts (a cat). Nobody waves (a man with a teacup). Nobody plays (a girl with a trumpet). Nearly there (a woman watering geraniums).
3. **The room** (`section-3`, mode: `native-whtml`): The open window grows into the whole screen. The piano is lowered onto a herringbone floor, the page thuds, "Down." drops in, and the slings unhook and fly out of the top. "Level. In tune. Tea's on."
4. **The price** (`section-4`, mode: `native-whtml`): A red quilted removal blanket is drawn over the room. Pick Upright, Grand, Harp or Harpsichord and the old one is hoisted away while the new one is lowered in. Pick a floor on the lift buttons and the instrument rises with it. The price rolls on number drums, with the crew, hours and route. "Book this lift" opens a day and email form.
5. **The keyboard** (`section-5`, mode: `native-whtml`): A black fallboard with brass lettering swings open on a full-width octave. Plain ivory keys; press one and it widens to hold a photograph and one line, and plays its note. "Play us."
6. **Dusk** (`section-6`, mode: `native-whtml`): The same house in blue light, the movers on the tail of an ivory van. The wordmark spreads from its narrowest to its broadest as you arrive. "Take your time." "Then get a price."

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Largo Scoped Styles** (`largo-styles-1`, placement: `head`, 27223 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Largo Interactive Runtime Bridge** (`largo-runtime-1`, placement: `footer`, 342 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
