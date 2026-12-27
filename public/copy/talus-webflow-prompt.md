# Webflow MCP Import Prompt: talus (talus)

Import the **talus** (On-Premise AI Hardware) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/talus
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/talus-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/talus

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "talus" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "talus", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/talus-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`talus Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#05070A` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F8FAFC` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#090D14` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#2563EB` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Serif` | `--font-serif` | `Instrument Serif` | Google Font: `Instrument Serif` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / Instrument Serif` | `--font-instrument-serif` | `Instrument Serif` | Google Font: `Instrument Serif` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `talus` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `talus.webp` (image/webp) — https://www.openlanding.page/gallery/talus.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/talus/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Scroll-Reactive Sticky Navbar (`Navbar.tsx`, `TalusLogo.tsx`)** (`section-1`, mode: `native-whtml`): — `sticky top-0 z-40` header using `useScroll` + `useTransform` + `useMotionTemplate` over `[0, 64]` px to fade in `rgba(5, 7, 10, 0.86)` and `14px` backdrop blur. Contains `TalusLogo`, 4 desktop links (`Architecture`, `Benefits`, `Benchmarks`, `Pricing`), `"Console"` focus button, `"Request Node"` modal trigger, and `AnimatePresence` mobile drawer (`Escape`-dismissible).
2. **Hero, Volumetric Wave Canvas & Local RAG Console (`HeroSection.tsx`, `HeroWaveBackdrop.tsx`)** (`section-2`, mode: `hybrid-embed`): — Section `#top` pairing `"Air-gapped local inference — zero cloud leakage"` pill, two-line headline (`"Private AI Models at"` in `Manrope` + `"Sub-40ms Speed"` in italic `Instrument Serif`), 3-stat strip (`38ms` Median Local Latency, `100%` Air-Gapped Residency, `12x` Lower API TCO), and the interactive `talus-node-01 // local:11434` console floating over `HeroWaveBackdrop` (`data-testid="hero-wave-canvas"`). Visitors can type custom queries or click 3 `HERO_PRESETS` (`Clinical RAG`, `Legal Discovery`, `FinOps Audit`), cycle 3 `LOCAL_MODELS` (`talus-14b-q4 · Local Qdrant`, `talus-8b-fp8 · Local Qdrant`, `talus-32b-q4 · Local Qdrant`), stream simulated tokens at `28ms` intervals, inspect inline bracketed citation chips, and verify `0 Bytes` egress.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Local Runtime Ecosystem Strip (`EcosystemStrip.tsx`)** (`section-3`, mode: `native-whtml`): — Centered horizontal strip with custom `16x16` vector glyphs for `OLLAMA`, `QDRANT`, `vLLM`, `POSTGRESQL`, `WIREGUARD`, `RUST`, and `LINUX`.
4. **Hardware Architecture Bento (`ArchitectureBento.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#architecture` (`"Deploy Anything. Keep Everything."`) featuring a 3-column bento row (`01 · Latency` `Sub-40ms Engine` with animated `LatencyDiagram` bars `p50 34ms`/`p99 39ms`, `02 · Isolation` `Physical Air-Gap` with `AirGapDiagram` scanline over `LAN ENCLAVE 10.40.0.14`, `03 · Retrieval` `Native Qdrant RAG` with `VectorRagDiagram`) above a full-width card (`04 · Model Foundry` `Automated LoRA Distillation` with `DistillationPipelineDiagram`: `Rank-16 Adapters` / `AWQ & FP8 Export` / `SHA-256 Attested`).
5. **Latency & Economics Workbench (`BenefitsBento.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#benefits` (`"Local Speed. Sovereign Economics."`) comparing `talus` against `cloud` across 3 selectable `WORKLOAD_BENCHMARKS` (`Clinical RAG` `38ms` vs `620ms` `$142k / yr saved`, `Codebase Index` `29ms` vs `540ms` `$188k / yr saved`, `Legal Discovery` `34ms` vs `690ms` `$116k / yr saved`) with `AnimatedMsValue`, animated bars, `"Run in Sandbox"` button, and 3 compliance callouts (`HIPAA / SOC2 Ready`, `Zero Token Tax`, `Append-Only Audit Log`).
6. **Verified Production KPIs (`BenchmarksSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#benchmarks` displaying a 4-column `talus-surface-featured` count-up strip (`99.4%` Grounding, `38ms` Median TTFT, `0 Bytes` Egress, `12x` Lower 3-Yr TCO).
7. **Appliance Pricing, Request Modal & Footer (`PricingSection.tsx`, `RequestNodeModal.tsx`, `FooterSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#pricing` (`"Choose the node that fits your perimeter."`) with a spring-animated `Lease Monthly` vs `Buy Outright` (`Save 20%`) switch across 3 `PRICING_TIERS` (`Talus S1 Desk Node` `$1,450/mo` or `$24,000 outright`, `Talus R2 Rack Appliance` `"Most Deployed"` `$3,800/mo` or `$62,000 outright`, `Talus Foundry Cluster` `Custom`), opening `RequestNodeModal` (tier + `Air-Gapped On-Prem` / `Private VPC` + email validation returning `TLS-2026-<TIER>-<4digits>`), followed by the `"Bring frontier performance inside your firewall."` CTA banner and `#05070A` footer (`hardware@talus.local`, compliance links, and release dispatch email validation).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **talus Scoped Styles** (`talus-styles-1`, placement: `head`, 1510 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **talus Interactive Runtime Bridge** (`talus-runtime-1`, placement: `footer`, 269 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
