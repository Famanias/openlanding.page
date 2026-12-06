# Prompt: rebuild "DITHER//CITY" (an interactive 2.5D Bayer-dithered sci-fi megacity)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2.5D sci-fi megacity hero background in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/dither-city`, powered by **Three.js**, **React Three Fiber (`@react-three/fiber`)**, **Motion (`motion/react`)**, and **Lucide React (`lucide-react`)**. Install `npm i next react react-dom three @react-three/fiber motion lucide-react`. Keep the whole copy unit self-contained inside `src/app/(dither-city)/`, importing only npm packages and files from that folder, with zero external models or raster textures.

**Central visual concept:** A monolithic brutalist megacity and ringed orbital planet rendered into an offscreen `WebGLRenderTarget` and processed through a custom GLSL lithograph pass (`DitherShader.ts` + `HalftoneShader.ts`) combining 5-stop `8×8` ordered Bayer dithering, rotated `45°` dual-polarity halftone dot screening, subtle paper grain, and selective `#A8F23A` acid-green architectural seam illumination (`30°` secondary ink-plate halftone), leaving the left 35–40% negative space dark and legible for `DITHER//CITY`.

## Brand & Tokens

- **Positioning & Metadata:** Title `"DITHER//CITY — Interactive Sci-Fi Megacity"`, description `"Interactive 2.5D sci-fi megacity background rendered with procedural Three.js brutalist architecture, a 3D ringed planet, and real-time GLSL Bayer dithering and halftone screening."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (`PALETTE` in `lib/cityConfig.ts` + `DitherShader.ts` 5-stop monochrome ramp + UI tokens):**
  - 5-stop print ramp: `nearBlack` `#0A0B09` (background & deepest shadow), `charcoal` `#232520`, `darkGray` `#50524A` (borders & mid-dark stop), `agedPaper` `#D3D0BA` (body copy & slider track), `boneWhite` `#EEEBD8` (display headline & highlight stop).
  - Selective accent: `acidGreen` `#A8F23A` (window seams, `//` slash, primary button fill, slider thumb, focus rings, selection highlight with `#0A0B09` text).
  - Inspector & fallback surfaces: `#141612` (inactive buttons), `#181A16` (reset button), `#171915` -> `#2e302a` (WebGL boot/unavailable gradient).
- **Typography (`next/font/google` in `src/app/(dither-city)/layout.tsx` + `dither-city.css` `@theme inline`):**
  - `Doto` (`--font-doto`, `subsets: ["latin"]`, `display: "swap"`) mapped to `--font-display: var(--font-doto), ui-monospace, monospace` for `"DITHER//CITY"`.
  - `IBM_Plex_Mono` (`--font-ibm-plex-mono`, weights `400`, `500`, `600`, `subsets: ["latin"]`, `display: "swap"`) mapped to `--font-mono: var(--font-ibm-plex-mono), ui-monospace, SFMono-Regular, Menlo, monospace`.
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="12"`, `#0B0B0B`) with centered bold `"D"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Stage (`DitherCityApp.tsx`, `DitherCityBackground.tsx`):** `<div className="relative w-screen h-screen overflow-hidden bg-[#0A0B09]">` mounts `<DitherCityBackground data-testid="dither-city-canvas-container" data-state={...} data-dither={...} data-halftone={...} data-wireframe={...} data-motion={...}>` behind `<HeroOverlay>` (`z-10`/`z-20`) and `<SceneDebugPanel>` (`z-30`).
- **Modular Scene & Shader Structure under `src/app/(dither-city)/dither-city/`:**
  - `components/`: `DitherCityBackground.tsx`, `CityScene.tsx`, `BuildingCluster.tsx`, `RingedPlanet.tsx`, `Atmosphere.tsx`, `CameraController.tsx`, `HeroOverlay.tsx`, `SceneDebugPanel.tsx`.
  - `lib/`: `cityConfig.ts` (settings, Mulberry32 PRNG, camera/quality math), `BuildingGenerator.ts` (procedural geometry merged by material), `shaders/DitherShader.ts`, `shaders/HalftoneShader.ts`.

## Sections

1. **Header & Left-Zone Hero Overlay (`HeroOverlay.tsx`)** — Top gradient bar (`from-[#0A0B09]/85`) displaying `"OpenLanding / Sector 09"` and a `"Hide Overlay"` / `"Show Overlay"` toggle (`aria-pressed`), paired with an AnimatePresence left-anchored `<motion.main>` (`max-w-[38rem]`) featuring eyebrow `"Procedural WebGL Megastructure Canvas"`, Doto `<h1>` `"DITHER//CITY"` (`text-[clamp(2.75rem,6.2vw,5.25rem)]`), body copy `"Monolithic brutalist towers, orbital ring horizons, and real-time Bayer screen-tone shading built for atmospheric web surfaces."`, and CTA `"Inspect Shader Controls"` that opens the bottom-right inspector.
2. **Procedural Megacity & Ringed Planet (`CityScene.tsx`, `BuildingGenerator.ts`, `BuildingCluster.tsx`, `RingedPlanet.tsx`, `Atmosphere.tsx`)** — Deterministic `generateCityGeometry(204907)` builds 6 architectural classes (`industrial_monolith`, `brutalist_monolith`, `scaffolding_tower`, `antenna_spire`, `sculptural_dome_tower`, `distant_silhouette`) merged into 5 buffers (`mainGeometry`, `darkDetailGeometry`, `scaffoldGeometry`, `accentGeometry`, `distantGeometry`). Strictly enforces left negative space (`x >= -2.5` for foreground/midground; tall `tower-d-hero-megastructure` framing the right), backed by a tilted 3D ringed planet (`planetOffset`, `planetScale` adapted on portrait) and atmospheric haze.
3. **Bayer Dither & Dual-Polarity Halftone Pass (`DitherShader.ts`, `HalftoneShader.ts`)** — Single-pass fullscreen orthographic shader reading `tDiffuse` with `~0.75px` screen-print green registration shift, `leftShadow` vignette across the left 35% text zone, `paperGrain`, `bayer8` 5-level ordered dithering, `computeHalftoneScreen` (`45°`, `3.25px` base cell), `computeAccentHalftone` (`30°`, `2.9px` cell) for selective `#A8F23A` glows, and a radial dark vignette.
4. **Collapsible Shader Inspector Dock (`SceneDebugPanel.tsx`)** — Bottom-right trigger `"Inspector / {fps} fps · {drawCalls} calls"` expanding into a sharp-cornered drawer (`bg-[#0A0B09]/95`, `border-[#50524A]`) showing FPS / Draw Calls / Triangles, `Reset Camera`, 6 toggles (`Ambient Motion`, `Mouse Parallax`, `Dither Shader`, `Halftone Screen`, `Wireframe`, `Hero Overlay`), 8 `.dither-slider` controls (`Green Accent Intensity`, `Dither Resolution`, `Dither Strength`, `Halftone Dot Scale`, `Contrast`, `Paper Grain`, `Fog Density`, `Scroll Camera Preview`), and `Render Quality` (`auto`, `high`, `medium`, `low`).

## Interactive Mechanics & Logic

- **Camera Framing & Parallax (`cityConfig.ts`, `CameraController.tsx`):** `computeCameraFrame` blends desktop (`pos [-2.6, 3.4, 34.5]`, `look [2.0, 9.4, 0]`, `fov 39`) toward portrait (`portraitBlend = clamp((1.15 - aspect) / 0.65, 0, 1)`, shifting `pos` to `[-0.4, 3.2, 46.0]` and lifting `planetOffset` `[6.2, 11.0, 0]`). Scroll progress elevates and pushes forward (`+3.8` Y, `-3.4` Z); pointer parallax (`px * 0.85`, `-py * 0.48`) disables automatically on touch devices (`isTouchDevice`).
- **Quality Tiers, DPR Caps & Visibility Pacing (`cityConfig.ts`, `DitherCityBackground.tsx`):** `resolveQualityTier` maps `auto` -> `'medium'` on software WebGL, `'low'` (`< 640px`), `'medium'` (`< 1024px`), or `'high'` (`>= 1024px`), capping DPR via `getDprCap` (`1` low/software, `1.5` medium, `2` high). `IntersectionObserver` + `document.visibilitychange` switch `<Canvas>` to `frameloop="demand"` when offscreen, hidden, or running on SwiftShader/llvmpipe/WARP.

## Motion & Fallbacks

- **Reduced Motion:** `DitherCityBackground` subscribes to `(prefers-reduced-motion: reduce)` and masks both `effectiveMotion` and `effectiveParallax` to `false` when reduced motion is active, rendering a crisp static city + planet frame.
- **WebGL & Context Loss Fallback:** Before client mount, if WebGL is unsupported, or upon `webglcontextlost` (`preventDefault()`), renders a dark architectural gradient (`from-[#0A0B09] via-[#171915] to-[#2e302a]`).

## Assets, Structure & Verification

- **File Tree (`src/app/(dither-city)/`):** `layout.tsx`, `dither-city/page.tsx`, `dither-city/DitherCityApp.tsx`, `dither-city/dither-city.css`, `dither-city/icon.svg`, `dither-city/opengraph-image.tsx`, `dither-city/assets.tsx`, `dither-city/assets.generated.ts`, `dither-city/components/{DitherCityBackground,CityScene,BuildingCluster,RingedPlanet,Atmosphere,CameraController,HeroOverlay,SceneDebugPanel}.tsx`, and `dither-city/lib/{cityConfig,BuildingGenerator,shaders/DitherShader,shaders/HalftoneShader}.ts`.
- **Unit Tests:** `src/app/(dither-city)/dither-city/lib/BuildingGenerator.test.ts` (all 6 architectural classes, zero NaNs, strict `x >= -2.5` left safe-zone clearance, hero megastructure bounds) and `cityConfig.test.ts` (Mulberry32 determinism, `PALETTE` tokens, parallax clamping & touch disable, `resolveQualityTier`/`getDprCap`).
- **E2E Tests (`tests/e2e/dither-city.spec.ts`):** Verifies page load at `/templates/dither-city` (with `<h1>` visible), zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
