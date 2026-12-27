# Webflow MCP Import Prompt: CRUX (crux)

Import the **CRUX** (Indoor Bouldering & Climbing Gym) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/crux
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/crux-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/crux

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "crux" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "crux", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/crux-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`CRUX Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Birch` | `--color-birch` | `#dfd4c3` | `static_value` |
| `Color / Ply` | `--color-ply` | `#ede6da` | `static_value` |
| `Color / Chalk` | `--color-chalk` | `#faf9f6` | `static_value` |
| `Color / Ink` | `--color-ink` | `#16181a` | `static_value` |
| `Color / Slate` | `--color-slate` | `#50555c` | `static_value` |
| `Color / Cobalt` | `--color-cobalt` | `#1d56d1` | `static_value` |
| `Color / Vermilion` | `--color-vermilion` | `#df3d26` | `static_value` |
| `Color / Vermilion Ink` | `--color-vermilion-ink` | `#b32b17` | `static_value` |
| `Color / Pine` | `--color-pine` | `#1f7a4f` | `static_value` |
| `Color / Ochre` | `--color-ochre` | `#d69618` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Bricolage Grotesque` | Google Font: `Bricolage Grotesque` |
| `Font / Mono` | `--font-mono` | `Space Mono` | Google Font: `Space Mono` |
| `Font / Bricolage Grotesque` | `--font-cx-sans` | `Bricolage Grotesque` | Google Font: `Bricolage Grotesque` |
| `Font / Space Mono` | `--font-cx-mono` | `Space Mono` | Google Font: `Space Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `CRUX` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `crux.webp` (image/webp) — https://www.openlanding.page/gallery/crux.webp (Gallery preview capture)
- `chalk-bag-400.avif` (image/avif) — https://www.openlanding.page/templates/crux/chalk-bag-400.avif (Template media asset)
- `chalk-bag-400.webp` (image/webp) — https://www.openlanding.page/templates/crux/chalk-bag-400.webp (Template media asset)
- `chalk-bag-800.avif` (image/avif) — https://www.openlanding.page/templates/crux/chalk-bag-800.avif (Template media asset)
- `chalk-bag-800.webp` (image/webp) — https://www.openlanding.page/templates/crux/chalk-bag-800.webp (Template media asset)
- `gym-floor-1600.avif` (image/avif) — https://www.openlanding.page/templates/crux/gym-floor-1600.avif (Template media asset)
- `gym-floor-1600.webp` (image/webp) — https://www.openlanding.page/templates/crux/gym-floor-1600.webp (Template media asset)
- `gym-floor-800.avif` (image/avif) — https://www.openlanding.page/templates/crux/gym-floor-800.avif (Template media asset)
- `gym-floor-800.webp` (image/webp) — https://www.openlanding.page/templates/crux/gym-floor-800.webp (Template media asset)
- `hold-cobalt-240.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-cobalt-240.avif (Template media asset)
- `hold-cobalt-240.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-cobalt-240.webp (Template media asset)
- `hold-cobalt-480.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-cobalt-480.avif (Template media asset)
- `hold-cobalt-480.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-cobalt-480.webp (Template media asset)
- `hold-green-240.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-green-240.avif (Template media asset)
- `hold-green-240.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-green-240.webp (Template media asset)
- `hold-green-480.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-green-480.avif (Template media asset)
- `hold-green-480.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-green-480.webp (Template media asset)
- `hold-ochre-240.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-ochre-240.avif (Template media asset)
- `hold-ochre-240.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-ochre-240.webp (Template media asset)
- `hold-ochre-480.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-ochre-480.avif (Template media asset)
- `hold-ochre-480.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-ochre-480.webp (Template media asset)
- `hold-vermilion-240.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-vermilion-240.avif (Template media asset)
- `hold-vermilion-240.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-vermilion-240.webp (Template media asset)
- `hold-vermilion-480.avif` (image/avif) — https://www.openlanding.page/templates/crux/hold-vermilion-480.avif (Template media asset)
- `hold-vermilion-480.webp` (image/webp) — https://www.openlanding.page/templates/crux/hold-vermilion-480.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/crux/preview-1600.webp (Template media asset)
- `wall-slab-1400.avif` (image/avif) — https://www.openlanding.page/templates/crux/wall-slab-1400.avif (Template media asset)
- `wall-slab-1400.webp` (image/webp) — https://www.openlanding.page/templates/crux/wall-slab-1400.webp (Template media asset)
- `wall-slab-800.avif` (image/avif) — https://www.openlanding.page/templates/crux/wall-slab-800.avif (Template media asset)
- `wall-slab-800.webp` (image/webp) — https://www.openlanding.page/templates/crux/wall-slab-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header** (`section-1`, mode: `native-whtml`): Fixed blurred birch bar with the inline SVG climbing-hold mark + `CRUX` lockup (flips cobalt → pine green on send), a live route-progress pill (`V4 · 0.9 M` → `TOP · SENT`), rolling mono nav links, and a `First climb` CTA.
2. **Problem 14 Climb (hero + pinned 400svh scroll track)** (`section-2`, mode: `hybrid-embed`): Display headline and active move beta tape card beside the towering birch climbing wall. Scroll drives `climb/route.ts` (`wallShiftPct`, `wallScale`, `traceLength`, `cruxBurst`, `heightMeters`, `sent`). Clicking any hold fires a tactile chalk-puff ring and micro-jiggle.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Interactive Problem Board (`Four circuits. Fifty-two lines.`)** (`section-3`, mode: `native-whtml`): Switch between four real color-coded circuits (`V0–V1 Easy Ladder`, `V2–V3 Balance Slab`, `V4–V5 North Arete`, `V6–V7 Redline Dyno`). All 18 photographed holds sit on the same birch wall; selecting a tab spotlights that color's holds, dims the others to `0.24`, draws the route curve, and updates the beta dossier (setter, angle, moves, character).
4. **Chalk & Passes (`Show up. Chalk up.`)** (`section-4`, mode: `hybrid-embed`): Minimalist waxed-canvas chalk bag cutout beside an interactive pass ledger (`Day Pass`, `10-Climb Card`, `Monthly`) with animated total price and rental toggles (`passes/pricing.ts`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **First-Climb Booking & Footer (`Grab a pad.`)** (`section-5`, mode: `native-whtml`): Full-bleed sunlit gym interior photograph with calm plaster wall space on the left for session slot selection (`Morning 07:00`, `Midday 12:30`, `Evening 18:30`) and client-validated email booking that stamps a local demo pass code (`CX-PM-XXXX`) with zero network calls, above a dark charcoal footer with oversized `CRUX` wordmark.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **CRUX Scoped Styles** (`crux-styles-1`, placement: `head`, 32255 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **CRUX Interactive Runtime Bridge** (`crux-runtime-1`, placement: `footer`, 341 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
