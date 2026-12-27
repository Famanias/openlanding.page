# Webflow MCP Import Prompt: flyleaf (flyleaf)

Import the **flyleaf** (Email Marketing SaaS) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/flyleaf
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/flyleaf-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/flyleaf

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "flyleaf" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "flyleaf", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/flyleaf-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`flyleaf Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#FBFBF8` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#15362B` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#E6EFEA` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#EEF3F0` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `Newsreader` | Google Font: `Newsreader` |
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / Newsreader` | `--font-newsreader` | `Newsreader` | Google Font: `Newsreader` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `flyleaf` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `flyleaf.webp` (image/webp) — https://www.openlanding.page/gallery/flyleaf.webp (Gallery preview capture)
- `demo_behavioral_flow_poster_f62a0922.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/demo_behavioral_flow_poster_f62a0922.jpg (Template media asset)
- `demo_deliverability_pulse_poster_09dee88b.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/demo_deliverability_pulse_poster_09dee88b.jpg (Template media asset)
- `demo_editorial_craft_poster_ab0606bb.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/demo_editorial_craft_poster_ab0606bb.jpg (Template media asset)
- `editorial_interlude_desk.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/editorial_interlude_desk.jpg (Template media asset)
- `footer_pine_dusk_mist_b58b2fb5.mp4` (video/mp4) — https://www.openlanding.page/templates/flyleaf/footer_pine_dusk_mist_b58b2fb5.mp4 (Template media asset)
- `hero_pine_canopy_57d8844f.mp4` (video/mp4) — https://www.openlanding.page/templates/flyleaf/hero_pine_canopy_57d8844f.mp4 (Template media asset)
- `portrait_claire_vance.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/portrait_claire_vance.jpg (Template media asset)
- `portrait_daniel_okafor.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/portrait_daniel_okafor.jpg (Template media asset)
- `portrait_hanna_lindqvist.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/portrait_hanna_lindqvist.jpg (Template media asset)
- `prefooter_morning_correspondence_21978779.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/prefooter_morning_correspondence_21978779.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/flyleaf/preview-1600.webp (Template media asset)
- `showcase_quiet_inbox_reel_poster_0d98e7af.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/showcase_quiet_inbox_reel_poster_0d98e7af.jpg (Template media asset)
- `template_digest_header.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/template_digest_header.jpg (Template media asset)
- `template_milestone_header.jpg` (image/jpeg) — https://www.openlanding.page/templates/flyleaf/template_milestone_header.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Navbar & Hero (`Navbar.tsx`, `BrandLogo.tsx`, `HeroSection.tsx`, `BrandStrip.tsx`)** (`section-1`, mode: `native-whtml`): Clean editorial navigation with `BrandLogo`, primary trial modal trigger, high-contrast serif hero, and customer brand strip.
2. **Interactive Journey Orchestrator (`JourneyOrchestrator.tsx`, `lib/flyleaf-logic.ts`, `lib/flyleaf-data.ts`)** (`section-2`, mode: `native-whtml`): Interactive lifecycle flow builder letting visitors inspect and switch behavioral email journeys (onboarding, activation, win-back) with live branch logic, timing delays, and conversion projections.
3. **Deliverability & Domain Warm-Up (`DeliverabilitySection.tsx`)** (`section-3`, mode: `native-whtml`): Visual breakdown of SPF/DKIM/DMARC alignment, automated IP/domain warm-up schedules, and primary-inbox placement telemetry.
4. **Template Studio & Editorial Interlude (`TemplateStudio.tsx`, `EditorialInterlude.tsx`, `ScenicMedia.tsx`)** (`section-4`, mode: `native-whtml`): Interactive email layout previewer contrasting clean editorial typography against cluttered marketing blasts.
5. **Customer Outcomes, Pricing & Trial Modal (`CustomerOutcomes.tsx`, `PricingSection.tsx`, `TrialModal.tsx`, `FooterSection.tsx`)** (`section-5`, mode: `native-whtml`): Quantitative retention outcomes, transparent volume-based pricing tiers, accessible client-validated trial modal (no network calls), and quiet footer.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **flyleaf Scoped Styles** (`flyleaf-styles-1`, placement: `head`, 1090 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **flyleaf Interactive Runtime Bridge** (`flyleaf-runtime-1`, placement: `footer`, 271 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
