# Prompt: rebuild "BLOOM//DECAY" (a living 2D mixed-media botanical timelapse artwork)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2D mixed-media botanical timelapse artwork in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/bloom-decay`, combining a high-DPI HTML5 2D Canvas pipeline (`BotanicalRenderer`, `inkEngine`, `engravingPainter`, `petalPainter`), a synchronized SVG hairline contour overlay (`BotanicalCanvas`), and Lucide icons (`lucide-react`). Install `npm i next react react-dom lucide-react`. Keep the whole copy unit self-contained inside `src/app/(bloom-decay)/`, importing only npm packages and files from that folder, with zero external textures or imagery.

**Central visual concept:** An 18-second botanical herbarium artwork (`TIMELINE_DURATION_SEC = 18.0`, virtual `1920×1080` canvas) that unfolds across 8 choreographed stages—from aged ivory archival paper (`#E9E1D3`) and creases, to ink stems and roots, outward-expanding burgundy and charcoal pigment bleed, calyx swelling, multi-species rose/peony/thistle/anemone blooming, torn paper collage & copperplate engravings, and final wine splatters—before settling into a living botanical composition.

## Brand & Tokens

- **Positioning & Metadata:** Title `"BLOOM//DECAY — The Living Botanical Canvas"`, description `"An interactive 2D mixed-media botanical timelapse artwork combining procedural aged paper, ink diffusion, copperplate engravings, and layered organic floral blooming."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (registered config `#0B0B0B`, `#F4F0E8` + Archival Paper & Botanical Ink tokens):**
  - Paper & Ground: `#E9E1D3` (`html, body`, `<main>`, stage background, slider thumb border), `#D7CCBB` (hover & paper wash).
  - Primary Ink & Controls: `#1C191A` (`body` text, SVG hairline stem strokes, primary Play/Pause button), `#424041` (secondary mono labels/readouts).
  - Wine & Burgundy Accents: `#722C3B` (selection tint at 20%, slider thumb, active speed/loop pill, focus ring), `#51242D` (active phase quick-jump pill & completed/reduced-motion text).
- **Typography (`next/font/google` in `src/app/(bloom-decay)/layout.tsx` + `bloom-decay.css`):**
  - `Cormorant_Garamond` (`--font-serif`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`) for `"Timeline Controls"` title.
  - `DM_Sans` (`--font-sans`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`) for UI controls and body (`html, body` base font).
  - `IBM_Plex_Mono` (`--font-mono`, weights `400`, `500`, `subsets: ["latin"]`, `display: "swap"`) for FPS, timestamp, speed, and phase buttons (`tabular-nums`).
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="12"`, `#0B0B0B`) with centered bold `"B"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport & Scroll-Mode Stage (`BloomDecayExperience.tsx`, `BotanicalCanvas.tsx`):** `<main className="relative min-h-dvh w-full bg-[#E9E1D3]">` wraps `<BotanicalCanvas data-testid="botanical-stage">` (`data-phase`, `data-progress`, `data-mode`). In `'auto'` mode it is `h-dvh w-screen overflow-hidden`; in `'scroll'` mode it expands to `min-h-[420vh]` with a `sticky top-0 h-dvh` viewport container.
- **Layered Canvas + SVG Architecture (`BotanicalCanvas.tsx`):**
  - Primary `<canvas data-testid="botanical-canvas" role="img" aria-label="BLOOM//DECAY living botanical mixed-media timelapse artwork">`.
  - Synchronized `<svg viewBox="0 0 1440 900">` rendering `SVG_HAIRLINE_STEMS` (`kind === 'stem' || 'twig'`) with `pathLength={1}`, `stroke="#1C191A"`, and `strokeDasharray="1"` animated 1:1 alongside the Canvas stems.
- **Modular Botanical Engine (`lib/botanical/`):** `types.ts`, `timeline.ts`, `noise.ts`, `composition.ts`, `inkEngine.ts`, `engravingPainter.ts`, `petalPainter.ts`, `renderer.ts`.

## Sections

1. **Phases 01–02 — Empty Paper & First Ink Marks (`0s–4s`, `ANIMATION_PHASES[0..1]`)** — `01. The Empty Canvas` (`0–2s`) renders procedural aged ivory fibers, archival stains, and faint paper creases (`paperTexture` toggle); `02. First Ink Marks` (`2–4s`) draws primary cubic-Bezier `STEMS` (`stem`, `woodyBranch`, `root`, `twig`, `umbelRay`) and synchronized SVG hairline contours across the paper.
2. **Phases 03–04 — Pigment Bleed & Bud Formation (`4s–9s`, `ANIMATION_PHASES[2..3]`)** — `03. Pigment Bleed` (`4–7s`) expands deterministic `generateDiffusionField` ink washes (`burgundy`, `roseWash`, `charcoal`, `archivalGray`) outward from center without ever clipping rectangular borders (`arrival > 1.15` at edges); `04. Flower Bud Formation` (`6–9s`) swells calyxes and tight buds at exact `FlowerSpec.anchor` stem tips.
3. **Phase 05 — The Blooming Sequence (`8s–13s`, `ANIMATION_PHASES[4]`)** — `05. The Blooming Sequence` unfolds multi-species botanical blooms (`ruffledPeony`, `openRose`, `spiralRose`, `cuppedRose`, `wildThistle`, `wildAnemone`, `tinyWildflower`) across 10 curated palettes (`charcoalRose`, `dustyPeony`, `burgundyRose`, `sepiaRose`, `cuppedDustyRose`, `obsidianRose`, `wildBurgundy`, `driedAnemone`, `darkSilhouetteFlower`, `sepiaTinyBlossom`) via `petalPainter.ts`.
4. **Phases 06–08 — Botanical Collage, Final Marks & Completed Artwork (`12s–18s`, `ANIMATION_PHASES[5..7]`)** — `06. Botanical Collage Development` (`12–15s`) prints torn archival paper scraps and copperplate engravings (`engravingPainter.ts`); `07. Grunge & Final Pigment Marks` (`14–17s`) adds dry-brush wine streaks, dark splatters, and root filigree; `08. Completed Artwork` (`17–18s`) settles into subtle ambient breathing (`ambientMotion` toggle).
5. **Archival Timeline Controls (`DeveloperControls.tsx`)** — Fixed top-left floating archival card (`w-[336px]`, `#E9E1D3/95`, hideable to a `40×40` corner eye button) displaying `phase.number` + `phase.name` (`data-testid="phase-readout"`), `timeSec / 18s` (`data-testid="time-readout"`), live FPS (`data-testid="fps-readout"`), custom `.archival-range` scrubber (`cubic-bezier(0.16, 1, 0.3, 1)` thumb hover), Play/Pause/Resume, Restart, Complete, and expandable Speed (`0.5×`, `1×`, `2×`, `4×`), Playback Mode (`Auto`, `Scroll`, `Loop`), Stage Quick-Jump (`P01`–`P08`), and 5 layer toggles (`Ambient Motion`, `Pointer Parallax`, `Ink Diffusion`, `Flower Growth`, `Paper Texture`).

## Interactive Mechanics & Logic

- **Deterministic Master Timeline (`timeline.ts`):** `evaluateTimeline(timeSec, options)` resolves `TimelineSnapshot` deterministically for both forward playback and manual scrubbing (`0–18s`). `advanceTimelineState` supports finite playback (stopping cleanly at `18.0s`) and seamless `loop` mode (`LOOP_HOLD_SEC = 3.0` hold -> `LOOP_DISSOLVE_SEC = 2.6` dissolve back to blank paper -> restart).
- **Zero-60Hz-React-Rerender Loop (`BotanicalCanvas.tsx`):** Mutable `engineRef` and `pointerSmoothRef` drive `BotanicalRenderer` and SVG `strokeDashoffset` / `translate` updates inside `requestAnimationFrame` with signature caching (`lastSvgCache`), throttling React HUD updates (`onSyncHud`) to ~8Hz (`125ms`).
- **Procedural Noise & Ink Diffusion (`noise.ts`):** Deterministic `mulberry32` PRNG, `valueNoise2D`, and `fbm2D` power `generateDiffusionField`, ensuring repeatable organic ink expansion where center arrival times precede border thresholds (`> 1.15`).
- **Keyboard Shortcuts (`BloomDecayExperience.tsx`):** `Space` toggles play/pause, `R` restarts from `0s`, and `H` hides/shows the developer panel (ignoring `<input>` and `<textarea>` targets).

## Motion & Fallbacks

- **Reduced Motion:** Listens to `(prefers-reduced-motion: reduce)`; when active, disables auto-play and ambient motion and immediately initializes `timeSec = TIMELINE_DURATION_SEC` (`18.0s`), `progress = 1`, `phase = ANIMATION_PHASES[7]` (`08. Completed Artwork`), and `ambientWeight = 0` with an explanatory note inside the expanded panel while still allowing manual preview/scrubbing.
- **Responsive Stage:** `computeViewportTransform` fits the virtual `1920×1080` composition cleanly to any desktop or mobile (`390×844`) viewport without horizontal overflow.

## Assets, Structure & Verification

- **File Tree (`src/app/(bloom-decay)/`):** `layout.tsx`, `bloom-decay/page.tsx`, `bloom-decay/BloomDecayApp.tsx`, `bloom-decay/bloom-decay.css`, `bloom-decay/icon.svg`, `bloom-decay/opengraph-image.tsx`, `bloom-decay/assets.tsx`, `bloom-decay/assets.generated.ts`, `bloom-decay/components/{BloomDecayExperience,BotanicalCanvas,DeveloperControls}.tsx`, and `bloom-decay/lib/botanical/{types,timeline,noise,composition,inkEngine,engravingPainter,petalPainter,renderer}.ts`.
- **Unit Tests:** `src/app/(bloom-decay)/bloom-decay/lib/botanical/noise.test.ts` (Mulberry32 determinism, `valueNoise2D`/`fbm2D` bounds, center-outward `generateDiffusionField` with unclipped borders) and `timeline.test.ts` (all 8 phase boundaries `0–18s`, deterministic forward/backward scrubbing, reduced-motion immediate completion, finite hold vs loop hold-and-dissolve cycle).
- **E2E Tests (`tests/e2e/bloom-decay.spec.ts`):** Verifies page load at `/templates/bloom-decay`, zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
