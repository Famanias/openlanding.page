# Webflow MCP Import Prompt: Midcourt Circuit (midcourt)

Import the **Midcourt Circuit** (Sports & Basketball Tournaments) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/midcourt
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/midcourt-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/midcourt

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "midcourt" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "midcourt", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/midcourt-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Midcourt Circuit Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Mc Arena` | `--color-mc-arena` | `#0B1220` | `static_value` |
| `Color / Mc Tunnel` | `--color-mc-tunnel` | `#131E33` | `static_value` |
| `Color / Mc Chalk` | `--color-mc-chalk` | `#F2F4F7` | `static_value` |
| `Color / Mc White` | `--color-mc-white` | `#FFFFFF` | `static_value` |
| `Color / Mc Steel` | `--color-mc-steel` | `#4E5D75` | `static_value` |
| `Color / Mc Orange` | `--color-mc-orange` | `#F07A1F` | `static_value` |
| `Color / Mc Open` | `--color-mc-open` | `#157A4F` | `static_value` |
| `Color / Mc Error` | `--color-mc-error` | `#C92A2A` | `static_value` |
| `Color / Mc Arena` | `--mc-arena` | `#0B1220` | `static_value` |
| `Color / Mc Tunnel` | `--mc-tunnel` | `#131E33` | `static_value` |
| `Color / Mc Chalk` | `--mc-chalk` | `#F2F4F7` | `static_value` |
| `Color / Mc White` | `--mc-white` | `#FFFFFF` | `static_value` |
| `Color / Mc Steel` | `--mc-steel` | `#4E5D75` | `static_value` |
| `Color / Mc Orange` | `--mc-orange` | `#F07A1F` | `static_value` |
| `Color / Mc Open` | `--mc-open` | `#157A4F` | `static_value` |
| `Color / Mc Error` | `--mc-error` | `#C92A2A` | `static_value` |
| `Color / Mc Border Light` | `--mc-border-light` | `color-mix(in srgb, #0B1220 12%, transparent)` | `custom_value` |
| `Color / Mc Border Dark` | `--mc-border-dark` | `color-mix(in srgb, #FFFFFF 14%, transparent)` | `custom_value` |
| `Color / Mc Muted Dark` | `--mc-muted-dark` | `color-mix(in srgb, #FFFFFF 74%, #0B1220)` | `custom_value` |
| `Color / Mc Orange Tint` | `--mc-orange-tint` | `color-mix(in srgb, #F07A1F 14%, #FFFFFF)` | `custom_value` |
| `Color / Mc Open Tint` | `--mc-open-tint` | `color-mix(in srgb, #157A4F 12%, #FFFFFF)` | `custom_value` |
| `Color / Mc Error Tint` | `--mc-error-tint` | `color-mix(in srgb, #C92A2A 10%, #FFFFFF)` | `custom_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Antonio` | Google Font: `Antonio` |
| `Font / Body` | `--font-body` | `Epilogue` | Google Font: `Epilogue` |
| `Font / Mono` | `--font-mono` | `Kode Mono` | Google Font: `Kode Mono` |
| `Font / Antonio` | `--font-mc-display` | `Antonio` | Google Font: `Antonio` |
| `Font / Epilogue` | `--font-mc-body` | `Epilogue` | Google Font: `Epilogue` |
| `Font / Kode Mono` | `--font-mc-mono` | `Kode Mono` | Google Font: `Kode Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Midcourt Circuit` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `midcourt.webp` (image/webp) — https://www.openlanding.page/gallery/midcourt.webp (Gallery preview capture)
- `event-foundry-spring-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-foundry-spring-1600.avif (Template media asset)
- `event-foundry-spring-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-foundry-spring-1600.webp (Template media asset)
- `event-foundry-spring-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-foundry-spring-800.avif (Template media asset)
- `event-foundry-spring-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-foundry-spring-800.webp (Template media asset)
- `event-harborline-summer-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-harborline-summer-1600.avif (Template media asset)
- `event-harborline-summer-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-harborline-summer-1600.webp (Template media asset)
- `event-harborline-summer-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-harborline-summer-800.avif (Template media asset)
- `event-harborline-summer-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-harborline-summer-800.webp (Template media asset)
- `event-northspan-fall-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-northspan-fall-1600.avif (Template media asset)
- `event-northspan-fall-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-northspan-fall-1600.webp (Template media asset)
- `event-northspan-fall-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-northspan-fall-800.avif (Template media asset)
- `event-northspan-fall-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-northspan-fall-800.webp (Template media asset)
- `event-winter-invite-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-winter-invite-1600.avif (Template media asset)
- `event-winter-invite-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-winter-invite-1600.webp (Template media asset)
- `event-winter-invite-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/event-winter-invite-800.avif (Template media asset)
- `event-winter-invite-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/event-winter-invite-800.webp (Template media asset)
- `hero-arena-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/hero-arena-1600.avif (Template media asset)
- `hero-arena-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/hero-arena-1600.webp (Template media asset)
- `hero-arena-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/hero-arena-800.avif (Template media asset)
- `hero-arena-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/hero-arena-800.webp (Template media asset)
- `leader-devon-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-devon-1600.avif (Template media asset)
- `leader-devon-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-devon-1600.webp (Template media asset)
- `leader-devon-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-devon-800.avif (Template media asset)
- `leader-devon-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-devon-800.webp (Template media asset)
- `leader-grant-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-grant-1600.avif (Template media asset)
- `leader-grant-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-grant-1600.webp (Template media asset)
- `leader-grant-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-grant-800.avif (Template media asset)
- `leader-grant-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-grant-800.webp (Template media asset)
- `leader-nadia-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-nadia-1600.avif (Template media asset)
- `leader-nadia-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-nadia-1600.webp (Template media asset)
- `leader-nadia-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/leader-nadia-800.avif (Template media asset)
- `leader-nadia-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/leader-nadia-800.webp (Template media asset)
- `media-cubs-14u-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-cubs-14u-1600.avif (Template media asset)
- `media-cubs-14u-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-cubs-14u-1600.webp (Template media asset)
- `media-cubs-14u-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-cubs-14u-800.avif (Template media asset)
- `media-cubs-14u-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-cubs-14u-800.webp (Template media asset)
- `media-final-reel-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-final-reel-1600.avif (Template media asset)
- `media-final-reel-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-final-reel-1600.webp (Template media asset)
- `media-final-reel-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-final-reel-800.avif (Template media asset)
- `media-final-reel-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-final-reel-800.webp (Template media asset)
- `media-foundry-courts-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-foundry-courts-1600.avif (Template media asset)
- `media-foundry-courts-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-foundry-courts-1600.webp (Template media asset)
- `media-foundry-courts-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-foundry-courts-800.avif (Template media asset)
- `media-foundry-courts-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-foundry-courts-800.webp (Template media asset)
- `media-ot-buzzer-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-ot-buzzer-1600.avif (Template media asset)
- `media-ot-buzzer-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-ot-buzzer-1600.webp (Template media asset)
- `media-ot-buzzer-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-ot-buzzer-800.avif (Template media asset)
- `media-ot-buzzer-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-ot-buzzer-800.webp (Template media asset)
- `media-table-crew-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-table-crew-1600.avif (Template media asset)
- `media-table-crew-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-table-crew-1600.webp (Template media asset)
- `media-table-crew-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-table-crew-800.avif (Template media asset)
- `media-table-crew-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-table-crew-800.webp (Template media asset)
- `media-trophy-17u-1600.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-trophy-17u-1600.avif (Template media asset)
- `media-trophy-17u-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-trophy-17u-1600.webp (Template media asset)
- `media-trophy-17u-800.avif` (image/avif) — https://www.openlanding.page/templates/midcourt/media-trophy-17u-800.avif (Template media asset)
- `media-trophy-17u-800.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/media-trophy-17u-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/midcourt/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Hero & Upcoming Spotlight** (`section-1`, mode: `native-whtml`): Full-bleed dark arena hero with `MaskedLines` display headline, magnetic primary CTA to `#register`, court-blueprint hero visual, 3-card upcoming tournament spotlight strip that pre-selects the chosen event in registration, and an accessible paused-on-hover announcement marquee.
2. **Upcoming Events, Flyer & Interactive Bracket** (`section-2`, mode: `native-whtml`): Filterable 2026 Alderport Metro tournament calendar (All, Youth, High School, Adult Open), native `<dialog>` Printable Tournament Flyer modal with browser print and offline `.txt` download, plus the Dark Tunnel Command Board featuring an interactive 8-team Championship Bracket (Quarterfinals -> Semifinals -> Final -> Champion with downstream cascade clearing) and a filterable Court Schedule (`CT-01`–`CT-04`, Saturday/Sunday).
3. **Team & Coach Registration** (`section-3`, mode: `native-whtml`): Live Open/Closing-Soon/Closed status banner with a one-click switch from closed events to open events, full client-validated Team & Coach Registration form (team name, coach name/email/phone, age group, division tier, 1–4 teams, 5–15 roster size, optional add-ons, rules waiver), sticky live fee summary with automatic `$25` multi-team discount, and deterministic `MCT-2026-XXXX` confirmation receipt with `.txt` download.
4. **Sponsorship Packages & Partner Showcase** (`section-4`, mode: `native-whtml`): Six Alderport Metro partner crests (`SponsorCrest`), four interactive `TiltCard` sponsorship tiers (`Title Court Partner`, `Bracket Board Partner`, `Bench & Hydration Partner`, `Community Supporter`), and an online Sponsorship Application form synced to the selected tier.
5. **Past Tournaments & Media Gallery** (`section-5`, mode: `native-whtml`): Past champions recognition strip, category-filterable photo and video storyboard gallery, native `<dialog>` Media Lightbox with keyboard ArrowLeft/ArrowRight/Escape navigation, and an expandable Past Tournament Archives accordion.
6. **About Midcourt Circuit & Leadership** (`section-6`, mode: `native-whtml`): Alderport Metro operations overview, animated `CountUp` tournament metrics (`340+` teams hosted, `1120+` certified games, `28` metro districts, `4` hardwood courts), three community pillars, and a 3-column leadership grid.
7. **Vendor Opportunities & Concourse Booths** (`section-7`, mode: `native-whtml`): Three concourse booth packages (`Food & Beverage Booth`, `Apparel & Gear Pop-Up`, `Recovery & Community Table`) synced to an online Vendor Booth Application form.
8. **Contact Us & Arena Footer** (`section-8`, mode: `native-whtml`): Tournament headquarters details, direct inquiry form with client validation and confirmation state, and grounded arena footer with return-to-top and section anchors.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Midcourt Circuit Scoped Styles** (`midcourt-styles-1`, placement: `head`, 9781 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Midcourt Circuit Interactive Runtime Bridge** (`midcourt-runtime-1`, placement: `footer`, 353 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
