# Webflow MCP Import Prompt: ORBIT & BEYOND (orbitbeyond)

Import the **ORBIT & BEYOND** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/orbitbeyond
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/orbitbeyond-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/orbitbeyond.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "orbitbeyond" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "orbitbeyond", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/orbitbeyond-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`ORBIT & BEYOND Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Deep Space` | `--bg-deep-space` | `#030812` | `static_value` |
| `Color / Bg Midnight Navy` | `--bg-midnight-navy` | `#091525` | `static_value` |
| `Color / Bg Lunar Shadow` | `--bg-lunar-shadow` | `#1E2A36` | `static_value` |
| `Color / Text Regolith Silver` | `--text-regolith-silver` | `#AAB7C4` | `static_value` |
| `Color / Text Frost White` | `--text-frost-white` | `#EDF6FD` | `static_value` |
| `Color / Accent Earth Cyan` | `--accent-earth-cyan` | `#8DE9FF` | `static_value` |
| `Color / Accent Mission Blue` | `--accent-mission-blue` | `#178CFA` | `static_value` |
| `Color / Accent Habitat Warmth` | `--accent-habitat-warmth` | `#F6C98C` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Serif` | `--font-serif` | `Instrument Serif` | Google Font: `Instrument Serif` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Fallback: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` |
| `Font / Instrument Serif` | `--font-instrument-serif` | `Instrument Serif` | Google Font: `Instrument Serif` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `ORBIT & BEYOND` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `orbitbeyond.webp` (image/webp) — https://www.openlanding.page/gallery/orbitbeyond.webp (Gallery preview capture)
- `01-hero-lunar-clean.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/01-hero-lunar-clean.webp (Template media asset)
- `02-hero-lunar-loop.mp4` (video/mp4) — https://www.openlanding.page/templates/orbitbeyond/02-hero-lunar-loop.mp4 (Template media asset)
- `03-orbital-transit.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/03-orbital-transit.webp (Template media asset)
- `04-habitat-interior.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/04-habitat-interior.webp (Template media asset)
- `05-lunar-rover-excursion.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/05-lunar-rover-excursion.webp (Template media asset)
- `06-final-earthrise.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/06-final-earthrise.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/preview-1600.webp (Template media asset)
- `r1-desktop-habitat.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r1-desktop-habitat.png (Template media asset)
- `r1-desktop-hero.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r1-desktop-hero.png (Template media asset)
- `r1-desktop-mission-dialog.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r1-desktop-mission-dialog.png (Template media asset)
- `r2-desktop-footer.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r2-desktop-footer.png (Template media asset)
- `r2-desktop-habitat.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r2-desktop-habitat.png (Template media asset)
- `r2-desktop-mission-dialog.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r2-desktop-mission-dialog.png (Template media asset)
- `r2-mobile-hero.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r2-mobile-hero.png (Template media asset)
- `r3-distilled-configurator.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r3-distilled-configurator.png (Template media asset)
- `r3-distilled-departure.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r3-distilled-departure.png (Template media asset)
- `r3-distilled-hero.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r3-distilled-hero.png (Template media asset)
- `r3-distilled-itinerary.png` (image/png) — https://www.openlanding.page/templates/orbitbeyond/r3-distilled-itinerary.png (Template media asset)
- `01-hero-lunar-clean.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/01-hero-lunar-clean.webp (Template media asset)
- `02-hero-lunar-loop.mp4` (video/mp4) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/02-hero-lunar-loop.mp4 (Template media asset)
- `03-orbital-transit.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/03-orbital-transit.webp (Template media asset)
- `04-habitat-interior.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/04-habitat-interior.webp (Template media asset)
- `05-lunar-rover-excursion.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/05-lunar-rover-excursion.webp (Template media asset)
- `06-final-earthrise.webp` (image/webp) — https://www.openlanding.page/templates/orbitbeyond/orbit-beyond/06-final-earthrise.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed HUD Header & Mobile Menu (`OrbitHeader.tsx`)** (`section-1`, mode: `native-whtml`): — Fixed header transitioning past `36px` scroll (`bg-[#030812]/72 backdrop-blur-md`). Displays an animated SVG orbiting-ring emblem + `"ORBIT & BEYOND"` (`#lunar-arrival`), 4 desktop links (`THE JOURNEY` -> `#the-journey`, `THE STAY` -> `#the-habitat`, `EXPERIENCE` -> `#lunar-experiences`, `MISSION PREVIEW` -> `#mission-configurator`), `"RESERVE"` primary pill, and a mobile menu toggle (`Escape` & click-outside close).
2. **Lunar Arrival Video Hero (`LunarHero.tsx`, `CinematicMedia.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#lunar-arrival` (`min-h-[100svh]`) layering clean poster `/templates/orbitbeyond/orbit-beyond/01-hero-lunar-clean.webp` underneath a muted looping `<video>` (`02-hero-lunar-loop.mp4`) auto-paused by `IntersectionObserver`, `visibilitychange`, reduced motion, or an open teaser modal. Displays `"EST. 2045"` and `"MISSION PREVIEW / CONCEPT"` HUD pills, `"BOOK YOUR WEEKEND / ON THE MOON."`, `"RESERVE YOUR SEAT"` + `"WATCH TEASER"` (opening an accessible `role="dialog"` video modal with fallback to `#the-journey` if video fails), and `"SCROLL ↓"`. Scroll scrubs foreground copy down (`yPercent: 18`, `scale: 0.94`, `opacity: 0.12`).
3. **Cislunar Departure Ledger (`DepartureJourney.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#the-journey` (`01 · THE DEPARTURE`, `"A LITTLE FURTHER FROM ORDINARY."`) pairs a 4-column `role="tablist"` (`DEPARTURE_STAGES`: `01 / LAUNCH` `410 KM LEO` `7.67 KM/S` `T+00:42`, `02 / TRANSFER` `192,400 KM` `1.42 KM/S` `T+09:15`, `03 / ARRIVAL` `0.0 KM` `0.166 G` `T+14:00`) with an 8-column `/templates/orbitbeyond/orbit-beyond/03-orbital-transit.webp` viewport and SVG trajectory markers synced to `ScrollTrigger` progress until manual tab selection.
4. **Panoramic Habitat Explorer (`HabitatExplorer.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#the-habitat` (`02 · THE HABITAT`, `"YOUR WINDOW TO EVERYTHING."`, `"Home, but somewhere entirely new."`) provides pill tabs and coordinate pins over `/templates/orbitbeyond/orbit-beyond/04-habitat-interior.webp` for 3 `HABITAT_HOTSPOTS` (`01 / EARTHRISE LOUNGE` `25%, 68%` `2700K Amber Coves`, `02 / SLEEP POD` `48%, 49%` `Dual-tier acoustic berths`, `03 / OBSERVATION DECK` `83%, 46%` `160° Field of View`), scaling the rounded frame from `0.93` (`40px` radius) to `1` (`28px` radius) on scroll.
5. **72-Hour Lunar Weekend Itinerary (`SeventyTwoHours.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#seventy-two-hours` (`03 · 72 HOURS`, `"72 HOURS. AN ENTIRELY NEW PERSPECTIVE."`) pairs a 4-column vertical timeline tablist (`ITINERARY_DAYS`: `DAY 01 / LANDING` `Arrival Under a Blue Moon`, `DAY 02 / EXPLORE` `Across the Silent Crater Rim`, `DAY 03 / RETURN` `Earthward Horizon & Ascent`) with an animated `#178CFA` progress rail and an 8-column `AnimatePresence` clip-path stage showing photography, elevation, and 3 timed highlights per day.
6. **Beyond the Dome Excursions (`LunarExperiences.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#lunar-experiences` (`04 · BEYOND THE DOME`, `"THE SURFACE IS JUST THE BEGINNING."`) showcases two alternating 12-column plates (`LUNAR_EXPERIENCES`: `01 · SURFACE EXCURSION` `LOW-GRAVITY WALK` with dashed `#8DE9FF` crater-ridge SVG overlay and `05-lunar-rover-excursion.webp`, and `02 · HABITAT SANCTUARY` `THE EARTHRISE LOUNGE` with `#F6C98C` reticle and `04-habitat-interior.webp`), each opening a detail modal or pre-configuring `MissionConfigurator` via `onSelectForMission`.
7. **Interactive Mission Configurator & Dossier Modal (`MissionConfigurator.tsx`, `MissionPreviewDialog.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#mission-configurator` (`05 · YOUR MISSION`, `"MAKE THE WEEKEND YOURS."`) displays `"ILLUSTRATIVE MISSION PLANNER — NO REAL FLIGHTS OR BOOKINGS."` and a tilt-scrubbed (`rotateX: 4deg -> 0deg`) `.liquid-glass` console. Visitors toggle `style` (`EARTHRISE RETREAT` vs `CRATER EXPLORER`), `party` (`1`, `2`, `4`), `nights` (`2` / `48 HRS` vs `3` / `72 HRS`), and `roverWalk` (`4.2 KM`), updating the live preview photo, SVG orbital profile, `scheduleOutline`, clipboard copy (`formatMissionBriefText`), reset (`DEFAULT_MISSION_PLAN`), and `MissionPreviewDialog` (which supports copying or `.txt` download of `orbit-beyond-2045-<code >.txt`).
8. **The Final Horizon Footer (`FinalHorizon.tsx`)** (`section-8`, mode: `native-whtml`): — Footer `#final-horizon` (`06 · THE FINAL HORIZON`, `"SEE YOU ON THE other side."`) frames `/templates/orbitbeyond/orbit-beyond/06-final-earthrise.webp` with scroll parallax (`scale: 1.07` -> `1`, `yPercent: 6` -> `0`), dashed orbital arc SVG, `"PREVIEW YOUR MISSION"` CTA, and bottom navigation grid.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **ORBIT & BEYOND Scoped Styles** (`orbitbeyond-styles-1`, placement: `head`, 2433 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **ORBIT & BEYOND Interactive Runtime Bridge** (`orbitbeyond-runtime-1`, placement: `footer`, 278 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
