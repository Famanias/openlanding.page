# Webflow MCP Import Prompt: Stillwater (stillwater)

Import the **Stillwater** (Hospitality & Travel) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/stillwater
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/stillwater-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/stillwater

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "stillwater" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "stillwater", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/stillwater-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Stillwater Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#EEE9E0` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#DED7CA` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#34332E` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#253733` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#182521` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#1D2A28` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#AEBDAF` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#C8AF98` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#FAF8F1` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `system-ui` | System font stack |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Stillwater` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `stillwater.webp` (image/webp) — https://www.openlanding.page/gallery/stillwater.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/stillwater/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Hero & Quick Booking Strip (`section.hero#top`)** (`section-1`, mode: `native-whtml`): — Full-viewport (`100svh`, `min-height: 720px`, `max-height: 1200px`) cliffside villa `<picture>` with directional `.hero-shade`, sticky-free `.site-header` (`STILLWATER` wordmark, 4 nav links `#retreats`, `#experiences`, `#philosophy`, `#journal`, `"Reserve your stay"` button, mobile drawer `#mobile-menu`), kicker `"Private coastal sanctuaries"`, 3-line masked display `<h1>` (`"Another / pace of / living."`), serif lead copy, `"Explore our retreats ↗"` + `"The Stillwater philosophy"` actions, vertical `.collection-mark` (`"01 / Coastal collection"`), bottom `.booking-strip` (`#quick-booking` with `#quick-destination`, `#quick-arrival`, `#quick-departure`, `#quick-guests`, `"Find your stay"` pill button, `#booking-message`), and pill `.scroll-cue` (`↓`).
2. **Philosophy (`section.section.intro#philosophy`)** (`section-2`, mode: `native-whtml`): — Warm oyster (`#EEE9E0`) two-column asymmetric grid pairing `"The Stillwater philosophy"` / `"Space to feel everything by doing less."` on the left with body copy, `"Discover the Stillwater way ↗"` link, sunlit lounge photograph (`1122×1402`, `loading="lazy"`), and uppercase caption (`"Room to breathe"` / `"At the water’s edge"`).
3. **Our Sanctuaries (`section.section.retreats#retreats`)** (`section-3`, mode: `native-whtml`): — Paper (`#F4F0E8`) band with heading `"A place to be elsewhere."` and a 3-column `.retreat-grid` of fictional coastal houses (`Casa Mare` `"Cliffside sanctuary · 2 to 4 guests"`, `Casa Oliva` `"Olive grove house · 2 to 6 guests"`, `Casa Sera` `"Secluded hideaway · 2 to 4 guests"`), each with a `4/5` zoom-on-hover `.image-frame` and `"Explore retreat ↗"` button (`data-retreat="mare|oliva|sera"`).
4. **Selectable Villa Gallery (`section.section.feature#the-house`)** (`section-4`, mode: `native-whtml`): — Deep slate forest (`#253733`) band (`"A closer look"` / `"A house in conversation with the coast."`) featuring `#feature-image` on the left and `.feature-side` on the right with three ruled tab buttons (`data-feature="privacy|architecture|nature"`, numbered `01`–`03`, `aria-pressed`) updating `#feature-image`, `#feature-title`, and `#feature-copy` inside an `aria-live="polite"` region.
5. **The Art of Slowing Down (`section.section.experiences#experiences`)** (`section-5`, mode: `native-whtml`): — Warm stone (`#DED7CA`) split grid pairing a ruled 4-row `.experience-list` (`01 Walk the coastline`, `02 Dine in, linger longer`, `03 Take to the water`, `04 Return to yourself`) with a `4/5` coastal linen bedroom photograph.
6. **Coastal Journal (`section.section.journal#journal`)** (`section-6`, mode: `native-whtml`): — Paper (`#F4F0E8`) split layout with `#journal-image`, `"Notes from the coast"` eyebrow, `#journal-title`, `#journal-copy`, `"Begin your own story ↗"` anchor to `#inquiry`, and numbered story selector controls (`data-story="0|1|2"` labeled `01`, `02`, `03`) swapping the photograph and story text.
7. **Editorial Statement (`section.statement`)** (`section-7`, mode: `native-whtml`): — Centered oyster (`#EEE9E0`) typographic interlude (`"Leave room for the unplanned. / That’s where the days become yours."`, `<small>"A slower way of being"</small>`).
8. **Local Inquiry Preview (`section.section.inquiry#inquiry`)** (`section-8`, mode: `native-whtml`): — Paper (`#F4F0E8`) split layout (`"Your time away"` / `"Let the quiet begin."`) explicitly noting no availability check or network send occurs, paired with `#inquiry-form` (`#destination`, `#arrival`, `#departure`, `#guests`, `#name`, `#email`, `#message`, `"Preview your inquiry ↗"`, `aria-live="polite"` `#form-status`, and hidden `#inquiry-preview` card).
9. **Closing Coastline & Quiet Footer (`section.final-cta` & `footer.footer` & `dialog#retreat-dialog`)** (`section-9`, mode: `native-whtml`): — Full-bleed sunset coastline CTA (`"Return to what matters."`, `"Explore the sanctuaries ↗"`), deep-forest (`#182521`) footer (`STILLWATER`, `"Somewhere between the sea and stillness."`, 6 links, fictional-concept colophon), optional `[data-olp-credit]` attribution line, and native modal `<dialog id="retreat-dialog">` displaying the selected sanctuary image, metadata, and `"Plan an inquiry ↗"` button (`#dialog-inquire`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- No external JS runtime blocks required; all layout and styling fit inside native Webflow styles.
