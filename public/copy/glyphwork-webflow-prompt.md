# Webflow MCP Import Prompt: GLYPHWORK (glyphwork)

Import the **GLYPHWORK** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/glyphwork
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/glyphwork-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/glyphwork.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "glyphwork" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "glyphwork", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/glyphwork-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`GLYPHWORK Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Gw Milk` | `--gw-milk` | `#F7F7F0` | `static_value` |
| `Color / Gw Ink` | `--gw-ink` | `#111111` | `static_value` |
| `Color / Gw Magenta` | `--gw-magenta` | `#F02F83` | `static_value` |
| `Color / Gw Yellow` | `--gw-yellow` | `#E5F56B` | `static_value` |
| `Color / Gw Violet` | `--gw-violet` | `#6E57D5` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#0B0B0B` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `system-ui` | System font stack |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Gw Tracking` | `--gw-tracking` | `-0.004em` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `GLYPHWORK` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `glyphwork.webp` (image/webp) — https://www.openlanding.page/gallery/glyphwork.webp (Gallery preview capture)
- `distilled-applications.png` (image/png) — https://www.openlanding.page/templates/glyphwork/distilled-applications.png (Template media asset)
- `distilled-hero.png` (image/png) — https://www.openlanding.page/templates/glyphwork/distilled-hero.png (Template media asset)
- `distilled-inspector.png` (image/png) — https://www.openlanding.page/templates/glyphwork/distilled-inspector.png (Template media asset)
- `distilled-licensing.png` (image/png) — https://www.openlanding.page/templates/glyphwork/distilled-licensing.png (Template media asset)
- `media_1794187736465_ab07586f.jpg` (image/jpeg) — https://www.openlanding.page/templates/glyphwork/media_1794187736465_ab07586f.jpg (Template media asset)
- `media_1794187738679_e92b5440.jpg` (image/jpeg) — https://www.openlanding.page/templates/glyphwork/media_1794187738679_e92b5440.jpg (Template media asset)
- `media_1794187740876_ff5d99c6.jpg` (image/jpeg) — https://www.openlanding.page/templates/glyphwork/media_1794187740876_ff5d99c6.jpg (Template media asset)
- `media_1794187741796_a2822c8e.jpg` (image/jpeg) — https://www.openlanding.page/templates/glyphwork/media_1794187741796_a2822c8e.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/glyphwork/preview-1600.webp (Template media asset)
- `r1-desktop-footer.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r1-desktop-footer.png (Template media asset)
- `r1-desktop-hero.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r1-desktop-hero.png (Template media asset)
- `r1-desktop-inspector.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r1-desktop-inspector.png (Template media asset)
- `r1-mobile-hero.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r1-mobile-hero.png (Template media asset)
- `r2-desktop-applications.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r2-desktop-applications.png (Template media asset)
- `r2-desktop-footer.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r2-desktop-footer.png (Template media asset)
- `r2-desktop-hero.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r2-desktop-hero.png (Template media asset)
- `r2-final-hero.png` (image/png) — https://www.openlanding.page/templates/glyphwork/r2-final-hero.png (Template media asset)
- `02-application-poster.webp` (image/webp) — https://www.openlanding.page/templates/glyphwork/glyphwork/02-application-poster.webp (Template media asset)
- `03-application-packaging.webp` (image/webp) — https://www.openlanding.page/templates/glyphwork/glyphwork/03-application-packaging.webp (Template media asset)
- `footer-reference.webp` (image/webp) — https://www.openlanding.page/templates/glyphwork/glyphwork/footer-reference.webp (Template media asset)
- `glyph-specimen.svg` (image/svg+xml) — https://www.openlanding.page/templates/glyphwork/glyphwork/glyph-specimen.svg (Template media asset)
- `header-reference.webp` (image/webp) — https://www.openlanding.page/templates/glyphwork/glyphwork/header-reference.webp (Template media asset)
- `02-application-poster.webp` (image/webp) — https://www.openlanding.page/assets/glyphwork/02-application-poster.webp (Template media asset)
- `03-application-packaging.webp` (image/webp) — https://www.openlanding.page/assets/glyphwork/03-application-packaging.webp (Template media asset)
- `glyph-specimen.svg` (image/svg+xml) — https://www.openlanding.page/assets/glyphwork/glyph-specimen.svg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Vertical Instrument Rail (`RightRailNav.tsx`)** (`section-1`, mode: `native-whtml`): — On `lg+` screens, a fixed `52px`-wide right-hand rail (`bg-[#F7F7F0] border-l border-[#111111]`) split into a `34px` vertical navigation track (`.gw-vertical-rl` buttons for `01/SPECIMENS` -> `#hero-lab`, `02/VARIABLE` -> `#specimen-modes`, `03/FOUNDRY` -> `#applications`, `04/LICENSING` -> `#foundry-licensing`, interspersed with direct glyph-inspector chips `F`, `r`, `A`, `B`, `K`) and an `18px` millimeter ruler track (`96` ticks, major every `5`th tick). On mobile/tablet, renders a `h-10` sticky bar with `"GLYPHWORK"` badge and `01/LAB`, `02/MODES`, `03/GLYPH`, `04/LICENSE` buttons.
2. **Hero Live Specimen Laboratory (`HeroTypeLab.tsx` & `VariableControls.tsx`)** (`section-2`, mode: `native-whtml`): — Full-viewport (`min-h-screen`) stage `#hero-lab` with an upper-left corner-ticked `"GLYPHWORK"` foundry stamp (`INDIE TYPE FOUNDRY [EST 2024]` / `OPENLANDING COLLECTION 090`). The center specimen stage renders an editable `<input>` (`Display`), 2-row `<textarea>` (`Headline`), or 3-row `<textarea>` (`Paragraph`) overlaid by dynamic guide rails (`CAP-HEIGHT // 840pt` in `#F02F83`, `X-HEIGHT // 520pt` and `BASELINE // 0.00px` in `#6E57D5`), dashed side bounds, `CrosshairMark` SVGs, `nodes` markers, and `[EDITABLE TEST STRING]` focus shortcut. Below the stage sit `"TRY THE TYPEFACE ——— [ CLICK TO TEST RUN ] ↗"`, `"LICENSING FROM $49 ↘"`, `Display`/`Headline`/`Paragraph` buttons, `Undo`/`Reset` buttons, and the 4-column `VariableControls` slider strip (`WEIGHT [100..900]`, `WIDTH [50..150]`, `TRACKING [-100..100]`, `SLANT [0°..15°]`) with `29` bottom ruler ticks per cell.
3. **Specimen Modes & Waterfall Tester (`SpecimenModes.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#specimen-modes` (`02 // TYPE TESTER`) provides a control bar with `Display`/`Headline`/`Paragraph` mode tabs, `Aa`/`AA`/`aa` case transform toggles (`preserve`/`upper`/`lower`), and 4 preset triggers (`Preset 01`–`04` backed by `SPECIMEN_PRESETS`: `01 / GLYPHWORK STANDARD`, `02 / ULTRA CONDENSED`, `03 / EXTENDED MONOGRAPH`, `04 / TECHNICAL BODY`). Below the oversized live specimen input sits a clickable 3-row `WATERFALL_CUTS` table (`150 · Condensed`, `500 · Extended`, `900 · Ultra Display`) that sets `weight`, `width`, and `slant` on click or `Enter`/`Space`.
4. **Glyph Construction Microscope (`GlyphInspector.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#glyph-inspector` (`03 // GLYPH INSPECTOR`) features a `[×] Guides` toggle and a 12-column split. Left 7 columns render the selected character at `clamp(15rem, 25vw, 23rem)` over `/templates/glyphwork/glyphwork/glyph-specimen.svg` with mapped node pins (`extremum` in `#E5F56B` squares, `off-curve` in `#F02F83` circles, `on-curve` in `#6E57D5` circles). Right 5 columns present the 18-character selector grid (`G L Y P H W O R K A B F r g a e 0 1`), Unicode codepoint, full glyph name, and live `<dl>` metrics (`ADVANCE` in EM, `BEARINGS` LSB/RSB, `NODES` count) from `computeLiveGlyphMetrics`.
5. **Physical Applications Showcase (`ApplicationsShowcase.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#applications` (`04 // APPLICATIONS`, `PRINT & ARCHIVAL EDITIONS`) pairs a 7-column poster plate (`/templates/glyphwork/glyphwork/02-application-poster.webp`) and 5-column archival packaging plate (`/templates/glyphwork/glyphwork/03-application-packaging.webp`). Each carries a live variable-type badge echoing `specimenText` and an `"Apply Poster Axes ↗"` (`KUNSTHALLE`: `weight: 860, width: 142, tracking: -12, slant: 5`) or `"Apply Box Axes ↗"` (`MONOGRAPH`: `weight: 520, width: 82, tracking: 14, slant: 0`) button that updates axes and scrolls back to `#hero-lab`.
6. **Foundry Manifesto & Perpetual Licensing (`FoundryInfo.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#foundry-licensing` (`05 // FOUNDRY & LICENSING`, `PERPETUAL LICENSE`) pairs a Zürich/Geneva studio statement and `"Back to Type Lab ↑"` trigger with a 3-row `role="radiogroup"` selector for `LICENSE_TIERS` (`Desktop & Web Starter` `$49`, `Multi-Seat Editorial & Brand` `$140`, `Broadcast, Motion & Exhibition` `$290`), a workstation seat multiplier toggle (`1–5 Seats`, `6–25 Seats`, `26–100 Seats`), computed `quote.formattedTotal` via `calculateLicenseQuote`, and an `"Acquire License ↗"` button showing an accessible `role="status"` confirmation banner.
7. **Terminal Specimen Footer (`TerminalFooter.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#terminal-footer` (`SECT. 05 // TERMINAL FOOTER`, `GLYPHWORK ©`, `OPENLANDING TEMPLATE COLLECTION No. 090`) includes a `"TYPE TESTING AREA / TRY THE SYSTEM"` jump button, an `"ENTER EMAIL FOR SPECIMENS"` form validated locally with `validateSpecimenEmail` (generating a deterministic `SPEC-090-####` dispatch code with zero network traffic), a full-width interactive `"GLYPHWORK"` specimen word (`G` in `#F02F83`, `W` in `#6E57D5`, every letter clickable to inspect in `#glyph-inspector`) framed by `Cap-height`, `X-height`, `Baseline`, `+ 0.24`, and `1000 EM` notations, 4 editorial link columns (`01 // FONTS`, `02 // ACADEMICS`, `03 // STUDIO`, `04 // SOCIALS`) with tilted `#E5F56B` `"STAY INDEPENDENT"` badge, and a bottom calibration bar with millimeter strips and the 4 foundry swatches (`#F02F83`, `#6E57D5`, `#E5F56B`, `#111111`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **GLYPHWORK Scoped Styles** (`glyphwork-styles-1`, placement: `head`, 4697 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **GLYPHWORK Interactive Runtime Bridge** (`glyphwork-runtime-1`, placement: `footer`, 273 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
