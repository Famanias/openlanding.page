# Webflow MCP Import Prompt: Poppy Patch (poppypatch)

Import the **Poppy Patch** (Food & Agriculture) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/poppypatch
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/poppypatch-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/poppypatch.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "poppypatch" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "poppypatch", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/poppypatch-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Poppy Patch Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Vanilla` | `--bg-vanilla` | `#F7ECD6` | `static_value` |
| `Color / Bg Vanilla Soft` | `--bg-vanilla-soft` | `#FAF3E3` | `static_value` |
| `Color / Bg Card Cream` | `--bg-card-cream` | `#FBF6EA` | `static_value` |
| `Color / Coral Primary` | `--coral-primary` | `#E58267` | `static_value` |
| `Color / Coral Deep` | `--coral-deep` | `#D96E52` | `static_value` |
| `Color / Coral Tint` | `--coral-tint` | `#F7D4C8` | `static_value` |
| `Color / Pistachio` | `--pistachio` | `#A8B96C` | `static_value` |
| `Color / Pistachio Tint` | `--pistachio-tint` | `#E2EAC7` | `static_value` |
| `Color / Lilac` | `--lilac` | `#E3B6E0` | `static_value` |
| `Color / Lilac Tint` | `--lilac-tint` | `#F3E2F2` | `static_value` |
| `Color / Cocoa Ink` | `--cocoa-ink` | `#4A2E25` | `static_value` |
| `Color / Cocoa Muted` | `--cocoa-muted` | `#735449` | `static_value` |
| `Color / Warm Shadow` | `--warm-shadow` | `#C3A58E` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Fraunces` | `--font-fraunces` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Plus Jakarta Sans` | `--font-jakarta` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Caveat` | `--font-caveat` | `Caveat` | Google Font: `Caveat` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Poppy Patch` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `poppypatch.webp` (image/webp) — https://www.openlanding.page/gallery/poppypatch.webp (Gallery preview capture)
- `cutout-coral-oysters.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-coral-oysters.png (Template media asset)
- `cutout-cream-mushrooms.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-cream-mushrooms.png (Template media asset)
- `cutout-gardener.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-gardener.png (Template media asset)
- `cutout-lilac-mushrooms.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-lilac-mushrooms.png (Template media asset)
- `cutout-lower-coral.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-lower-coral.png (Template media asset)
- `cutout-side-oysters.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutout-side-oysters.png (Template media asset)
- `hero-kit-main.png` (image/png) — https://www.openlanding.page/templates/poppypatch/hero-kit-main.png (Template media asset)
- `icon.svg` (image/svg+xml) — https://www.openlanding.page/templates/poppypatch/icon.svg (Template media asset)
- `kit-first-sprout.png` (image/png) — https://www.openlanding.page/templates/poppypatch/kit-first-sprout.png (Template media asset)
- `kit-kitchen-garden.png` (image/png) — https://www.openlanding.page/templates/poppypatch/kit-kitchen-garden.png (Template media asset)
- `kit-oyster-party.png` (image/png) — https://www.openlanding.page/templates/poppypatch/kit-oyster-party.png (Template media asset)
- `logo-mushroom.png` (image/png) — https://www.openlanding.page/templates/poppypatch/logo-mushroom.png (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/poppypatch/preview-1600.webp (Template media asset)
- `stamp-grow-happy.png` (image/png) — https://www.openlanding.page/templates/poppypatch/stamp-grow-happy.png (Template media asset)
- `cutout-coral-oysters.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-coral-oysters.png (Template media asset)
- `cutout-cream-mushrooms.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-cream-mushrooms.png (Template media asset)
- `cutout-gardener.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-gardener.png (Template media asset)
- `cutout-lilac-mushrooms.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-lilac-mushrooms.png (Template media asset)
- `cutout-lower-coral.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-lower-coral.png (Template media asset)
- `cutout-side-oysters.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/cutout-side-oysters.png (Template media asset)
- `hero-kit-main.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/hero-kit-main.png (Template media asset)
- `kit-first-sprout.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/kit-first-sprout.png (Template media asset)
- `kit-kitchen-garden.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/kit-kitchen-garden.png (Template media asset)
- `kit-oyster-party.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/kit-oyster-party.png (Template media asset)
- `logo-mushroom.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/logo-mushroom.png (Template media asset)
- `stamp-grow-happy.png` (image/png) — https://www.openlanding.page/templates/poppypatch/cutouts/stamp-grow-happy.png (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sticky Navbar & Mobile Drawer (`Navbar.tsx`)** (`section-1`, mode: `native-whtml`): — `sticky top-0 z-40` header with `"poppy patch"` wordmark + `/templates/poppypatch/logo-mushroom.png`, 4 single-line links (`Our Kits` `#our-kits`, `How It Grows` `#how-it-grows`, `The Journal` `#the-journal`, `Our Story` `#our-story`) with animated coral underline reveal, shopping bag counter button (`Open shopping bag (N item/items)`), `"GET GROWING"` pill CTA, and `aria-expanded` mobile drawer (`#mobile-nav-drawer`).
2. **Hero & Kit Anatomy Diorama (`HeroSection.tsx`)** (`section-2`, mode: `native-whtml`): — Asymmetric 12-column hero pairing the tilted lavender stamp (`"A LITTLE MAGIC, RIGHT AT HOME."`), 3-line `.animate-headline-1..3` masked serif headline (`"GROW"` / `"SOMETHING"` / `"WONDERFUL."`) with `CoralUnderline` stroke draw, `"FIND YOUR FIRST KIT"` clay button, `"HOW IT WORKS"` `Caveat` link with `CurlyArrow`, and 3 highlight bullets (`Beginner Friendly`, `Grows in 10–14 Days (typical)`, `Made for Curious Minds`) against `/templates/poppypatch/hero-kit-main.png` with an interactive `"Peek Inside the Kit Anatomy"` / `"Hide Kit Anatomy Notes"` toggle revealing 3 callout pins (`Coral Oyster Flush`, `Twice-Daily Mist`, `Breathable Kraft Box`).
3. **Purpose Sticker Strip (`PurposeStrip.tsx`)** (`section-3`, mode: `native-whtml`): — Bordered `#FAF3E3/60` horizontal ribbon of 6 alternating rotated (`-rotate-1` / `rotate-1`) pill stickers (`GROWN WITH CURIOSITY`, `A LITTLE MAGIC AT HOME`, `NO GREEN THUMB REQUIRED`, `COUNTERTOP BOTANICAL WONDER`, `TYPICAL HARVEST IN 10–14 DAYS`, `2 TO 3 FLUSHES PER BLOCK`) with RAF-throttled scroll parallax (`Math.min(60, y * 0.04)`).
4. **Curated Starter Kits Catalog (`KitsSection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#our-kits` displaying the 3 `MUSHROOM_KITS` (`First Sprout` `$34` `#F9DFD5`, `Oyster Party` `$48` `#EFE0F0`, `Kitchen Garden` `$68` `#E3EBC9`) with postage-stamp tags, product cutouts, difficulty/timing/flush metadata, kitchen & happy-spot notes, transient `1400ms` `"Added to Bag"` confirmation state, `"View Details"` modal trigger (`View full details for {kit.name}`), and `"Free shipping on orders $55+"` footnote.
5. **How It Grows Vine & Countertop Estimator (`HowItGrowsSection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#how-it-grows` combining a 4-tab botanical vine (`STEP 01 OPEN`, `STEP 02 MIST`, `STEP 03 WATCH`, `STEP 04 HARVEST` with animated SVG `strokeDashoffset` vine progress, stage story panel, and `Previous Stage`/`Next Stage →` cycling) with the **Interactive Growing Planner**: temperature range slider (`58`–`78°F`, default `68°F`), daily misting segmented toggle (`1×`, `2×`, `3× Daily`), and live readout of `pinningDays`, `harvestWindowDays`, `capTextureNote`, and `careRecommendation`.
6. **Studio Philosophy Bento (`WhyDifferentSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#our-story` pairing left editorial copy + `/templates/poppypatch/stamp-grow-happy.png` seal with a staggered 2x2 `WHY_DIFFERENT_ITEMS` grid (`01` `ZERO LAB JARGON`, `02` `KITCHEN READY`, `03` `HONEST YIELDS`, `04` `EVERYDAY WONDER`).
7. **Filterable Growing Journal (`JournalSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#the-journal` featuring accessible category filter tabs (`All Notes`, `Getting started`, `Care`, `Recipes` with live item counts over 6 `JOURNAL_ARTICLES`) and a 3-column grid of field-note cards opening `ArticleReaderModal` via `"Read Field Note →"`.
8. **Countertop Community Vignettes (`CommunitySection.tsx`)** (`section-8`, mode: `native-whtml`): — 2x2 mosaic of 4 `COMMUNITY_VIGNETTES` cards (`Clara & Theo`, `Mateo R.`, `Sora & Jin`, `Hannah L.`) labeled as fictional studio vignettes, each pairing quote, kit/harvest timeline, and mushroom cutout thumbnail.
9. **Care & Storage FAQ Accordion (`FaqSection.tsx`)** (`section-9`, mode: `native-whtml`): — Section `#faq` rendering 6 `FAQ_ITEMS` (`faq-timeline`, `faq-storage`, `faq-light-space`, `faq-spores-pets`, `faq-cooking`, `faq-after-harvest`) with the first item open by default and independent multi-item expand/collapse toggles (`aria-expanded`, `aria-controls`, `role="region"`).
10. **Final CTA, Newsletter Club & Footer (`FinalCtaSection.tsx`, `Footer.tsx`, `Overlays.tsx`)** (`section-10`, mode: `native-whtml`): — `#F9DFD5` final card with `"LET’S GROW SOMETHING GOOD."`, `/templates/poppypatch/cutout-gardener.png`, and the `"SUNDAY GROWING NOTES"` demo signup form (variety selector + email validation with `role="alert"` and `role="status"` confirmation), followed by the `#4A2E25` footer (`The Patch`, `Learn & Cook`, `10–14 Day Typical Cycle` callout, oversized `poppy patch` display watermark) and 3 overlay dialogs (`KitDetailModal`, `ArticleReaderModal`, and right-docked `ShoppingBagDrawer` with `$55` free-shipping meter, `+/-` quantity steppers, `$7` shipping estimate, and demo order preview).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Poppy Patch Scoped Styles** (`poppypatch-styles-1`, placement: `head`, 5534 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Poppy Patch Interactive Runtime Bridge** (`poppypatch-runtime-1`, placement: `footer`, 275 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard.
