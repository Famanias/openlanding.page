# Prompt: rebuild "albedo" (spatial world models and 120 Hz physics simulation landing page)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** technical product showcase for **albedo** at `/albedo` inside `src/app/(albedo)/`, using **Motion (`motion/react`)** and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom motion lucide-react`. Keep the entire unit self-contained inside `src/app/(albedo)/`, using procedural ASCII/dot-matrix terrain fields, custom inline SVG schematics, and deterministic client-side simulation helpers with zero external image assets or network requests.

**Central visual concept:** A bright precision-engineering interface on cool alabaster paper (`#F4F6F9`) and crisp white (`#FFFFFF`) surfaces paired with carbon slate controls (`#1C1F24` / `#22252A`) and cobalt-periwinkle topographic ASCII elevation fields (`#3B6FE8`–`#DCE8FD`). The centerpiece is a live 120 Hz spatial simulation viewport in the hero where toggling `PhysicsLayerId` (`lidar`, `collision`, `rain`, `thermal`), `ScenarioPresetId` (`wet-asphalt`, `warehouse-pick`, `coastal-ridge`), and deterministic hex seeds (`rerollSeed`) immediately updates the procedural `AsciiTerrainField`, SVG sensor schematic, and `computeHeroTelemetry` readout.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"albedo — Spatial World Models & Real-Time Physics"`, description `"Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz."`, viewport `themeColor: "#F4F6F9"`, body `font-sans bg-[#F4F6F9] text-[#17191C] antialiased selection:bg-[#DCE8FD] selection:text-[#17191C]`.
- **Palette (`albedo.css`, `DESIGN.md`, `HeroSection.tsx`, `AsciiTerrainField.tsx`):**
  - Grounds & surfaces: `#F4F6F9` (page ground), `#FFFFFF` (cards, benchmark ribbon, licensing band), `#F4F7FC` / `#F1F6FE` (schematic plates).
  - Ink & borders: `#17191C` (primary ink), `#1C1F24` / `#22252A` (active pills & primary dark CTA), `#374151` / `#555B65` (secondary copy), `#6B7280` / `#9CA3AF` (muted captions & line numbers), `border-black/[0.06]` hairlines.
  - Periwinkle & cobalt accents: `#DCE8FD` (selection & soft highlight), `#3B6FE8` / `#2E5CD1` (primary brand cobalt), `#4E80EE` / `#487BE8` / `#5A8BF0` / `#6E9BF5` / `#87AEF8` / `#8DB4FA` / `#93B8FA` / `#B7D2FC` / `#CFE0FC` (gradient stops for `AsciiTerrainField` `vibrant`, `soft`, and `banner` tones).
- **Typography (`layout.tsx` & `albedo.css`):** Load `Manrope` (`--font-manrope` -> `--font-sans`) and `IBM_Plex_Mono` (`--font-ibm-plex-mono`, weights `["400", "500"]` -> `--font-mono`) via `next/font/google`, mapped in `@theme inline` (`albedo.css`) with `tabular-nums` for telemetry metrics and ASCII grids.

## Layout & Architecture

- **Root Shell (`AlbedoLanding.tsx`):** Wraps `<Navbar />`, `<main className="flex-1">` (`<HeroSection />`, `<BenchmarkRibbon />`, `<PipelineSection />`, `<EnvironmentsSection />`, `<SdkSection />`, `<LicensingSection />`), `<Footer />`, `<SandboxModal />`, and `<PaperModal />` inside `<MotionConfig reducedMotion="user">`. Lifts `sandboxOpen`, `sandboxDomain` (`'Autonomy' | 'Robotics' | 'Digital Twins'`), `sandboxContext`, and `paperOpen` so CTAs across the navbar, hero, environment cards, licensing tiers, paper modal, and footer share one unified sandbox workflow.

## Sections

1. **Sticky Glass Navbar (`Navbar.tsx`)** — Sticky `h-16` bar (`bg-[#F4F6F9]/85 backdrop-blur-md`) with geometric diamond-grid `<svg>` mark + `"albedo"` wordmark + `"v4.2 Physics Core"` status chip, 4 anchor links (`World Engine` -> `#engine`, `Environments` -> `#environments`, `SDK` -> `#sdk`, `Licensing` -> `#licensing`), `"Paper"` modal trigger, and mobile drawer.
2. **120 Hz Spatial Simulation Hero (`HeroSection.tsx`, `AsciiTerrainField.tsx`)** — Left 5 columns display `"SPATIAL WORLD MODELS · 120 HZ"`, `"Simulate reality before it ships."`, `"Launch Sandbox"` + `"Read Technical Paper"` buttons, and `"Trained on 14B physical frames · Deterministic seed replay"`. Right 7 columns render `data-testid="hero-spatial-viewport"` (`data-active-layer`, `data-active-preset`, `data-seed`) backed by `<AsciiTerrainField />` (`64×26` animated ASCII terrain), frosted 4-tab `role="tablist"` (`LiDAR Returns`, `Collision Mesh`, `Rain Occlusion`, `Thermal` with `layoutId="hero-layer-pill"`), `<LayerSchematicSvg />`, 3 `SCENARIO_PRESETS` (`Wet Asphalt Intersection`, `Bimanual Warehouse Pick`, `Foggy Coastal Ridge`), seed reroll button (`rerollSeed`), and live `simToRealGap`, `physicsStepMs`, `activeBodies`, and `checksumShort` telemetry.
3. **Count-Up Benchmark Ribbon (`BenchmarkRibbon.tsx`)** — Full-width 4-column white divider grid displaying `94.2%` (`Zero-Shot Sim-to-Real Transfer`), `120 Hz` (`Closed-Loop Physics Step Rate`), `0.8 ms` (`Deterministic Collision Solver`), and `10,000x` (`Parallel Rollout Throughput`), animated via cubic ease-out `requestAnimationFrame` when scrolled into view (`useInView`).
4. **3-Stage World Engine Pipeline (`PipelineSection.tsx`)** — Section `#engine` stepping through `PIPELINE_STAGES` (`01 Conditioned Scene Synthesis` `±2.4 mm`, `02 Differentiable Rigid & Soft-Body Dynamics` `Implicit XPBD / 120 Hz`, `03 Calibrated Multi-Sensor Emulation` `< 12 μs` / `420M rays / sec`), pairing each stage with an `<AsciiTerrainField />` and custom `<StageVisualOverlay />` SVG (`synthesis`, `dynamics`, `sensors`).
5. **Interactive Environments Explorer (`EnvironmentsSection.tsx`)** — Section `#environments` covering 4 `ENVIRONMENTS` (`Autonomous Mobility`, `Robotic Manipulation`, `Aerial & Offshore`, `Off-Road & Mining`). Selecting a domain switches the `<AsciiTerrainField />` (`corridor`, `articulated`, `elevation`, `canyon`), `<EnvironmentContourSchematic />` SVG, metric chips, sensor/export specifications, and `"Load Spec in Sandbox"` button that pre-fills `SandboxModal`.
6. **Multi-Language SDK & Replay Workbench (`SdkSection.tsx`)** — Section `#sdk` with syntax-highlighted code viewer across `SDK_SNIPPETS` (`python`, `ros2`, `cpp`, `cli`), line numbers, copy-to-clipboard toggle, simulated `"Run Determinism Check"` stdout replay counter, and 3 `SDK_HIGHLIGHTS` (`Zero-copy PyTorch & JAX tensors`, `Bit-exact deterministic seed replay`, `Native ROS2 & Isaac Lab bridges`).
7. **Compute Licensing & Fleet Estimator (`LicensingSection.tsx`)** — Section `#licensing` toggling `Cloud Cluster` (`cloud`) vs `On-Premise License` (`onprem`) (`layoutId="licensing-mode-thumb"`), discrete GPU node selector (`1, 2, 4, 8, 16`), live `calculateComputeEstimate` output (`monthlyPriceLabel`, `framesPerMonthLabel`, `parallelEnvs`, `throughputLabel`), and 3 `PRICING_TIERS` (`Research`, `Fleet Pro`, `Enterprise`).
8. **Footer & Modals (`Footer.tsx`, `SandboxModal.tsx`, `PaperModal.tsx`)** — Footer (`#F4F6F9`, `research@albedo.sim`) includes a locally validated research dispatch email signup; `SandboxModal` (`role="dialog"`, `Escape` close) validates work email with `validateEmail` and generates a deterministic `ALB-{AUT|ROB|DTW}-XXXX` receipt via `generateAccessReceiptCode`; `PaperModal` presents `arXiv:2604.09420` abstract, copyable BibTeX, and sandbox launch button.

## Interactive Mechanics & Logic

- **Pure Simulation Engine (`lib/simulation.ts`):**
  - `hashSeedToNumber` (FNV-1a) and `rerollSeed` (LCG producing `#[0-9A-F]{3}-[0-9A-F]{4}` seeds like `#A84-992F`).
  - `computeHeroTelemetry` combines `ScenarioPreset` base metrics, `PhysicsLayerConfig` deltas, and seed hash jitter into `simToRealGap`, `physicsStepMs`, `activeBodies`, and `checksumShort`.
  - `generateAsciiGrid` samples procedural waves across `ASCII_CHARS` (`' ', '·', ':', '+', '=', '#'`) for `grid`, `cluster`, `ridge`, `corridor`, `articulated`, `elevation`, and `canyon` profiles.
  - `calculateComputeEstimate` scales `parallelEnvs = nodes * 2048` and pricing (`$2,400 + (n-1)*950` cloud vs `$2,100 + (n-1)*780` on-prem).

## Motion & Fallbacks

- **Reduced Motion (`AlbedoLanding.tsx`, `AsciiTerrainField.tsx`, `BenchmarkRibbon.tsx`):** Global `<MotionConfig reducedMotion="user">` disables Motion transitions; `AsciiTerrainField` halts its `260ms` interval (`phase = phaseOffset`); `BenchmarkRibbon` renders final target metrics immediately without count-up animation.

## Assets, Structure & Verification

- **Files (`src/app/(albedo)/`):** `layout.tsx`, `albedo/{page.tsx,AlbedoApp.tsx,albedo.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `albedo/lib/{simulation.ts,simulation.test.ts}`, `albedo/hooks/use-mobile.ts`, and `albedo/components/{AlbedoLanding,AsciiTerrainField,BenchmarkRibbon,EnvironmentsSection,Footer,HeroSection,LicensingSection,Navbar,PaperModal,PipelineSection,SandboxModal,SdkSection}.tsx`, plus `public/templates/albedo/preview-1600.webp`.
- **Unit & E2E Tests:** `simulation.test.ts` asserts `rerollSeed` uniqueness & format, deterministic `computeHeroTelemetry`, `generateAsciiGrid` dimensions & charset, `calculateComputeEstimate` cloud/on-prem scaling, `validateEmail`, and `generateAccessReceiptCode`; `tests/e2e/albedo.spec.ts` checks `/templates/albedo` load, `390×844` overflow `<= 390`, and `reducedMotion: "reduce"` visibility.
