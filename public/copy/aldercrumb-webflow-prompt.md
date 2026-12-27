# Webflow MCP Import Prompt: Alder & Crumb (aldercrumb)

Import the **Alder & Crumb** (Bakery & Coffee) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/aldercrumb
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/aldercrumb-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/aldercrumb

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "aldercrumb" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "aldercrumb", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/aldercrumb-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Alder & Crumb Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Canvas` | `--color-canvas` | `#fbf8f3` | `static_value` |
| `Color / Linen` | `--color-linen` | `#f3ece1` | `static_value` |
| `Color / Linen Deep` | `--color-linen-deep` | `#e9dfd0` | `static_value` |
| `Color / Ink` | `--color-ink` | `#1f1915` | `static_value` |
| `Color / Ink Soft` | `--color-ink-soft` | `#3a3029` | `static_value` |
| `Color / Muted` | `--color-muted` | `#615349` | `static_value` |
| `Color / Rule` | `--color-rule` | `#e0d5c5` | `static_value` |
| `Color / Sage` | `--color-sage` | `#2f4a3c` | `static_value` |
| `Color / Sage Hover` | `--color-sage-hover` | `#243b2f` | `static_value` |
| `Color / Sage Soft` | `--color-sage-soft` | `#e6ede8` | `static_value` |
| `Color / Wheat` | `--color-wheat` | `#a6762d` | `static_value` |
| `Color / Rust` | `--color-rust` | `#8f3d2e` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Sans` | `--font-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / DM Sans` | `--font-dm-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / Fraunces` | `--font-fraunces` | `Fraunces` | Google Font: `Fraunces` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Alder & Crumb` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `aldercrumb.webp` (image/webp) — https://www.openlanding.page/gallery/aldercrumb.webp (Gallery preview capture)
- `citrus-danish.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/citrus-danish.jpg (Template media asset)
- `espresso-latte.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/espresso-latte.jpg (Template media asset)
- `hero-bakery.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/hero-bakery.jpg (Template media asset)
- `pastries-croissant.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/pastries-croissant.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/aldercrumb/preview-1600.webp (Template media asset)
- `seeded-rye.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/seeded-rye.jpg (Template media asset)
- `sourdough-loaf.jpg` (image/jpeg) — https://www.openlanding.page/templates/aldercrumb/sourdough-loaf.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header (`Header.tsx`)** (`section-1`, mode: `native-whtml`): sticky editorial navigation with the Alder & Crumb wordmark, section links (`Bake Schedule`, `Seasonal Menu`, `Customer Reviews`, `Visit`), and a `Catering` action button. Collapse cleanly on mobile.
2. **Hero & Live Bake Schedule (`HeroBakeSchedule.tsx`)** (`section-2`, mode: `native-whtml`): full-bleed bakery photography with a legible scrim, Ballard headline, and a side-by-side interactive bake schedule panel switching between **Weekday** and **Weekend** schedules (e.g., 06:30 Butter Croissants & Pain au Chocolat, 07:30 Cardamom Buns & Citrus Danishes, 09:00 Ballard Country Sourdough Boule, plus weekend pulls). Use `getBakeSlotStatus` and `formatTime12Hour` to label each slot against the visitor's local clock. Guard `new Date()` behind a client-mount flag so Next.js prerendering (`cacheComponents`) stays clean without blocking errors.
3. **Seasonal Menu (`SeasonalMenu.tsx`)** (`section-3`, mode: `native-whtml`): filterable catalog across three categories (`pastries`, `sourdough`, `espresso`) and dietary tags (`vegan`, `vegetarian`, `nut-free`) powered by `filterMenuItems`:
4. **Customer Reviews (`CustomerReviews.tsx`)** (`section-4`, mode: `native-whtml`): three neighborhood testimonials (Hannah Lindholm, David Okonkwo, Claire Sato) showing ordered item, role, regular-since date, and rating.
5. **Hours & Directions (`HoursDirections.tsx`)** (`section-5`, mode: `native-whtml`): display `STORE_HOURS` (Monday–Tuesday 7:00 AM–3:00 PM, Wednesday–Friday 6:30 AM–4:30 PM, Saturday–Sunday 7:00 AM–4:00 PM) with a live open/closed badge computed on the client via `getStoreOpenStatus`, address (`5418 Ballard Ave NW, Seattle, WA 98107`), phone, and maps link.
6. **Catering Inquiry (`CateringSection.tsx`)** (`section-6`, mode: `native-whtml`): interactive package selector (`pastries`, `sourdough`, `coffee`), guest count, date (with client-only `todayIso` minimum to stay prerender-safe), contact fields, live min–max price estimate from `estimateCateringRange`, and client-side validation from `validateCateringInquiry` displaying accessible inline errors and an unsent local confirmation.
7. **Footer (`Footer.tsx`)** (`section-7`, mode: `native-whtml`): dark ink (`bg-ink`) footer with brand blurb, `Explore` links with sliding underline animations, address/phone/hours, catering email, and copyright year updated inside `useEffect` (never calling `new Date()` directly during render).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Alder & Crumb Scoped Styles** (`aldercrumb-styles-1`, placement: `head`, 1137 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Alder & Crumb Interactive Runtime Bridge** (`aldercrumb-runtime-1`, placement: `footer`, 277 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
