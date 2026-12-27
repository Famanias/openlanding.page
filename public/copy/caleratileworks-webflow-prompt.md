# Webflow MCP Import Prompt: Calera Tileworks (caleratileworks)

Import the **Calera Tileworks** (Ceramic Tile Storefront) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/caleratileworks
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/caleratileworks-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/caleratileworks

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "caleratileworks" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "caleratileworks", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/caleratileworks-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Calera Tileworks Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#F6F2EB` | `static_value` |
| `Color / Paper 2` | `--color-paper-2` | `#EBE5D9` | `static_value` |
| `Color / Paper 3` | `--color-paper-3` | `#DFD7C7` | `static_value` |
| `Color / Ink` | `--color-ink` | `#181B1E` | `static_value` |
| `Color / Ink Secondary` | `--color-ink-secondary` | `#38342F` | `static_value` |
| `Color / Ink Muted` | `--color-ink-muted` | `#524C44` | `static_value` |
| `Color / Dark` | `--color-dark` | `#15191C` | `static_value` |
| `Color / Dark 2` | `--color-dark-2` | `#1F252A` | `static_value` |
| `Color / Dark Ink` | `--color-dark-ink` | `#F6F2EB` | `static_value` |
| `Color / Dark Ink Secondary` | `--color-dark-ink-secondary` | `#D1CBC0` | `static_value` |
| `Color / Dark Ink Muted` | `--color-dark-ink-muted` | `#A49E94` | `static_value` |
| `Color / Rule Light` | `--color-rule-light` | `rgba(24, 27, 30, 0.14)` | `static_value` |
| `Color / Rule Dark` | `--color-rule-dark` | `rgba(246, 242, 235, 0.16)` | `static_value` |
| `Color / Scrim Light` | `--color-scrim-light` | `rgba(21, 25, 28, 0.34)` | `static_value` |
| `Color / Border Control` | `--color-border-control` | `#70685E` | `static_value` |
| `Color / Border Control Dark` | `--color-border-control-dark` | `#858B92` | `static_value` |
| `Color / Accent` | `--color-accent` | `#0D5663` | `static_value` |
| `Color / Accent Hover` | `--color-accent-hover` | `#09414B` | `static_value` |
| `Color / Accent Ink` | `--color-accent-ink` | `#F6F2EB` | `static_value` |
| `Color / Accent On Dark` | `--color-accent-on-dark` | `#6CC5D4` | `static_value` |
| `Color / Focus` | `--color-focus` | `#07353D` | `static_value` |
| `Color / Focus Dark` | `--color-focus-dark` | `#99E0EC` | `static_value` |
| `Color / Glaze Celadon` | `--color-glaze-celadon` | `#2B7A82` | `static_value` |
| `Color / Glaze Celadon Deep` | `--color-glaze-celadon-deep` | `#1E5A61` | `static_value` |
| `Color / Glaze Celadon Light` | `--color-glaze-celadon-light` | `#589CA1` | `static_value` |
| `Color / Glaze Cobalt` | `--color-glaze-cobalt` | `#2B4B7D` | `static_value` |
| `Color / Glaze Cobalt Deep` | `--color-glaze-cobalt-deep` | `#1C3257` | `static_value` |
| `Color / Glaze Cobalt Light` | `--color-glaze-cobalt-light` | `#4A6FA6` | `static_value` |
| `Color / Glaze Bisque` | `--color-glaze-bisque` | `#E5DDD0` | `static_value` |
| `Color / Glaze Bisque Deep` | `--color-glaze-bisque-deep` | `#CEC3B1` | `static_value` |
| `Color / Glaze Bisque Light` | `--color-glaze-bisque-light` | `#F2ECE2` | `static_value` |
| `Color / Glaze Terracotta` | `--color-glaze-terracotta` | `#B85633` | `static_value` |
| `Color / Glaze Terracotta Deep` | `--color-glaze-terracotta-deep` | `#8E3F22` | `static_value` |
| `Color / Glaze Terracotta Light` | `--color-glaze-terracotta-light` | `#D47A57` | `static_value` |
| `Color / Glaze Carbon` | `--color-glaze-carbon` | `#2B3036` | `static_value` |
| `Color / Glaze Carbon Deep` | `--color-glaze-carbon-deep` | `#1D2126` | `static_value` |
| `Color / Glaze Carbon Light` | `--color-glaze-carbon-light` | `#424952` | `static_value` |
| `Color / Glaze Mist` | `--color-glaze-mist` | `#D6D8D4` | `static_value` |
| `Color / Glaze Mist Deep` | `--color-glaze-mist-deep` | `#B5B8B1` | `static_value` |
| `Color / Glaze Mist Light` | `--color-glaze-mist-light` | `#E8EAE6` | `static_value` |
| `Color / Glaze Alabaster` | `--color-glaze-alabaster` | `#EFEAE1` | `static_value` |
| `Color / Glaze Alabaster Deep` | `--color-glaze-alabaster-deep` | `#DBD3C5` | `static_value` |
| `Color / Glaze Alabaster Light` | `--color-glaze-alabaster-light` | `#F8F5EE` | `static_value` |
| `Color / Grout Alabaster` | `--color-grout-alabaster` | `#EAE4DA` | `static_value` |
| `Color / Grout Sand` | `--color-grout-sand` | `#C6BAA8` | `static_value` |
| `Color / Grout Charcoal` | `--color-grout-charcoal` | `#2A2D31` | `static_value` |
| `Color / Bisque Edge` | `--color-bisque-edge` | `#C7B6A0` | `static_value` |
| `Color / Kiln Amber` | `--color-kiln-amber` | `#C96A2B` | `static_value` |
| `Color / Kiln Timber` | `--color-kiln-timber` | `#8A6B4E` | `static_value` |
| `Color / Warning Ink` | `--color-warning-ink` | `#8C3619` | `static_value` |
| `Color / Warning Dark` | `--color-warning-dark` | `#F2A285` | `static_value` |
| `Color / Error` | `--color-error` | `#9B241E` | `static_value` |
| `Color / Error Dark` | `--color-error-dark` | `#F59690` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `var(--font-literata)` | Fallback: `Georgia, serif` |
| `Font / Body` | `--font-body` | `var(--font-encode-sans)` | Fallback: `system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-dm-mono)` | Fallback: `ui-monospace, SFMono-Regular, monospace` |
| `Font / Sans` | `--font-sans` | `var(--font-body)` | Fallback: `system-ui, sans-serif` |
| `Font / Serif` | `--font-serif` | `var(--font-display)` | Fallback: `system-ui, sans-serif` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / 3xs` | `--space-3xs` | `0.125rem` | `static_value` |
| `Size / 2xs` | `--space-2xs` | `0.25rem` | `static_value` |
| `Size / Xs` | `--space-xs` | `0.5rem` | `static_value` |
| `Size / Sm` | `--space-sm` | `0.75rem` | `static_value` |
| `Size / Md` | `--space-md` | `1rem` | `static_value` |
| `Size / Lg` | `--space-lg` | `1.5rem` | `static_value` |
| `Size / Xl` | `--space-xl` | `2.5rem` | `static_value` |
| `Size / 2xl` | `--space-2xl` | `4rem` | `static_value` |
| `Size / 3xl` | `--space-3xl` | `6rem` | `static_value` |
| `Size / Nav Height` | `--nav-height` | `4rem` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Calera Tileworks` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `caleratileworks.webp` (image/webp) — https://www.openlanding.page/gallery/caleratileworks.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/caleratileworks/preview-1600.webp (Template media asset)
- `hero-aromas-kiln-studio.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/hero-aromas-kiln-studio.jpg (Template media asset)
- `kiln-clay.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/kiln-clay.jpg (Template media asset)
- `kiln-extrude.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/kiln-extrude.jpg (Template media asset)
- `kiln-fire.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/kiln-fire.jpg (Template media asset)
- `kiln-spray.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/kiln-spray.jpg (Template media asset)
- `spec-austin-bath.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-austin-bath.jpg (Template media asset)
- `spec-big-sur-hearth.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-big-sur-hearth.jpg (Template media asset)
- `spec-glaze-aromas-terracotta.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-aromas-terracotta.jpg (Template media asset)
- `spec-glaze-dry-bisque-crackle.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-dry-bisque-crackle.jpg (Template media asset)
- `spec-glaze-kiln-carbon-matte.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-kiln-carbon-matte.jpg (Template media asset)
- `spec-glaze-monterey-celadon.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-monterey-celadon.jpg (Template media asset)
- `spec-glaze-salinas-cobalt.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-salinas-cobalt.jpg (Template media asset)
- `spec-glaze-warm-alabaster.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-glaze-warm-alabaster.jpg (Template media asset)
- `spec-pac-heights.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-pac-heights.jpg (Template media asset)
- `spec-sf-tasting.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/spec-sf-tasting.jpg (Template media asset)
- `studio-aromas-trade.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/studio-aromas-trade.jpg (Template media asset)
- `tile-brick-mist.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-brick-mist.jpg (Template media asset)
- `tile-chaine-carbon.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-chaine-carbon.jpg (Template media asset)
- `tile-hex-crackle.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-hex-crackle.jpg (Template media asset)
- `tile-monterey-celadon-kiln.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-monterey-celadon-kiln.jpg (Template media asset)
- `tile-ogee-cobalt.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-ogee-cobalt.jpg (Template media asset)
- `tile-specialty-mural.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-specialty-mural.jpg (Template media asset)
- `tile-star-terracotta.jpg` (image/jpeg) — https://www.openlanding.page/templates/caleratileworks/images/tile-star-terracotta.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header (`HeaderNav.tsx` & `CaleraMark.tsx`)** (`section-1`, mode: `native-whtml`): Sticky editorial navigation with custom geometric `CaleraMark`, collection anchors, Spotlight Finder trigger, and Sample Box drawer counter.
2. **Hero & Storefront (`CaleraStorefront.tsx` & `CeramicPlate.tsx`)** (`section-2`, mode: `native-whtml`): High-contrast architectural ceramic hero introducing the Aromas kiln, followed by filterable tile collections presented as numbered ceramic plates with glaze variation ratings (`V1` uniform through `V4` substantial variation), dimensions, and finish tags.
3. **Interactive Specifier Bench (`SpecifierBench.tsx` & `lib/caleraCalc.ts`)** (`section-3`, mode: `native-whtml`): Pure, unit-tested square-footage and overage calculator (`caleraCalc.ts`) letting architects and builders pick tile format, V1–V4 glaze variation, room dimensions, and waste allowance to compute exact box counts, weight, and estimated lead time.
4. **Kiln Tolerance Ledger & Trade Studio (`TradeSection.tsx` & `SpecificationDrawer.tsx`)** (`section-4`, mode: `native-whtml`): Technical firing tolerance specifications (water absorption, slip resistance, thickness variance) paired with a slide-over specification drawer and free architectural trade sample program.
5. **Sample Box Drawer & Spotlight Finder (`SampleBoxDrawer.tsx`, `SpotlightFinder.tsx`, `useOverlayA11y.ts`)** (`section-5`, mode: `native-whtml`): Keyboard-accessible sample box builder and quick collection finder with focus trapping, Escape dismissal, and zero network calls.
6. **FAQ & Footer (`FaqSection.tsx` & `FooterSection.tsx`)** (`section-6`, mode: `native-whtml`): Accessible accordion covering lead times, custom glazes, and shipping, above a structured architectural colophon.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Calera Tileworks Scoped Styles** (`caleratileworks-styles-1`, placement: `head`, 44940 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Calera Tileworks Interactive Runtime Bridge** (`caleratileworks-runtime-1`, placement: `footer`, 280 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
