# Webflow MCP Import Prompt: solway (solway)

Import the **solway** (Architectural Retreats) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/solway
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/solway-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/solway

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "solway" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "solway", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/solway-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`solway Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0A0B0A` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F2EC` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#5C6350` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `var(--font-cormorant)` | Fallback: `Georgia, Times New Roman, serif` |
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `solway` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `solway.webp` (image/webp) — https://www.openlanding.page/gallery/solway.webp (Gallery preview capture)
- `hero-highland-twilight.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/hero-highland-twilight.jpg (Template media asset)
- `horizon-prefooter-dusk.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/horizon-prefooter-dusk.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/solway/preview-1600.webp (Template media asset)
- `sanctuary-aurland-ridge.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-aurland-ridge.jpg (Template media asset)
- `sanctuary-harris-machair.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-harris-machair.jpg (Template media asset)
- `sanctuary-kalsoy-cliff.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-kalsoy-cliff.jpg (Template media asset)
- `sanctuary-torridon-bothy.jpg` (image/jpeg) — https://www.openlanding.page/templates/solway/sanctuary-torridon-bothy.jpg (Template media asset)
- `solway-emblem.svg` (image/svg+xml) — https://www.openlanding.page/templates/solway/solway-emblem.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Obsidian Navbar & Mobile Drawer (`Navbar.tsx`)** (`section-1`, mode: `native-whtml`): — Fixed `h-16 md:h-20` bar transitioning past `36px` scroll (`bg-[#0A0B0A]/80 backdrop-blur-md`). Displays `/templates/solway/solway-emblem.svg` + `"solway"`, 5 anchor links (`Sanctuaries` -> `#sanctuaries`, `Seasons` -> `#seasons`, `Residents` -> `#residents`, `Membership` -> `#membership`, `Almanac` -> `#almanac`), `"Inquire"` (`Creative Residency`), magnetic `"Reserve Stay"` pill (`Private Stay`), and a mobile drawer button (`Escape` closes).
2. **Twilight Landscape Hero & Availability Finder (`HeroSection.tsx`, `HeroMistCanvas.tsx`)** (`section-2`, mode: `hybrid-embed`): — Section `#top` (`min-h-[94vh]`) parallax-scrolling `/templates/solway/hero-highland-twilight.jpg` behind 5 drifting `MIST_BANKS` rendered on `<canvas>`. Left 7 columns display `"Off-Grid Architectural Sanctuaries · 57°N — 62°N"` and word-revealed `"Quiet architecture for / long northern light."`; right 5 columns house a smoked-glass `"Stay Availability Finder"` selecting `REGION_OPTIONS` (`All Regions`, `Scottish Highlands`, `Faroe Islands`, `Western Norway`, `Outer Hebrides`), `HERO_SEASON_OPTIONS` (`Winter Hearth`, `Vernal Light`, `Midnight Sun`, `Autumn Mist`), and `HERO_STAY_TYPES` (`Private Stay · 3–10 Nights`, `Residency · 14–60 Days`) to filter `#sanctuaries` or open `ReservationModal`.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Architectural Ethos Band (`EthosSection.tsx`)** (`section-3`, mode: `native-whtml`): — Hairline-framed 12-column band pairing a word-revealed vernacular restoration statement on the left (`lg:col-span-7`) with a 3-row `<dl>` (`08 Sanctuaries`, `100% Off-Grid`, `Hardware Kill-Switch`) on the right.
4. **Sanctuary Collection & Dossier Modal (`SanctuaryCollection.tsx`, `SanctuaryDossierModal.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#sanctuaries` (`The Collection`) provides a `layoutId="landscape-pill"` tablist (`All Landscapes`, `Highland Stone`, `Fjord Timber`, `Coastal Cliff`), region-filter notice banner, and 2-column `ScrubbedCurtain` grid of `SANCTUARIES` (`SLW · 01 Torridon Bothy` `£680/night`, `SLW · 02 Kalsoy Cliff House` `£740/night`, `SLW · 03 Aurland Ridge Cabin` `£890/night`, `SLW · 04 Harris Machair Pavilion` `£620/night`). Clicking a card opens `SanctuaryDossierModal` (`role="dialog"`) with architectural notes, 5-row specs, seasonal rate schedule, and `"Request Dates"` trigger.
5. **Four-Season Provisions Stage (`SeasonsStage.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#seasons` (`"Every season reshapes the house."`) presents a centered 4-tab `layoutId="season-tab"` switcher (`Vernal · Spring`, `Solstice · Summer`, `Moorland · Autumn`, `Polar · Winter`) syncing a `ScrubbedCurtain` photograph, smoked-glass telemetry card (`daylight`, `meanTemp`, `tideWind`, `hearthReady`), and 3 seasonal provisions (`Larder Box`, `Field Craft`, `Studio Kit`).
6. **Resident Archive Voices (`ResidentVoices.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#residents` (`Resident Archive`) renders a cyclic pull-quote stage (`RESIDENT_VOICES`: Elena Vance, Henrik Lind, Maren Solberg) with `01 / 03` counter (`formatIndexNumber`) and directional `AnimatePresence` transitions (`getNextResidentIndex`).
7. **Access & Keyholder Fellowship (`MembershipSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#membership` (`"Two ways to inhabit Solway."`) toggles focus between `Private Stay` (`STAY_FEATURES`) and `Keyholder Fellowship` (`KEYHOLDER_FEATURES`, `60 annual fellows · Equivalent to £300/night across 14 annual nights`) across two ledger cards wired to `ReservationModal`.
8. **Horizon Banner, Bayer-Dithered Footer & Reservation Modal (`FooterSection.tsx`, `FooterAtmosphereCanvas.tsx`, `ReservationModal.tsx`)** (`section-8`, mode: `native-whtml`): — Pre-footer `"Step outside the signal."` banner (`/templates/solway/horizon-prefooter-dusk.jpg`) above `#almanac` (`bg-[#070807]`) backed by `FooterAtmosphereCanvas` (`7px` cell grid, ~`24fps` ordered 4×4 Bayer dithering with `SOLWAY_DITHER_PALETTE` and pointer mist bloom). Includes `concierge@solway.stays` and a locally validated Seasonal Almanac email form (`validateAlmanacEmail`). `ReservationModal` validates stay format, sanctuary, season, guest count (`1–6`), full name, and email (`validateReservationInquiry`), returning a deterministic receipt code (`SLW-2026-XXX` via `generateInquiryReference`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **solway Scoped Styles** (`solway-styles-1`, placement: `head`, 463 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **solway Interactive Runtime Bridge** (`solway-runtime-1`, placement: `footer`, 270 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
