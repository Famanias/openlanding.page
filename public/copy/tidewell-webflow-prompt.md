# Webflow MCP Import Prompt: Tidewell (tidewell)

Import the **Tidewell** (CRM Operations Agency) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/tidewell
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/tidewell-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/tidewell

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "tidewell" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "tidewell", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/tidewell-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Tidewell Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Paper` | `--paper` | `#F3EBDD` | `static_value` |
| `Color / Paper Hero` | `--paper-hero` | `#F6EEDB` | `static_value` |
| `Color / Surface` | `--surface` | `#EAE0CE` | `static_value` |
| `Color / Surface Tint` | `--surface-tint` | `#DDE4D8` | `static_value` |
| `Color / Ink` | `--ink` | `#1F3D2B` | `static_value` |
| `Color / Ink Deep` | `--ink-deep` | `#152B1E` | `static_value` |
| `Color / Ink Mid` | `--ink-mid` | `#34563D` | `static_value` |
| `Color / Ink Soft` | `--ink-soft` | `#546A5B` | `static_value` |
| `Color / Accent` | `--accent` | `#E8B27A` | `static_value` |
| `Color / Accent Bright` | `--accent-bright` | `#F0C287` | `static_value` |
| `Color / Line` | `--line` | `rgba(31, 61, 43, 0.16)` | `static_value` |
| `Color / Line Strong` | `--line-strong` | `rgba(31, 61, 43, 0.42)` | `static_value` |
| `Color / Glass Bg` | `--glass-bg` | `rgba(246, 238, 219, 0.74)` | `static_value` |
| `Color / Glass Dark` | `--glass-dark` | `rgba(31, 61, 43, 0.86)` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Serif` | `--font-serif` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Sans` | `--font-sans` | `var(--font-jakarta)` | Fallback: `var(--font-plus-jakarta-sans), Plus Jakarta Sans, system-ui, -apple-system, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-jetbrains)` | Fallback: `var(--font-jetbrains-mono), JetBrains Mono, ui-monospace, SFMono-Regular, monospace` |
| `Font / Fraunces` | `--font-fraunces` | `Fraunces` | Google Font: `Fraunces` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / JetBrains Mono` | `--font-jetbrains-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Radius Sm` | `--radius-sm` | `6px` | `static_value` |
| `Size / Radius Control` | `--radius-control` | `10px` | `static_value` |
| `Size / Radius Row` | `--radius-row` | `14px` | `static_value` |
| `Size / Radius Card` | `--radius-card` | `20px` | `static_value` |
| `Size / Radius Pill` | `--radius-pill` | `999px` | `static_value` |
| `Size / Container` | `--container` | `1440px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Tidewell` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `tidewell.webp` (image/webp) — https://www.openlanding.page/gallery/tidewell.webp (Gallery preview capture)
- `archive-hygiene_ce63dd18.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/archive-hygiene_ce63dd18.jpg (Template media asset)
- `case-alder_3d7462c8.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/case-alder_3d7462c8.jpg (Template media asset)
- `case-bramble_1b624c67.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/case-bramble_1b624c67.jpg (Template media asset)
- `case-kestrel_e1367c24.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/case-kestrel_e1367c24.jpg (Template media asset)
- `footer-bg_1b49b61c.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/footer-bg_1b49b61c.jpg (Template media asset)
- `handoff-loop_8de8cc13.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/handoff-loop_8de8cc13.jpg (Template media asset)
- `hero_c2c418bc.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/hero_c2c418bc.jpg (Template media asset)
- `pipeline-map_763d8f8e.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/pipeline-map_763d8f8e.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/tidewell/preview-1600.webp (Template media asset)
- `process-audit_43605562.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/process-audit_43605562.jpg (Template media asset)
- `process-optimize_fd78cae7.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/process-optimize_fd78cae7.jpg (Template media asset)
- `process-rebuild_f3104afb.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/process-rebuild_f3104afb.jpg (Template media asset)
- `process-run_2f387736.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/process-run_2f387736.jpg (Template media asset)
- `studio-strategist_097fbf97.jpg` (image/jpeg) — https://www.openlanding.page/templates/tidewell/studio-strategist_097fbf97.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Pastoral Valley Hero & Frosted Navbar (`HeroSection.tsx`)** (`section-1`, mode: `hybrid-embed`): — Framed `min-h-[calc(100svh-56px)]` (`md:min-h-[calc(100svh-68px)]`) stage over `ParallaxBackdrop` (`/templates/tidewell/hero_c2c418bc.jpg`), interactive pointer-reactive `<canvas data-testid="hero-fog-canvas">` halftone mist grid, and an SVG winding river (`RIVER_PATH_D` stroke reveal + 5 traveling gold deal dots via `getPointAtLength()`). Houses the frosted-paper navbar (`Tidewell.`, 5 links `#clarity` `Clarity`, `#services` `Services`, `#process` `Process`, `#work` `Work`, `#pricing` `Pricing`, `"Book a call"` pill, and mobile drawer), centered cream-sky copy (`"HUBSPOT · SALESFORCE · PIPEDRIVE"`, `MaskedWordHeading` `"Your CRM, finally handled."`, `"Book a call"` + `"See how it works"`), and flanked hillside telemetry cards (`Clean Records` `98.4%` with 8 monthly `Jan`–`Aug` bars on left; dark-forest `Pipeline Synced` `$4.2M` sparkline + `"412 dupes merged"` / `"Lead routed → Maya"` rows on right).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Trust Strip & Chaos-to-Clarity Spatial Board (`TrustAndClaritySection.tsx`)** (`section-2`, mode: `native-whtml`): — Monochrome SVG emblem trust strip (`NORTHWOOD LABS`, `KESTREL FREIGHT`, `BRAMBLE HEALTH`, `LINDEN PAY`, `ALDER & CO.`) leading into `#clarity` (`"CHAOS TO CLARITY"` / `"Watch three years of CRM residue straighten out."`). Pairs a `SlidingPillGroup` (`Messy` vs `Clean`) and `[data-testid="duplicates-merged-counter"]` (`0` to `1,204 duplicates merged`) with `[data-testid="clarity-board"]`: 12 `CLARITY_CARDS` (`c1`–`c12`) gliding from tilted messy states into 3 clean pipeline columns (`Qualified`, `Proposal`, `Closing`) as scroll progress advances, while 3 duplicate cards (`c2`, `c5`, `c8`) dissolve and trigger `.merge-pulse-ring` halos on recipient records (with a stacked mobile board below `md`).
3. **Services Gallery & Watershed Process (`ServicesAndProcessSection.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#services` (`"WHAT WE ACTUALLY DO"` / `"Six jobs your reps shouldn't do on Friday."`) renders a 3×2 `.bento-card` gallery (`Setup`, `Migration`, `Automation`, `Reporting`, `Training` with 5 animated risograph GIFs plus `Data hygiene` static print, `FIG 01`–`FIG 06`). Section `#process` (`"THE CADENCE"` / `"Audit, rebuild, run, optimize."`) pairs a 12-column watershed split (`/templates/tidewell/pipeline-map_763d8f8e.jpg`) with a scroll-illuminated 4-column horizontal river SVG and 4 stage cards (`01 Audit` `Days 1–4`, `02 Rebuild` `Weeks 2–3`, `03 Run` `Every week`, `04 Optimize` `Quarterly`).
4. **Humans + AI Handoff Loop & Field Notes (`HumansAiAndCasesSection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#how-it-works` (`"HUMANS + AI AGENTS"` / `"Software does the grunt work. A strategist signs off."`) contrasts `Your Strategist` vs `Quiet Background Crew` alongside `/templates/tidewell/studio-strategist_097fbf97.jpg` (`1:1`), plus the `"LIVE HANDOFF LOOP"` panel pairing `/templates/tidewell/handoff-loop_8de8cc13.jpg` (`16:9`) with a 3-stage key (`01 Enrich / Dedupe / Route / Draft`, `02 Human Strategist Sign-Off`, `03 HubSpot / Salesforce / Pipedrive`). Section `#work` (`"FIELD NOTES"` / `"Quiet results from teams who stopped babysitting their CRM."`) presents 3 `CASE_STUDIES` (`Kestrel Freight` `14 hrs/wk`, `Bramble Health` `99.1%`, `Alder & Co.` `+$380k`) with `IntersectionObserver`-triggered `CountUpStat` animations.
5. **Retainer Tiers & CRM Leak ROI Calculator (`PricingAndBookingSection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#pricing` (`"RETAINERS"` / `"Clear retainers. Less than one ops hire."`) toggles `Monthly` vs `Quarterly` (`Save ~12%`) across `PRICING_TIERS`: `Tidy` (`$2,800` / `$2,450`), featured dark-forest `Handled` (`MOST POPULAR`, `$4,900` / `$4,300`, saves `$7,200/yr`), and `Embedded` (`$8,200` / `$7,300`). Below, `[data-testid="roi-calculator"]` pairs 3 range sliders (`Leads / month` `60–1500`, `Current close rate` `5%–38%`, `Average deal size` `$2,000–$60,000`) with a dark-forest output panel displaying tweened `Estimated Monthly Pipeline Recovered`, `Rep Hours Returned / Month`, `Projected Annual ROI`, and a 5-month (`M1`–`M5`) solid + mist-fade stacked trajectory chart.
6. **20-Minute Audit Booking Card (`PricingAndBookingSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#book` centers a cream booking card over `ParallaxBackdrop` (`/templates/tidewell/footer-bg_1b49b61c.jpg`). Left column pairs `"20-MINUTE CRM AUDIT"` / `"Ready to like your CRM again?"` with a one-click `hello@tidewell.co` copy button (`aria-live="polite"`); right column hosts a 4-step form (`1. Pick a day` `Tue 10 | Wed 11 | Thu 12`, `2. Pick a time (ET)` `10:00 AM | 1:30 PM | 4:00 PM`, `3. Which CRM are we rescuing?` `HubSpot | Salesforce | Pipedrive`, `4. Work email`) validating locally and swapping to `[data-testid="booking-confirmation"]` (`"SLOT HELD"`).
7. **2.5D Studio Windowsill Footer & Sticky Live Status Bar (`FooterAndStatusBar.tsx`, `StudioWindowsillScene.tsx`)** (`section-7`, mode: `native-whtml`): — Editorial footer (`Services`, `Company`, `Resources`, colophon) set above `[data-testid="studio-windowsill-scene"]`: a 5-plane pure-SVG/CSS diorama (`0.0x` speckled cream wall, `0.35x` halftone window strip & swaying fern shadows, `0.5x` woodgrain forest sill, `0.85x` potted Boston fern + stacked linen notebooks + steaming ceramic mug + turned-brass desk lamp, `1.0x` stippled halftone light cone) with pointer-driven 2.5D parallax and an accessible button toggling `data-lamp-state="on|off"`. Anchored by a sticky `44px` dark-forest `<aside>` showing live `Team online` clock (`[data-testid="live-clock"]`), hover/focus-pausing `.ticker-track` marquee, and incrementing `[data-testid="live-pipeline-counter"]` (`$4,821,400`+).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Tidewell Scoped Styles** (`tidewell-styles-1`, placement: `head`, 11015 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Tidewell Interactive Runtime Bridge** (`tidewell-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
