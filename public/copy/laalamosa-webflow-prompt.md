# Webflow MCP Import Prompt: La Alamosa (laalamosa)

Import the **La Alamosa** (Boutique Inn & Farm) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/laalamosa
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/laalamosa-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/laalamosa

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "laalamosa" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "laalamosa", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/laalamosa-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`La Alamosa Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#F6F0E8` | `static_value` |
| `Color / Paper 2` | `--color-paper-2` | `#EBE1D3` | `static_value` |
| `Color / Paper 3` | `--color-paper-3` | `#DFD2C0` | `static_value` |
| `Color / Ink` | `--color-ink` | `#1D1916` | `static_value` |
| `Color / Ink Secondary` | `--color-ink-secondary` | `#3D3630` | `static_value` |
| `Color / Ink Muted` | `--color-ink-muted` | `#564D45` | `static_value` |
| `Color / Dark` | `--color-dark` | `#191B17` | `static_value` |
| `Color / Dark 2` | `--color-dark-2` | `#242721` | `static_value` |
| `Color / Dark Ink` | `--color-dark-ink` | `#F6F0E8` | `static_value` |
| `Color / Dark Ink Secondary` | `--color-dark-ink-secondary` | `#D0C9BE` | `static_value` |
| `Color / Dark Ink Muted` | `--color-dark-ink-muted` | `#A39C91` | `static_value` |
| `Color / Rule Light` | `--color-rule-light` | `rgba(29, 25, 22, 0.14)` | `static_value` |
| `Color / Rule Dark` | `--color-rule-dark` | `rgba(246, 240, 232, 0.16)` | `static_value` |
| `Color / Scrim Dark` | `--color-scrim-dark` | `rgba(25, 27, 23, 0.84)` | `static_value` |
| `Color / Scrim Hero` | `--color-scrim-hero` | `rgba(25, 27, 23, 0.56)` | `static_value` |
| `Color / Border Control` | `--color-border-control` | `#73685D` | `static_value` |
| `Color / Border Control Dark` | `--color-border-control-dark` | `#888277` | `static_value` |
| `Color / Accent` | `--color-accent` | `#503E6E` | `static_value` |
| `Color / Accent Hover` | `--color-accent-hover` | `#3E2F57` | `static_value` |
| `Color / Accent Ink` | `--color-accent-ink` | `#F6F0E8` | `static_value` |
| `Color / Accent On Dark` | `--color-accent-on-dark` | `#C3B1E0` | `static_value` |
| `Color / Focus` | `--color-focus` | `#362652` | `static_value` |
| `Color / Focus Dark` | `--color-focus-dark` | `#D9CBF0` | `static_value` |
| `Color / Plate Adobe` | `--color-plate-adobe` | `#D4BC9C` | `static_value` |
| `Color / Plate Acequia` | `--color-plate-acequia` | `#426352` | `static_value` |
| `Color / Plate Sandia` | `--color-plate-sandia` | `#B5773B` | `static_value` |
| `Color / Plate Lavender` | `--color-plate-lavender` | `#6C588F` | `static_value` |
| `Color / Error` | `--color-error` | `#9E251F` | `static_value` |
| `Color / Error Dark` | `--color-error-dark` | `#F29994` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `EB Garamond` | Fallback: `Georgia, serif` |
| `Font / Sans` | `--font-sans` | `Jost` | Fallback: `system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `PT Mono` | Fallback: `ui-monospace, SFMono-Regular, monospace` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Radius Pill` | `--radius-pill` | `9999px` | `static_value` |
| `Size / Radius Card` | `--radius-card` | `1.5rem` | `static_value` |
| `Size / Radius Inner` | `--radius-inner` | `1rem` | `static_value` |
| `Size / Radius Control` | `--radius-control` | `1rem` | `static_value` |
| `Size / 3xs` | `--space-3xs` | `0.125rem` | `static_value` |
| `Size / 2xs` | `--space-2xs` | `0.25rem` | `static_value` |
| `Size / Xs` | `--space-xs` | `0.5rem` | `static_value` |
| `Size / Sm` | `--space-sm` | `0.75rem` | `static_value` |
| `Size / Md` | `--space-md` | `1rem` | `static_value` |
| `Size / Lg` | `--space-lg` | `1.5rem` | `static_value` |
| `Size / Xl` | `--space-xl` | `2.5rem` | `static_value` |
| `Size / 2xl` | `--space-2xl` | `4rem` | `static_value` |
| `Size / 3xl` | `--space-3xl` | `6rem` | `static_value` |
| `Size / 4xl` | `--space-4xl` | `8rem` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `La Alamosa` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `laalamosa.webp` (image/webp) — https://www.openlanding.page/gallery/laalamosa.webp (Gallery preview capture)
- `campo-dining_f5889430.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/campo-dining_f5889430.jpg (Template media asset)
- `footer-lavender-dusk_b4a6bb56.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/footer-lavender-dusk_b4a6bb56.jpg (Template media asset)
- `hero-hacienda-lavender_d491799a.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/hero-hacienda-lavender_d491799a.jpg (Template media asset)
- `la-quinta-ballroom_3d2a9c85.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/la-quinta-ballroom_3d2a9c85.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/laalamosa/preview-1600.webp (Template media asset)
- `room-farm-modern_f34ac54f.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/room-farm-modern_f34ac54f.jpg (Template media asset)
- `room-field-suite_14f5bf88.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/room-field-suite_14f5bf88.jpg (Template media asset)
- `room-foremans_d69d3086.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/room-foremans_d69d3086.jpg (Template media asset)
- `room-meem_895c47de.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/room-meem_895c47de.jpg (Template media asset)
- `shop-gin_b490f351.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-gin_b490f351.jpg (Template media asset)
- `shop-honey_e61aa354.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-honey_e61aa354.jpg (Template media asset)
- `shop-lotion_50658125.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-lotion_50658125.jpg (Template media asset)
- `shop-oil_0cc84a90.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-oil_0cc84a90.jpg (Template media asset)
- `shop-pancake_aee5a663.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-pancake_aee5a663.jpg (Template media asset)
- `shop-salve_ef13ada4.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/shop-salve_ef13ada4.jpg (Template media asset)
- `spa-ledger-mood_453793d7.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/spa-ledger-mood_453793d7.jpg (Template media asset)
- `zone-campo_47855e49.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/zone-campo_47855e49.jpg (Template media asset)
- `zone-dairybarn_945f6e2e.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/zone-dairybarn_945f6e2e.jpg (Template media asset)
- `zone-hacienda_cc001aa3.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/zone-hacienda_cc001aa3.jpg (Template media asset)
- `zone-lavender_ff315312.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/zone-lavender_ff315312.jpg (Template media asset)
- `zone-spa_7887ab07.jpg` (image/jpeg) — https://www.openlanding.page/templates/laalamosa/zone-spa_7887ab07.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Monograph Header & Mobile Sheet (`Header.tsx`, `LaAlamosaMark.tsx`, `MobileMenu.tsx`)** (`section-1`, mode: `native-whtml`): — Desktop (`>=60rem`) top bar pairs 3 metadata columns (`Los Ranchos de Albuquerque`, `Est. 1932`, `4803 Rio Grande Blvd NW`) and centered `<LaAlamosaMark />` (`svg` adobe portal arch, acequia waterline & lavender stem) + `"La Alamosa"` wordmark above a `.la-double-rule`, 5 smooth-scrolling links (`#grounds` `Grounds`, `#rooms` `Rooms`, `#campo` `Campo`, `#farm-shop` `Farm shop`, `#la-quinta` `La Quinta`), `"Farm bag (N)"` button with `RollingNumber`, and `"Reserve"` pill. Below `60rem`, collapses to wordmark + `"Menu"` button opening the full-screen `MobileMenu` sheet.
2. **Hacienda & Lavender Field Hero (`Hero.tsx`)** (`section-2`, mode: `native-whtml`): — Section `.la-hero-bg-section` (`clamp(500px, calc(100dvh - 108px), 680px)`) over parallaxed `hero-hacienda-lavender` (`Plate 01`, `Rio Grande Valley, 4,992 ft`) and `--color-scrim-hero`. Pairs `"Adobe hacienda and lavender farm since 1932"` (`MaskedHeadline` H1) with a quick-booking card (`#hero-checkin` date, `#hero-wing` wing select, `"Request stay"` opening `StayDrawer` prefilled, `"Browse Farm Shop"`, and `"Seasonal Harvest Dispatch"` anchor).
3. **Grounds, Seasons & Zone Plates (`Grounds.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#grounds` (`"Twenty-five organic acres in the Rio Grande bosque"`) pairs left-column shared-pill selectors for 4 `SEASONS` (`Spring acequia`, `June lavender bloom`, `Autumn cottonwood`, `Winter kiva`) and 5 `ZONES` (`1932 Meem Hacienda`, `Organic Grosso Lavender Fields`, `Campo Kitchen and Bar`, `Hacienda Spa and Saltwater Pool`, `1934 Dairy Barn Farm Shop`) with a right-column `4/3` `CurtainPhoto` (`Plate 02`–`Plate 06` + GPS coordinates) and a 4-cell `GROUND_LEDGER` (`Est. 1932`, `25 organic acres`, `45 guest rooms`, `4,992 ft elevation`).
4. **Wing Filterable Rooms & Dossier Modal (`Rooms.tsx`, `RoomCard.tsx`, `RoomDossier.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#rooms` (`"Forty-five rooms across historic adobe and open fields"`) filters `ROOMS` across `All wings`, `1932 Meem Hacienda` (`Meem Historic Adobe Room`, `380 sq ft`, `$345`), `Farm Modern` (`Farm Modern King`, `430 sq ft`, `$425`), `Field Suites` (`Field Luxury Suite`, `680 sq ft`, `$580`), and `Foreman’s House` (`The Foreman’s House`, `1,040 sq ft`, `$790` — rendered as a full-width featured card when `All wings` is active) with `aria-live="polite"` room count, expandable `"Architecture and policies"` disclosures, `"Room notes"` opening `RoomDossier`, and `"Select room"` prefilling `StayDrawer`.
5. **Campo Seasonal Kitchen & Hacienda Spa Ledger (`Campo.tsx`, `SpaLedger.tsx`)** (`section-5`, mode: `native-whtml`): — Dark section `#campo` (`la-band-dark`) splits into Act A (`"Campo and Bar Campo"`, `Plate 07`, keyboard-accessible `role="tablist"` with Arrow/Home/End support for `Breakfast`, `Dinner`, and `Botanical cocktails` dynamically pulled from the active `EstateContext` season) and Act B (`"Hacienda Spa and seasonal stays"`, `Plate 08`, `SPA_TREATMENTS` ledger with `"Add to stay"` / `"Added"` toggles syncing `stayDraft.selectedSpaIds`, `ESTATE_AMENITIES`, and `SEASONAL_OFFERS` `Winter Respite` / `Weeknight Farm Getaway` highlighting whichever offer matches the active season).
6. **1934 Dairy Barn Farm Shop & Bag Drawer (`FarmShop.tsx`, `ProductTile.tsx`, `BagDrawer.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#farm-shop` (`"The 1934 Dairy Barn Farm Shop"`, `"Open daily 8 AM to 6 PM"`) filters 6 `PRODUCTS` across `All goods`, `Lavender apothecary` (`Grosso Lavender Salve` `$25`, `Organic Lavender Lotion` `$24`, `Lavender Skin Care Oil` `$28`), `Botanical spirits` (`Botanical Western Dry Gin` `$49`), and `Rio Grande pantry` (`Blue Corn Piñon Pancake Mix` `$14`, `Estate Raw Bosque Honey` `$18`). Each `3/4` `ProductTile` includes an `"Ingredients and batch notes"` disclosure and `"Add to bag"` button wired to `BagDrawer` (`$75` complimentary ground shipping progress bar, `+/-`/remove controls, linen gift-wrap checkbox, and local `"Order summary ready"` preview).
7. **La Quinta Gatherings, Inquiry Form & Dusk Footer (`LaQuinta.tsx`, `InquiryForm.tsx`, `Footer.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#la-quinta` pairs `la-quinta-ballroom` (`Plate 09`) and the `LA_QUINTA_CAPACITIES` table (`La Quinta Ballroom` `Up to 180 guests`, `Formal Gardens` `Up to 220 guests`, `Full Estate Buyout` `45 guest rooms`) with `<InquiryForm />` (`Full name`, `Email address`, `Gathering type`, `Preferred season`, `Estimated guests` `2–220`, `Notes`, and local `"Inquiry summary prepared"` preview). Anchored by dark `<Footer />` over parallaxed `footer-lavender-dusk`, hosting `#dispatch` (`"Seasonal Harvest Dispatch"` email form with `"Preview recorded..."` confirmation), estate colophon, nav links, and `"Back to top"`.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **La Alamosa Scoped Styles** (`laalamosa-styles-1`, placement: `head`, 13435 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **La Alamosa Interactive Runtime Bridge** (`laalamosa-runtime-1`, placement: `footer`, 274 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
