# Webflow MCP Import Prompt: Headland (headland)

Import the **Headland** (Travel Gear & Bags) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/headland
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/headland-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/headland

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "headland" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "headland", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/headland-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Headland Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#FAF8F4` | `static_value` |
| `Color / Paper 2` | `--color-paper-2` | `#F1EDE4` | `static_value` |
| `Color / Paper 3` | `--color-paper-3` | `#E6E0D3` | `static_value` |
| `Color / Ink` | `--color-ink` | `#1E2936` | `static_value` |
| `Color / Ink Secondary` | `--color-ink-secondary` | `#435160` | `static_value` |
| `Color / Ink Muted` | `--color-ink-muted` | `#5E6B78` | `static_value` |
| `Color / Dark` | `--color-dark` | `#22303F` | `static_value` |
| `Color / Dark 2` | `--color-dark-2` | `#2B3B4D` | `static_value` |
| `Color / Dark Ink` | `--color-dark-ink` | `#FAF8F4` | `static_value` |
| `Color / Dark Ink Secondary` | `--color-dark-ink-secondary` | `#CFD8E1` | `static_value` |
| `Color / Dark Ink Muted` | `--color-dark-ink-muted` | `#A4B2C0` | `static_value` |
| `Color / Rule Light` | `--color-rule-light` | `rgba(30, 41, 54, 0.10)` | `static_value` |
| `Color / Rule Dark` | `--color-rule-dark` | `rgba(250, 248, 244, 0.14)` | `static_value` |
| `Color / Scrim Light` | `--color-scrim-light` | `rgba(30, 41, 54, 0.24)` | `static_value` |
| `Color / Border Control` | `--color-border-control` | `#828E9B` | `static_value` |
| `Color / Border Control Dark` | `--color-border-control-dark` | `#8A99A8` | `static_value` |
| `Color / Accent` | `--color-accent` | `#9A5523` | `static_value` |
| `Color / Accent Hover` | `--color-accent-hover` | `#7E4319` | `static_value` |
| `Color / Accent Ink` | `--color-accent-ink` | `#FAF8F4` | `static_value` |
| `Color / Accent On Dark` | `--color-accent-on-dark` | `#EAB37C` | `static_value` |
| `Color / Focus` | `--color-focus` | `#683510` | `static_value` |
| `Color / Focus Dark` | `--color-focus-dark` | `#F4C89B` | `static_value` |
| `Color / Swatch Olive` | `--color-swatch-olive` | `#4E6144` | `static_value` |
| `Color / Swatch Slate` | `--color-swatch-slate` | `#35475C` | `static_value` |
| `Color / Swatch Ochre` | `--color-swatch-ochre` | `#A97736` | `static_value` |
| `Color / Sim Water` | `--color-sim-water` | `#1D6E7E` | `static_value` |
| `Color / Sim Water Dark` | `--color-sim-water-dark` | `#74CAD9` | `static_value` |
| `Color / Sim Brass` | `--color-sim-brass` | `#BD9548` | `static_value` |
| `Color / Error` | `--color-error` | `#A62B27` | `static_value` |
| `Color / Error Dark` | `--color-error-dark` | `#F59E9A` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Body` | `--font-body` | `var(--font-plus-jakarta)` | Fallback: `system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `Space Mono` | Google Font: `Space Mono` |
| `Font / Fraunces` | `--font-fraunces` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Space Mono` | `--font-space-mono` | `Space Mono` | Google Font: `Space Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Radius Card` | `--radius-card` | `1.5rem` | `static_value` |
| `Size / Radius Inner` | `--radius-inner` | `1rem` | `static_value` |
| `Size / Radius Input` | `--radius-input` | `0.875rem` | `static_value` |
| `Size / Radius Pill` | `--radius-pill` | `9999px` | `static_value` |
| `Size / 3xs` | `--space-3xs` | `0.125rem` | `static_value` |
| `Size / 2xs` | `--space-2xs` | `0.25rem` | `static_value` |
| `Size / Xs` | `--space-xs` | `0.5rem` | `static_value` |
| `Size / Sm` | `--space-sm` | `0.75rem` | `static_value` |
| `Size / Md` | `--space-md` | `1rem` | `static_value` |
| `Size / Lg` | `--space-lg` | `1.5rem` | `static_value` |
| `Size / Xl` | `--space-xl` | `2.5rem` | `static_value` |
| `Size / 2xl` | `--space-2xl` | `4rem` | `static_value` |
| `Size / 3xl` | `--space-3xl` | `5.5rem` | `static_value` |
| `Size / 4xl` | `--space-4xl` | `7.5rem` | `static_value` |
| `Size / Nav Height` | `--nav-height` | `4.25rem` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Headland` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `headland.webp` (image/webp) — https://www.openlanding.page/gallery/headland.webp (Gallery preview capture)
- `craft-brass_5aea1e4b.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/craft-brass_5aea1e4b.mp4 (Template media asset)
- `craft-duck_8cef7b9e.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/craft-duck_8cef7b9e.mp4 (Template media asset)
- `craft-leather_593203dd.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/craft-leather_593203dd.mp4 (Template media asset)
- `craft-liner_7c491fa6.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/craft-liner_7c491fa6.mp4 (Template media asset)
- `dispatch-0142_81cf0bdb.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/dispatch-0142_81cf0bdb.mp4 (Template media asset)
- `dispatch-0289_93de9f07.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/dispatch-0289_93de9f07.mp4 (Template media asset)
- `dispatch-0317_ae210b7e.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/dispatch-0317_ae210b7e.mp4 (Template media asset)
- `hero-harbor-pier_6fd68445.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/hero-harbor-pier_6fd68445.mp4 (Template media asset)
- `pack-harbor-38l_d76a00d8.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/pack-harbor-38l_d76a00d8.mp4 (Template media asset)
- `pack-locker-45l_130b682b.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/pack-locker-45l_130b682b.mp4 (Template media asset)
- `pack-rolltop-24l_25c1cebc.mp4` (video/mp4) — https://www.openlanding.page/templates/headland/pack-rolltop-24l_25c1cebc.mp4 (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/headland/preview-1600.webp (Template media asset)
- `craft-atelier-macro.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/craft-atelier-macro.jpg (Template media asset)
- `dispatch-coastal-ferry.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/dispatch-coastal-ferry.jpg (Template media asset)
- `hero-harbor-pier.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/hero-harbor-pier.jpg (Template media asset)
- `pack-harbor-38l.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/pack-harbor-38l.jpg (Template media asset)
- `pack-locker-45l.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/pack-locker-45l.jpg (Template media asset)
- `pack-rolltop-24l.jpg` (image/jpeg) — https://www.openlanding.page/templates/headland/media/pack-rolltop-24l.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Harbor Hero (`HeroFold.tsx`)** (`section-1`, mode: `hybrid-embed`): Section `#top` pairing `MaskedHeadline` H1 (`"Built for wet crossings"`), subhead (`"18 oz waxed canvas, RF-welded TPU, lifetime repair."`), `"Shop packs"` (`#packs`) and `"Craft anatomy"` (`#craft`) CTAs, wide `hero-weekender` `ScrollMediaFrame`, and a live `figcaption` control bar for `38L Harbor Weekender` (`$385`, `20.5 × 13.5 × 8.5 in`) with shared-`layoutId` finish swatches (`Waxed Olive`, `Storm Slate`, `Saddle Ochre`) syncing `activeFinish` and a quick `"Add to bag"` action.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Pack Collection (`PackCollection.tsx`)** (`section-2`, mode: `native-whtml`): Section `#packs` presents an asymmetrical editorial catalog led by the full-width `38L Harbor Weekender` (`$385`, `hl-pack-lead`) above a 2-column grid of `24L Daily Rolltop` (`$295`) and `45L Expedition Locker` (`$420`). Each card displays `MediaSlot` imagery, `RollingNumber` pricing, dimension/weight/carry-class metadata, per-pack colorway pills, a smooth `AnimatePresence` `"Specs and airline fit"` disclosure (`PACKS`), and `"Add to bag"`.
3. **Craft Anatomy (`CraftAnatomy.tsx`)** (`section-3`, mode: `native-whtml`): Section `#craft` on `band-dark` splits into a sticky structural index (`CRAFT_LAYERS`) alongside four full-bleed `4:3` `ScrollMediaFrame` plate cards (`18 oz Martexin shelter duck`, `RF-welded 420D TPU liner`, `Sand-cast solid brass`, `11 oz English bridle leather`), each paired with two-column material specification callouts.
4. **Field Dispatches & Dossier Drawer (`FieldDispatches.tsx`)** (`section-4`, mode: `native-whtml`): Section `#dispatches` lists three workshop repair ledger rows (`#HL-0142` `38L Harbor Weekender`, `#HL-0289` `24L Daily Rolltop`, `#HL-0317` `45L Expedition Locker`) across Aberdeen, Scotland and Portland, Maine. Clicking `"Open dossier"` opens `FieldDispatchDrawer` (`role="dialog"`, `data-testid="field-dossier-drawer"`) with logged route, bench inspection notes, animated stitch-and-hardware checklist, and `"Add matching pack"`.
5. **First Crossing Offer (`PromoOfferCta.tsx`)** (`section-5`, mode: `native-whtml`): Section `#offer` renders a warm card (`"Take 15% off your pack, plus a free wax tin"`) with an interactive pack + finish selector (`computePromoPrice` at `PROMO_DISCOUNT_RATE = 0.15`), automatic complimentary `4 oz Martexin Wax Tin` (`$18` value) line item, live `RollingNumber` offer total, and `"Claim 15% off and add to bag"`.
6. **Closing Workshop Letter (`FooterLetter.tsx`)** (`section-6`, mode: `native-whtml`): Dark-band workshop sign-off referencing Portland, Maine and Aberdeen, Scotland, P.S. offer link (`#offer`), footer nav (`#packs`, `#craft`, `#dispatches`, `#offer`), warranty line (`45-day rain trial and free lifetime seam repair`), and `"Back to top"` smooth scroll trigger.
7. **Pack Bag Drawer (`PackBagDrawer.tsx`)** (`section-7`, mode: `native-whtml`): Slide-over `role="dialog"` (`data-endpoint=""`, `data-testid="pack-bag-drawer"`) with complimentary `$350` wax tin progress meter (`WAX_TIN_THRESHOLD`), per-item quantity steppers & removal animations, automatic `15%` promo or `12%` multi-item kit discount math (`computeBagTotals`), and a local `"Pack bag summary (demo preview, not sent)"` state with reset.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Headland Scoped Styles** (`headland-styles-1`, placement: `head`, 41958 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Headland Interactive Runtime Bridge** (`headland-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
