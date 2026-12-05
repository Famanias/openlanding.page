# Prompt: rebuild "corbel" (sovereign AI compute & direct-to-chip liquid-cooled infrastructure)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** sovereign AI compute infrastructure showcase at `/corbel` inside `src/app/(corbel)/`, using **Motion (`motion/react`)** and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom motion lucide-react`. Keep the entire unit self-contained inside `src/app/(corbel)/` with architectural campus photography in `public/templates/corbel/` and deterministic client-side state without external API calls.

**Central visual concept:** An architectural Swiss-industrial showcase for **corbel** contrasting stark white `#FFFFFF` and cool alabaster `#F6F6F7` editorial bands with deep basalt `#0B0D0F` and obsidian `#111315` compute halls, hairline `1px` rules, tabular monospace telemetry (`IBM Plex Mono`), and geometric `Manrope` typography. Features a floating rectangular navbar (`FloatingNav`), a full-bleed Nordic hydro-vault hero with scroll-parallax photography and a 4-column bottom telemetry strip (`HeroSection`), an ecosystem partner strip (`PartnerLogoStrip`), a vertical numbered 4-subsystem `ShowcaseCarousel`, a 4-column animated KPI `AboutBentoSection` ledger, a filterable regional cluster showcase (`DeploymentsSection` + `ClusterSpecModal`), a synchronized 4-item thermal/sovereignty `MethodologySection` accordion, and a capacity-allocation modal (`AllocationModal`) + technical dispatch footer (`PreFooterAndFooter`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"corbel — Sovereign AI Compute & Direct-to-Chip Infrastructure"`, description `"Dedicated, region-locked, direct-to-chip liquid-cooled AI infrastructure engineered for finance, healthcare, and national research laboratories."`, viewport `themeColor: "#FFFFFF"`, `body` `font-sans bg-[#FFFFFF] text-[#111315] antialiased selection:bg-[#111315] selection:text-white overflow-x-hidden`.
- **Palette (`corbel-data.ts` & components):**
  - `#FFFFFF` primary white stage and modal body; `#F6F6F7` secondary alabaster ledger & methodology surface; `#EAECEF` / `#E5E7EB` subtle button hover fills; `#D5DDE2` frost-slate secondary hero headline ink
  - `#111315` primary charcoal ink, active pills, and dark `IndustrialButton` fills; `#23272D` hover dark button; `#5A616A` secondary body ink; `#9CA3AF` muted grey secondary display lines
  - `#0B0D0F` deep basalt hero/footer/modal backdrop; `#161B21` / `#0E1318` / `#080A0C` photo-fallback gradient ramp
- **Typography (`layout.tsx` & `corbel.css`):** Load `Manrope` (`--font-manrope`, `--font-sans`) and `IBM_Plex_Mono` (`400`, `500`, `--font-ibm-plex-mono`, `--font-mono`) via `next/font/google` and bind via `@theme inline`. Apply `tabular-nums` to all KPIs, slide counters, and power/PUE metrics.

## Layout & Architecture

- **Root Shell (`CorbelLanding.tsx` inside `CorbelApp.tsx`):** Wraps the page in `MotionRoot` (`MotionConfig reducedMotion="user"`), tracks `selectedCluster` (`ClusterDeployment | null`), `allocationOpen`, and `allocationPreset` (`deploymentModel`, `jurisdiction`), and wires `AnimatePresence` modals (`ClusterSpecModal`, `AllocationModal`) so inspecting any regional cluster or showcase subsystem pre-populates the capacity allocation request form.
- **Architectural Primitives (`CorbelMarks.tsx`, `MotionPrimitives.tsx`):** `CorbelLogo` renders a `24x24` stepped corbel SVG mark + lowercase `"corbel"` wordmark; `SectionIndex` renders `01 — LABEL` with a `scaleX` animated rule; `IndustrialButton` (`white`, `dark`, `outline`) features a dual-layer diagonal `ArrowUpRight` slide; `PhotoWithFallback` wraps `next/image` with a dark gradient fallback.

## Sections

1. **Floating Architectural Nav & Mobile Drawer (`FloatingNav.tsx`)** — `fixed inset-x-0 top-0 z-40` header transitioning at `scrollY > 60` to `bg-[#0B0D0F]/88 backdrop-blur-xl`, centering 6 links (`Home`, `Systems`, `Clusters`, `Cooling`, `Pricing`, `Specs`) inside a sharp rectangular pill bar with scroll-spy highlighting (`bg-white text-[#111315]`), `"Get Started"` CTA, and an `Escape`-dismissible `#mobile-nav-drawer`.
2. **Nordic Vault Hero & Telemetry Strip (`HeroSection.tsx`)** — Section `#hero` (`min-h-[90vh] lg:min-h-[94vh] bg-[#0B0D0F]`) displaying `/templates/corbel/hero-nordic-vault.jpg` with `useScroll`/`useTransform` parallax (`y: 0..80`, `scale: 1..1.06`), `01 SOVEREIGN COMPUTE` index, masked headline `"corbel engineers dedicated / liquid-cooled & region-locked / ai infrastructure"`, `"Request Capacity"` + `"Inspect Regional Clusters"` CTAs, and a flush bottom 4-column `hero-telemetry-bar` (`99.98%` Uptime, `120 kW/Rack` Thermal Density, `1.09 PUE` Annualized Efficiency, `0B Egress` Cross-Border Bleed).
3. **Ecosystem Partner Strip (`CorbelMarks.tsx` `PartnerLogoStrip`)** — 5-column geometric SVG partner strip (`NORDFJORD GRID`, `KINETIC CDU`, `VALENCE OPTICS`, `BOREAL HYDRO`, `HELIOS SILICON`) bounded by an animated `HairlineRule`.
4. **Core Architecture Feature Switcher (`ShowcaseCarousel.tsx`)** — Section `#systems` (`02 ARCHITECTURE`, `"compute reimagined, engineered / for sovereign direct-to-chip scale"`) pairing a 4-tab vertical selector (`01 Direct-to-Chip Thermal`, `02 Zero-Egress Fabric`, `03 Warm-Water CDU Loops`, `04 Hardware Attestation` with `layoutId="active-system-rail"`) and `01 / 04` counter against a cross-fading `next/image` showcase stage (`thermal-cdu-manifold.jpg`, `optical-server-hall.jpg`, `campus-fjord-rjukan.jpg`, `campus-helvetia-zug.jpg`) that passes the slide's `allocationModel` into `AllocationModal`.
5. **Infrastructure Spec Ledger (`AboutBentoSection.tsx`)** — Section `#specs` (`03 INFRASTRUCTURE LEDGER`, `"Built for sovereignty, cooled by physics —"`) rendering 4 `CountUpMetric` columns (`120 kW` sustained density, `1.09` annualized PUE, `480 MW` behind-the-meter hydro capacity, `0 Bytes` cross-border egress) with animated progress bars and captions.
6. **Regional Deployments & Cluster Dossiers (`DeploymentsSection.tsx`, `ClusterSpecModal.tsx`)** — Section `#clusters` (`04 DEPLOYMENTS`, `"Built for Density, / Locked to Your Jurisdiction"`) with `DEPLOYMENT_FILTERS` (`All`, `Hydro-Cooled Clusters`, `Air-Gapped On-Prem`) animated via `layoutId="cluster-filter-pill"`. `partitionDeployments` promotes the first match (`Fjord-01 Sovereign Vault`, `48 MW`, `1.08 PUE`, Rjukan) to a 12-column flagship card above the remaining cards (`Helvetia Core Enclave` `16 MW` Zug, `Kansai Thermal Campus` `32 MW` Kyoto, `Nordic Sovereign Node 04` `64 MW` Luleå). Clicking any card opens `ClusterSpecModal` with coolant supply, `800G` fabric, rack density, grid source, compliance badges (`ISO 27001`, `EU AI Act Ready`, `HIPAA/FINMA`), and a `"Reserve"` handoff into `AllocationModal`.
7. **Thermal & Sovereignty Methodology (`MethodologySection.tsx`)** — Section `#cooling` (`05 METHODOLOGY`, `"We are committed to operating / transparent, and physics-first compute."`) pairing a `4:5` sticky image frame (`methodology-badge`) with a 4-item accordion (`01 Direct-to-Chip Hydraulics`, `02 Jurisdictional Weight Isolation`, `03 Behind-the-Meter Grid Coupling`, `04 Deterministic Bare-Metal Orchestration`).
8. **Pre-Footer Allocation Banner, Footer & Newsletter (`PreFooterAndFooter.tsx`, `AllocationModal.tsx`)** — Section `#pricing` (`06 RESERVE CAPACITY`, `"Ready to deploy dedicated sovereign compute?"`) over `optical-server-hall.jpg`, leading into the `#0B0D0F` footer with `infra@corbel.compute`, navigation & campus shortcut buttons, a locally validated `Technical Dispatch` email form (`dispatch-confirmed` status banner), compliance line, and oversized `16vw` lowercase `"corbel"` wordmark.

## Interactive Mechanics & Logic

- **Domain & Validation Engine (`lib/corbel-data.ts`):**
  - `filterDeployments` and `partitionDeployments` separate the flagship deployment from secondary campuses across filter changes.
  - `stepCarouselIndex` and `formatSlideCounter` wrap and zero-pad slide indices (`01 / 04`).
  - `formatLedgerValue` clamps finite non-negative numbers and formats fixed decimals (`1.09`, `120 kW`, `480 MW`, `0 Bytes`).
  - `validateAllocationForm` validates `deploymentModel` (`Hydro-Cooled Cluster`, `Air-Gapped On-Prem`, `Custom Feasibility`), `rackAllocation` (`8–16 Racks`, `32–64 Racks`, `100+ Racks`), `jurisdiction` (`Norway`, `Switzerland`, `Sweden`, `Japan`), and work email; `createAllocationReceipt` hashes inputs (FNV-1a style) into a deterministic `CRB-<CC>-<4digits>` reference ID (`Within 4 business hours · Direct Solutions Architect`).
  - `validateDispatchEmail` validates the footer newsletter input before rendering the `Subscribed to Technical Dispatch` state.

## Motion & Fallbacks

- **Architectural Motion (`MotionPrimitives.tsx` & `corbel.css`):** Shared easing `ARCH_EASE = [0.22, 1, 0.36, 1]` and `ARCH_VIEWPORT = { once: true, amount: 0.2 }` drive `MaskedLines`, `HairlineRule` (`scaleX`), `CountUpMetric` (`animate` counter), `layoutId` rails/pills, and modal spring/ease transitions.
- **Reduced Motion:** `MotionConfig reducedMotion="user"` respects OS preferences; `corbel.css` collapses CSS animations/transitions and sets `scroll-behavior: auto` under `@media (prefers-reduced-motion: reduce)`, keeping all sections and KPIs visible immediately.

## Assets, Structure & Verification

- **Files (`src/app/(corbel)/`):** `layout.tsx`, `corbel/{page.tsx,CorbelApp.tsx,corbel.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `corbel/components/{AboutBentoSection,AllocationModal,ClusterSpecModal,CorbelLanding,CorbelMarks,DeploymentsSection,FloatingNav,HeroSection,MethodologySection,MotionPrimitives,PreFooterAndFooter,ShowcaseCarousel}.tsx`, `corbel/hooks/use-mobile.ts`, `corbel/lib/{corbel-data,corbel-data.test}.ts`, plus images under `public/templates/corbel/` (`hero-nordic-vault.jpg`, `thermal-cdu-manifold.jpg`, `optical-server-hall.jpg`, `campus-fjord-rjukan.jpg`, `campus-helvetia-zug.jpg`, `campus-kansai-kyoto.jpg`, `preview-1600.webp`).
- **Unit & E2E Tests:** `src/app/(corbel)/corbel/lib/corbel-data.test.ts` verifies `filterDeployments`, `partitionDeployments`, `formatLedgerValue`, `stepCarouselIndex`, `formatSlideCounter`, `validateAllocationForm`, `createAllocationReceipt`, and `validateDispatchEmail`; `tests/e2e/corbel.spec.ts` checks `/templates/corbel` rendering, `390x844` mobile `scrollWidth <= 390`, and `reducedMotion: "reduce"`.
