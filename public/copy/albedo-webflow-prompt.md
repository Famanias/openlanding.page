# Webflow MCP Import Prompt: albedo (albedo)

Import the **albedo** (3D Simulation & AI) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/albedo
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/albedo-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/albedo

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "albedo" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "albedo", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/albedo-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`albedo Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#F4F6F9` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#17191C` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#DCE8FD` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `albedo` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `albedo.webp` (image/webp) — https://www.openlanding.page/gallery/albedo.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/albedo/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sticky Glass Navbar (`Navbar.tsx`)** (`section-1`, mode: `native-whtml`): — Sticky `h-16` bar (`bg-[#F4F6F9]/85 backdrop-blur-md`) with geometric diamond-grid `<svg>` mark + `"albedo"` wordmark + `"v4.2 Physics Core"` status chip, 4 anchor links (`World Engine` -> `#engine`, `Environments` -> `#environments`, `SDK` -> `#sdk`, `Licensing` -> `#licensing`), `"Paper"` modal trigger, and mobile drawer.
2. **120 Hz Spatial Simulation Hero (`HeroSection.tsx`, `AsciiTerrainField.tsx`)** (`section-2`, mode: `native-whtml`): — Left 5 columns display `"SPATIAL WORLD MODELS · 120 HZ"`, `"Simulate reality before it ships."`, `"Launch Sandbox"` + `"Read Technical Paper"` buttons, and `"Trained on 14B physical frames · Deterministic seed replay"`. Right 7 columns render `data-testid="hero-spatial-viewport"` (`data-active-layer`, `data-active-preset`, `data-seed`) backed by `<AsciiTerrainField />` (`64×26` animated ASCII terrain), frosted 4-tab `role="tablist"` (`LiDAR Returns`, `Collision Mesh`, `Rain Occlusion`, `Thermal` with `layoutId="hero-layer-pill"`), `<LayerSchematicSvg />`, 3 `SCENARIO_PRESETS` (`Wet Asphalt Intersection`, `Bimanual Warehouse Pick`, `Foggy Coastal Ridge`), seed reroll button (`rerollSeed`), and live `simToRealGap`, `physicsStepMs`, `activeBodies`, and `checksumShort` telemetry.
3. **Count-Up Benchmark Ribbon (`BenchmarkRibbon.tsx`)** (`section-3`, mode: `native-whtml`): — Full-width 4-column white divider grid displaying `94.2%` (`Zero-Shot Sim-to-Real Transfer`), `120 Hz` (`Closed-Loop Physics Step Rate`), `0.8 ms` (`Deterministic Collision Solver`), and `10,000x` (`Parallel Rollout Throughput`), animated via cubic ease-out `requestAnimationFrame` when scrolled into view (`useInView`).
4. **3-Stage World Engine Pipeline (`PipelineSection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#engine` stepping through `PIPELINE_STAGES` (`01 Conditioned Scene Synthesis` `±2.4 mm`, `02 Differentiable Rigid & Soft-Body Dynamics` `Implicit XPBD / 120 Hz`, `03 Calibrated Multi-Sensor Emulation` `< 12 μs` / `420M rays / sec`), pairing each stage with an `<AsciiTerrainField />` and custom `<StageVisualOverlay />` SVG (`synthesis`, `dynamics`, `sensors`).
5. **Interactive Environments Explorer (`EnvironmentsSection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#environments` covering 4 `ENVIRONMENTS` (`Autonomous Mobility`, `Robotic Manipulation`, `Aerial & Offshore`, `Off-Road & Mining`). Selecting a domain switches the `<AsciiTerrainField />` (`corridor`, `articulated`, `elevation`, `canyon`), `<EnvironmentContourSchematic />` SVG, metric chips, sensor/export specifications, and `"Load Spec in Sandbox"` button that pre-fills `SandboxModal`.
6. **Multi-Language SDK & Replay Workbench (`SdkSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#sdk` with syntax-highlighted code viewer across `SDK_SNIPPETS` (`python`, `ros2`, `cpp`, `cli`), line numbers, copy-to-clipboard toggle, simulated `"Run Determinism Check"` stdout replay counter, and 3 `SDK_HIGHLIGHTS` (`Zero-copy PyTorch & JAX tensors`, `Bit-exact deterministic seed replay`, `Native ROS2 & Isaac Lab bridges`).
7. **Compute Licensing & Fleet Estimator (`LicensingSection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#licensing` toggling `Cloud Cluster` (`cloud`) vs `On-Premise License` (`onprem`) (`layoutId="licensing-mode-thumb"`), discrete GPU node selector (`1, 2, 4, 8, 16`), live `calculateComputeEstimate` output (`monthlyPriceLabel`, `framesPerMonthLabel`, `parallelEnvs`, `throughputLabel`), and 3 `PRICING_TIERS` (`Research`, `Fleet Pro`, `Enterprise`).
8. **Footer & Modals (`Footer.tsx`, `SandboxModal.tsx`, `PaperModal.tsx`)** (`section-8`, mode: `native-whtml`): — Footer (`#F4F6F9`, `research@albedo.sim`) includes a locally validated research dispatch email signup; `SandboxModal` (`role="dialog"`, `Escape` close) validates work email with `validateEmail` and generates a deterministic `ALB-{AUT|ROB|DTW}-XXXX` receipt via `generateAccessReceiptCode`; `PaperModal` presents `arXiv:2604.09420` abstract, copyable BibTeX, and sandbox launch button.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **albedo Scoped Styles** (`albedo-styles-1`, placement: `head`, 373 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **albedo Interactive Runtime Bridge** (`albedo-runtime-1`, placement: `footer`, 270 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
