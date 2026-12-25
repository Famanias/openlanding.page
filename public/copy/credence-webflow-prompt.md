# Webflow MCP Import Prompt: Credence (credence)

Import the **Credence** (Credit Repair & Consumer Finance) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/credence
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/credence-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/credence

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "credence" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "credence", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/credence-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Credence Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Navy` | `--color-navy` | `#0F1C2E` | `static_value` |
| `Color / Paper` | `--color-paper` | `#F4F7F8` | `static_value` |
| `Color / Surface` | `--color-surface` | `#FFFFFF` | `static_value` |
| `Color / Slate` | `--color-slate` | `#4B5B6D` | `static_value` |
| `Color / Hairline` | `--color-hairline` | `#D3DBE2` | `static_value` |
| `Color / Emerald` | `--color-emerald` | `#0A7A54` | `static_value` |
| `Color / Mint` | `--color-mint` | `#62D6A8` | `static_value` |
| `Color / Alert` | `--color-alert` | `#B5332A` | `static_value` |
| `Color / Navy Soft` | `--color-navy-soft` | `color-mix(in oklab, var(--color-navy) 90%, var(--color-surface))` | `custom_value` |
| `Color / Navy Line` | `--color-navy-line` | `color-mix(in oklab, var(--color-navy) 74%, var(--color-surface))` | `custom_value` |
| `Color / Mist` | `--color-mist` | `color-mix(in oklab, var(--color-surface) 76%, var(--color-navy))` | `custom_value` |
| `Color / Emerald Wash` | `--color-emerald-wash` | `color-mix(in oklab, var(--color-emerald) 9%, var(--color-surface))` | `custom_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Libre Franklin` | Google Font: `Libre Franklin` |
| `Font / Report` | `--font-report` | `Spline Sans Mono` | Google Font: `Spline Sans Mono` |
| `Font / Libre Franklin` | `--font-crd-franklin` | `Libre Franklin` | Google Font: `Libre Franklin` |
| `Font / Spline Sans Mono` | `--font-crd-report` | `Spline Sans Mono` | Google Font: `Spline Sans Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Reveal Shift` | `--reveal-shift` | `26px` | `static_value` |
| `Size / Rest` | `--rest` | `16px, -14px` | `static_value` |
| `Size / Row` | `--row` | `38px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Credence` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `credence.webp` (image/webp) — https://www.openlanding.page/gallery/credence.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/credence/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sticky header** (`section-1`, mode: `native-whtml`): logo, click-to-call number, one "Start audit" button, and a 2px scroll progress line.
2. **Hero on navy** (`section-2`, mode: `native-whtml`): the headline "Stop paying extra interest for credit report errors.", one sentence of support, and the four-step quiz: goal, score range, items (multi-select, "I'm not sure" clears the rest), then name, email, optional mobile and an unticked, optional SMS consent box. Under it: "Zero impact on your score. These questions don't pull your credit." The three-bureau trust bar is a row of folder tabs attached to the paper section below.
3. **Cost calculator** (`section-3`, mode: `native-whtml`): Mortgage / New car / Used car, a score slider (500 to 800, banded track) and an amount slider. Show extra monthly and lifetime interest against a 720 score, two interest bars, both APRs, and the dated rate source. The quiz goal and score range preset it.
4. **What we challenge** (`section-4`, mode: `hybrid-embed`): the pinned overlay scene, then six items (collections, late payments, charge-offs, medical bills, inquiries, identity errors), each labelled Inaccurate, Outdated or Can't be verified, with all three bureau values and the odd one marked. Close with: accurate, current, verifiable items stay.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **Process on navy** (`section-5`, mode: `native-whtml`): Compare, Dispute, Track, beside a client portal with bureau filters and a day slider. Statuses are In dispute, Deleted and Verified, and at least one dispute must end Verified.
6. **Proof** (`section-6`, mode: `native-whtml`): goal tabs with day-by-day approval timelines, and a stack of three redacted result letters. Label every one as a sample. No bureau logos or letterheads.
7. **FAQ** (`section-7`, mode: `native-whtml`): (seven objections, including "Can't I do this myself for free?" answered yes), **final CTA**, a **phone-only bottom bar** (Start audit, Call, Text) that hides while the quiz is on screen, and a **footer** with the self-dispute right, no-guarantee, payment, cancellation and non-affiliation disclosures.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Credence Scoped Styles** (`credence-styles-1`, placement: `head`, 21458 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
