# Prompt: rebuild "talus" (an air-gapped on-premise AI model foundry & local RAG inference appliance showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** on-premise AI hardware and local inference landing page at `/talus` inside `src/app/(talus)/`, using **Motion (`motion/react`)** and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom motion lucide-react`. Keep all files self-contained inside `src/app/(talus)/` with zero external network dependencies.

**Central visual concept:** A deep-obsidian hardware engineering aesthetic for **talus** combining `#05070A` canvas, `#090D14` dotted `.talus-surface` panels, `#070A0F` terminal console frame, `#2563EB` / `#3B82F6` / `#60A5FA` steel-blue optical glows, crisp `#F8FAFC` / `#FFFFFF` ink, and an editorial contrast between `Manrope` sans, italic `Instrument Serif` display accents, and tabular `IBM Plex Mono` telemetry. Features a scroll-reactive `Navbar`, a live WebGL/Canvas-2D optical silk wave backdrop (`HeroWaveBackdrop`) behind an interactive local RAG console (`HeroSection`), an `EcosystemStrip`, a 4-card SVG-animated `ArchitectureBento`, an interactive workload comparison `BenefitsBento`, a 4-KPI `BenchmarksSection` ledger, a lease-vs-outright `PricingSection`, a `RequestNodeModal`, and a dispatch `FooterSection`.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"talus — On-Premise AI Model Foundry & Local Inference Appliances"`, description `"Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency."`, viewport `themeColor: "#05070A"`, `html` `dark scroll-smooth`, `body` `bg-[#05070A] text-[#F8FAFC] font-sans antialiased selection:bg-[#2563EB]/40 selection:text-white overflow-x-hidden`.
- **Palette (`talus.css` & components):**
  - Surfaces: `#05070A` root background, `#090D14` `.talus-surface` / `.talus-surface-featured` cards (`20px` dot texture), `#070A0F` terminal command box, `#020408` deep shadow base
  - Steel-blue signal ramp: `#1E3A8A`, `#1D4ED8`, `#2563EB`, `#3B82F6`, `#60A5FA`, `#93C5FD`, `#BFDBFE`, `#DBEAFE`
  - Slate & neutral inks: `#FFFFFF`, `#F8FAFC`, `#94A3B8`, `#64748B`, `#475569`, `#1E293B`
- **Typography (`layout.tsx` & `talus.css`):** Load `Manrope` (`--font-manrope`, `--font-sans`), `Instrument_Serif` (`400`, `normal`/`italic`, `--font-instrument-serif`, `--font-serif`), and `IBM_Plex_Mono` (`400`, `500`, `--font-ibm-plex-mono`, `--font-mono`) via `next/font/google` and bind via `@theme inline`.

## Layout & Architecture

- **Root Shell (`TalusApp.tsx`):** Wraps `TalusPageContent` in `MotionProvider` (`MotionConfig reducedMotion="user"`), manages `modalOpen` and `selectedTier` (`'s1-desk' | 'r2-rack' | 'foundry-cluster'`), holds `heroRef` (`HeroSectionHandle` exposing `focusConsole()` and `runExternalPrompt(prompt)`), so clicking `"Run in Sandbox"` in `BenefitsBento` scrolls to the top and streams the selected benchmark query directly inside the hero console.
- **Specular Card Primitive (`SpecularCard.tsx`):** Pointer-tracked subtle radial sheen card wrapper supporting `featured` top-edge steel-blue highlight.

## Sections

1. **Scroll-Reactive Sticky Navbar (`Navbar.tsx`, `TalusLogo.tsx`)** — `sticky top-0 z-40` header using `useScroll` + `useTransform` + `useMotionTemplate` over `[0, 64]` px to fade in `rgba(5, 7, 10, 0.86)` and `14px` backdrop blur. Contains `TalusLogo`, 4 desktop links (`Architecture`, `Benefits`, `Benchmarks`, `Pricing`), `"Console"` focus button, `"Request Node"` modal trigger, and `AnimatePresence` mobile drawer (`Escape`-dismissible).
2. **Hero, Volumetric Wave Canvas & Local RAG Console (`HeroSection.tsx`, `HeroWaveBackdrop.tsx`)** — Section `#top` pairing `"Air-gapped local inference — zero cloud leakage"` pill, two-line headline (`"Private AI Models at"` in `Manrope` + `"Sub-40ms Speed"` in italic `Instrument Serif`), 3-stat strip (`38ms` Median Local Latency, `100%` Air-Gapped Residency, `12x` Lower API TCO), and the interactive `talus-node-01 // local:11434` console floating over `HeroWaveBackdrop` (`data-testid="hero-wave-canvas"`). Visitors can type custom queries or click 3 `HERO_PRESETS` (`Clinical RAG`, `Legal Discovery`, `FinOps Audit`), cycle 3 `LOCAL_MODELS` (`talus-14b-q4 · Local Qdrant`, `talus-8b-fp8 · Local Qdrant`, `talus-32b-q4 · Local Qdrant`), stream simulated tokens at `28ms` intervals, inspect inline bracketed citation chips, and verify `0 Bytes` egress.
3. **Local Runtime Ecosystem Strip (`EcosystemStrip.tsx`)** — Centered horizontal strip with custom `16x16` vector glyphs for `OLLAMA`, `QDRANT`, `vLLM`, `POSTGRESQL`, `WIREGUARD`, `RUST`, and `LINUX`.
4. **Hardware Architecture Bento (`ArchitectureBento.tsx`)** — Section `#architecture` (`"Deploy Anything. Keep Everything."`) featuring a 3-column bento row (`01 · Latency` `Sub-40ms Engine` with animated `LatencyDiagram` bars `p50 34ms`/`p99 39ms`, `02 · Isolation` `Physical Air-Gap` with `AirGapDiagram` scanline over `LAN ENCLAVE 10.40.0.14`, `03 · Retrieval` `Native Qdrant RAG` with `VectorRagDiagram`) above a full-width card (`04 · Model Foundry` `Automated LoRA Distillation` with `DistillationPipelineDiagram`: `Rank-16 Adapters` / `AWQ & FP8 Export` / `SHA-256 Attested`).
5. **Latency & Economics Workbench (`BenefitsBento.tsx`)** — Section `#benefits` (`"Local Speed. Sovereign Economics."`) comparing `talus` against `cloud` across 3 selectable `WORKLOAD_BENCHMARKS` (`Clinical RAG` `38ms` vs `620ms` `$142k / yr saved`, `Codebase Index` `29ms` vs `540ms` `$188k / yr saved`, `Legal Discovery` `34ms` vs `690ms` `$116k / yr saved`) with `AnimatedMsValue`, animated bars, `"Run in Sandbox"` button, and 3 compliance callouts (`HIPAA / SOC2 Ready`, `Zero Token Tax`, `Append-Only Audit Log`).
6. **Verified Production KPIs (`BenchmarksSection.tsx`)** — Section `#benchmarks` displaying a 4-column `talus-surface-featured` count-up strip (`99.4%` Grounding, `38ms` Median TTFT, `0 Bytes` Egress, `12x` Lower 3-Yr TCO).
7. **Appliance Pricing, Request Modal & Footer (`PricingSection.tsx`, `RequestNodeModal.tsx`, `FooterSection.tsx`)** — Section `#pricing` (`"Choose the node that fits your perimeter."`) with a spring-animated `Lease Monthly` vs `Buy Outright` (`Save 20%`) switch across 3 `PRICING_TIERS` (`Talus S1 Desk Node` `$1,450/mo` or `$24,000 outright`, `Talus R2 Rack Appliance` `"Most Deployed"` `$3,800/mo` or `$62,000 outright`, `Talus Foundry Cluster` `Custom`), opening `RequestNodeModal` (tier + `Air-Gapped On-Prem` / `Private VPC` + email validation returning `TLS-2026-<TIER>-<4digits>`), followed by the `"Bring frontier performance inside your firewall."` CTA banner and `#05070A` footer (`hardware@talus.local`, compliance links, and release dispatch email validation).

## Interactive Mechanics & Logic

- **Inference, Pricing & Validation Engine (`lib/talus-data.ts`):**
  - `resolveLocalInferenceResponse(rawQuery, modelId)` routes Clinical, Legal/MSA, Rust/Codebase, FinOps/Ledger, or FNV-1a hashed custom queries to deterministic citation-tagged answers with `egressBytes: 0` and sub-40ms `ttftMs` (`22–39ms`).
  - `getWorkloadBenchmark`, `getTierPriceDisplay` (`lease` vs `buy`), `validateEmail`, `validateNodeRequest`, `generateAllocationId` (`TLS-2026-(S1|R2|FC)-<4digits>`), and `formatKpiMetric`.
- **Optical Silk Wave Math (`lib/hero-wave-math.ts`, `HeroWaveBackdrop.tsx`):** WebGL GLSL shader (`computeSilkWave`, 3-octave `fbm`) with automatic Canvas 2D fallback rendering 5 `HERO_WAVE_RIBBONS` (`deep-cobalt-swell`, `sapphire-primary`, `counter-current`, `ice-crest-primary`, `ice-crest-filament`), `clampWaveDpr` (`MAX_WAVE_DPR = 1.5`), `stepDampedValue`, `evaluateWaveRibbonY`, and `evaluateHorizontalEnvelope`.

## Motion & Fallbacks

- **Precision Motion (`PRECISION_EASE = [0.16, 1, 0.3, 1]`):** Masked slide-up hero lines, `2.2s`/`2.4s` pulsing status indicators, SVG packet loops, and `layoutId="pricing-toggle-thumb"` spring transitions.
- **Reduced Motion & Renderer Resilience:** `useReducedMotion()` + `MotionProvider` (`reducedMotion="user"`) freeze `HeroWaveBackdrop` at `REDUCED_MOTION_WAVE_TIME = 6.4`, skip token-by-token streaming intervals (rendering full cited answers immediately), disable SVG infinite loops, and display all KPIs at their final targets.

## Assets, Structure & Verification

- **Files (`src/app/(talus)/`):** `layout.tsx`, `talus/{page.tsx,TalusApp.tsx,talus.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `talus/components/{ArchitectureBento,BenchmarksSection,BenefitsBento,EcosystemStrip,FooterSection,HeroSection,HeroWaveBackdrop,MotionProvider,Navbar,PricingSection,RequestNodeModal,SpecularCard,TalusLogo}.tsx`, `talus/hooks/use-mobile.ts`, `talus/lib/{hero-wave-math,hero-wave-math.test,talus-data,talus-data.test}.ts`.
- **Unit & E2E Tests:** `talus-data.test.ts` and `hero-wave-math.test.ts` verify `formatKpiMetric`, `resolveLocalInferenceResponse`, `getWorkloadBenchmark`, `getTierPriceDisplay`, `validateNodeRequest`, `generateAllocationId`, `clampWaveDpr`, `stepDampedValue`, `evaluateWaveRibbonY`, and `evaluateHorizontalEnvelope`; `tests/e2e/talus.spec.ts` checks `/templates/talus` load, `390x844` mobile `scrollWidth <= 390`, live `hero-wave-canvas` pixel animation (`data-renderer` `webgl|canvas2d`), and identical frames under `reducedMotion: "reduce"`.
