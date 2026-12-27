# Webflow MCP Import Prompt: Sonde (sonde)

Import the **Sonde** (Autonomous Engineering Operations) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/sonde
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/sonde-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/sonde

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "sonde" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "sonde", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/sonde-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Sonde Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--color-paper` | `#F6F6F5` | `static_value` |
| `Color / Surface` | `--color-surface` | `#FFFFFF` | `static_value` |
| `Color / Ink` | `--color-ink` | `#0A0B0E` | `static_value` |
| `Color / Muted` | `--color-muted` | `#5B606B` | `static_value` |
| `Color / Silver` | `--color-silver` | `#A4AAB8` | `static_value` |
| `Color / Hairline` | `--color-hairline` | `#DFE1E6` | `static_value` |
| `Color / Cloud` | `--color-cloud` | `#EFECE0` | `static_value` |
| `Color / Atmosphere` | `--color-atmosphere` | `#2B4168` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Wix Madefor Display` | Google Font: `Wix Madefor Display` |
| `Font / Body` | `--font-body` | `Golos Text` | Google Font: `Golos Text` |
| `Font / Mono` | `--font-mono` | `Roboto Mono` | Google Font: `Roboto Mono` |
| `Font / Golos Text` | `--font-snd-body` | `Golos Text` | Google Font: `Golos Text` |
| `Font / Roboto Mono` | `--font-snd-mono` | `Roboto Mono` | Google Font: `Roboto Mono` |
| `Font / Wix Madefor Display` | `--font-snd-display` | `Wix Madefor Display` | Google Font: `Wix Madefor Display` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Reveal Shift` | `--reveal-shift` | `24px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Sonde` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `sonde.webp` (image/webp) — https://www.openlanding.page/gallery/sonde.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/sonde/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header (`sections/Header.tsx`)** (`section-1`, mode: `native-whtml`): Global scroll-progress hairline, sticky alabaster bar with `Sonde` lockup, centered nav links (`Overview`, `Channels`, `Modalities`, `Watch`, `Plans`) with a single `clip-path` sliding active pill, specular obsidian `Book a Demo` pill CTA, scroll hide/return behaviour, and an accessible clip-path full-screen mobile drawer with focus trap and `Escape` dismissal.
2. **Hero (`#overview`)** (`section-2`, mode: `native-whtml`): Rounded `16px` obsidian frame inset on the `1120px` rail. Upper half holds the masked display `<h1>` ("Your sharpest analyst never sleeps."), muted silver subtitle, magnetic solid white `Start Free →` pill, and frosted hairline `Book a Demo` pill. Lower ~58% blooms with the live WebGL2 halftone cloudscape and live telemetry readout (`FIELD 01 · PITCH 6.0 PX · 04:00 UTC`). Directly below sits a hairline-bordered `12px` partner strip with four fictional engineering teams (`KESTREL`, `MERIDIAN`, `BOREAL`, `CARAVEL`).
3. **Channel Rail (`#channels`)** (`section-3`, mode: `native-whtml`): Centered editorial intro above a `1px` hairline-bordered horizontal rail housing six pure-white interactive channel tiles (`Cloud`, `Code`, `Schemas`, `Mail`, `Chat`, `Graph`). Clicking any tile updates shared state and displays its triage-time savings below.
4. **Cross-Modal Aperture (`#modalities`, Signature Moment)** (`section-4`, mode: `hybrid-embed`): Centered headline ("Better understanding across modalities") directly above a framed dark halftone cloud band breaking edge-to-edge behind six floating pure-white modality tiles. Clicking tiles or pressing keys `1`–`6` / `ArrowLeft` / `ArrowRight` re-tunes the live halftone shader uniforms and directionally slides the connected **Raw Overnight Signals → 04:00 UTC Condensed Action Brief** deck below, complete with verified line citations and a pause/animate HUD control.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **Overnight Watch (`#watch`)** (`section-5`, mode: `native-whtml`): Interactive `22:00 → 07:00 UTC` timeline featuring a halftone horizon strip that shifts from midnight cobalt to warm ivory dawn as the user scrubs the native accessible range slider or clicks the four shift stops (`22:00`, `01:30`, `04:00`, `07:00 UTC`).
6. **Guardrails & Proof (`#guardrails`)** (`section-6`, mode: `native-whtml`): Three perspective `TiltCard` pillars (`Zero-Retention Index`, `Citation-Locked Briefs`, `Human-Approved Actions`) with pointer radial spotlights and sibling dimming, three `CountUp` reliability metrics (`99.98%`, `14 ms`, `0`), and a pause-on-hover/focus protocol marquee.
7. **Seat Plans (`#plans`)** (`section-7`, mode: `native-whtml`): Sliding Monthly / Annual billing pill switch with rolling tabular figures across three seat tiers (`Watch`, obsidian-highlighted `Team`, and `Enterprise`).
8. **Pilot Request (`#demo`)** (`section-8`, mode: `native-whtml`): Closing framed obsidian window with halftone cloud base pairing interactive channel toggle chips and computed daily triage savings with a client-side validated `PilotForm` (floating labels, shake-on-invalid, unfolding errors, loading state, and choreographed SVG stamp-check local receipt `SD-XXXXXX` with `.txt` brief download and explicit non-submission notice).
9. **Footer (`sections/Footer.tsx`)** (`section-9`, mode: `native-whtml`): Drawn hairline top divider, live halftone pitch readout, anchor columns, and masked oversized wordmark.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Sonde Scoped Styles (Part 1/2)** (`sonde-styles-1`, placement: `head`, 44977 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Sonde Scoped Styles (Part 2/2)** (`sonde-styles-2`, placement: `head`, 10694 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Sonde Interactive Runtime Bridge** (`sonde-runtime-1`, placement: `footer`, 342 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
