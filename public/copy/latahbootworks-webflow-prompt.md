# Webflow MCP Import Prompt: Latah Bootworks (latahbootworks)

Import the **Latah Bootworks** (Heritage Work Boots) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/latahbootworks
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/latahbootworks-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/latahbootworks

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "latahbootworks" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "latahbootworks", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/latahbootworks-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Latah Bootworks Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#F4EFE6` | `static_value` |
| `Color / Paper 2` | `--color-paper-2` | `#E8E0D2` | `static_value` |
| `Color / Paper 3` | `--color-paper-3` | `#DBD0BE` | `static_value` |
| `Color / Ink` | `--color-ink` | `#1A1613` | `static_value` |
| `Color / Ink Secondary` | `--color-ink-secondary` | `#3A332C` | `static_value` |
| `Color / Ink Muted` | `--color-ink-muted` | `#554C43` | `static_value` |
| `Color / Dark` | `--color-dark` | `#171512` | `static_value` |
| `Color / Dark 2` | `--color-dark-2` | `#221F1B` | `static_value` |
| `Color / Dark Ink` | `--color-dark-ink` | `#F4EFE6` | `static_value` |
| `Color / Dark Ink Secondary` | `--color-dark-ink-secondary` | `#D0C9BD` | `static_value` |
| `Color / Dark Ink Muted` | `--color-dark-ink-muted` | `#A49B8E` | `static_value` |
| `Color / Rule Light` | `--color-rule-light` | `rgba(26, 22, 19, 0.14)` | `static_value` |
| `Color / Rule Dark` | `--color-rule-dark` | `rgba(244, 239, 230, 0.16)` | `static_value` |
| `Color / Scrim` | `--color-scrim` | `rgba(23, 21, 18, 0.42)` | `static_value` |
| `Color / Border Control` | `--color-border-control` | `#71665B` | `static_value` |
| `Color / Border Control Dark` | `--color-border-control-dark` | `#867E73` | `static_value` |
| `Color / Accent` | `--color-accent` | `#2F4F24` | `static_value` |
| `Color / Accent Hover` | `--color-accent-hover` | `#233C1B` | `static_value` |
| `Color / Accent Ink` | `--color-accent-ink` | `#F4EFE6` | `static_value` |
| `Color / Accent On Dark` | `--color-accent-on-dark` | `#9AC97E` | `static_value` |
| `Color / Focus` | `--color-focus` | `#1D3316` | `static_value` |
| `Color / Focus Dark` | `--color-focus-dark` | `#BCE2A3` | `static_value` |
| `Color / Hide 1964 Brown` | `--color-hide-1964-brown` | `#6A3924` | `static_value` |
| `Color / Hide 1964 Tan` | `--color-hide-1964-tan` | `#A6754B` | `static_value` |
| `Color / Hide Max Black` | `--color-hide-max-black` | `#2A2826` | `static_value` |
| `Color / Hide Cxl 8` | `--color-hide-cxl-8` | `#5B2327` | `static_value` |
| `Color / Hide Wc Buck` | `--color-hide-wc-buck` | `#8A4E27` | `static_value` |
| `Color / Stack Insole` | `--color-stack-insole` | `#C49F72` | `static_value` |
| `Color / Stack Midsole` | `--color-stack-midsole` | `#8F6540` | `static_value` |
| `Color / Stack Shank` | `--color-stack-shank` | `#6D747A` | `static_value` |
| `Color / Stack Brass` | `--color-stack-brass` | `#B5842E` | `static_value` |
| `Color / Stack Honey` | `--color-stack-honey` | `#C58E3C` | `static_value` |
| `Color / Error` | `--color-error` | `#9E251F` | `static_value` |
| `Color / Error Dark` | `--color-error-dark` | `#F59892` | `static_value` |
| `Color / St Bg A` | `--st-bg-a` | `#C9B59B` | `static_value` |
| `Color / St Bg B` | `--st-bg-b` | `#F2E9DB` | `static_value` |
| `Color / St Bg Deep` | `--st-bg-deep` | `#9E8464` | `static_value` |
| `Color / St Glow` | `--st-glow` | `#FAF4EA` | `static_value` |
| `Color / St Ink` | `--st-ink` | `#1A1613` | `static_value` |
| `Color / St Sub` | `--st-sub` | `#4A3F35` | `static_value` |
| `Color / St Solid` | `--st-solid` | `#1E1813` | `static_value` |
| `Color / St Accent` | `--st-accent` | `#2F4F24` | `static_value` |
| `Color / St Cta Bg` | `--st-cta-bg` | `#2F4F24` | `static_value` |
| `Color / St Cta Ink` | `--st-cta-ink` | `#F4EFE6` | `static_value` |
| `Color / St Pale` | `--st-pale` | `#F7F1E6` | `static_value` |
| `Color / St Giant` | `--st-giant` | `#FCF9F4` | `static_value` |
| `Color / St Sh` | `--st-sh` | `#2B1F14` | `static_value` |
| `Color / St Disc` | `--st-disc` | `#F4EFE6` | `static_value` |
| `Color / St Token Ink` | `--st-token-ink` | `#1A1613` | `static_value` |
| `Color / St Border` | `--st-border` | `#6F6357` | `static_value` |
| `Color / St Focus` | `--st-focus` | `#1D3316` | `static_value` |
| `Color / St Rule` | `--st-rule` | `color-mix(in srgb, var(--st-ink) 16%, transparent)` | `custom_value` |
| `Color / St Tray Bg` | `--st-tray-bg` | `color-mix(in srgb, var(--st-bg-b) 88%, var(--st-disc))` | `custom_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Zilla Slab` | `--font-zilla-slab` | `Zilla Slab` | Fallback: `system-ui, sans-serif` |
| `Font / Instrument Sans` | `--font-instrument-sans` | `Instrument Sans` | Fallback: `system-ui, sans-serif` |
| `Font / Fira Mono` | `--font-fira-mono` | `Fira Mono` | Fallback: `system-ui, sans-serif` |
| `Font / Display` | `--font-display` | `var(--font-zilla-slab)` | Fallback: `Georgia, serif` |
| `Font / Body` | `--font-body` | `var(--font-instrument-sans)` | Fallback: `system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-fira-mono)` | Fallback: `ui-monospace, SFMono-Regular, monospace` |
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
| `Size / Radius Xs` | `--radius-xs` | `0.375rem` | `static_value` |
| `Size / Radius Input` | `--radius-input` | `0.75rem` | `static_value` |
| `Size / Radius Card` | `--radius-card` | `1rem` | `static_value` |
| `Size / Radius Media` | `--radius-media` | `1.25rem` | `static_value` |
| `Size / Radius Pill` | `--radius-pill` | `9999px` | `static_value` |
| `Size / Nav Height` | `--nav-height` | `4rem` | `static_value` |
| `Size / Walkin Runway Desktop` | `--walkin-runway-desktop` | `320svh` | `static_value` |
| `Size / Walkin Runway Mobile` | `--walkin-runway-mobile` | `240svh` | `static_value` |
| `Size / Carousel Unit` | `--carousel-unit` | `5rem` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Latah Bootworks` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `latahbootworks.webp` (image/webp) — https://www.openlanding.page/gallery/latahbootworks.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/preview-1600.webp (Template media asset)
- `atelier-spokane_1dcb1791.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/atelier-spokane_1dcb1791.webp (Template media asset)
- `boot-builderpro-cutout_ba313b7f.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-builderpro-cutout_ba313b7f.webp (Template media asset)
- `boot-builderpro_b0056126.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-builderpro_b0056126.webp (Template media asset)
- `boot-falcon-cutout_1188d5d5.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-falcon-cutout_1188d5d5.webp (Template media asset)
- `boot-falcon_24e60b02.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-falcon_24e60b02.webp (Template media asset)
- `boot-hotshot-cutout_2b6e6402.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-hotshot-cutout_2b6e6402.webp (Template media asset)
- `boot-hotshot_37d7a749.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-hotshot_37d7a749.webp (Template media asset)
- `boot-lineman_e5e95a4d.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-lineman_e5e95a4d.webp (Template media asset)
- `boot-mocwork_410bd0cc.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-mocwork_410bd0cc.webp (Template media asset)
- `boot-overlander-cutout_24685182.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-overlander-cutout_24685182.webp (Template media asset)
- `boot-overlander_b527d12e.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-overlander_b527d12e.webp (Template media asset)
- `boot-packer_6d9d86ea.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-packer_6d9d86ea.webp (Template media asset)
- `boot-ranger_048327c0.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-ranger_048327c0.webp (Template media asset)
- `boot-station_3dab8663.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-station_3dab8663.webp (Template media asset)
- `boot-urbanlogger_4510247e.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/boot-urbanlogger_4510247e.webp (Template media asset)
- `fittrace-sheet_557cd75d.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/fittrace-sheet_557cd75d.webp (Template media asset)
- `hide-cxl-8_31f5bfe8.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/hide-cxl-8_31f5bfe8.webp (Template media asset)
- `hide-max-black-roughout_fa39f3da.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/hide-max-black-roughout_fa39f3da.webp (Template media asset)
- `hide-seidel-brown_da6c1e23.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/hide-seidel-brown_da6c1e23.webp (Template media asset)
- `hide-seidel-tan_b7117af4.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/hide-seidel-tan_b7117af4.webp (Template media asset)
- `hide-wc-buck_d94fb8d0.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/hide-wc-buck_d94fb8d0.webp (Template media asset)
- `og-latah_f0b797df.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/og-latah_f0b797df.webp (Template media asset)
- `repair-bench-slide_2248340b.mp4` (video/mp4) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-bench-slide_2248340b.mp4 (Template media asset)
- `repair-competitor-pnw-rebuild_46727dd8.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-competitor-pnw-rebuild_46727dd8.webp (Template media asset)
- `repair-deep-clean-condition_d839b4c2.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-deep-clean-condition_d839b4c2.webp (Template media asset)
- `repair-factory-resole_6eaabd52.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-factory-resole_6eaabd52.webp (Template media asset)
- `repair-gusset-replacement_9ec9102d.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-gusset-replacement_9ec9102d.webp (Template media asset)
- `repair-standard-rebuild_7cdcc132.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-standard-rebuild_7cdcc132.webp (Template media asset)
- `repair-teardown-rebuilt_032c4d25.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/repair-teardown-rebuilt_032c4d25.webp (Template media asset)
- `step-clicking_c9b2f782.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/step-clicking_c9b2f782.webp (Template media asset)
- `step-heel_b1c045a1.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/step-heel_b1c045a1.webp (Template media asset)
- `step-lasting-pull_83af299c.mp4` (video/mp4) — https://www.openlanding.page/templates/latahbootworks/aistudio/step-lasting-pull_83af299c.mp4 (Template media asset)
- `step-lasting_b58f55bd.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/step-lasting_b58f55bd.webp (Template media asset)
- `step-welt_9df9cb38.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/step-welt_9df9cb38.webp (Template media asset)
- `wear-heritage_533f0ada.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/wear-heritage_533f0ada.webp (Template media asset)
- `wear-ironwork_bdcca490.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/wear-ironwork_bdcca490.webp (Template media asset)
- `wear-timber_afea6cae.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/wear-timber_afea6cae.webp (Template media asset)
- `wear-wildland_6bc3f4e3.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/aistudio/wear-wildland_6bc3f4e3.webp (Template media asset)
- `boot-builderpro-cutout-1600.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-builderpro-cutout-1600.webp (Template media asset)
- `boot-builderpro-cutout-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-builderpro-cutout-800.webp (Template media asset)
- `boot-falcon-cutout-1600.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-falcon-cutout-1600.webp (Template media asset)
- `boot-falcon-cutout-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-falcon-cutout-800.webp (Template media asset)
- `boot-hotshot-cutout-1600.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-hotshot-cutout-1600.webp (Template media asset)
- `boot-hotshot-cutout-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-hotshot-cutout-800.webp (Template media asset)
- `boot-overlander-cutout-1600.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-overlander-cutout-1600.webp (Template media asset)
- `boot-overlander-cutout-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/boot-overlander-cutout-800.webp (Template media asset)
- `hero-walk-in-end-1280.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/hero-walk-in-end-1280.webp (Template media asset)
- `hero-walk-in-end-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/hero-walk-in-end-800.webp (Template media asset)
- `hero-walk-in-start-1280.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/hero-walk-in-start-1280.webp (Template media asset)
- `hero-walk-in-start-800.webp` (image/webp) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/hero-walk-in-start-800.webp (Template media asset)
- `hero-walk-in-m.mp4` (video/mp4) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/clips/hero-walk-in-m.mp4 (Template media asset)
- `hero-walk-in.mp4` (video/mp4) — https://www.openlanding.page/templates/latahbootworks/latah-bootworks/clips/hero-walk-in.mp4 (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header** (`section-1`, mode: `native-whtml`): an edge-aligned sticky dark header with the Latah mark, a "Bag (n)" button and a "Menu" button that opens a workshop index drawer. A thin forest progress line tracks page scroll. Include a skip link to `#main`.
2. **Hero walk-in (`#top`, `#inside`)** (`section-2`, mode: `hybrid-embed`): a scroll-driven stage that starts on the workshop exterior and walks through the door into the shop. Use two posters (`hero-walk-in-start`, `hero-walk-in-end`) with `srcSet` 800/1280 and one 10 second walk-in clip with a smaller mobile clip. Scrub or crossfade between them with the scroll position, overlay the headline and a "Boot lifecycle stages" scrubber (Year 00 factory last, Year 01 100-hour break-in, then resoled and rebuilt years) that updates footbed, welt spec and service notes. On phones and under `prefers-reduced-motion`, show the static end poster and the full lifecycle content with no scrubbing.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Boot selector (`#builds`)** (`section-3`, mode: `native-whtml`): "Choose your build" with ten flagship builds: BuilderPro 10″ Work, Hotshot NFPA Wildland, Falcon 6″ Heritage, Overlander 8″ Tradesman, Lineman 10″ LTT, Station 12″ Engineer, Ranger 8″ Cap-Toe, Packer 8″ Western, MocWork 8″ Wedge and Urban Logger 6″. A left rail lists the build with sub-rows for last (55 High-Arch or HNW Moderate-Arch), leather and outsole. A centered stage shows the cutout of the selected boot with a filmstrip of all ten beneath it; arrow keys, swipe and click move between builds and the stage animates with a transform-only slide. Filter chips: All, Quick ship, Made to order, NFPA. A "Size & width" panel offers US sizes 6 to 14 in half steps and widths B, C, D, E, EE, F, FF, FFF. A bottom status pill reads like "55 Last, 10.5 EE, Seidel 1964 Brown" and an "Add pair to bag" button shows the live price. Hotshot locks its leather and requires the NFPA toe; changing build must normalize the config for that build.
4. **Options** (`section-4`, mode: `native-whtml`): five leathers (Seidel 1964 Brown, Seidel 1964 Tan, MaxSupport Black Roughout, Horween Chromexcel #8, Wickett & Craig Double Stuffed), three toes (soft, celastic, composite) and five outsoles (Vibram V100 Black, V100 Honey, V100 Red X, 430 Mini-Lug, 2021 Wedge). Render leather swatches as real texture or color chips, never as empty circles. Price is computed by a pure function from build, last, leather, toe, outsole, fit sheet and care kit.
5. **Craft and repair (`StageResoleSection`)** (`section-5`, mode: `hybrid-embed`): a four-step craft showcase (clicking and skiving, hand-lasting, 270° lock-stitch welt, heel stacking and burnish) with a short looping clip for lasting and a stitchdown canvas that draws the welt row as the visitor scrolls. Beside it, a repair estimator with tiers: Factory Resole $239, Standard Rebuild $339, Competitor PNW Rebuild $379, Deep Clean & Condition $110, plus a Gusset Replacement add-on at +$40. The visitor picks a tier, boot model and size, sees the total update in an animated value, and submits a local repair ticket (model, size, email, notes) with accessible validation. Show a three-step "Repair ticket" progress.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
6. **Wear scenarios and fit sheet** (`section-6`, mode: `native-whtml`): four scenarios (wildland fireline duty, structural iron and concrete, timber, heritage everyday) each paired with a recommended build and leather that can be applied to the configurator in one click. A fit sheet explains the three steps: trace seated, measure width, last match.
7. **Spokane workshop (`StageSpokaneSection`)** (`section-7`, mode: `native-whtml`): the atelier photograph, address, hours and the 1964 story, with a "Workshop index" link list.
8. **Footer** (`section-8`, mode: `native-whtml`): section links, the fictional-business notice and a back-to-top button.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Latah Bootworks Scoped Styles (Part 1/3)** (`latahbootworks-styles-1`, placement: `head`, 44999 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Latah Bootworks Scoped Styles (Part 2/3)** (`latahbootworks-styles-2`, placement: `head`, 44992 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Latah Bootworks Scoped Styles (Part 3/3)** (`latahbootworks-styles-3`, placement: `head`, 7408 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Latah Bootworks Interactive Runtime Bridge** (`latahbootworks-runtime-1`, placement: `footer`, 279 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
