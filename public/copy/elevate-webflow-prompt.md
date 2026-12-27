# Webflow MCP Import Prompt: Elevate (elevate)

Import the **Elevate** (Web Design Studio) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/elevate
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/elevate-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/elevate

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "elevate" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "elevate", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/elevate-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Elevate Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Canvas` | `--canvas` | `#FFFFFF` | `static_value` |
| `Color / Surface Subtle` | `--surface-subtle` | `#F3F6FB` | `static_value` |
| `Color / Surface Frost` | `--surface-frost` | `#F7F9FD` | `static_value` |
| `Color / Surface Sky` | `--surface-sky` | `#E7F1FC` | `static_value` |
| `Color / Surface Amber Soft` | `--surface-amber-soft` | `#FDF5E4` | `static_value` |
| `Color / Navy` | `--navy` | `#111F3C` | `static_value` |
| `Color / Navy Deep` | `--navy-deep` | `#0B1426` | `static_value` |
| `Color / Navy Elevated` | `--navy-elevated` | `#192C52` | `static_value` |
| `Color / Ink` | `--ink` | `#0F1A30` | `static_value` |
| `Color / Ink Secondary` | `--ink-secondary` | `#3E4C66` | `static_value` |
| `Color / Ink Muted` | `--ink-muted` | `#5A6882` | `static_value` |
| `Color / Accent` | `--accent` | `#E8A71A` | `static_value` |
| `Color / Accent Bright` | `--accent-bright` | `#F4C14B` | `static_value` |
| `Color / Accent Deep` | `--accent-deep` | `#9E6600` | `static_value` |
| `Color / Accent Ink` | `--accent-ink` | `#111F3C` | `static_value` |
| `Color / Border Hairline` | `--border-hairline` | `rgba(17, 31, 60, 0.09)` | `static_value` |
| `Color / Border Control` | `--border-control` | `rgba(17, 31, 60, 0.22)` | `static_value` |
| `Color / Border Dark` | `--border-dark` | `rgba(244, 247, 252, 0.16)` | `static_value` |
| `Color / Error` | `--error` | `#B42318` | `static_value` |
| `Color / Error Bg` | `--error-bg` | `#FEF3F2` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `var(--font-plus-jakarta)` | Fallback: `ui-sans-serif, system-ui, sans-serif` |
| `Font / Body` | `--font-body` | `DM Sans` | Google Font: `DM Sans` |
| `Font / Mono` | `--font-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |
| `Font / Sans` | `--font-sans` | `var(--font-body)` | Fallback: `system-ui, sans-serif` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / DM Sans` | `--font-dm-sans` | `DM Sans` | Google Font: `DM Sans` |
| `Font / JetBrains Mono` | `--font-jetbrains-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Shadow Floating` | `--shadow-floating` | `0 24px 60px -18px rgba(17, 31, 60, 0.14), 0 4px 16px -4px rgba(17, 31, 60, 0.06)` | `static_value` |
| `Size / Shadow Nav` | `--shadow-nav` | `0 12px 32px -10px rgba(17, 31, 60, 0.12), 0 2px 6px rgba(17, 31, 60, 0.04)` | `static_value` |
| `Size / Shadow Card` | `--shadow-card` | `0 14px 36px -16px rgba(17, 31, 60, 0.1), 0 1px 3px rgba(17, 31, 60, 0.04)` | `static_value` |
| `Size / Shadow Pill Navy` | `--shadow-pill-navy` | `0 10px 24px -8px rgba(17, 31, 60, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.16)` | `static_value` |
| `Size / Shadow Pill Amber` | `--shadow-pill-amber` | `0 12px 28px -8px rgba(232, 167, 26, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.45)` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Elevate` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `elevate.webp` (image/webp) — https://www.openlanding.page/gallery/elevate.webp (Gallery preview capture)
- `01-hero-daylight-meadow_2e2cd4cd.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/01-hero-daylight-meadow_2e2cd4cd.jpg (Template media asset)
- `02-bento-preview-horizon_aefd6907.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/02-bento-preview-horizon_aefd6907.jpg (Template media asset)
- `03-bento-launch-wildflowers_6a4a5752.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/03-bento-launch-wildflowers_6a4a5752.jpg (Template media asset)
- `04-services-mountain-horizon_5934d172.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/04-services-mountain-horizon_5934d172.jpg (Template media asset)
- `05-process-rolling-hills_80526a7b.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/05-process-rolling-hills_80526a7b.jpg (Template media asset)
- `06-audience-service-owner_709e606d.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/06-audience-service-owner_709e606d.jpg (Template media asset)
- `07-audience-clinic-director_b42a06b8.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/07-audience-clinic-director_b42a06b8.jpg (Template media asset)
- `08-audience-startup-founder_56a67f74.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/08-audience-startup-founder_56a67f74.jpg (Template media asset)
- `09-advantage-sunlit-meadow_31d6ae93.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/09-advantage-sunlit-meadow_31d6ae93.jpg (Template media asset)
- `10-footer-dusk-horizon_0f22a17c.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/10-footer-dusk-horizon_0f22a17c.jpg (Template media asset)
- `elevate-icon.svg` (image/svg+xml) — https://www.openlanding.page/templates/elevate/elevate-icon.svg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/elevate/preview-1600.webp (Template media asset)
- `01-rooted-full.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/01-rooted-full.jpg (Template media asset)
- `01-rooted-hero.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/01-rooted-hero.jpg (Template media asset)
- `02-tolvar-full.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/02-tolvar-full.jpg (Template media asset)
- `02-tolvar-hero.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/02-tolvar-hero.jpg (Template media asset)
- `03-radius-full.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/03-radius-full.jpg (Template media asset)
- `03-radius-hero.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/03-radius-hero.jpg (Template media asset)
- `04-understudy-full.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/04-understudy-full.jpg (Template media asset)
- `04-understudy-hero.jpg` (image/jpeg) — https://www.openlanding.page/templates/elevate/showcase/04-understudy-hero.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Daylight Sky & Wildflower Hero (`DaylightHero.tsx`)** (`section-1`, mode: `native-whtml`): — Centered hero over `hero-daylight-meadow` parallax backdrop (`fadeBottom="soft"`, `objectPosition="50% 62%"`). Pairs `MaskedTextReveal` H1 (`"Websites [Emblem] Built Direct"` with spring hover tilt on `ElevateEmblemTile`), subtitle, `"Start a project"` (amber pill) + `"See how we build"` CTAs, unboxed `HERO_TRUST_PILLARS` (`Done-for-you launch`, `100% client ownership`, `Direct with builders`), and a lower 6-item `STUDIO_FOCUS_PILLARS` capability strip (`Marketing Websites` through `Full Ownership`).
2. **Craft Bento & Ownership Seal (`CraftBentoSection.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#craft` (`"Built to launch with confidence"`) leads with a warm parchment `#FAF6EE` spotlight card (`"We handle the technical setup. You own 100% at handoff."`, `"See live examples"` jump CTA) paired with `HandoverCertificateMockup`: a browser-framed 16-petal SVG golden rosette `"100% OWNED"` medallion alongside the handover ledger (`Domain & DNS: Included`, `Hosting & SSL: Included`, `Full Codebase: Transferred`). Below sit 3 uniform-height micro-UI cards (`Direct builder access`, `Early live previews` milestone curve across `BENTO_PREVIEW_MILESTONES`, and `Transparent milestones`).
3. **Selected Live Website Showcase (`WebsiteShowcaseSection.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#work` (`"Live websites we have built"`) presents a browser-framed spotlight viewer with `ArrowLeft`/`ArrowRight` steppers (`01 / 04` `aria-live="polite"`) and 4 clickable project tabs (`SHOWCASE_PROJECTS`: `01 ROOTED` Consumer App, `02 Tolvar Earthworks` Local Service, `03 RADIUS` Urban Mobility, `04 Understudy` Career Studio). Clicking a capture opens a scrollable full-page lightbox preview modal (pausing Lenis scroll, supporting `Escape`/`ArrowLeft`/`ArrowRight`, and linking directly to live sites or `#contact`).
4. **Live Structure Comparison Previewer (`LiveStructureSection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#services` (`"See how structure changes everything"`) over `structure-mountain-horizon` transitions via `PerspectiveScrollStage`. Features a 3-tab `SERVICE_SCOPES` selector (`Marketing websites`, `Website redesigns`, `Conversion landing pages`) updating an interactive browser mockup with pointer-draggable and keyboard-accessible (`Home`/`End`/range slider) `Before | Split | After` presets (`16%` / `50%` / `84%`, default `66%`) comparing a cluttered legacy template against a clean structured build alongside 4 live `getStructuralCriteria` cards (`Offer clarity`, `Visual hierarchy`, `Mobile scan`, `Contact path`).
5. **Orbital Delivery Hub & Process Slide Deck (`OrbitalProcessSection.tsx`, `ProcessSlideDeck.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#process` splits into two acts:
6. **Audience Fit & Studio Advantage (`AudienceComparisonSection.tsx`)** (`section-6`, mode: `native-whtml`): — Part A (`"Built for teams that care"`) pairs prev/next focus controls with 3 tinted `CurtainImageReveal` cards (`Local service businesses`, `Boutique clinics & practices`, `Startups & founders` using studio photography and direct scope prefill). Part B (`"Clear craft without agency overhead"`) over `comparison-sunlit-meadow` floats 3 `STUDIO_ADVANTAGE_CARDS` above the 5-row `COMPARISON_ROWS` Elevate vs. alternatives ledger.
7. **Frequently Asked Questions (`FaqSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#faq` (`"Straight answers"`) presents a centered 6-item `FAQ_ENTRIES` accordion with rotating `+` indicators and `AnimatePresence` height transitions.
8. **Dusk Inquiry Footer & Client Intake Sheet (`DuskInquiryFooter.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#contact` over `dusk-closing-horizon` (`"Ready to build direct?"`) offers `mailto:team@elevatewebstudio.design` + clipboard copy (`aria-live="polite"`) above a floating white 5-field inquiry card (`name`, `email`, optional `currentUrl`, scope radios/pills synced from Showcase/Services/Audience CTAs, and `note` >= 10 chars) showing inline field validation and a local submission summary card with reset action, above a floating rounded footer card (`Back to top`, copyright).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Elevate Scoped Styles** (`elevate-styles-1`, placement: `head`, 6392 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Elevate Interactive Runtime Bridge** (`elevate-runtime-1`, placement: `footer`, 271 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
