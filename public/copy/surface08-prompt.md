# Prompt: rebuild "SURFACE/08" (an 8-surface interactive WebGL material laboratory)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive WebGL2 material laboratory and hero-background showcase in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/surface08`, powered by **Three.js (`three`)**, **JSZip (`jszip`)**, and **Lucide React (`lucide-react`)**. Install `npm i next react react-dom three jszip lucide-react`. Keep the whole copy unit self-contained inside `src/app/(surface08)/`, importing only npm packages and files from that folder, with zero external shader assets or textures.

**Central visual concept:** An interactive hero-background studio where eight distinct GPU-driven Three.js surfaces (`01 CHROMA FLUID` through `08 REFRACTION FIELD`, defaulting to `02 FLUTED LIGHT` on first paint) react continuously to cursor velocity, clicks, drags, and wheel deltas inside a persistent imperative `WebGLRenderer`, paired with live GPU telemetry, shader parameter tuning, optical transition passes, and one-click code/ZIP export.

## Brand & Tokens

- **Positioning & Metadata:** Title `"SURFACE/08 — Interactive WebGL Background Laboratory"`, description `"An interactive material study and hero-background laboratory featuring eight real-time GPU-driven Three.js surfaces: Chroma Fluid, Fluted Light, Silk Atmosphere, Glass Lens, Aurora Field, Chromatic Ribbons, Bokeh Reactor, and Refraction Field."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (registered config `#0B0B0B`, `#F4F0E8` + Obsidian HUD & Coral-Prism Tokens):**
  - Ground & Glass Surfaces: `#08090d` (header backdrop at `/70` & primary CTA ink), `#0a0c12` (`/92` switcher dock), `#0a0c14` (`/95` telemetry inspector), `#0b0d14` (`/96` tune drawer & `/90` WebGL fallback card), `#0d1018` (`/90` dock collapse tab), `#0e1017` (`/80` inactive palette chip), `#12151f` (`/90` secondary buttons, hover `#1a1f2e`), `#121520` (`/85` inactive surface tabs, hover `#191d2b`).
  - Ink & Accents: `#f8f6f0` (hero `<h1>`), `#f4f1ea` (header lockup, active surface tab & primary button fill), `#ffd2be` (italic material accent sub-headline), `#ff9b7a` (active surface badge & telemetry highlight), `#ff8a65` (active header nav link), `#ff6b4a` (focus rings, cursor cue rule, dock highlight pulse, active Tune button).
- **Typography (`layout.tsx` & utility classes):** `HeaderBar`, `HeroOverlay`, `BackgroundSwitcher`, `TunePanel`, and `InspectOverlay` use `.font-display-face`, `.font-editorial-serif` (italic sub-headline), `.font-tech-mono` (uppercase tracking `0.1em–0.16em`), and Tailwind sans defaults.
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `public/templates/surface08/surface08-mark.svg`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="14"`, `#0B0B0B`) with centered bold `"S"` in `#F4F0E8`.
  - `HeaderBar` renders `/templates/surface08/surface08-mark.svg` (`20×20`) beside `"SURFACE/08"`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Flex Stage (`Surface08App.tsx`):** `<main id="top" data-active-effect={activeEffectId} className="relative flex flex-col justify-between min-h-[100dvh] w-full overflow-x-hidden select-none">` stacks `<WebGLCanvas>` (`fixed inset-0 z-0`) behind `<HeaderBar>` (`z-20`), `<HeroOverlay>` (`z-10 flex-1`), `<BackgroundSwitcher>` (`z-20`), `<TunePanel>` (`z-30`), `<InspectOverlay>` (`z-30`), and `<ExportModal>`.
- **Imperative WebGL2 Engine under `src/app/(surface08)/surface08/`:**
  - `engine/`: `effectTypes.ts`, `EffectController.ts`, `InputField.ts`, `QualityManager.ts`, `math.ts`, `passes/{FullscreenPass,PingPongTargets,TransitionPass}.ts`.
  - `effects/`: 8 modular `BackgroundEffect` classes under `chroma-fluid/`, `fluted-light/`, `silk-atmosphere/`, `glass-lens/`, `aurora-field/`, `chromatic-ribbons/`, `bokeh-reactor/`, `refraction-field/`.
  - `export/`: `componentSourceRegistry.ts` and `exportBundle.ts` (generates standalone React snippet, full component code, README, and downloadable JSZip archive).

## Sections

1. **Header Bar (`HeaderBar.tsx`)** — 3-zone top bar (`bg-[#08090d]/70`): left `SURFACE/08` optical prism lockup, center desktop nav showing `INTERACTIVE FIELD NOTES · {indexNumber} {label}`, live `{fps} FPS · {effectiveQuality}` readout (`data-testid="live-fps-readout"`), `Inspect Telemetry` and `Tune Parameters` toggles, and right primary `"Export Source"` button.
2. **Hero Overlay (`HeroOverlay.tsx`)** — Left-aligned editorial block (`max-w-xl lg:max-w-2xl`) leaving the right 55–65% open for the reactive shader field: eyebrow (`data-testid="active-surface-badge"` + `PALETTE: {name}`), rule sweep, `<h1>` `"THE BACKGROUND IS ALIVE."`, italic accent `<p data-testid="active-headline-accent">`, supporting copy + `activeEffect.shortDescription`, interaction hint (`data-testid="active-interaction-hint"`), 4 action buttons (`EXPLORE MATERIALS` cycling surfaces, `COPY THIS BACKGROUND`, `TUNE`, `RESET`), inline `PALETTE` swatch selector, and a cursor cue (`"TRY MOVING OR DRAGGING YOUR CURSOR"`) that wipes away after first interaction.
3. **Eight GPU Material Surfaces (`BackgroundSwitcher.tsx`, `effects/`)** — Bottom dock (`MATERIAL GALLERY · KEYS 1–8 TO SWITCH`, collapsible via `Hide Dock` / `Show Dock`) with custom SVG glyphs (`EffectGlyph`) and `role="tablist"` switching across all 8 surfaces (also bound to keys `1`–`8`): `01 CHROMA FLUID` (`LIQUID COLOR`, fluid), `02 FLUTED LIGHT` (`GLASS IN MOTION`, glass), `03 SILK ATMOSPHERE` (`TRANSLUCENT FOLDS`, fabric), `04 GLASS LENS` (`SHIFT PERSPECTIVE`, lens), `05 AURORA FIELD` (`MAGNETIC CURTAINS`, field), `06 CHROMATIC RIBBONS` (`SCULPTURAL WEAVE`, ribbon), `07 BOKEH REACTOR` (`OPTICAL APERTURE`, bokeh), and `08 REFRACTION FIELD` (`CRYSTALLINE FACETS`, facet).
4. **Tune Drawer, Telemetry Inspector & Export Modal (`TunePanel.tsx`, `InspectOverlay.tsx`, `ExportModal.tsx`)** — `TunePanel` adjusts `interaction` (`0–100`, default `70`), `speed` (`0–100`, default `45`), palettes, quality (`auto`, `high`, `balanced`, `low`), Pause/Play, Reset, Fullscreen, Copy, and ZIP download. `InspectOverlay` (`data-testid="inspect-telemetry-overlay"`) reports FPS/frame time, buffer dimensions, DPR, draw calls/tris, VRAM textures/geometries, pointer UV/velocity, and active `TransitionPass` family. `ExportModal` switches between Integration Snippet, Standalone Component Source, and README tabs with clipboard copy and ZIP download.

## Interactive Mechanics & Logic

- **Persistent WebGL2 Renderer & Input Physics (`WebGLCanvas.tsx`, `InputField.ts`, `math.ts`):** `WebGLCanvas` keeps `<canvas data-testid="surface08-webgl-canvas">` alive across React HUD updates via `controlsRef` and throttles telemetry callbacks to ~4Hz (`260ms`). `InputField` normalizes pointer coordinates into WebGL UV (`normalizePointerToUv`, inverted Y), caps extreme pointer jumps (`computeClampedVelocity`), tracks drag displacement, click pulses (`clickPulse`), wheel delta, and splat impulses using frame-rate-independent `dampValue` and second-order `stepSpring`.
- **Optical Surface Transitions (`EffectController.ts`, `TransitionPass.ts`):** Switching surfaces lazily initializes the target effect and blends `rtOutgoing` -> `rtIncoming` via `selectTransitionFamily` across 4 shader transition families (including `0: Viscous Fluted Rib Wipe`, `1: Silk Fold`, `2: Lens Refraction`, `3: Facet Wipe`), or snaps immediately when `reducedMotion` is true.
- **Adaptive Quality & Software WebGL Guard (`QualityManager.ts`, `math.ts`):** `resolveQualitySettings` locks software GL (`SwiftShader|llvmpipe|softpipe|Software|Basic Render`) to `'low'` (`dpr: 1.0`, `simScale: 0.45`) and adapts `auto` mode by FPS (`< 34` low, `< 50` balanced, `>= 50` high, capping hardware DPR at `1.75`). Software WebGL uses `gl.fenceSync` + `80ms` pacing so headless browsers stay responsive.

## Motion & Fallbacks

- **Reduced Motion & Tab Visibility:** Detects `(prefers-reduced-motion: reduce)` and `?autostart=1`; reduced motion skips the 1.9s cubic-out `introProgress` ramp (`1.0` immediately), freezes `elapsedSim` at `2.4`, and bypasses `TransitionPass` durations. `document.visibilitychange` pauses simulation when the tab is hidden.
- **WebGL2 Unavailable / Context Loss Fallback:** `checkWebGL2Available()` failure, constructor throw, or `webglcontextlost` (`preventDefault()`) mounts `data-testid="webgl-fallback"` displaying a calibrated radial CSS gradient built from `activePalette.swatches` and `activePalette.bgHex` with `"WebGL2 Hardware Context Unavailable"`.

## Assets, Structure & Verification

- **File Tree (`src/app/(surface08)/`):** `layout.tsx`, `surface08/page.tsx`, `surface08/Surface08App.tsx`, `surface08/surface08.css`, `surface08/icon.svg`, `surface08/opengraph-image.tsx`, `surface08/assets.tsx`, `surface08/assets.generated.ts`, `surface08/components/{WebGLCanvas,HeaderBar,HeroOverlay,BackgroundSwitcher,TunePanel,InspectOverlay,ExportModal}.tsx`, `surface08/engine/{effectTypes,EffectController,InputField,QualityManager,math}.ts`, `surface08/engine/passes/{FullscreenPass,PingPongTargets,TransitionPass}.ts`, `surface08/effects/*`, and `surface08/export/{componentSourceRegistry,exportBundle}.ts`.
- **Unit Tests (`src/app/(surface08)/surface08/engine/math.test.ts`):** Verifies `dampFactor`/`dampValue`, `stepSpring` convergence, `normalizePointerToUv` WebGL Y-inversion and clamping, `computeClampedVelocity` magnitude cap, `resolveQualitySettings` software GL & FPS tiering, and `selectTransitionFamily` transition IDs `0..3`.
- **E2E Tests (`tests/e2e/surface08.spec.ts`):** Verifies page load at `/templates/surface08`, zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
