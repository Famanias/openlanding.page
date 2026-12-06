# Webflow MCP Import Prompt: HOLLOWAY (holloway)

Import the **HOLLOWAY** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/holloway
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/holloway-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/holloway.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "holloway" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "holloway", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/holloway-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`HOLLOWAY Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Hw Ivory` | `--hw-ivory` | `#F5F2EA` | `static_value` |
| `Color / Hw Stone` | `--hw-stone` | `#EBE5D8` | `static_value` |
| `Color / Hw Ink` | `--hw-ink` | `#262824` | `static_value` |
| `Color / Hw Oak` | `--hw-oak` | `#B88C60` | `static_value` |
| `Color / Hw Blue` | `--hw-blue` | `#A6BBC7` | `static_value` |
| `Color / Hw Burgundy` | `--hw-burgundy` | `#874C54` | `static_value` |
| `Color / Hw Graphite` | `--hw-graphite` | `#777974` | `static_value` |
| `Color / Hw Line` | `--hw-line` | `rgba(38, 40, 36, 0.16)` | `static_value` |
| `Color / Hw Line Strong` | `--hw-line-strong` | `rgba(38, 40, 36, 0.42)` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `HOLLOWAY` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `holloway.webp` (image/webp) — https://www.openlanding.page/gallery/holloway.webp (Gallery preview capture)
- `media_1794194592847_a9b4e794.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194592847_a9b4e794.jpg (Template media asset)
- `media_1794194594829_37ab8701.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194594829_37ab8701.jpg (Template media asset)
- `media_1794194704917_4d1b5c9a.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194704917_4d1b5c9a.jpg (Template media asset)
- `media_1794194708206_6fb211e9.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194708206_6fb211e9.jpg (Template media asset)
- `media_1794194749952_956cc08d.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194749952_956cc08d.jpg (Template media asset)
- `media_1794194756715_8d20274a.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194756715_8d20274a.jpg (Template media asset)
- `media_1794194758673_e9718705.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194758673_e9718705.jpg (Template media asset)
- `media_1794194761126_a6ccdadf.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194761126_a6ccdadf.jpg (Template media asset)
- `media_1794194778938_fa17098a.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194778938_fa17098a.jpg (Template media asset)
- `media_1794194783345_85ce84ca.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194783345_85ce84ca.jpg (Template media asset)
- `media_1794194785348_d59ceb3a.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194785348_d59ceb3a.jpg (Template media asset)
- `media_1794194788018_d5d7ded4.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194788018_d5d7ded4.jpg (Template media asset)
- `media_1794194790806_e9f9329a.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794194790806_e9f9329a.jpg (Template media asset)
- `media_1794195490262_2df90160.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/media_1794195490262_2df90160.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/holloway/preview-1600.webp (Template media asset)
- `r1-footer.png` (image/png) — https://www.openlanding.page/templates/holloway/r1-footer.png (Template media asset)
- `r1-hero.png` (image/png) — https://www.openlanding.page/templates/holloway/r1-hero.png (Template media asset)
- `r1-mobile.png` (image/png) — https://www.openlanding.page/templates/holloway/r1-mobile.png (Template media asset)
- `r1-studio.png` (image/png) — https://www.openlanding.page/templates/holloway/r1-studio.png (Template media asset)
- `r2-footer.png` (image/png) — https://www.openlanding.page/templates/holloway/r2-footer.png (Template media asset)
- `r2-hero.png` (image/png) — https://www.openlanding.page/templates/holloway/r2-hero.png (Template media asset)
- `r2-studio-interacted.png` (image/png) — https://www.openlanding.page/templates/holloway/r2-studio-interacted.png (Template media asset)
- `00-hero-room-scene.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/holloway/00-hero-room-scene.jpg (Template media asset)
- `01-empty-room-base.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/01-empty-room-base.webp (Template media asset)
- `02-sofa-alpha.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/02-sofa-alpha.webp (Template media asset)
- `03-chair-alpha.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/03-chair-alpha.webp (Template media asset)
- `04-table-alpha.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/04-table-alpha.webp (Template media asset)
- `05-shelf-alpha.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/05-shelf-alpha.webp (Template media asset)
- `06-lamp-alpha.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/06-lamp-alpha.webp (Template media asset)
- `07-wood-texture.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/07-wood-texture.webp (Template media asset)
- `08-fabric-texture.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/08-fabric-texture.webp (Template media asset)
- `09-stone-texture.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/09-stone-texture.webp (Template media asset)
- `10-lifestyle-room.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/10-lifestyle-room.webp (Template media asset)
- `11-assembly-detail.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/11-assembly-detail.webp (Template media asset)
- `12-room-floor-plan.svg` (image/svg+xml) — https://www.openlanding.page/templates/holloway/holloway/12-room-floor-plan.svg (Template media asset)
- `13-collection-room-scene.jpg` (image/jpeg) — https://www.openlanding.page/templates/holloway/holloway/13-collection-room-scene.jpg (Template media asset)
- `footer-reference.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/footer-reference.webp (Template media asset)
- `hero-reference.webp` (image/webp) — https://www.openlanding.page/templates/holloway/holloway/hero-reference.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Full-Bleed Architectural Hero & Navigation (`HollowayHero.tsx`, `HollowayNav.tsx`)** (`section-1`, mode: `native-whtml`): — `min-h-screen` sunlit room scene (`/templates/holloway/holloway/00-hero-room-scene.jpg`), top `<HollowayNav />` (`HOLLOWAY` wordmark, `COLLECTION`, `ROOM STUDIO`, `MATERIALS`, `ABOUT` links, mobile `INDEX` dropdown), left/right drafting ruler numerals (`LEFT_RULER_NUMS`, `RIGHT_RULER_NUMS`), eyebrow `"A STUDY IN MODULAR LIVING — NO. 092"`, display `<h1>` `"SPACE, MADE PERSONAL."`, subtitle `"Thoughtful pieces. Infinite arrangements. A room that becomes yours."`, `"EXPLORE THE ROOM"` + `"VIEW THE COLLECTION"` CTAs, and an interactive bottom instrument strip selecting any of the 5 `ORDERED_FURNITURE_IDS` plus reset.
2. **Collection Overview & Typology Ledger (`CollectionOverview.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#collection` (`01 / MODULAR COLLECTION SYSTEM`, `SCALE 1:20`). Left 5 columns present `"OBJECTS PROPORTIONED FOR EVOLVING ROOMS."` and an interactive `role="tablist"` over `FURNITURE_CATALOG` (`01` `Atelier 01 Modular Sofa` `HW-092-S1` `3 × 2 Cells`, `02` `Vesper Lounge Chair` `HW-092-C2` `2 × 2 Cells`, `03` `Plinth Low Table` `HW-092-T3` `1 × 1 Cell`, `04` `Cadence Open Shelving` `HW-092-SH4` `1 × 3 Cells`, `05` `Column Floor Lamp` `HW-092-L5` `1 × 1 Cell`); right 7 columns inspect the active piece photograph and dimensions with `"Inspect in Room Studio"`.
3. **Interactive 12 × 8 Room Design Studio (`RoomStudio.tsx`, `RoomCanvas.tsx`, `FurnitureControls.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#room-studio` (`02 / INTERACTIVE ROOM DESIGN STUDIO`, `REF. 12-ROOM-FLOOR-PLAN`). Pairs `<RoomCanvas />` (`768×600` interactive SVG drafting sheet with `12 × 8` `48px` grid, column numerals `01–12`, row letters `A–H`, reserved `blockedCells` for service fixture & entry clearance, hover placement validity ghost, collision highlights, and `"VIEW STATIC CAD SHEET"` toggle showing `12-room-floor-plan.svg`) with `<FurnitureControls />` (5 module buttons, 4-way directional nudge, `90°` rotate button, 3 `ROOM_PRESETS`—`Canonical`, `Reading Sanctuary`, `Architect’s Atelier`—live `openPercentage`, `"Reset"`, and `"Copy Schedule"`).
4. **Featured Objects & Material Palette (`FeaturedObjects.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#materials` (`03 / FEATURED OBJECTS & MATERIAL PALETTE`, `ARCHIVE 092-M`). Displays three tactile `MATERIAL_STUDIES` (`MAT-W07` Oiled Quartersawn Walnut & Oak, `MAT-F09` Powder-Blue Architectural Wool Weave, `MAT-S08` Warm Mineral Lime & Travertine Finish) pairing close-up material swatches with isolated furniture cutouts and quick-select studio actions.
5. **Design Philosophy & Joinery Craft (`DesignPhilosophy.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#about` (`04 / DESIGN PHILOSOPHY & JOINERY CRAFT`). Full-width `16:9` lifestyle studio plate (`FIG. 04`) above an asymmetric joinery study (`FIG. 05 — THREE-WAY INTERLOCKING TIMBER JOINT`), `"THE HOME AS AN EVOLVING COMPOSITION."`, and three hairline editorial tenets.
6. **Final Transition & Inquiry Dossier (`FinalTransition.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#transition` over `13-collection-room-scene.jpg` with `"MAKE ROOM FOR WHAT MATTERS."`, `"DESIGN YOUR SPACE"` + `"EXPLORE THE COLLECTION"` links, and an expandable local inquiry dossier (`#studio-inquiries`) validating name and email client-side without network calls.
7. **Measured Architectural Footer (`HollowayFooter.tsx`)** (`section-7`, mode: `native-whtml`): — `#F3EFE6` ground topped by a full-width rule with 5 vertical ruler ticks, oversized `"HOLLOWAY"` wordmark (`"OBJECTS FOR THE SPACES WE LIVE IN."`), and 3 navigation columns (`01 / EXPLORE`, `02 / INFORMATION`, `03 / CONNECT`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **HOLLOWAY Scoped Styles** (`holloway-styles-1`, placement: `head`, 1692 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **HOLLOWAY Interactive Runtime Bridge** (`holloway-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
