# Webflow MCP Import Prompt: LARKMOOR (larkmoor)

Import the **LARKMOOR** (Private Golf Club) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/larkmoor
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/larkmoor-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/larkmoor

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "larkmoor" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "larkmoor", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/larkmoor-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`LARKMOOR Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Canvas` | `--bg-canvas` | `#F5F2EA` | `static_value` |
| `Color / Bg Surface` | `--bg-surface` | `#FDFCF8` | `static_value` |
| `Color / Bg Deep` | `--bg-deep` | `#0E241C` | `static_value` |
| `Color / Bg Deep Elevated` | `--bg-deep-elevated` | `#163529` | `static_value` |
| `Color / Ink Primary` | `--ink-primary` | `#12231B` | `static_value` |
| `Color / Ink Muted` | `--ink-muted` | `#475A50` | `static_value` |
| `Color / Ink On Dark` | `--ink-on-dark` | `#F4F1E8` | `static_value` |
| `Color / Ink Muted Dark` | `--ink-muted-dark` | `#A9BDB2` | `static_value` |
| `Color / Accent Primary` | `--accent-primary` | `#1F5C3F` | `static_value` |
| `Color / Accent Brass` | `--accent-brass` | `#C99A3B` | `static_value` |
| `Color / Accent Brass Text` | `--accent-brass-text` | `#7C5A14` | `static_value` |
| `Color / Border Light` | `--border-light` | `#D7D2C4` | `static_value` |
| `Color / Border Dark` | `--border-dark` | `#244839` | `static_value` |
| `Color / Error Light` | `--error-light` | `#B42318` | `static_value` |
| `Color / Error Dark` | `--error-dark` | `#F97066` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / JetBrains Mono` | `--font-jetbrains-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `LARKMOOR` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `larkmoor.webp` (image/webp) — https://www.openlanding.page/gallery/larkmoor.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/larkmoor/preview-1600.webp (Template media asset)
- `amenity-caddie_1e4143ea.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/amenity-caddie_1e4143ea.png (Template media asset)
- `amenity-clubhouse_7e983a8f.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/amenity-clubhouse_7e983a8f.png (Template media asset)
- `amenity-range_86f26313.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/amenity-range_86f26313.png (Template media asset)
- `amenity-terrace_c9d7aab5.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/amenity-terrace_c9d7aab5.png (Template media asset)
- `format-casual_77e38a7c.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/format-casual_77e38a7c.png (Template media asset)
- `format-private_3e397b8d.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/format-private_3e397b8d.png (Template media asset)
- `format-tournament_5b21acde.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/format-tournament_5b21acde.png (Template media asset)
- `gallery-bunker-detail_ada1fd01.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/gallery-bunker-detail_ada1fd01.png (Template media asset)
- `gallery-clubhouse-dusk_c0cdf6a4.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/gallery-clubhouse-dusk_c0cdf6a4.png (Template media asset)
- `gallery-dawn-mist_beed4378.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/gallery-dawn-mist_beed4378.png (Template media asset)
- `gallery-tee-shot_68a27b5d.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/gallery-tee-shot_68a27b5d.png (Template media asset)
- `hero-fairway_2fb2bea0.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/hero-fairway_2fb2bea0.png (Template media asset)
- `hole-04-cliff_e82cfa61.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/hole-04-cliff_e82cfa61.png (Template media asset)
- `hole-11-dune_c16b581d.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/hole-11-dune_c16b581d.png (Template media asset)
- `hole-18-green_636d80fb.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/hole-18-green_636d80fb.png (Template media asset)
- `inquire-gate_1333c989.png` (image/png) — https://www.openlanding.page/templates/larkmoor/aistudio/inquire-gate_1333c989.png (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Hero (`Header.tsx`, `LarkmoorLogo.tsx`, `HeroSection.tsx`)** (`section-1`, mode: `native-whtml`): Refined sticky header with custom `LarkmoorLogo` and full-bleed coastal links hero establishing the private full-day buyout proposition.
2. **The Course & Formats (`CourseSection.tsx`, `FormatsSection.tsx`, `lib/larkmoor-data.ts`)** (`section-2`, mode: `native-whtml`): Hole-by-hole coastal links highlights, wind/yardage notes, and three distinct outing formats (Full-Day Tournament, Private Foursome Buyout, Twilight Outing).
3. **Amenities, Gallery & Rates (`AmenitiesSection.tsx`, `GallerySection.tsx`, `RatesSection.tsx`, `AssetFrame.tsx`)** (`section-3`, mode: `native-whtml`): Clubhouse dining, caddie program, photographic gallery plates, and transparent seasonal buyout rate ledger.
4. **Inquiry Form (`InquireSection.tsx`)** (`section-4`, mode: `native-whtml`): Accessible client-validated private-day inquiry form with clear demo confirmation state and zero network requests.
5. **Interactive Footer Golf Mini-Game (`FooterGolfGame.tsx`, `lib/golf-engine.ts`, `lib/golf-scene-builders.ts`, `lib/golf-audio.ts`, `FooterSection.tsx`)** (`section-5`, mode: `hybrid-embed`): Playable coastal putting/chipping mini-game built with pure, unit-tested physics (`golf-engine.ts`) and optional synthesized Web Audio feedback.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **LARKMOOR Scoped Styles** (`larkmoor-styles-1`, placement: `head`, 11187 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **LARKMOOR Interactive Runtime Bridge** (`larkmoor-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
