# Webflow MCP Import Prompt: AUREL (aurel)

Import the **AUREL** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/aurel
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/aurel-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/aurel.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "aurel" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "aurel", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/aurel-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`AUREL Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg` | `--bg` | `#0A0B0D` | `static_value` |
| `Color / Bg Soft` | `--bg-soft` | `#111317` | `static_value` |
| `Color / Metal Dark` | `--metal-dark` | `#23272B` | `static_value` |
| `Color / Ivory` | `--ivory` | `#F0ECE5` | `static_value` |
| `Color / Silver` | `--silver` | `#C7CDD2` | `static_value` |
| `Color / Muted` | `--muted` | `#89919A` | `static_value` |
| `Color / Ice` | `--ice` | `#9DB8C9` | `static_value` |
| `Color / Rule` | `--rule` | `#374047` | `static_value` |
| `Color / Button Light` | `--button-light` | `#F1EEE9` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Fallback: `monospace` |
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Gutter` | `--gutter` | `clamp(20px, 4.6vw, 84px)` | `custom_value` |
| `Size / Max Content` | `--max-content` | `1600px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `AUREL` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `aurel.webp` (image/webp) — https://www.openlanding.page/gallery/aurel.webp (Gallery preview capture)
- `aurel-atelier.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-atelier.webp (Template media asset)
- `aurel-case-side.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-case-side.webp (Template media asset)
- `aurel-caseback.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-caseback.webp (Template media asset)
- `aurel-dial-macro.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-dial-macro.webp (Template media asset)
- `aurel-hero-reference.png` (image/png) — https://www.openlanding.page/templates/aurel/aurel-hero-reference.png (Template media asset)
- `aurel-hero-watch.png` (image/png) — https://www.openlanding.page/templates/aurel/aurel-hero-watch.png (Template media asset)
- `aurel-movement-exploded.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-movement-exploded.webp (Template media asset)
- `aurel-still-life.webp` (image/webp) — https://www.openlanding.page/templates/aurel/aurel-still-life.webp (Template media asset)
- `media_1793742670245_3c664fe8.png` (image/png) — https://www.openlanding.page/templates/aurel/media_1793742670245_3c664fe8.png (Template media asset)
- `media_1793742725310_134b550f.png` (image/png) — https://www.openlanding.page/templates/aurel/media_1793742725310_134b550f.png (Template media asset)
- `media_1793742781241_b8720c27.png` (image/png) — https://www.openlanding.page/templates/aurel/media_1793742781241_b8720c27.png (Template media asset)
- `media_1793742903182_8e1cad45.png` (image/png) — https://www.openlanding.page/templates/aurel/media_1793742903182_8e1cad45.png (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/aurel/preview-1600.webp (Template media asset)
- `r1-desktop-anatomy.png` (image/png) — https://www.openlanding.page/templates/aurel/r1-desktop-anatomy.png (Template media asset)
- `r1-desktop-gallery.png` (image/png) — https://www.openlanding.page/templates/aurel/r1-desktop-gallery.png (Template media asset)
- `r1-desktop-hero.png` (image/png) — https://www.openlanding.page/templates/aurel/r1-desktop-hero.png (Template media asset)
- `r1-mobile-hero.png` (image/png) — https://www.openlanding.page/templates/aurel/r1-mobile-hero.png (Template media asset)
- `r2-desktop-atelier.png` (image/png) — https://www.openlanding.page/templates/aurel/r2-desktop-atelier.png (Template media asset)
- `r2-desktop-hero.png` (image/png) — https://www.openlanding.page/templates/aurel/r2-desktop-hero.png (Template media asset)
- `r2-desktop-modal.png` (image/png) — https://www.openlanding.page/templates/aurel/r2-desktop-modal.png (Template media asset)
- `r2-mobile-hero.png` (image/png) — https://www.openlanding.page/templates/aurel/r2-mobile-hero.png (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Header & Chapter Drawer (`Header.tsx`)** (`section-1`, mode: `native-whtml`): — Fixed `72px` (`82px` `md`) header transitioning from transparent to `bg-[#0A0B0D]/85 backdrop-blur-md` past `24px` scroll. Displays `"AUREL"` wordmark (`#top`), 4 desktop `NAV_ITEMS` (`COLLECTIONS` -> `#collections`, `SAVOIR-FAIRE` -> `#savoir-faire`, `MANIFESTO` -> `#manifesto`, `ATELIER` -> `#atelier`), and a `"MENU"` button opening `#aurel-index-drawer` (`role="dialog"`, `Escape` closes & restores focus) listing numbered chapters `01`–`06`, specification summary, and `"REQUEST A PRIVATE VIEWING"` CTA.
2. **Calibration Hero (`Hero.tsx`, `WatchStage.tsx`, `CalibrationField.tsx`)** (`section-2`, mode: `native-whtml`): — `min-h-[100svh]` `.hero-radial-stage` backed by `CalibrationField variant="hero"` (`1440×960` SVG with `r=650`/`532`/`398` rings, 180 radial ticks, and horizontal/vertical graduations). Top headline (`HERO_METADATA`: `"INDEPENDENT HOROLOGY / COLLECTION 01"`, `"TIME, REIMAGINED."`, `"An exploration of precision, permanence, and the art of making time."`), center `<WatchStage />` (`/templates/aurel/aurel-hero-watch.png` `1140×1046` with `perspective: 1200px` pointer tilt capped at `rx: ±2.4deg`, `ry: ±2.6deg` + `.animate-watch-float`), and lower hairline-intersecting `"EXPLORE THE COLLECTION"` pill flanked by `"CALIBRE AU-01 / 42MM BRUSHED TITANIUM / 50-HOUR RESERVE"` and `"LIMITED EDITION / COLLECTION 01 / NO. 01–50"`.
3. **Collection Introduction (`CollectionIntroduction.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#collections` (`01 / THE COLLECTION`) on `#0A0B0D` with `CalibrationField variant="origin"`. Asymmetric `lg:grid-cols-12`: left 5 columns render `"THE ORIGIN."`, `"EXPLORE THE DETAILS"` anchor (`#anatomy`), and 2-column `ORIGIN_SPECS` `<dl>` (`CALIBRE`, `CASE MATERIAL`, `DIMENSIONS`, `POWER RESERVE`, `STRAP`, `EDITION CONCEPT`); right 7 columns show `/templates/aurel/aurel-still-life.webp` (`aspect-[16/10]`, `FIG. 00 / SCULPTURAL STILL LIFE · REF. AU-01`) revealed by a scroll-scrubbed `circle(42%)` to `circle(75%)` `clipPath`.
4. **Exploded Calibre Anatomy (`AnatomySection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#anatomy` (`02 / INSIDE THE CALIBRE`, `"PRECISION, EXPOSED."`) on `#111317`. Left 8 columns present `/templates/aurel/aurel-movement-exploded.webp` (`16:9`) overlaid with an SVG metrology reticle (`1000×562.5`), elbowed `<polyline>` connectors, and 4 interactive numbered pins (`ANATOMY_HOTSPOTS`: `01 / THE ESCAPEMENT`, `02 / THE BALANCE`, `03 / THE GEAR TRAIN`, `04 / THE BRIDGES`). Right 4 columns provide an accessible `role="tablist"` (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` cycling via `getAdjacentHotspotId`) and `role="tabpanel"` displaying `frequencyOrMetric`, `description`, and `specNote`.
5. **Material & Study Gallery (`GallerySection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#gallery` (`OBJECT / MATERIAL / MOVEMENT`, `"STUDIES IN MATTER."`) on `#0A0B0D`. Three tabs (`GALLERY_SLIDES`: `01 / DIAL`, `02 / CASE`, `03 / MOVEMENT`) sync with an `aspect-[4/3]` cross-fading stage (`/templates/aurel/aurel-dial-macro.webp`, `aurel-case-side.webp`, `aurel-caseback.webp`), corner progress readout (`formatGalleryProgress`), segmented progress bar, prev/next buttons (`getAdjacentGalleryIndex`), keyboard arrows, touch-swipe (`> 42px` delta), and a 4-column typographic specification rail.
6. **Full-Bleed Atelier (`AtelierSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#savoir-faire` (plus `#atelier` offset anchor) featuring `/templates/aurel/aurel-atelier.webp` with GSAP scroll parallax (`yPercent: -3.5` to `3.5`, `scale: 1.06`), directional `#0A0B0D/95` scrim, `"MADE WITH INTENTION."`, and `"OUR PHILOSOPHY"` CTA (`#manifesto`).
7. **Manifesto Statement (`ManifestoSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#manifesto` (`04 / THE MANIFESTO`) with an off-center vertical rule (`left-[22%] lg:left-[28%]`), rotating `CalibrationField variant="manifesto"` (`-14deg` to `14deg`), staggered word reveal for `MANIFESTO_WORDS` (`NOT MORE TIME. BETTER TIME.` with italic `#9DB8C9` `"BETTER"`), and `"HOROLOGICAL CONCEPT 01 · MEASURED PERMANENCE"`.
8. **Private Viewing & Inquiry Modal (`PrivateViewing.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#private-viewing` (`05 / PRIVATE ENQUIRIES`, `"SOME THINGS DESERVE TIME."`) framed by `CalibrationField variant="cta"`, watch close-up, `"REQUEST A PRIVATE VIEWING"` modal trigger, and `"RETURN TO THE ORIGIN"`. The modal (`role="dialog"`) validates `name` (`>= 2` chars), `email` (regex), and `message` (`>= 10` chars) via `validatePrivateViewingInquiry` locally with zero network transmission, rendering a `"LOCAL DEMO VALIDATION COMPLETE"` summary with `"EDIT DEMO INPUTS"` reset.
9. **Editorial Footer (`Footer.tsx`)** (`section-9`, mode: `native-whtml`): — Large `"AUREL"` wordmark, `"BACK TO TOP"` button, anchor nav (`NAV_ITEMS`, `#anatomy`, `#gallery`, `#private-viewing`), and fictional horology concept disclosure.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **AUREL Scoped Styles** (`aurel-styles-1`, placement: `head`, 2160 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **AUREL Interactive Runtime Bridge** (`aurel-runtime-1`, placement: `footer`, 269 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
