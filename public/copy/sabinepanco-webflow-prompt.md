# Webflow MCP Import Prompt: Sabine Pan Co. (sabinepanco)

Import the **Sabine Pan Co.** (Cookware & DTC) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/sabinepanco
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/sabinepanco-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/sabinepanco

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "sabinepanco" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "sabinepanco", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/sabinepanco-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Sabine Pan Co. Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Linen` | `--bg-linen` | `#F5F1E9` | `static_value` |
| `Color / Bg Tallow` | `--bg-tallow` | `#E9E2D4` | `static_value` |
| `Color / Bg Blued` | `--bg-blued` | `#121113` | `static_value` |
| `Color / Bg Forge` | `--bg-forge` | `#211D1B` | `static_value` |
| `Color / Ink Steel` | `--ink-steel` | `#121113` | `static_value` |
| `Color / Ink Linen` | `--ink-linen` | `#F5F1E9` | `static_value` |
| `Color / Muted Ash` | `--muted-ash` | `#665E57` | `static_value` |
| `Color / Accent Ember` | `--accent-ember` | `#9E3321` | `static_value` |
| `Color / Accent Amber` | `--accent-amber` | `#C88A1E` | `static_value` |
| `Color / Accent Temper` | `--accent-temper` | `#234B6E` | `static_value` |
| `Color / Rule Hairline Light` | `--rule-hairline-light` | `rgba(18, 17, 19, 0.13)` | `static_value` |
| `Color / Rule Hairline Dark` | `--rule-hairline-dark` | `rgba(245, 241, 233, 0.14)` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#7D2618` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#7C441D` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `var(--font-petrona)` | Fallback: `Georgia, serif` |
| `Font / Sans` | `--font-sans` | `var(--font-commissioner)` | Fallback: `system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-courier-prime)` | Fallback: `ui-monospace, monospace` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Sabine Pan Co.` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `sabinepanco.webp` (image/webp) — https://www.openlanding.page/gallery/sabinepanco.webp (Gallery preview capture)
- `acc-chainmail.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/acc-chainmail.jpg (Template media asset)
- `acc-leather-sleeve.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/acc-leather-sleeve.jpg (Template media asset)
- `acc-seasoning-tin.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/acc-seasoning-tin.jpg (Template media asset)
- `acc-waxed-bag.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/acc-waxed-bag.jpg (Template media asset)
- `field-hearth-sear.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/field-hearth-sear.jpg (Template media asset)
- `gilmer-foundry-craft.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/gilmer-foundry-craft.jpg (Template media asset)
- `hero-sabine-hearth.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/hero-sabine-hearth.jpg (Template media asset)
- `patina-cycle-01.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/patina-cycle-01.jpg (Template media asset)
- `patina-cycle-100.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/patina-cycle-100.jpg (Template media asset)
- `patina-cycle-25.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/patina-cycle-25.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/sabinepanco/preview-1600.webp (Template media asset)
- `sku-accessory-kit.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/sku-accessory-kit.jpg (Template media asset)
- `sku-complete-set.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/sku-complete-set.jpg (Template media asset)
- `sku-original-11.jpg` (image/jpeg) — https://www.openlanding.page/templates/sabinepanco/sku-original-11.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Full-Bleed Hearth Hero (`HeroSection.tsx`)** (`section-1`, mode: `native-whtml`): Section `#top` over `hero-sabine-hearth.jpg` with directional contrast scrims and `--hero-p` scroll-exit scaling. Displays `line-mask-rise` H1 (`"Pressed once in East Texas. Seasoned for a century."`) and a bottom frosted configuration dock switching between `original-11` (`$225`) and `complete-set` (`$320`) with a `<MagneticButton>` CTA and `#shop` anchor.
2. **Shoppable Cookware Catalog & Companion Gear (`CatalogSection.tsx`)** (`section-2`, mode: `hybrid-embed`): Section `#shop` (`"One skillet. Built for life."`) presents 3 `FLAGSHIP_PRODUCTS` cards (`The Original 11" Skillet` `$225`, `The Original Complete Set` `$320`, `Carbon Steel Accessory Set` `$105`) featuring radial `--spot-x`/`--spot-y` card spotlights, `.skillet-grid` sibling dimming on hover, `grid-template-rows` expandable spec accordions, and temporary `"Added to Bag"` feedback, followed by the 4-card `COMPANION_ACCESSORIES` strip (`Saddle-Leather Handle Cover` `$34`, `Waxed Canvas Skillet Bag` `$48`, `Chainmail Scrubber` `$22`, `500 °F Seasoning Tin` `$18`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Gilmer Foundry Tour (`FoundryTourSection.tsx`)** (`section-3`, mode: `native-whtml`): Section `#gilmer-shop` (`"Pressed, riveted, and baked in Gilmer."`) pairs a sticky `4:5` clip-path stage gallery on desktop with 4 scroll-and-click synchronized `FOUNDRY_STAGES` steps (`01 12-Gauge Steel Pressing` `0.105" US Steel`, `02 Hand-Set Copper Rivets` `Solid C110 Copper`, `03 500 °F Grapeseed Bake` `60-Min Oven Cure`, `04 Underside Serial Stamp` `Lifetime Guarantee`).
4. **Field Journal Bento & Dossier Drawer (`FieldBentoSection.tsx`, `FieldDossierDrawer.tsx`)** (`section-4`, mode: `hybrid-embed`): Section `#field-journal` (`"Mesquite coals to glass-top induction."`) leads with an intersection-triggered numeric counter row (`DURABILITY_STATS`: `500 °F` Factory Bake, `3.88 lb` Balanced Weight, `100 %` American Steel, `12 GA` Single Sheet) above a 4-tile `FIELD_STORIES` grid (`Directly on Mesquite Coals` `640 °F`, `Dead-Flat Glass-Top Sear` `510 °F`, `Oven to Waxed Canvas` `900 °F`, `Struck & Inspected by Hand` `12-GA`). Selecting a card opens `FieldDossierDrawer` with heat/fat telemetry, field notes, execution steps, and an original skillet add-to-bag button.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **Final Conversion Band (`FinalCtaSection.tsx`)** (`section-5`, mode: `native-whtml`): Section `#order` (`"Buy one skillet. Cook on it for life."`) cross-fades `sku-original-11.jpg` / `sku-complete-set.jpg` beside radio cards (`Original 11"` `$225`, `Complete Set` `$320`) and a `<MagneticButton>` bag trigger.
6. **Foundry Footer (`FooterSection.tsx`) & Bag Drawer (`BagDrawer.tsx`)** (`section-6`, mode: `native-whtml`): 3-column dark footer (`418 Piney Woods Mill Road, Gilmer, TX 75644`, `forge@sabinepanco.com`), full-width `"SABINE PAN CO."` display wordmark, copyright, and `"Back to Top"` trigger. `BagDrawer` manages quantity steppers, item removal, `$150` free US shipping progress meter (`FREE_SHIPPING_THRESHOLD`), a `20%` Military/First Responder discount switch (`SERVICE_DISCOUNT_RATE = 0.2`), and local `#SB-41842+` foundry receipt confirmation.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Sabine Pan Co. Scoped Styles** (`sabinepanco-styles-1`, placement: `head`, 12732 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Sabine Pan Co. Interactive Runtime Bridge** (`sabinepanco-runtime-1`, placement: `footer`, 278 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
