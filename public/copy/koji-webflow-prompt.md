# Webflow MCP Import Prompt: KŌJI (koji)

Import the **KŌJI** (Hospitality & Dining) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/koji
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/koji-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/koji

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "koji" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "koji", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/koji-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`KŌJI Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Sumi` | `--color-sumi` | `#1A1918` | `static_value` |
| `Color / Shadow` | `--color-shadow` | `#4A4743` | `static_value` |
| `Color / Beton` | `--color-beton` | `#8E8A83` | `static_value` |
| `Color / Washi` | `--color-washi` | `#EDEAE4` | `static_value` |
| `Color / Shu` | `--color-shu` | `#C8331F` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Dela Gothic One` | Google Font: `Dela Gothic One` |
| `Font / Body` | `--font-body` | `Zen Kaku Gothic New` | Google Font: `Zen Kaku Gothic New` |
| `Font / Mono` | `--font-mono` | `DM Mono` | Google Font: `DM Mono` |
| `Font / DM Mono` | `--font-dm-mono` | `DM Mono` | Google Font: `DM Mono` |
| `Font / Dela Gothic One` | `--font-dela-gothic` | `Dela Gothic One` | Google Font: `Dela Gothic One` |
| `Font / Zen Kaku Gothic New` | `--font-zen-kaku` | `Zen Kaku Gothic New` | Google Font: `Zen Kaku Gothic New` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Gutter` | `--gutter` | `clamp(16px, 4vw, 64px)` | `custom_value` |
| `Size / Topbar` | `--topbar` | `72px` | `static_value` |
| `Size / Rule` | `--rule` | `3px solid var(--color-sumi)` | `custom_value` |
| `Size / Board Marks` | `--board-marks` | `repeating-linear-gradient(180deg, transparent 0 58px, color-mix(in oklab, var(--color-sumi) 14%, transparent) 58px 60px),
    repeating-linear-gradient(90deg, transparent 0 3px, color-mix(in oklab, var(--color-washi) 5%, transparent) 3px 4px, transparent 4px 11px)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `KŌJI` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `koji.webp` (image/webp) — https://www.openlanding.page/gallery/koji.webp (Gallery preview capture)
- `building-exterior-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/building-exterior-1600.avif (Template media asset)
- `building-exterior-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/building-exterior-1600.webp (Template media asset)
- `building-exterior-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/building-exterior-800.avif (Template media asset)
- `building-exterior-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/building-exterior-800.webp (Template media asset)
- `chef-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/chef-1600.avif (Template media asset)
- `chef-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/chef-1600.webp (Template media asset)
- `chef-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/chef-800.avif (Template media asset)
- `chef-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/chef-800.webp (Template media asset)
- `counter-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/counter-1600.avif (Template media asset)
- `counter-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/counter-1600.webp (Template media asset)
- `counter-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/counter-800.avif (Template media asset)
- `counter-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/counter-800.webp (Template media asset)
- `fermentation-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/fermentation-1600.avif (Template media asset)
- `fermentation-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/fermentation-1600.webp (Template media asset)
- `fermentation-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/fermentation-800.avif (Template media asset)
- `fermentation-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/fermentation-800.webp (Template media asset)
- `flight-mukozuke-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-mukozuke-1600.avif (Template media asset)
- `flight-mukozuke-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-mukozuke-1600.webp (Template media asset)
- `flight-mukozuke-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-mukozuke-800.avif (Template media asset)
- `flight-mukozuke-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-mukozuke-800.webp (Template media asset)
- `flight-nimono-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-nimono-1600.avif (Template media asset)
- `flight-nimono-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-nimono-1600.webp (Template media asset)
- `flight-nimono-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-nimono-800.avif (Template media asset)
- `flight-nimono-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-nimono-800.webp (Template media asset)
- `flight-sakizuke-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-sakizuke-1600.avif (Template media asset)
- `flight-sakizuke-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-sakizuke-1600.webp (Template media asset)
- `flight-sakizuke-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-sakizuke-800.avif (Template media asset)
- `flight-sakizuke-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-sakizuke-800.webp (Template media asset)
- `flight-shokuji-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-shokuji-1600.avif (Template media asset)
- `flight-shokuji-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-shokuji-1600.webp (Template media asset)
- `flight-shokuji-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-shokuji-800.avif (Template media asset)
- `flight-shokuji-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-shokuji-800.webp (Template media asset)
- `flight-yakimono-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-yakimono-1600.avif (Template media asset)
- `flight-yakimono-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-yakimono-1600.webp (Template media asset)
- `flight-yakimono-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/flight-yakimono-800.avif (Template media asset)
- `flight-yakimono-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/flight-yakimono-800.webp (Template media asset)
- `hero-bg-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/hero-bg-1600.avif (Template media asset)
- `hero-bg-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/hero-bg-1600.webp (Template media asset)
- `hero-bg-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/hero-bg-800.avif (Template media asset)
- `hero-bg-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/hero-bg-800.webp (Template media asset)
- `hero-dish-poster-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/hero-dish-poster-1600.avif (Template media asset)
- `hero-dish-poster-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/hero-dish-poster-1600.webp (Template media asset)
- `hero-dish-poster-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/hero-dish-poster-800.avif (Template media asset)
- `hero-dish-poster-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/hero-dish-poster-800.webp (Template media asset)
- `stoneware-1600.avif` (image/avif) — https://www.openlanding.page/templates/koji/stoneware-1600.avif (Template media asset)
- `stoneware-1600.webp` (image/webp) — https://www.openlanding.page/templates/koji/stoneware-1600.webp (Template media asset)
- `stoneware-800.avif` (image/avif) — https://www.openlanding.page/templates/koji/stoneware-800.avif (Template media asset)
- `stoneware-800.webp` (image/webp) — https://www.openlanding.page/templates/koji/stoneware-800.webp (Template media asset)
- `conn-1-2-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-1-2-m.mp4 (Template media asset)
- `conn-1-2.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-1-2.mp4 (Template media asset)
- `conn-2-3-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-2-3-m.mp4 (Template media asset)
- `conn-2-3.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-2-3.mp4 (Template media asset)
- `conn-3-4-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-3-4-m.mp4 (Template media asset)
- `conn-3-4.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-3-4.mp4 (Template media asset)
- `conn-4-5-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-4-5-m.mp4 (Template media asset)
- `conn-4-5.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/conn-4-5.mp4 (Template media asset)
- `dive-1-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-1-m.mp4 (Template media asset)
- `dive-1.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-1.mp4 (Template media asset)
- `dive-2-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-2-m.mp4 (Template media asset)
- `dive-2.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-2.mp4 (Template media asset)
- `dive-3-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-3-m.mp4 (Template media asset)
- `dive-3.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-3.mp4 (Template media asset)
- `dive-4-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-4-m.mp4 (Template media asset)
- `dive-4.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-4.mp4 (Template media asset)
- `dive-5-m.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-5-m.mp4 (Template media asset)
- `dive-5.mp4` (video/mp4) — https://www.openlanding.page/templates/koji/clips/dive-5.mp4 (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sticky 72px top bar** (`section-1`, mode: `native-whtml`): (sumi): the hanko plus "KŌJI 麹", and on the right a **noren curtain** nav. That's five hanging shadow-grey panels split by slits, each with kanji (厨房 献立 塔 板前 予約), an English label from 900px up, and a 4px shu hem. On hover a panel turns shu and drops 4px.
2. **Hero** (`section-2`, mode: `native-whtml`): (sumi):
3. **Kitchen** (`section-3`, mode: `native-whtml`): (béton slab): "Fermentation is the kitchen." Three pillars, each with giant kanji: 麹 Kōji, 味噌 Miso, 塩 Shio. Two photos.
4. **Omakase** (`section-4`, mode: `native-whtml`): (sumi): "Eleven courses. One counter." The **food flight** (below), then a menu card with the hanko, "Autumn menu · ¥38,000", and 11 courses in 5 groups in mono:
5. **Building** (`section-5`, mode: `native-whtml`): (washi): a tower photo, "A tower built to be rebuilt.", the Metabolist idea (a core with plug-in capsules), a facts list.
6. **Chef** (`section-6`, mode: `native-whtml`): (sumi): "Ren Ishikawa.", a pull quote with a 6px shu left rule, photo.
7. **Reserve** (`section-7`, mode: `hybrid-embed`): (béton): "Twelve seats. Two seatings." Two-column body pairing a washi form card on the left with the interactive **3D dish** (`#dish`) on the right. Form fields:
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
8. **Footer** (`section-8`, mode: `native-whtml`): (sumi, shu top rule): the hanko plus wordmark, address, hours, contact.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **KŌJI Scoped Styles** (`koji-styles-1`, placement: `head`, 19694 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **KŌJI Interactive Runtime Bridge** (`koji-runtime-1`, placement: `footer`, 341 / 45000 chars): Loads three in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
