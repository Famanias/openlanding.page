# Webflow MCP Import Prompt: Marvo (marvo)

Import the **Marvo** (Drive-Through Car Wash) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/marvo
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/marvo-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/marvo

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "marvo" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "marvo", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/marvo-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Marvo Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Tomato` | `--color-tomato` | `#d3301d` | `static_value` |
| `Color / Butter` | `--color-butter` | `#ffd25e` | `static_value` |
| `Color / Foam` | `--color-foam` | `#ff9dc4` | `static_value` |
| `Color / Ink` | `--color-ink` | `#07353c` | `static_value` |
| `Color / Shade` | `--color-shade` | `#1b4c5a` | `static_value` |
| `Color / Tile` | `--color-tile` | `#72abac` | `static_value` |
| `Color / Dusk` | `--color-dusk` | `#4d5685` | `static_value` |
| `Color / White` | `--color-white` | `#ffffff` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sign` | `--font-sign` | `Bowlby One` | Google Font: `Bowlby One` |
| `Font / Text` | `--font-text` | `Gabarito` | Google Font: `Gabarito` |
| `Font / Bowlby One` | `--font-mv-sign` | `Bowlby One` | Google Font: `Bowlby One` |
| `Font / Gabarito` | `--font-mv-text` | `Gabarito` | Google Font: `Gabarito` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Tooth` | `--tooth` | `14px` | `static_value` |
| `Size / Zig` | `--zig` | `clamp(18px, 2.6vw, 44px)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Marvo` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `marvo.webp` (image/webp) — https://www.openlanding.page/gallery/marvo.webp (Gallery preview capture)
- `car-clean-1440.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-clean-1440.avif (Template media asset)
- `car-clean-1440.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-clean-1440.webp (Template media asset)
- `car-clean-2560.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-clean-2560.avif (Template media asset)
- `car-clean-2560.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-clean-2560.webp (Template media asset)
- `car-clean-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-clean-tall-1100.avif (Template media asset)
- `car-clean-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-clean-tall-1100.webp (Template media asset)
- `car-dusty-1440.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-dusty-1440.avif (Template media asset)
- `car-dusty-1440.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-dusty-1440.webp (Template media asset)
- `car-dusty-2560.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-dusty-2560.avif (Template media asset)
- `car-dusty-2560.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-dusty-2560.webp (Template media asset)
- `car-dusty-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-dusty-tall-1100.avif (Template media asset)
- `car-dusty-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-dusty-tall-1100.webp (Template media asset)
- `car-muddy-1440.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-muddy-1440.avif (Template media asset)
- `car-muddy-1440.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-muddy-1440.webp (Template media asset)
- `car-muddy-2560.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-muddy-2560.avif (Template media asset)
- `car-muddy-2560.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-muddy-2560.webp (Template media asset)
- `car-muddy-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-muddy-tall-1100.avif (Template media asset)
- `car-muddy-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-muddy-tall-1100.webp (Template media asset)
- `car-worse-1440.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-worse-1440.avif (Template media asset)
- `car-worse-1440.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-worse-1440.webp (Template media asset)
- `car-worse-2560.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-worse-2560.avif (Template media asset)
- `car-worse-2560.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-worse-2560.webp (Template media asset)
- `car-worse-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/marvo/car-worse-tall-1100.avif (Template media asset)
- `car-worse-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/marvo/car-worse-tall-1100.webp (Template media asset)
- `drip-2400.webp` (image/webp) — https://www.openlanding.page/templates/marvo/drip-2400.webp (Template media asset)
- `dusk-1440.avif` (image/avif) — https://www.openlanding.page/templates/marvo/dusk-1440.avif (Template media asset)
- `dusk-1440.webp` (image/webp) — https://www.openlanding.page/templates/marvo/dusk-1440.webp (Template media asset)
- `dusk-2560.avif` (image/avif) — https://www.openlanding.page/templates/marvo/dusk-2560.avif (Template media asset)
- `dusk-2560.webp` (image/webp) — https://www.openlanding.page/templates/marvo/dusk-2560.webp (Template media asset)
- `dusk-tall-1100.avif` (image/avif) — https://www.openlanding.page/templates/marvo/dusk-tall-1100.avif (Template media asset)
- `dusk-tall-1100.webp` (image/webp) — https://www.openlanding.page/templates/marvo/dusk-tall-1100.webp (Template media asset)
- `lamp-clean-1800.avif` (image/avif) — https://www.openlanding.page/templates/marvo/lamp-clean-1800.avif (Template media asset)
- `lamp-clean-1800.webp` (image/webp) — https://www.openlanding.page/templates/marvo/lamp-clean-1800.webp (Template media asset)
- `lamp-clean-900.avif` (image/avif) — https://www.openlanding.page/templates/marvo/lamp-clean-900.avif (Template media asset)
- `lamp-clean-900.webp` (image/webp) — https://www.openlanding.page/templates/marvo/lamp-clean-900.webp (Template media asset)
- `lamp-dirty-1800.avif` (image/avif) — https://www.openlanding.page/templates/marvo/lamp-dirty-1800.avif (Template media asset)
- `lamp-dirty-1800.webp` (image/webp) — https://www.openlanding.page/templates/marvo/lamp-dirty-1800.webp (Template media asset)
- `lamp-dirty-900.avif` (image/avif) — https://www.openlanding.page/templates/marvo/lamp-dirty-900.avif (Template media asset)
- `lamp-dirty-900.webp` (image/webp) — https://www.openlanding.page/templates/marvo/lamp-dirty-900.webp (Template media asset)
- `mirror-clean-1200.avif` (image/avif) — https://www.openlanding.page/templates/marvo/mirror-clean-1200.avif (Template media asset)
- `mirror-clean-1200.webp` (image/webp) — https://www.openlanding.page/templates/marvo/mirror-clean-1200.webp (Template media asset)
- `mirror-clean-700.avif` (image/avif) — https://www.openlanding.page/templates/marvo/mirror-clean-700.avif (Template media asset)
- `mirror-clean-700.webp` (image/webp) — https://www.openlanding.page/templates/marvo/mirror-clean-700.webp (Template media asset)
- `mirror-dirty-1200.avif` (image/avif) — https://www.openlanding.page/templates/marvo/mirror-dirty-1200.avif (Template media asset)
- `mirror-dirty-1200.webp` (image/webp) — https://www.openlanding.page/templates/marvo/mirror-dirty-1200.webp (Template media asset)
- `mirror-dirty-700.avif` (image/avif) — https://www.openlanding.page/templates/marvo/mirror-dirty-700.avif (Template media asset)
- `mirror-dirty-700.webp` (image/webp) — https://www.openlanding.page/templates/marvo/mirror-dirty-700.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/marvo/preview-1600.webp (Template media asset)
- `splat-800.webp` (image/webp) — https://www.openlanding.page/templates/marvo/splat-800.webp (Template media asset)
- `sponge-112.webp` (image/webp) — https://www.openlanding.page/templates/marvo/sponge-112.webp (Template media asset)
- `wheel-clean-900.avif` (image/avif) — https://www.openlanding.page/templates/marvo/wheel-clean-900.avif (Template media asset)
- `wheel-clean-900.webp` (image/webp) — https://www.openlanding.page/templates/marvo/wheel-clean-900.webp (Template media asset)
- `wheel-dirty-900.avif` (image/avif) — https://www.openlanding.page/templates/marvo/wheel-dirty-900.avif (Template media asset)
- `wheel-dirty-900.webp` (image/webp) — https://www.openlanding.page/templates/marvo/wheel-dirty-900.webp (Template media asset)
- `brush-a.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/brush-a.webp (Template media asset)
- `brush-b.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/brush-b.webp (Template media asset)
- `car-tall.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/car-tall.webp (Template media asset)
- `car.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/car.webp (Template media asset)
- `dust.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/dust.webp (Template media asset)
- `foam.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/foam.webp (Template media asset)
- `still-clean-tall.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-clean-tall.webp (Template media asset)
- `still-clean.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-clean.webp (Template media asset)
- `still-dusty-tall.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-dusty-tall.webp (Template media asset)
- `still-dusty.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-dusty.webp (Template media asset)
- `still-written-tall.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-written-tall.webp (Template media asset)
- `still-written.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/still-written.webp (Template media asset)
- `world-0-tall.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/world-0-tall.webp (Template media asset)
- `world-0.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/world-0.webp (Template media asset)
- `world-1.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/world-1.webp (Template media asset)
- `world-2.webp` (image/webp) — https://www.openlanding.page/templates/marvo/ride/world-2.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **The glass (hero)** (`section-1`, mode: `hybrid-embed`): The first moments of one WebGL canvas that The ride continues; don't build a second one. On load an invisible finger writes WASH ME in the dust, with a ridge of dust beside every stroke and the car wash sharp through the letters. The cursor is a sponge and rubs the dust off. "Start the wash" runs the conveyor for you; any input stops it.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **The ride** (`section-2`, mode: `hybrid-embed`): Jets streak the dust down the glass under a hanging sign, "Windows up." Foam covers everything and carries "Put it in neutral." in huge letters. The brushes close, scrub, part and take the foam with them. "Breathe." The rinse, the blower, then glare.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Squeaky** (`section-3`, mode: `native-whtml`): A spotless windscreen, an empty road, one word across the sky and "Pick your wash".
4. **How bad is it?** (`section-4`, mode: `native-whtml`): The yellow coupe in profile against turquoise tiles. Choose Dusty $9, Muddy $16 or Don't ask $24 (weeds on the bonnet, a nest on the roof) and the car gets that dirty. "Wash it for $16" sends the brush across; or drag it yourself. A ticket prints with a four digit gate code.
5. **We do the bits you don't** (`section-5`, mode: `native-whtml`): Foam pink. A muddy wheel really rolls across the headline and arrives clean. Two dirty close-ups, "Bugs." and "Mirrors.", are wiped by a squeegee on hover, press or, on touch, when they come into view.
6. **Dusk** (`section-6`, mode: `native-whtml`): Foam drips over the evening sky. The clean car is parked outside, one pigeon on the neon roof. "Enjoy it while it lasts." A second and a half later: splat. "That was quick." "Go again."

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Marvo Scoped Styles** (`marvo-styles-1`, placement: `head`, 22481 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Marvo Interactive Runtime Bridge** (`marvo-runtime-1`, placement: `footer`, 342 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
