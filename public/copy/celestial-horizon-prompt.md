# Prompt: rebuild "Celestial Horizon" (a cinematic 2.5D outer-space WebGL hero background)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, reusable 2.5D outer-space landing-page background scene in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/celestial-horizon`, powered by **Three.js**, **React Three Fiber (`@react-three/fiber`)**, **Drei (`@react-three/drei`)**, **Motion (`motion/react`)**, and **Lucide React (`lucide-react`)**. Install `npm i next react react-dom three @react-three/fiber @react-three/drei motion lucide-react`. Keep the whole copy unit self-contained inside `src/app/(celestial-horizon)/`, importing only npm packages and files from that folder, with zero external textures or HDRI files.

**Central visual concept:** A deep nocturnal cosmic horizon engineered for hero typography: a dramatic crescent-lit ringed hero planet (`HERO_PLANET_CENTER = (5.25, -0.68, -6.5)`, `HERO_PLANET_RADIUS = 3.22`), companion moon, domain-warped FBM nebula clouds, multi-depth starfield, sculpted asteroid silhouettes, and cosmic dust are anchored right-of-center so the left 52% (`HERO_SAFE_ZONE_NDC`) remains calm, dark, and legible.

## Brand & Tokens

- **Positioning & Metadata:** Title `"Celestial Horizon — 2.5D Space Hero Background"`, description `"A reusable, cinematic 2.5D outer-space WebGL landing-page background scene built with React, TypeScript, Three.js, React Three Fiber, and Drei."`, viewport `themeColor: "#04070f"`.
- **Palette (registered config `#0B0B0B`, `#F4F0E8` + Deep-Space & Lighting tokens):**
  - Void & Atmosphere: `#04070f` (`body` and container background, WebGL clear color), `#050a16` (`fogExp2` density `0.014`), `#040710` (hemisphere ground), `#080d1a` (debug dock surface at `/90` and `/92` alpha without `backdrop-filter`).
  - Celestial 3-point lighting rig: warm key directional `#fff0d8` (intensity `3.05` along `SUN_LIGHT_DIRECTION = (-0.88, 0.43, 0.2)` normalized × 24), cool hemisphere sky `#356099` (intensity `0.22`), cool rim directional `#4f95de` (intensity `0.42` at `[14, -10, -14]`).
  - CSS immediate boot gradient + left contrast scrim: `radial-gradient` from `rgba(28, 56, 98, 0.42)` at `72% 52%` to `rgba(4, 7, 15, 1)` plus a left-edge linear scrim (`rgba(4, 7, 15, 0.54)` to `0`).
  - Selection & HUD accents: Tailwind `text-slate-100`, `sky-400/30`, `sky-300/35`, `sky-200/90`.
- **Typography (`next/font/google` in `src/app/(celestial-horizon)/layout.tsx`):**
  - `Plus_Jakarta_Sans` (`--font-sans`, weights `400`, `500`, `600`, `700`, `subsets: ["latin"]`, `display: "swap"`).
  - `JetBrains_Mono` (`--font-mono`, weights `400`, `500`, `subsets: ["latin"]`, `display: "swap"`).
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="12"`, `#0B0B0B`) with centered bold `"C"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` copy, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Stage (`SpaceSceneShowcase.tsx` & `SpaceHeroBackground.tsx`):** `<main className="relative h-dvh w-screen overflow-hidden bg-[#04070f]">` wraps `<SpaceHeroBackground>` (`data-testid="space-hero-background"` exposing `data-motion`, `data-parallax`, `data-bloom`, `data-wireframe`, `data-safe-zone`, and `data-webgl-mode` attributes) with an optional `children` slot (`z-10 pointer-events-none`) for future hero headlines and CTAs.
- **Modular Scene Architecture under `src/app/(celestial-horizon)/celestial-horizon/`:**
  - `components/space/SpaceHeroBackground.tsx`, `SpaceSceneShowcase.tsx`, `SpaceCameraRig.tsx`, `SpacePostProcessing.tsx`, `CelestialLayers.tsx`, `SpaceShaders.ts`, `SceneDebugDock.tsx`, `TextSafeZoneOverlay.tsx`.
  - `lib/spaceSceneMath.ts` (pure TypeScript camera, parallax, deterministic field generators, bloom config, and safe-zone math) and `lib/proceduralSpaceTextures.ts` (procedural planet/moon textures, sculpted asteroid geometry, `detectSoftwareWebGL`).

## Sections

1. **Deep Backdrop & Starfield (`DeepBackdropLayer`, `StarfieldLayer`)** — Full-bleed `SKY_BACKDROP_FRAGMENT` plane (`128×76` at `z = -38`) rendering a linear-space deep void gradient with an asymmetric horizon lift behind the planet (`vec2(0.71, 0.43)`), extra-dark velvet pocket over the left safe zone, and anti-banding `hash12` dither, layered beneath deterministic depth-stratified stars (`generateStarFieldData`, `z` in `[-36, -18]`) attenuated inside `HERO_SAFE_ZONE_NDC` via `safeZoneClearanceFactor`.
2. **Domain-Warped Nebula Clouds (`NebulaCloudLayers`)** — Layered procedural planes running `NEBULA_CLOUD_FRAGMENT` (4-octave rotated FBM with `uTime`, `uColorPrimary`, `uColorSecondary`, `uOpacity`, `uSeed`) with feathered edges for soft atmospheric depth.
3. **Hero Ringed Planet & Companion Moon (`HeroPlanetAssembly`, `CompanionMoonLayer`)** — Procedural PBR gas-giant/terrestrial sphere (`createHeroPlanetTextures`) at `HERO_PLANET_CENTER` paired with a Rayleigh + twilight Fresnel scattering shell (`ATMOSPHERE_RIM_VERTEX` / `ATMOSPHERE_RIM_FRAGMENT`), an outer corona (`OUTER_CORONA_FRAGMENT`), multi-band planetary rings (`PLANETARY_RING_FRAGMENT`) with analytical sphere-shadow projection, and a floating companion moon (`Float` from `@react-three/drei` + `createCompanionMoonTextures`).
4. **Foreground Asteroid Silhouettes & Cosmic Dust (`AsteroidSilhouetteLayer`, `CosmicDustLayer`)** — Deterministic sculpted asteroids (`generateAsteroidFieldData` + `createSculptedAsteroidGeometry`) kept strictly outside the left `HERO_SAFE_ZONE_NDC`, plus slow-drifting bokeh dust (`generateDustFieldData`, `z` in `[-4.5, 5.0]`, `COSMIC_DUST_FRAGMENT`).
5. **HDR EffectComposer & UnrealBloom (`SpacePostProcessing.tsx`)** — Priority-1 R3F render pass pipeline: `RenderPass` into a `THREE.HalfFloatType` target (`samples: 4` on hardware, `0` on software GL) -> `SanitizeHDRShader` pass (clamping NaNs/Infs to `[0, 32.0]`) -> `UnrealBloomPass` (`DEFAULT_BLOOM_CONFIG`: `strength: 0.52`, `radius: 0.74`, `threshold: 0.58`; half-res pass on software GL) -> `OutputPass` (ACES Filmic + sRGB).
6. **Text-Safe Hero Zone Visualizer (`TextSafeZoneOverlay.tsx`)** — AnimatePresence-mounted `data-testid="text-safe-zone-overlay"` dashed guide box (`max-w-[580px]`, `"Text-Safe Hero Zone"`, `"Max 580px · Left 52% Clear"`) with corner registration marks, wireframe typography bars, and `"High-contrast dark field · Focal planet balanced right"` caption.
7. **Collapsible Scene Debug Dock (`SceneDebugDock.tsx`)** — Fixed bottom-center `<aside aria-label="Scene controls">` with `"Hide Controls"` / `"Show Controls"` toggle (`'H'` keyboard shortcut) and a `motion.div` toolbar containing `Motion`, `Parallax`, `Bloom`, `Wireframe`, `Safe Area`, and `Reset Camera` buttons with `aria-pressed` states and `40px` min touch height.

## Interactive Mechanics & Logic

- **Camera Rig, Drag/Wheel Inspection & Responsive Framing (`SpaceCameraRig.tsx`, `spaceSceneMath.ts`):** `BASE_CAMERA_POSITION = (0, 0.15, 12.5)` looking at `BASE_CAMERA_TARGET = (0.35, -0.1, -6.5)` with `fov: 38`. `computeCameraRigTarget` blends `narrowFactor = clamp((1.35 - safeAspect) / 0.85, 0, 1)` so narrow/mobile viewports pull back and recenter smoothly, adds subtle sinusoidal drift when `motionEnabled` is true, and clamps pointer parallax (`px * 0.95`, `py * 0.55`), drag orbit (`[-4.5, 4.5]` X, `[-2.5, 2.5]` Y), and wheel zoom (`[-3.5, 5.5]` Z). `RoomEnvironment` PMREM (`scene.environmentIntensity = 0.14`) provides subtle reflections and disposes cleanly on unmount.
- **2.5D Layer Parallax & Zero-GC Loop:** `computeLayerParallaxOffset` scales pointer offsets by each layer's `depthFactor` (`x: px * depthFactor * 0.65`, `y: py * depthFactor * 0.4`), damped with frame-rate-independent `dampValue`. Pre-allocated scratch helpers (`_currentLookAt`, `_dummyObj`, `_tempColor`) prevent per-frame GC allocations.
- **Software WebGL & Context Loss Handling:** `detectSoftwareWebGL` selects `frameloop="demand"`, `dpr={1}`, `antialias={false}`, `samples: 0`, and half-res bloom on software renderers; hardware uses `frameloop="always"`, `dpr={[1, 2]}`, and 4× MSAA. Handles `webglcontextlost` (`preventDefault()`, sets `webglLost`) and `webglcontextrestored`, and disposes all `EffectComposer` passes and render targets on unmount.

## Motion & Fallbacks

- **Reduced Motion:** Subscribes to `(prefers-reduced-motion: reduce)` via `useSyncExternalStore`; both `motionEnabled` and `parallaxEnabled` default to `!prefersReducedMotion` while remaining individually toggleable via dock overrides.
- **Instant CSS Backdrop & No-Overflow Guarantee:** Radial CSS sky gradient (`#04070f`) and left contrast scrim render immediately before WebGL hydration and whenever WebGL is unavailable or lost. Root uses `h-dvh w-screen overflow-hidden`.

## Assets, Structure & Verification

- **File Tree (`src/app/(celestial-horizon)/`):** `layout.tsx`, `celestial-horizon/page.tsx`, `celestial-horizon/CelestialHorizonApp.tsx`, `celestial-horizon/celestial-horizon.css`, `celestial-horizon/icon.svg`, `celestial-horizon/opengraph-image.tsx`, `celestial-horizon/assets.tsx`, `celestial-horizon/assets.generated.ts`, `celestial-horizon/hooks/use-mobile.ts`, `celestial-horizon/components/space/{index,SpaceSceneShowcase,SpaceHeroBackground,SpaceCameraRig,SpacePostProcessing,CelestialLayers,SpaceShaders,SceneDebugDock,TextSafeZoneOverlay}.ts[x]`, and `celestial-horizon/lib/{spaceSceneMath,proceduralSpaceTextures}.ts`.
- **Unit Tests (`src/app/(celestial-horizon)/celestial-horizon/lib/spaceSceneMath.test.ts`):** Verifies Mulberry32 determinism, `safeZoneClearanceFactor` attenuation inside `HERO_SAFE_ZONE_NDC`, deterministic star/dust/asteroid placement outside the left safe zone, narrow-viewport camera adaptation, parallax clamping, and `resolveBloomConfig` clamping/half-res scaling.
- **E2E Tests (`tests/e2e/celestial-horizon.spec.ts`):** Verifies page load at `/templates/celestial-horizon`, zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
