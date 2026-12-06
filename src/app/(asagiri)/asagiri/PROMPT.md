# Prompt: rebuild "Asagiri" (a layered 2.5D Japanese-inspired scenic WebGL hero background)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, reusable 2.5D Japanese-inspired scenic landing-page background in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/asagiri`, powered by **Three.js**, **React Three Fiber (`@react-three/fiber`)**, **Drei (`@react-three/drei`)**, and **Lucide React (`lucide-react`)**. Install `npm i next react react-dom three @react-three/fiber @react-three/drei lucide-react`. Keep the whole copy unit self-contained inside `src/app/(asagiri)/`, importing only npm packages and files from that folder, with zero external textures, HDRIs, or audio files (zero 404 risk).

**Central visual concept:** A serene Japanese dawn landscape (`Asagiri` — morning mist) built from cohesive 3D/2.5D terrain, water, mountain ridges, Myōjin-style vermilion torii gate, granite lantern, pagoda headland, sakura tree, drifting mist planes, and simulated falling sakura petals. Every prominent landmark (celestial disc, Fuji-inspired sacred peak, pagoda, torii gate, stone lantern, sakura bough) is composed in the right third so the left-center field stays calm and open as a hero typography safe zone.

## Brand & Tokens

- **Positioning & Metadata:** Title `"Asagiri — Japanese Scenic Hero Background"`, description `"A serene, layered 2.5D Japanese-inspired scenic landing-page background built with React, TypeScript, Three.js, React Three Fiber, and Drei."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (registered config `#0B0B0B`, `#F4F0E8` + Dawn / Shoreline / UI tokens):**
  - Ground & fallback backdrop: `#253243` (`html, body` background), `#1E2B3C` (canvas wrapper & Dawn sky zenith), `#4C6178` / `#4D637A` (mid-sky gradient), `#D4CBC2` / `#D8CFC6` (mist horizon gradient).
  - Dawn cycle keyframe (`phase: 0.0`): ambient `#9BB0C6`, hemi sky `#9CB0C4`, hemi ground `#233040`, key light `#F9DAC0`, fill light `#9BB4CE`, fog `#BFC6CE`, sky mid `#3B5067`, sky mist band `#8E9DAD`, sky horizon `#E8DDD0`, warm glow `#F6D7BC`, celestial core `#FFF8EA`, celestial halo `#F5D6BA`, water near `#213041`, water far `#7F8E9D`, water reflect `#F5DFC6`, mist tint `#EFE3D7`, blossom emissive `#E9C8D0`, lantern point `#F6BE74`, sparkles `#F7E4C8`.
  - Shoreline & stone vertex palette: deep bed `#14202D`, shallow pebble `#2B3A45`, wet shore `#232C36`, dry gravel `#444B50`, moss `#2E4239`, granite `#3B444E`.
  - HUD & Dock (`DebugControlsDock` & `TextSafeAreaOverlay`): dark slate glass `#16202C` (with `/88` and `/90` alpha, never CSS `backdrop-filter` over WebGL), button rest `#212E3E` / hover `#2C3C50`, text `#DCE2E8` / `#E4DFD6` / `#F6F2EA` / `#E7E2D9`, active pill `#F4EFE6` with ink `#1A2431`, focus ring `#E8D5BC`, text selection `#C65D4F` at 30%.
- **Typography (`next/font/google` in `src/app/(asagiri)/layout.tsx` + `asagiri.css` `@theme inline`):**
  - `Cormorant_Garamond` (`--font-display`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`), mapped to `--font-display: var(--font-display), Georgia, serif`.
  - `Plus_Jakarta_Sans` (`--font-sans`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`), mapped to `--font-sans: var(--font-sans), ui-sans-serif, system-ui, sans-serif`.
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="14"`, `#0B0B0B`) with centered bold `"A"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Stage (`AsagiriApp.tsx`):** Renders `<main data-audio={audioEnabled ? 'on' : 'off'} className="relative w-screen h-screen overflow-hidden bg-[#1E2B3C]">` with `html, body` set to `width: 100%; height: 100%; overflow: hidden; background-color: #253243`.
- **URL Query Controls (`useSyncExternalStore`):** Reads `?cyclePhase=` (`[0, 1)` wrapped modulo 1) and `?camView=` (`default` | `torii` | `shore` | `tree`) without hydration mismatch.
- **Modular Scene Graph under `src/app/(asagiri)/asagiri/`:**
  - `components/scene/JapaneseScenicBackground.tsx` (props: `className`, `enableMotion`, `enableParallax`, `wireframe`, `resetSignal`, `initialCyclePhase`, `cycleDuration`, `cameraPreset`, `onReady`) wraps the R3F `<Canvas>` with `role="img"` and `aria-label="Serene Japanese dawn landscape background"` plus `data-testid="japanese-scenic-canvas"`.
  - `components/scene/ScenicStage.tsx` orchestrates lighting, fog, camera presets, software-GL pacing, and 7 ordered scene layers under `components/scene/layers/`.
  - `components/scene/TextSafeAreaOverlay.tsx` and `components/scene/DebugControlsDock.tsx` sit above the canvas (`z-10` and `z-20`).
  - `lib/` houses pure TypeScript modules: `scenic-math.ts`, `day-night-cycle.ts`, `terrain.ts`, `wind.ts`, `petal-sim.ts`, `water-ripples.ts`, `procedural-textures.ts`, `webgl-utils.ts`, and `ambient-audio.ts`.

## Sections

1. **Sky & Celestial Backdrop (`SkyAndSunLayer.tsx`)** — Custom GLSL bokashi gradient shader driven by `uZenithColor`, `uMidSkyColor`, `uMistBandColor`, `uHorizonColor`, `uWarmGlowColor`, `uWarmStrength`, `uStarOpacity`, `uSunUv`, and `uTime`. Includes asymmetric right-third celestial bloom, high-altitude FBM cloud wisps, twinkling night stars (`step(0.992, starSeed)`), and subtle washi paper grain to prevent banding.
2. **Layered Mountain Ranges (`MountainRangesLayer.tsx`)** — Multi-depth ridge silhouettes computed via `evaluateRidgeHeight` / `generateRidgeProfile` using Gaussian peaks plus `craterFlatness` volcanic plateau math for the Fuji-inspired sacred peak, plus `leftCalmDip` keeping the left hero text-safe field low and open, and `PINE_HEADLAND_RIDGE` (`PINE_HEADLAND_PARALLAX = 0.24`) anchoring the pagoda headland.
3. **Sculpted Shoreline, Lake & Reflections (`ShorelineTerrainLayer.tsx`, `WaterReflectionLayer.tsx`)** — Single source-of-truth terrain (`WATER_LEVEL = -2.18`, `evaluateShorelineX(z)`, `sampleTerrainHeight`) with a 88×56 non-uniform grid concentrated along the eastern bank (`u` focus around `x in [-1, 10]`), plus a custom GLSL water shader (`uTime`, `uWindDir`, `uWindGust`, `uRipples[8]`, `uShoreRocks[6]`, `GLSL_WATER_DEPTH_FN`) rendering low-amplitude lake swell and reflections of the sun, torii, lantern, mountains, and horizon mist.
4. **Sacred Architecture & Botanical Hero Anchors (`ArchitectureLayer.tsx`, `BotanicalLayer.tsx`)** — Procedural Myōjin torii gate at `TORII_ANCHOR` (`x: 2.52, z: -5.18, platformTopY: -1.80, rotationY: -0.15`) with curved `ExtrudeGeometry` kasagi/shimaki lintels and flagstone walkway (`generateToriiWalkwaySlabs`), dressed-stone lantern at `LANTERN_ANCHOR` (`x: 4.58, z: -2.42`) lit by a breathing point light, distant pagoda at `PAGODA_ANCHOR` (`x: 5.75, z: -8.78`), and a `CatmullRomCurve3`-tapered sakura tree at `SAKURA_TRUNK_ANCHOR` (`x: 7.45, z: -1.62`) emitting wind-swayed blossom clusters (`blossomEmittersRef`).
5. **Atmospheric Mist, Petals & Sparkles (`AtmosphereLayer.tsx`, `ScenicStage.tsx`)** — FBM mist shader planes (`uTime`, `uSpeed`, `uSeed`, `uOpacity`, `uColor`), deterministic falling/floating/grounded sakura petal simulation (`petal-sim.ts`) that spawns expanding lake ripples (`water-ripples.ts`, `MAX_WATER_RIPPLES = 8`, `MAX_CONCURRENT_ACTIVE_RIPPLES = 2`, `RIPPLE_MIN_COOLDOWN_SECONDS = 2.9`, `RIPPLE_MIN_SPACING = 1.65`) inside `RIPPLE_VISIBLE_BOUNDS`, and 14 golden `Sparkles` motes in the sunlit right air (`#F7E4C8`, hidden in wireframe mode).
6. **Hero Text-Safe Area Overlay (`TextSafeAreaOverlay.tsx`)** — Optional `data-testid="text-safe-area-overlay"` dashed guide box (`lg:w-[46%]`, `max-w-xl`) on the left-center field (`Safe margin: 6% – 52% X`) with corner registration ticks, `"Hero Text-Safe Area · Quiet Left-Center Field"`, sample headline `"Calm horizons crafted for focused stories"`, `"Primary CTA Slot"`, and `"Secondary Link Slot"`.
7. **Collapsible Debug Controls Dock (`DebugControlsDock.tsx`)** — Fixed bottom-center `<aside aria-label="Scene debug controls">` with `"Hide Controls"` / `"Scene Controls"` toggle (and keyboard `'H'` shortcut) plus `role="toolbar"` buttons for `Motion`, `Parallax`, `Wireframe`, `Safe Area`, `Audio`, and `Reset Camera`, using `aria-pressed` and solid translucent fills (`#16202C/90`).

## Interactive Mechanics & Logic

- **30-Second Day-Night Cycle (`lib/day-night-cycle.ts`):** `computeCyclePhase` and `evaluateDayNightPalette` interpolate seamlessly across `Dawn` (`0.0`), `Day` (`0.25`), `Dusk` (`0.5`), and `Night` (`0.75`) over `DAY_NIGHT_CYCLE_DURATION_SECONDS = 30`, driving all 5 lights (ambient, hemisphere, key directional with 1024×1024 shadow map, fill directional, lantern point light), fog, background color, sky uniforms, water uniforms, and emissives.
- **Camera Rig & Presets (`scenic-math.ts`, `ScenicStage.tsx`):** Default camera (`pos [0, 0.35, 10.4]`, `target [0, 0.15, -6.0]`, `fov 38`; portrait switches to `fov 48` and `portraitOffsetX = 1.85`). Inspection presets (`torii`, `shore`, `tree`) snap immediately. Pointer parallax (`pointermove` normalized `[-1, 1]`, reset on `pointerleave`) damps smoothly via `dampValue` (`dampLambda = 3.6`, or `7.5` during camera reset).
- **Procedural PBR & WebGL Safety (`procedural-textures.ts`, `webgl-utils.ts`):** Deterministic Mulberry32 PRNG (`createSeededRandom`), zero external images, software WebGL detection (`SwiftShader|llvmpipe|softpipe|Software|Basic Render`) switching `<Canvas>` to `frameloop="demand"`, `dpr={1}`, `shadows={false}`, `antialias={false}`, and a `WebGL2RenderingContext.fenceSync` pacer (140–160ms) so CPU rendering never starves UI input. Handles `webglcontextlost` (`preventDefault()`, fallback message `"Restoring scenic background viewport…"`) and `webglcontextrestored`, and disposes `textures` on unmount.
- **Procedural Japanese Ambient Audio (`lib/ambient-audio.ts`):** `JapaneseAmbientAudioEngine` uses Web Audio API (`MASTER_TARGET_GAIN = 0.22`, 0.85s fade-in) to synthesize a filtered mountain breeze bed, *furin* wind chimes tuned to the Hirajoshi pentatonic scale (`HIRAJOSHI_CHIME_FREQUENCIES`: `587.33` to `1760.0` Hz with `FURIN_OVERTONE_RATIOS` `1.0`, `2.756`, `5.404`), and distant *uguisu* bird calls. Disposes `AudioContext` on unmount.

## Motion & Fallbacks

- **Reduced Motion:** Subscribes to `(prefers-reduced-motion: reduce)` via `useSyncExternalStore`; sets `enableMotion` default to `!prefersReducedMotion` while still allowing manual dock override (`motionOverride`). When disabled, cycle progression, petals, sparkles, mist drift, and camera breathing pause (`speed={0}`), while the full static composition renders immediately.
- **WebGL & Viewport Safeguards:** Gradient CSS backdrop (`from-[#1E2B3C] via-[#4C6178] to-[#D4CBC2]`) renders behind `<Canvas>` and displays `"Restoring scenic background viewport…"` if WebGL context is lost. Zero horizontal overflow (`overflow-hidden`, `w-screen h-screen`).

## Assets, Structure & Verification

- **File Tree (`src/app/(asagiri)/`):** `layout.tsx`, `asagiri/page.tsx`, `asagiri/AsagiriApp.tsx`, `asagiri/asagiri.css`, `asagiri/icon.svg`, `asagiri/opengraph-image.tsx`, `asagiri/assets.tsx`, `asagiri/assets.generated.ts`, `asagiri/components/scene/{JapaneseScenicBackground,ScenicStage,DebugControlsDock,TextSafeAreaOverlay}.tsx`, `asagiri/components/scene/layers/{SkyAndSunLayer,MountainRangesLayer,ShorelineTerrainLayer,WaterReflectionLayer,ArchitectureLayer,BotanicalLayer,AtmosphereLayer}.tsx`, and `asagiri/lib/{ambient-audio,day-night-cycle,petal-sim,procedural-textures,scenic-math,terrain,water-ripples,webgl-utils,wind}.ts`.
- **Unit Tests:** `src/app/(asagiri)/asagiri/lib/scenic-math.test.ts` (ridge determinism, right-peak vs left-calm clearance, clamped camera parallax), `day-night-cycle.test.ts` (30s periodic wrap, Dawn/Day/Dusk/Night intensities, Hirajoshi audio helpers), and `environment.test.ts` (terrain submerged left lake vs dry right shore, walkway slab clearance, wind field, petal simulation, ripple cooldown/spacing).
- **E2E Tests (`tests/e2e/asagiri.spec.ts`):** Verifies page load at `/templates/asagiri`, no horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
