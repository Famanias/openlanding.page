# Prompt: rebuild "The Last Light" (a real-time 3D coastal lighthouse & storm simulation)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, real-time 3D coastal lighthouse environment in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/thelastlight`, powered by **Three.js (`three`, `OrbitControls`, `RoomEnvironment`)** and **Lucide React (`lucide-react`)**. Install `npm i next react react-dom three lucide-react`. Keep the whole copy unit self-contained inside `src/app/(thelastlight)/`, importing only npm packages and files from that folder, with zero external textures, models, or audio files.

**Central visual concept:** A rugged coastal headland with an architectural stone lighthouse and separated keeper's cottage (`LIGHTHOUSE_POS`, `COTTAGE_POS`, connected by a walkway saddle), a 6-wave Gerstner ocean shader (`GERSTNER_WAVES`) with analytical shoreline foam (`islandShoreSDF`), a moored wooden boat driven by 5-point buoyancy physics (`DEFAULT_BOAT_ANCHOR = { x: -9.8, z: 6.4 }`), a rotating volumetric lighthouse beacon, and a reversible 30-second 5-phase Cinematic Storm Sequence (`STORM_DURATION = 30`).

## Brand & Tokens

- **Positioning & Metadata:** Title `"The Last Light — Interactive 3D Coastal Lighthouse"`, description `"Interactive real-time 3D coastal lighthouse environment with Gerstner ocean waves, dynamic weather, volumetric beacon, boat buoyancy physics, and cinematic storm sequence."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (registered config `#0B0B0B`, `#F4F0E8` + Coastal Night & Amber Beacon tokens):**
  - Ground & Docks: `#070b11` (`html, body`, `<main>`, WebGL fallback screen), `#0b1118` (slider thumb border & translucent HUD surface at `/85`, `/92`, `/95` — solid RGBA, never CSS `backdrop-filter` over WebGL), `#0d141e` (WebGL error card), `#111a24` (dock button hover), `#282932` (`FogExp2` base color).
  - Beacon & Accent Tokens: `#f59e0b` (`.studio-slider` thumb & focus glow), Tailwind `amber-400` / `amber-500/20` / `amber-300` active tabs and storm button icons, `sky-400/40` boat reposition banner, `slate-100` / `slate-300` / `slate-400` typography.
- **Typography (`next/font/google` in `src/app/(thelastlight)/layout.tsx` + `thelastlight.css`):**
  - `Plus_Jakarta_Sans` (`--font-sans`, weights `400`, `500`, `600`, `700`, `subsets: ["latin"]`, `display: "swap"`).
  - `JetBrains_Mono` (`--font-mono`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`), applied via `.font-mono-tabular` (`font-variant-numeric: tabular-nums`).
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="14"`, `#0B0B0B`) with centered bold `"T"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Canvas & Imperative Engine (`LighthouseExperience.tsx`, `LighthouseEngine.ts`):** `<main className="relative w-screen h-screen overflow-hidden bg-[#070b11]">` exposes `data-camera-mode`, `data-weather` (`WEATHER` or `STORM:{phase}`), `data-cutaway`, and `data-door-open`. Mounts an isolated `<div ref={mountRef} data-testid="lighthouse-canvas-container">` owned by `LighthouseEngine` so HUD state changes never unmount or reinitialize the WebGL context.
- **Simulation vs. Rendering Separation under `src/app/(thelastlight)/thelastlight/`:**
  - `lib/sim/`: pure headless simulation modules (`types.ts`, `ocean.ts`, `buoyancy.ts`, `island.ts`, `weather.ts`, `timeOfDay.ts`, `wind.ts`).
  - `lib/scene/`: Three.js scene builders (`LighthouseEngine.ts`, `shaders.ts`, `textures.ts`, `lighthouse.ts`, `islandMesh.ts`, `boatMesh.ts`, `weatherEffects.ts`).
  - `components/`: `LighthouseExperience.tsx` and 7-tab `ControlDock.tsx`.

## Sections

1. **Atmospheric Sky & 30s Storm Lighting (`shaders.ts`, `timeOfDay.ts`, `weatherEffects.ts`)** — Custom `createSkyMaterial` dome synchronized with `evaluateTimeOfDay` (`Sunrise` `6.4h`, `Day` `12.5h`, `Sunset` `18.65h`, `Night` `22.8h`; default `18.65h` `THUNDERSTORM`), directional sun & moon lights, `HemisphereLight`, `RoomEnvironment` PMREM (`scene.environmentIntensity = 0.42`), exponential fog (`0.0075` base), wind-driven rain streaks, sea spray, cloud coverage, and dual-pulse lightning flashes.
2. **6-Wave Gerstner Ocean & Shoreline SDF (`ocean.ts`, `shaders.ts`, `island.ts`)** — `GERSTNER_WAVES` defines 6 non-harmonic irrational wavelengths (`31.3`, `19.7`, `12.1`, `7.9`, `4.85`, `3.05`) shared identically between CPU `sampleOceanSurface` and `createOceanMaterial` GLSL vertex/fragment shaders, computing analytical normals, Fresnel sky reflection, beacon/lightning glints, and cellular foam hugging `islandShoreSDF`.
3. **Coastal Island, Lighthouse & Architectural Inspection (`islandMesh.ts`, `lighthouse.ts`)** — Sculpted coastal headland (`islandHeightAt`) supporting the stone lighthouse tower (`cutaway` interior inspection, `doorOpen` toggle, `interiorLights`, rotating volumetric beacon with `beaconSpeed`, `beamIntensity`, `beamSoftness`, `beamRange`) and separated keeper's cottage linked by a walkway, plus debug helpers (`showBuildingBounds`, `showFoundations`, `showWalkwayGuides`).
4. **Moored Boat & 5-Point Buoyancy (`boatMesh.ts`, `buoyancy.ts`)** — Wooden boat and orange mooring buoy tethered in the lower-left cove (`DEFAULT_BOAT_ANCHOR`), stepped via `stepBoatPhysics` across 5 hull sample points (`bow`, `stern`, `port`, `starboard`, `center`), computing pitch, roll, heave, horizontal drift, and rock-collision repulsion (`clampToSafeWater`), with optional `showBoatSamplePoints`, `showWaterNormal`, and click-to-reposition raycasting (`repositionBoatMode`).
5. **7-Tab Bottom Developer Dock (`ControlDock.tsx`)** — Collapsible bottom toolbar (`Storm Sequence` Play/Pause, `Hide` / `Show Controls` via `'H'` key) expanding into 7 tabs (`Weather`, `Sky`, `Ocean`, `Boat`, `Lighthouse`, `Arch & Cam`, `Cinematic`) with live telemetry (`fps`, `timeOfDay`, `windSpeedKts`), 4 weather presets (`CLEAR`, `CLOUDY`, `RAIN`, `THUNDERSTORM`), 4 time presets, 5 main camera modes (`cinematic`, `orbit`, `ground`, `ocean`, `beacon` via keys `1`–`5`) + 4 architectural views (`front`, `side`, `elevated`, `topdown` via keys `6`–`9`), quality presets (`low`, `medium`, `high`), wireframe, and collision/particle toggles.

## Interactive Mechanics & Logic

- **Cinematic Storm Sequence (`weather.ts`):** `evaluateStormSequence(t)` scrubs reversibly across `0–30s` through 5 phases: `0–5s` Golden hour -> `5–10s` Approaching storm -> `10–15s` Rain begins -> `15–25s` Thunderstorm (peak swells, sea spray, dual-decay lightning strikes at `18.8s`, `21.1s`, `23.6s`, fog beam) -> `25–30s` Storm subsides into moonlit night.
- **Camera Framing & Safety Clamping (`LighthouseEngine.ts`):** Default `HERO_CAMERA_CONFIG` (`pos: (-17.5, 8.8, 39.5)`, `look: (1.6, 9.2, -1.5)`, `fov: 48`). All non-beacon camera targets clamp `y >= Math.max(1.2, islandHeightAt(x, z) + 1.5)` so cameras never clip beneath terrain or waves. `R` resets camera.
- **Software WebGL & Disposal Hygiene (`LighthouseEngine.ts`):** `detectSoftwareGl()` disables antialiasing, `PCFSoftShadowMap`, and OrbitControls damping on SwiftShader/llvmpipe/WARP. `dispose()` cancels rAF/timeouts, removes window/canvas listeners, and disposes every geometry, material, texture, render target, and `WebGLRenderer`.

## Motion & Fallbacks

- **Reduced Motion & WebGL Unavailable:** Reads `(prefers-reduced-motion: reduce)` inside `LighthouseEngine` to calm continuous camera/ambient motion, and catches WebGL initialization errors to show a centered `"WebGL Initialization Unavailable"` fallback card in `LighthouseExperience.tsx`.
- **Zero Overflow:** `html, body` and `<main>` enforce `overflow: hidden; width: 100%; height: 100%`, keeping `390×844` mobile viewports strictly free of horizontal scrolling.

## Assets, Structure & Verification

- **File Tree (`src/app/(thelastlight)/`):** `layout.tsx`, `thelastlight/page.tsx`, `thelastlight/ThelastlightApp.tsx`, `thelastlight/thelastlight.css`, `thelastlight/icon.svg`, `thelastlight/opengraph-image.tsx`, `thelastlight/assets.tsx`, `thelastlight/assets.generated.ts`, `thelastlight/components/{LighthouseExperience,ControlDock}.tsx`, `thelastlight/lib/scene/{LighthouseEngine,shaders,textures,lighthouse,islandMesh,boatMesh,weatherEffects}.ts`, and `thelastlight/lib/sim/{types,ocean,buoyancy,island,weather,timeOfDay,wind}.ts`.
- **Unit Tests (`src/app/(thelastlight)/thelastlight/lib/sim/simulation.test.ts`):** Verifies hero camera NDC projection framing, `islandShoreSDF` / `SAFE_WATER_BOUNDS` / `verifyArchitecturalPlacement`, 6-wave `sampleOceanSurface` normals and shoreline foam, 5-point `stepBoatPhysics` and `repositionBoat` clamping, `evaluateTimeOfDay`, `WEATHER_PRESETS`, `dampWeatherState`, and the 5-phase `evaluateStormSequence`.
- **E2E Tests (`tests/e2e/thelastlight.spec.ts`):** Verifies page load at `/templates/thelastlight`, zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
