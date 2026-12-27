# Webflow MCP Import Prompt: POSTMARK (postmark)

Import the **POSTMARK** (Travel Journal App) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/postmark
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/postmark-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/postmark

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "postmark" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "postmark", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/postmark-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`POSTMARK Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Pm Paper` | `--pm-paper` | `#F7F1E8` | `static_value` |
| `Color / Pm Hero Paper` | `--pm-hero-paper` | `#F8F3EA` | `static_value` |
| `Color / Pm Ivory` | `--pm-ivory` | `#FFF9EF` | `static_value` |
| `Color / Pm Parchment` | `--pm-parchment` | `#E8DDCA` | `static_value` |
| `Color / Pm Tan` | `--pm-tan` | `#D8BD96` | `static_value` |
| `Color / Pm Ink` | `--pm-ink` | `#25292C` | `static_value` |
| `Color / Pm Ink Muted` | `--pm-ink-muted` | `#52565A` | `static_value` |
| `Color / Pm Brown` | `--pm-brown` | `#5A3528` | `static_value` |
| `Color / Pm Red` | `--pm-red` | `#D85743` | `static_value` |
| `Color / Pm Red Deep` | `--pm-red-deep` | `#AD4837` | `static_value` |
| `Color / Pm Peach` | `--pm-peach` | `#F2C7A3` | `static_value` |
| `Color / Pm Sky` | `--pm-sky` | `#8FC3E6` | `static_value` |
| `Color / Pm Butter` | `--pm-butter` | `#F4E07A` | `static_value` |
| `Color / Pm Teal` | `--pm-teal` | `#77978B` | `static_value` |
| `Color / Pm Fine Line` | `--pm-fine-line` | `rgba(90, 53, 40, 0.23)` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Caveat` | `--font-caveat` | `Caveat` | Google Font: `Caveat` |
| `Font / DM Sans` | `--font-dm-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / Fraunces` | `--font-fraunces` | `Fraunces` | Google Font: `Fraunces` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Pm Soft Shadow` | `--pm-soft-shadow` | `0 18px 48px rgba(75, 52, 35, 0.12)` | `static_value` |
| `Size / Pm Card Shadow` | `--pm-card-shadow` | `0 10px 28px rgba(62, 41, 26, 0.11), 0 2px 6px rgba(62, 41, 26, 0.07)` | `static_value` |
| `Size / Pm Lifted Shadow` | `--pm-lifted-shadow` | `0 24px 52px rgba(62, 41, 26, 0.18), 0 6px 14px rgba(62, 41, 26, 0.10)` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `POSTMARK` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `postmark.webp` (image/webp) — https://www.openlanding.page/gallery/postmark.webp (Gallery preview capture)
- `media_1794361630934_b32c9988.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361630934_b32c9988.jpg (Template media asset)
- `media_1794361638000_91a13bd4.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361638000_91a13bd4.jpg (Template media asset)
- `media_1794361639758_04dc7777.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361639758_04dc7777.jpg (Template media asset)
- `media_1794361643753_ce7c1dcb.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361643753_ce7c1dcb.jpg (Template media asset)
- `media_1794361645466_12eff409.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361645466_12eff409.jpg (Template media asset)
- `media_1794361648059_b154b2aa.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361648059_b154b2aa.jpg (Template media asset)
- `media_1794361808563_1b6c3505.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794361808563_1b6c3505.jpg (Template media asset)
- `media_1794363277651_990008e4.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794363277651_990008e4.jpg (Template media asset)
- `media_1794363281095_86281308.jpg` (image/jpeg) — https://www.openlanding.page/templates/postmark/media_1794363281095_86281308.jpg (Template media asset)
- `media_1794363281963_ecc22863.webm` (video/webm) — https://www.openlanding.page/templates/postmark/media_1794363281963_ecc22863.webm (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/postmark/preview-1600.webp (Template media asset)
- `r1-final-cta-desktop.png` (image/png) — https://www.openlanding.page/templates/postmark/r1-final-cta-desktop.png (Template media asset)
- `r1-hero-mobile.png` (image/png) — https://www.openlanding.page/templates/postmark/r1-hero-mobile.png (Template media asset)
- `r1-intro-and-scroll.webm` (video/webm) — https://www.openlanding.page/templates/postmark/r1-intro-and-scroll.webm (Template media asset)
- `01-hero-postmark-approved.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/01-hero-postmark-approved.webp (Template media asset)
- `02-hero-postmark-clean.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/02-hero-postmark-clean.webp (Template media asset)
- `03-feature-postcard-builder.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/03-feature-postcard-builder.webp (Template media asset)
- `04-feature-memory-map.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/04-feature-memory-map.webp (Template media asset)
- `05a-ephemera-collage.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/05a-ephemera-collage.webp (Template media asset)
- `05b-ephemera-stamp-sheet.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/05b-ephemera-stamp-sheet.webp (Template media asset)
- `06-final-cta-postmark-mockup.webp` (image/webp) — https://www.openlanding.page/templates/postmark/postmark/06-final-cta-postmark-mockup.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Opening Envelope Sequence & Header (`EnvelopeEntry.tsx`, `PostmarkHeader.tsx`)** (`section-1`, mode: `hybrid-embed`): — 3D perspective `EnvelopeEntry` stamps a `PostalCancellationSeal`, draws SVG cancellation arcs, rotates `.pm-envelope-flap-hinge` (`rotateX: 168`), hands off to `HeroDesk`, and peels upward (`Escape`-dismissible). `PostmarkHeader` locks `POSTMARK` + seal, 4 desktop links (`Features`, `Destinations`, `Journal`, `Download`), `"Start Your Journal"` `PaperButton`, and accessible mobile drawer.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Correspondence Hero Desk (`HeroDesk.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#top` pairing `"TRAVEL MEMORIES, BEAUTIFULLY KEPT"` eyebrow, two-line `"COLLECT PLACES. / KEEP STORIES."` `Fraunces` lockup, `"Start Your Journal"` / `"See How It Works"` CTAs, and an animated bottom SVG travel route + glider over `02-hero-postmark-clean.webp` masked via `.pm-hero-art-blend` with pointer-reactive `PAR AVION` cancellation mark.
3. **The Keepsake Manifesto (`KeepsakeManifesto.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#manifesto` topped with a torn-paper SVG edge, scroll-scrubbed clip-path wipes (`"THE TRIP ENDS. / THE STORY DOESN’T."`), hand-drawn `#D85743` underline beneath `"moments between destinations"`, continuous SVG route + paper airplane, and 3 tilted `MANIFESTO_NOTES` cards (`01 · THE PLACE`, `02 · THE FEELING`, `03 · THE LITTLE DETAIL`).
4. **Interactive Postcard Builder (`PostcardBuilderStory.tsx`, `PostcardPreviewDialog.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#features` pinning on desktop (`min-width: 901px`, `end: '+=255%'`) across 3 stages (`STEP 01 Choose`, `STEP 02 Write`, `STEP 03 Stamp`) with clickable stage tabs (`1/3`, `2/3`, `3/3`). Lets visitors switch 3 `DESTINATION_LIST` cities (`Lisbon` `PM-LIS-014`, `Kyoto` `PM-KYO-089`, `Copenhagen` `PM-CPH-042`), 3 `PHOTO_STYLES` (`Harbor Overlook`, `Quiet Timber Street`, `Corner Café Terrace`), 3 `STAMP_DEFINITIONS` (`Atlantic Harbor` `24c`, `Cedar & Ridge` `38c`, `Northern Crossing` `50c`), edit a `180`-character `Caveat` handwritten note (`getRemainingNoteChars`), copy/reset, or open `PostcardPreviewDialog`.
5. **Illustrated Memory Atlas (`MemoryMap.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#destinations` (`"03 · Illustrated Memory Atlas · Illustrative Demo Map"`, `"A line on a map. / A thousand stories around it."`) displaying a 2D tiltable SVG map linking `Lisbon`, `Copenhagen`, and `Kyoto` via `computeCurvedRouteGeometry` flight arcs + animated paper plane and synchronized story excerpt card.
6. **Tactile Stamp Desk Workshop (`StampDesk.tsx`, `SVGStamp.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#stamp-desk` (`"04 · The Stamp Desk · Tactile SVG Workshop"`, `"GIVE EVERY MEMORY ITS MARK."`) where 3 `DESK_STAMPS` (`LISBOA · 14 OCT`, `KYOTO · 03 NOV`, `KØBENHAVN · 22 JUN`) can be dragged via pointer events (`isPointInPostageZone` with `32px` magnet margin) or stamped via button onto the postcard corner with `.pm-stamp-ripple-ring` cancellation feedback and `"Reset Desk"`.
7. **Archival Travel Filmstrip (`TravelFilmstrip.tsx`)** (`section-7`, mode: `hybrid-embed`): — Section `#journal` (`"05 · Archival Travel Filmstrip · A Collection of Somewhere"`, `"Every postcard is a way back."`) scrolling horizontally under a desktop pin (`min-width: 960px`) across 4 `FILMSTRIP_VIGNETTES` (`01 / THE HARBOR`, `02 / THE QUIET STREET`, `03 / THE LONG WAY HOME`, `04 / A PLACE TO RETURN TO`) with 3D `is-flipped` front/back card rotation and `01`–`04` + Prev/Next controls.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
8. **Final Letter CTA, Perforated Trail & Footer (`FinalLetterFooter.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#download` featuring fanned `memoryMap` + `postcardBuilder` prints over an airmail envelope (`TICKET · 8F77199`), `"Your memories belong in a beautiful place."`, illustrative store/guide/story/privacy disclosures, perforated torn-paper SVG transition, locally validated `validateDemoEmail` postal preview form, and `"Back to top"` button.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **POSTMARK Scoped Styles** (`postmark-styles-1`, placement: `head`, 7031 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **POSTMARK Interactive Runtime Bridge** (`postmark-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
