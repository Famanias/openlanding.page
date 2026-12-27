# Webflow MCP Import Prompt: Cinder (cinder)

Import the **Cinder** (Restaurant & Hospitality) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/cinder
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/cinder-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/cinder

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "cinder" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "cinder", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/cinder-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Cinder Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Char` | `--color-char` | `#15110E` | `static_value` |
| `Color / Coal` | `--color-coal` | `#2A221D` | `static_value` |
| `Color / Ash` | `--color-ash` | `#EDE6DB` | `static_value` |
| `Color / Bone` | `--color-bone` | `#F7F2EA` | `static_value` |
| `Color / Smoke` | `--color-smoke` | `#615850` | `static_value` |
| `Color / Ember` | `--color-ember` | `#B9381E` | `static_value` |
| `Color / Flame` | `--color-flame` | `#F2A33A` | `static_value` |
| `Color / Glow` | `--glow` | `color-mix(in oklab, var(--color-flame) calc(var(--heat) * 100%), var(--color-ember))` | `custom_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Gloock` | Google Font: `Gloock` |
| `Font / Body` | `--font-body` | `Hanken Grotesk` | Google Font: `Hanken Grotesk` |
| `Font / Mono` | `--font-mono` | `Martian Mono` | Google Font: `Martian Mono` |
| `Font / Gloock` | `--font-cin-display` | `Gloock` | Google Font: `Gloock` |
| `Font / Hanken Grotesk` | `--font-cin-body` | `Hanken Grotesk` | Google Font: `Hanken Grotesk` |
| `Font / Martian Mono` | `--font-cin-mono` | `Martian Mono` | Google Font: `Martian Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Reveal Shift` | `--reveal-shift` | `28px` | `static_value` |
| `Size / Gutter` | `--gutter` | `clamp(20px, 5vw, 72px)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Cinder` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `cinder.webp` (image/webp) — https://www.openlanding.page/gallery/cinder.webp (Gallery preview capture)
- `cooks-hands-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/cooks-hands-1600.avif (Template media asset)
- `cooks-hands-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/cooks-hands-1600.webp (Template media asset)
- `cooks-hands-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/cooks-hands-800.avif (Template media asset)
- `cooks-hands-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/cooks-hands-800.webp (Template media asset)
- `course-beetroot-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-beetroot-1600.avif (Template media asset)
- `course-beetroot-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-beetroot-1600.webp (Template media asset)
- `course-beetroot-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-beetroot-800.avif (Template media asset)
- `course-beetroot-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-beetroot-800.webp (Template media asset)
- `course-custard-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-custard-1600.avif (Template media asset)
- `course-custard-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-custard-1600.webp (Template media asset)
- `course-custard-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-custard-800.avif (Template media asset)
- `course-custard-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-custard-800.webp (Template media asset)
- `course-duck-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-duck-1600.avif (Template media asset)
- `course-duck-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-duck-1600.webp (Template media asset)
- `course-duck-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-duck-800.avif (Template media asset)
- `course-duck-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-duck-800.webp (Template media asset)
- `course-flatbread-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-flatbread-1600.avif (Template media asset)
- `course-flatbread-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-flatbread-1600.webp (Template media asset)
- `course-flatbread-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-flatbread-800.avif (Template media asset)
- `course-flatbread-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-flatbread-800.webp (Template media asset)
- `course-hake-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-hake-1600.avif (Template media asset)
- `course-hake-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-hake-1600.webp (Template media asset)
- `course-hake-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-hake-800.avif (Template media asset)
- `course-hake-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-hake-800.webp (Template media asset)
- `course-leeks-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-leeks-1600.avif (Template media asset)
- `course-leeks-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-leeks-1600.webp (Template media asset)
- `course-leeks-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-leeks-800.avif (Template media asset)
- `course-leeks-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-leeks-800.webp (Template media asset)
- `course-sardine-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-sardine-1600.avif (Template media asset)
- `course-sardine-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-sardine-1600.webp (Template media asset)
- `course-sardine-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/course-sardine-800.avif (Template media asset)
- `course-sardine-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/course-sardine-800.webp (Template media asset)
- `hero-hearth-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/hero-hearth-1600.avif (Template media asset)
- `hero-hearth-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/hero-hearth-1600.webp (Template media asset)
- `hero-hearth-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/hero-hearth-800.avif (Template media asset)
- `hero-hearth-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/hero-hearth-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/preview-1600.webp (Template media asset)
- `wood-cherry-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-cherry-1600.avif (Template media asset)
- `wood-cherry-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-cherry-1600.webp (Template media asset)
- `wood-cherry-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-cherry-800.avif (Template media asset)
- `wood-cherry-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-cherry-800.webp (Template media asset)
- `wood-oak-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-oak-1600.avif (Template media asset)
- `wood-oak-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-oak-1600.webp (Template media asset)
- `wood-oak-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-oak-800.avif (Template media asset)
- `wood-oak-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-oak-800.webp (Template media asset)
- `wood-vine-1600.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-vine-1600.avif (Template media asset)
- `wood-vine-1600.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-vine-1600.webp (Template media asset)
- `wood-vine-800.avif` (image/avif) — https://www.openlanding.page/templates/cinder/wood-vine-800.avif (Template media asset)
- `wood-vine-800.webp` (image/webp) — https://www.openlanding.page/templates/cinder/wood-vine-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header** (`section-1`, mode: `native-whtml`): fixed; global 2px scroll-progress hairline driven by `--scroll-progress`; transparent, then a blurred char backdrop after 40px. Logo, anchor links (The fire, The menu, The wood, The cooks, Reserve) with a GPU-composited sliding active indicator, a **live heat chip** (glowing dot + current °C), a Reserve button, and a clip-path mobile drawer under 900px (locks scroll, closes on Escape).
2. **Hero (char)** (`section-2`, mode: `native-whtml`): full-bleed 16:9 hearth photograph behind an asymmetric directional char scrim (dark negative space on the left for AA/AAA legibility, warm open fire on the right, seamless bottom dissolve into `#15110E`). Foreground: "Lit at six. / Ash by ten." (second line in the glow colour, wide 780px column so it stays two crisp lines), lead copy, "Reserve a seat" (magnetic) and "Follow the fire" CTAs, and a translucent bottom-right mono stamp (`18:00 · 900 °C · vine & oak`). Load sequence is pure CSS keyframes: backdrop settles from `scale(1.08)`, eyebrow ember flickers, headline lines mask-rise, copy/CTAs settle, and header drops in. Scroll exit lifts copy and gently drifts the backdrop via `--hero-drift`.
3. **The fire (signature)** (`section-3`, mode: `hybrid-embed`): a section `courses × 90svh` tall with a sticky 100svh stage. A pure `sectionTravel()` turns cached section offsets (zero layout reads during scroll) into progress; `heatAt(progress)` interpolates °C between the seven course stops, and `courseIndexAt(progress)` gives each course an equal slice. A `FireProvider` writes `--heat` (0..1), `--burn` (0..1, in the last 18% of the track), `--scroll-progress`, and `--hero-drift` on the page root in one rAF loop and shares discrete `{ temp, index, phase, activeSection }` via context. The stage background is `color-mix(ash calc(var(--burn)*100%), char)`; text flips to char once progress > 0.92. The stage contains a vertical mercury gauge (horizontal on phones) with ticks and numeric readout, a **course card you can turn over** (CSS 3D flip: plate + thermal bar on the front; wood, heat, minutes on fire and serving time on the back), a 7-course desktop rail, and a 7-course mobile tap strip.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **The menu (`03 — The menu`, ash)** (`section-4`, mode: `native-whtml`): pure scannable full-evening tasting index reusing the 7 `COURSES` (`menu/selection.ts` + `MenuLedger.tsx`). On desktop, a `bone` printed ledger lists 01→07 chronologically with time, wood/phase, and temperature beside a sticky live dish plate whose stacked `<Picture>` layers cross-fade + scale-settle (`1.04 → 1`) on hover/focus and lock on click, paired with specs, thermal bar, `"See it on the fire ↑"` jump back to `#the-fire`, and a sheet footer (`7 courses · €145 per guest · One sitting at 18:00` + `"Reserve a seat →"`). On mobile (`< 900px`), each row expands an inline `grid-template-rows` accordion with the dish photo and details (Course 01 open by default).
5. **The wood (`04 — The wood`, ash)** (`section-5`, mode: `native-whtml`): a continuously rotating infinite horizontal carousel (`wood/carousel.ts` + `WoodCarousel.tsx`) looping Grapevine, Sessile oak, and Wild cherry seamlessly via a single rAF `translate3d` modulo wrap (`58 px/s`, easing gently to `14 px/s` while hovering a card, auto-paused off-screen, on hidden tabs, and under reduced motion). Cards feature rAF tilt, flame spotlight, peak/burn badge, and 1.04× hover zoom; supports 1:1 pointer drag with momentum decay, Left/Right arrow keys, timber jump pills, prev/next nudges, and an explicit Pause/Play toggle.
6. **The cooks (`05 — The cooks`, coal)** (`section-6`, mode: `native-whtml`): an image clip-wipe reveal with inner scale settle and a three-line mask-rise quote, "We don't set the fire to the menu. We write the menu to the fire."
7. **The counter / Reserve (`06 — The counter`, ash)** (`section-7`, mode: `native-whtml`): facts (12 seats, 1 fire, 7 courses, 0 gas) animated with `CountUp` (tabular-nums + visually hidden final value), three off-screen-paused ambient ash flecks, and a reservation card: name, email, evening (date), and a **12-seat arc chart around the hearth** (seats booked per date come from a deterministic hash; max party 4). Validation is a pure function; invalid fields shake and focus the first error; on success, a drawn checkmark and "Your seat is warm." settle in. No network.
8. **Footer (char)** (`section-8`, mode: `native-whtml`): a huge wordmark, the address, links.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Cinder Scoped Styles** (`cinder-styles-1`, placement: `head`, 44312 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Cinder Interactive Runtime Bridge** (`cinder-runtime-1`, placement: `footer`, 343 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
