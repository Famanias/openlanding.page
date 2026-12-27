# Webflow MCP Import Prompt: corbel (corbel)

Import the **corbel** (AI Compute Infrastructure) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/corbel
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/corbel-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/corbel

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "corbel" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "corbel", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/corbel-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`corbel Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#FFFFFF` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#111315` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `corbel` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `corbel.webp` (image/webp) — https://www.openlanding.page/gallery/corbel.webp (Gallery preview capture)
- `campus-fjord-rjukan.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/campus-fjord-rjukan.jpg (Template media asset)
- `campus-helvetia-zug.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/campus-helvetia-zug.jpg (Template media asset)
- `campus-kansai-kyoto.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/campus-kansai-kyoto.jpg (Template media asset)
- `hero-nordic-vault.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/hero-nordic-vault.jpg (Template media asset)
- `optical-server-hall.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/optical-server-hall.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/corbel/preview-1600.webp (Template media asset)
- `thermal-cdu-manifold.jpg` (image/jpeg) — https://www.openlanding.page/templates/corbel/thermal-cdu-manifold.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Floating Architectural Nav & Mobile Drawer (`FloatingNav.tsx`)** (`section-1`, mode: `native-whtml`): — `fixed inset-x-0 top-0 z-40` header transitioning at `scrollY > 60` to `bg-[#0B0D0F]/88 backdrop-blur-xl`, centering 6 links (`Home`, `Systems`, `Clusters`, `Cooling`, `Pricing`, `Specs`) inside a sharp rectangular pill bar with scroll-spy highlighting (`bg-white text-[#111315]`), `"Get Started"` CTA, and an `Escape`-dismissible `#mobile-nav-drawer`.
2. **Nordic Vault Hero & Telemetry Strip (`HeroSection.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#hero` (`min-h-[90vh] lg:min-h-[94vh] bg-[#0B0D0F]`) displaying `/templates/corbel/hero-nordic-vault.jpg` with `useScroll`/`useTransform` parallax (`y: 0..80`, `scale: 1..1.06`), `01 SOVEREIGN COMPUTE` index, masked headline `"corbel engineers dedicated / liquid-cooled & region-locked / ai infrastructure"`, `"Request Capacity"` + `"Inspect Regional Clusters"` CTAs, and a flush bottom 4-column `hero-telemetry-bar` (`99.98%` Uptime, `120 kW/Rack` Thermal Density, `1.09 PUE` Annualized Efficiency, `0B Egress` Cross-Border Bleed).
3. **Ecosystem Partner Strip (`CorbelMarks.tsx` `PartnerLogoStrip`)** (`section-3`, mode: `native-whtml`): — 5-column geometric SVG partner strip (`NORDFJORD GRID`, `KINETIC CDU`, `VALENCE OPTICS`, `BOREAL HYDRO`, `HELIOS SILICON`) bounded by an animated `HairlineRule`.
4. **Core Architecture Feature Switcher (`ShowcaseCarousel.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#systems` (`02 ARCHITECTURE`, `"compute reimagined, engineered / for sovereign direct-to-chip scale"`) pairing a 4-tab vertical selector (`01 Direct-to-Chip Thermal`, `02 Zero-Egress Fabric`, `03 Warm-Water CDU Loops`, `04 Hardware Attestation` with `layoutId="active-system-rail"`) and `01 / 04` counter against a cross-fading `next/image` showcase stage (`thermal-cdu-manifold.jpg`, `optical-server-hall.jpg`, `campus-fjord-rjukan.jpg`, `campus-helvetia-zug.jpg`) that passes the slide's `allocationModel` into `AllocationModal`.
5. **Infrastructure Spec Ledger (`AboutBentoSection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#specs` (`03 INFRASTRUCTURE LEDGER`, `"Built for sovereignty, cooled by physics —"`) rendering 4 `CountUpMetric` columns (`120 kW` sustained density, `1.09` annualized PUE, `480 MW` behind-the-meter hydro capacity, `0 Bytes` cross-border egress) with animated progress bars and captions.
6. **Regional Deployments & Cluster Dossiers (`DeploymentsSection.tsx`, `ClusterSpecModal.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#clusters` (`04 DEPLOYMENTS`, `"Built for Density, / Locked to Your Jurisdiction"`) with `DEPLOYMENT_FILTERS` (`All`, `Hydro-Cooled Clusters`, `Air-Gapped On-Prem`) animated via `layoutId="cluster-filter-pill"`. `partitionDeployments` promotes the first match (`Fjord-01 Sovereign Vault`, `48 MW`, `1.08 PUE`, Rjukan) to a 12-column flagship card above the remaining cards (`Helvetia Core Enclave` `16 MW` Zug, `Kansai Thermal Campus` `32 MW` Kyoto, `Nordic Sovereign Node 04` `64 MW` Luleå). Clicking any card opens `ClusterSpecModal` with coolant supply, `800G` fabric, rack density, grid source, compliance badges (`ISO 27001`, `EU AI Act Ready`, `HIPAA/FINMA`), and a `"Reserve"` handoff into `AllocationModal`.
7. **Thermal & Sovereignty Methodology (`MethodologySection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#cooling` (`05 METHODOLOGY`, `"We are committed to operating / transparent, and physics-first compute."`) pairing a `4:5` sticky image frame (`methodology-badge`) with a 4-item accordion (`01 Direct-to-Chip Hydraulics`, `02 Jurisdictional Weight Isolation`, `03 Behind-the-Meter Grid Coupling`, `04 Deterministic Bare-Metal Orchestration`).
8. **Pre-Footer Allocation Banner, Footer & Newsletter (`PreFooterAndFooter.tsx`, `AllocationModal.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#pricing` (`06 RESERVE CAPACITY`, `"Ready to deploy dedicated sovereign compute?"`) over `optical-server-hall.jpg`, leading into the `#0B0D0F` footer with `infra@corbel.compute`, navigation & campus shortcut buttons, a locally validated `Technical Dispatch` email form (`dispatch-confirmed` status banner), compliance line, and oversized `16vw` lowercase `"corbel"` wordmark.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **corbel Scoped Styles** (`corbel-styles-1`, placement: `head`, 456 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **corbel Interactive Runtime Bridge** (`corbel-runtime-1`, placement: `footer`, 270 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
