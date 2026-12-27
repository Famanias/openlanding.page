# Webflow MCP Import Prompt: FERRULE (ferrule)

Import the **FERRULE** (Precision Stationery & Fountain Pens) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/ferrule
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/ferrule-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/ferrule

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "ferrule" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "ferrule", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/ferrule-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`FERRULE Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Obsidian` | `--color-obsidian` | `#0c0d10` | `static_value` |
| `Color / Slate Deep` | `--color-slate-deep` | `#14161b` | `static_value` |
| `Color / Graphite` | `--color-graphite` | `#191b20` | `static_value` |
| `Color / Cotton` | `--color-cotton` | `#f1ece2` | `static_value` |
| `Color / Pewter` | `--color-pewter` | `#a39c90` | `static_value` |
| `Color / Paper Muted` | `--color-paper-muted` | `#544f47` | `static_value` |
| `Color / Brass` | `--color-brass` | `#c4a15d` | `static_value` |
| `Color / Copper` | `--color-copper` | `#b86f4b` | `static_value` |
| `Color / Error Dark` | `--color-error-dark` | `#e06b60` | `static_value` |
| `Color / Fr Accent` | `--fr-accent` | `#4e6178` | `static_value` |
| `Color / Fr Accent Light` | `--fr-accent-light` | `#2d3a4b` | `static_value` |
| `Color / Palette 11` | `--color-palette-11` | `#C24A55` | `static_value` |
| `Color / Palette 12` | `--color-palette-12` | `#8F2730` | `static_value` |
| `Color / Palette 13` | `--color-palette-13` | `#4F89B8` | `static_value` |
| `Color / Palette 14` | `--color-palette-14` | `#255A82` | `static_value` |
| `Color / Palette 15` | `--color-palette-15` | `#4B9475` | `static_value` |
| `Color / Palette 16` | `--color-palette-16` | `#245B46` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Sans` | `--font-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / Mono` | `--font-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |
| `Font / Cormorant Garamond` | `--font-fr-serif` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / DM Sans` | `--font-fr-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / JetBrains Mono` | `--font-fr-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `FERRULE` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `ferrule.webp` (image/webp) — https://www.openlanding.page/gallery/ferrule.webp (Gallery preview capture)
- `architect-cap-480.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/architect-cap-480.avif (Template media asset)
- `architect-cap-480.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/architect-cap-480.webp (Template media asset)
- `architect-cap-960.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/architect-cap-960.avif (Template media asset)
- `architect-cap-960.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/architect-cap-960.webp (Template media asset)
- `architect-pen-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/architect-pen-1600.avif (Template media asset)
- `architect-pen-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/architect-pen-1600.webp (Template media asset)
- `architect-pen-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/architect-pen-800.avif (Template media asset)
- `architect-pen-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/architect-pen-800.webp (Template media asset)
- `cotton-paper-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/cotton-paper-1600.avif (Template media asset)
- `cotton-paper-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/cotton-paper-1600.webp (Template media asset)
- `cotton-paper-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/cotton-paper-800.avif (Template media asset)
- `cotton-paper-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/cotton-paper-800.webp (Template media asset)
- `desk-closing-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/desk-closing-1600.avif (Template media asset)
- `desk-closing-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/desk-closing-1600.webp (Template media asset)
- `desk-closing-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/desk-closing-800.avif (Template media asset)
- `desk-closing-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/desk-closing-800.webp (Template media asset)
- `ink-bottle-400.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ink-bottle-400.avif (Template media asset)
- `ink-bottle-400.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ink-bottle-400.webp (Template media asset)
- `ink-bottle-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ink-bottle-800.avif (Template media asset)
- `ink-bottle-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ink-bottle-800.webp (Template media asset)
- `ledger-cap-480.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ledger-cap-480.avif (Template media asset)
- `ledger-cap-480.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ledger-cap-480.webp (Template media asset)
- `ledger-cap-960.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ledger-cap-960.avif (Template media asset)
- `ledger-cap-960.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ledger-cap-960.webp (Template media asset)
- `ledger-pen-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ledger-pen-1600.avif (Template media asset)
- `ledger-pen-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ledger-pen-1600.webp (Template media asset)
- `ledger-pen-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/ledger-pen-800.avif (Template media asset)
- `ledger-pen-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/ledger-pen-800.webp (Template media asset)
- `nib-macro-400.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/nib-macro-400.avif (Template media asset)
- `nib-macro-400.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/nib-macro-400.webp (Template media asset)
- `nib-macro-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/nib-macro-800.avif (Template media asset)
- `nib-macro-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/nib-macro-800.webp (Template media asset)
- `pocket-cap-480.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/pocket-cap-480.avif (Template media asset)
- `pocket-cap-480.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/pocket-cap-480.webp (Template media asset)
- `pocket-cap-960.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/pocket-cap-960.avif (Template media asset)
- `pocket-cap-960.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/pocket-cap-960.webp (Template media asset)
- `pocket-pen-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/pocket-pen-1600.avif (Template media asset)
- `pocket-pen-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/pocket-pen-1600.webp (Template media asset)
- `pocket-pen-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/pocket-pen-800.avif (Template media asset)
- `pocket-pen-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/pocket-pen-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/preview-1600.webp (Template media asset)
- `stage-slate-1600.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/stage-slate-1600.avif (Template media asset)
- `stage-slate-1600.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/stage-slate-1600.webp (Template media asset)
- `stage-slate-800.avif` (image/avif) — https://www.openlanding.page/templates/ferrule/stage-slate-800.avif (Template media asset)
- `stage-slate-800.webp` (image/webp) — https://www.openlanding.page/templates/ferrule/stage-slate-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Sliding Tab Rail** (`section-1`, mode: `native-whtml`): Fixed obsidian bar with inline SVG fountain-nib mark + `FERRULE` wordmark, primary anchors (`Instruments`, `Inks`, `Atelier`), live active-ink dot pill, and `Tray (00)` drawer toggle. Beneath it sits a hairline-separated tab rail (`01 ARCHITECT` | `02 LEDGER` | `03 FORGE`) with a sliding underline synced to scroll and a discrete beat readout (`SEALED`, `UNCAP`, `INKING`, `POISED`).
2. **Pinned 3-Chapter Instrument Stage (`540svh`)** (`section-2`, mode: `hybrid-embed`): Dark obsidian honed-slate photography protected by a left directional scrim so every headline and button holds strong WCAG AA contrast. Scroll drives `instruments/choreography.ts` directly via one `requestAnimationFrame` loop (cap slide-off, specular gleam sweep, pen pitch, caliper fade, SVG ink ribbon draw, vertical chapter cross-slide). Each chapter includes ink swatch preview dots, nib-grind selector (`EF 0.3`, `F 0.45`, `M 0.6`, `Arch 0.9`, `Stub 1.1`), quantity stepper, and `Add to tray`.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Archival Ink Lab (`Four inks. No bleed.`)** (`section-3`, mode: `native-whtml`): Contrast shift onto warm archival cotton-rag paper photography (`#F1ECE2`). Features a transparent macro gold-nib cutout poised beside a live animated SVG stroke specimen reacting to all four archival inks and four nib grinds, paired with a faceted crystal ink-bottle studio cutout, live label swatch ring, and `Add bottle to tray`.
4. **Bench Commission & Colophon Footer (`Tuned to your hand.`)** (`section-4`, mode: `native-whtml`): Wide moody walnut-and-slate studio photograph with calm obsidian negative space on the left for engraving style selection (`Initials`, `Date mark`, `No stamp`), optional hand-angle note, and client-validated email reservation stamping a deterministic local demo ticket (`FR-IN-XXXX`) with zero network calls, above a dark colophon footer with monumental `FERRULE` display wordmark.
5. **Slide-Over Order Tray Drawer** (`section-5`, mode: `native-whtml`): Accessible dialog (`aria-modal="true"`, Escape/backdrop dismissal, focus return) listing added instruments (with chosen grind and ink) and bottled inks, quantity steppers, remove button, live subtotal, and demo notice.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **FERRULE Scoped Styles** (`ferrule-styles-1`, placement: `head`, 37277 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **FERRULE Interactive Runtime Bridge** (`ferrule-runtime-1`, placement: `footer`, 344 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
