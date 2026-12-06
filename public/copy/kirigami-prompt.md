# Prompt: rebuild "KIRIGAMI" (an interactive 2.5D handcrafted Japanese paper-cut diorama)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2.5D Japanese paper-cut diorama in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/kirigami`, constructed as an 8-layer geometric SVG pop-up book (`KirigamiWorld`) with hinged unfolding choreography (`unfoldMath.ts`), ambient wind and pooled sakura petals (`useWindAnimation`), 2.5D pointer parallax (`usePaperParallax`), and Lucide icons (`lucide-react`). Install `npm i next react react-dom lucide-react` (with `gsap` available in dependencies). Keep the whole copy unit self-contained inside `src/app/(kirigami)/`, importing only npm packages and files from that folder.

**Central visual concept:** A sunlit handcrafted cardstock valley (`1600×900` logical SVG coordinate space) that unfolds upward like a pop-up book via mousewheel, Play Unfold (`4.2s`), or slider scrubbing (`unfoldProgress` `[0, 1]`), complete with layered paper shadows, subtle handmade washi fiber grain (`.kirigami-paper-grain`), interactive village roofs and parting clouds, and a collapsible top-right Scene Controls panel.

## Brand & Tokens

- **Positioning & Metadata:** Title `"KIRIGAMI — The Living Paper World"`, description `"An interactive 2.5D handcrafted Japanese paper-cut landscape with layered cardstock depth, scroll-controlled pop-up unfolding, living wind animation, and pointer parallax."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (`PAPER_PALETTE` in `utils/paperTextures.ts` + stage/UI tokens):**
  - Stage gradient (`paper-world.css`): `#fbf3e6` -> `#f5e5cf` -> `#edd7bc`; Sky gradients: `skyTop` `#FDF6EB`, `skyMid` `#F9ECDC`, `skyHorizon` `#F4DFC7`.
  - Sun & Clouds: `sunHighlight` `#F5C4AB`, `sunMain` `#EBA586`, `sunDeep` `#DF8F6E`, `cloudTop` `#FCF5EA`, `cloudMid` `#F3DFC7`, `cloudBase` `#E5BC9B`, `cloudRim` `#FFFBF4`.
  - Mountains & Valley: `mtFarLeftGray` `#BCC6B8`, `mtPaleSage` `#A7B597`, `mtDustyBlue` `#8EA6A5`, `mtOliveMid` `#6E8262`, `mtForestCenter` `#516E55`, `mtDeepPine` `#3B564C`, `meadowCream` `#DEDEB8`, `meadowSage` `#C7CEA7`.
  - Turquoise River (`PaperRiver`): `riverRim` `#D2E4E0`, `riverBand1` `#9FC1BE`, `riverBand2` `#82B1AE`, `riverBand3` `#689F9E`, `riverBand4` `#528D8E`, `riverBand5` `#417B7D`.
  - Village, Torii & Controls: `pathIvory` `#EFE4CE`, `woodWall` `#A68364`, `interiorGlow` `#F8D49A`, `toriiBright` `#D26B4D`, `toriiMain` `#BE583D`, `toriiDark` `#8F3E2A`, `toriiCap` `#6E2E20`; controls accent `#B5573C` (hover `#9E4931`, text `#FFF9F2`) on `#FCF6EC` (`/75` and `/94`); debug cut-paper outline `#d946ef`.
  - Layout shell (`layout.tsx`): `bg-[#0b0b0b] text-[#f4f0e8] antialiased`.
- **Typography & Styles:** System sans/mono (`font-mono tabular-nums` for FPS and readout values); custom `styles/paper-world.css` defining `.kirigami-stage` (`perspective: 1600px`), `.kirigami-viewport` (`inset: -4%; width: 108%; height: 108%; transform-style: preserve-3d`), `.kirigami-paper-grain` (`mix-blend-mode: multiply; opacity: 0.22`), `.kirigami-outlines-on`, `.kirigami-depth-on`, and `@keyframes riverFlowDash`.
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="14"`, `#0B0B0B`) with centered bold `"K"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Full-Viewport Stage (`KirigamiApp.tsx`, `KirigamiWorld.tsx`):** `<main className="relative h-dvh w-screen overflow-hidden">` hosts `<div className={stageClasses} data-testid="kirigami-world" data-unfold={...} data-camera={cameraFrame.category}>` containing `.kirigami-viewport` and `<svg className="kirigami-svg-root" viewBox={cameraFrame.viewBox} preserveAspectRatio="xMidYMid slice">`.
- **Responsive Camera Strategy (`sceneCoordinates.ts`):** `computeResponsiveViewBox(w, h)` adapts between `'desktop'` (`aspect >= 1.35`, `0 0 1600 900`), `'tablet'` (`0.85 <= aspect < 1.35`), and `'mobile'` (`aspect < 0.85`, centered around `x = 865` keeping the sun, mountain peaks, S-curve river, torii gate, village, and blossoms framed).
- **8 Ordered Depth Layers (`DEPTH_LAYERS[0..7]`):** Each `<PaperLayer layerId={id}>` registers an `SVGGElement` ref for monotonically increasing pointer parallax (`parallaxX`: `2, 6, 11, 17, 23, 30, 40, 52` px; `parallaxY`: `1, 4, 6, 9, 12, 15, 19, 24` px).

## Sections

1. **Layers 0–2 — Sky, Sun, Far Mountains & Ornamental Clouds (`PaperSun.tsx`, `PaperFarMountains`, `PaperClouds.tsx`)** — `Layer 0` renders the sunlit paper sky gradient (`grad-sky-paper`); `Layer 1` places the glowing solar disc (`grad-sun-disc`, `grad-sun-halo`); `Layer 2` pairs pale sage/dusty-blue far ridges (`grad-mt-pale-sage`, `grad-mt-dusty-blue`) with interactive layered cardstock clouds that part when hovered (`interactive` mode).
2. **Layers 3–4 — Mid Mountains, Turquoise River, Terraced Hills, Village & Torii (`PaperMidMountains`, `PaperRiver.tsx`, `PaperVillage.tsx`, `PaperTorii.tsx`)** — `Layer 3` frames olive/forest/pine mountain slopes; `Layer 4` renders the 5-band S-curve river (`riverFlowDash` shimmer over `16s` / `24s`), concentric sage rice terraces, traditional Japanese houses whose folded roofs lift on click to reveal warm `#F8D49A` interior glow, swaying bamboo, and the cinnabar torii gate.
3. **Layers 5–7 — Pines, Foreground Cliffs, Cherry Blossoms & Petals (`PaperTrees.tsx`, `PaperForeground.tsx`, `CherryBlossoms.tsx`)** — `Layer 5` adds valley cypresses and bonsai pines; `Layer 6` frames terracotta/cream cliffs, grasses, reeds, and ferns (`buildGrassBladePath`, `buildFernRosettePath`); `Layer 7` anchors framing pines (`buildPineFanPaths`) and 3 articulated sakura boughs (`BLOSSOM_SPAWN_ANCHORS`: `upper-right`, `mid-left`, `lower-right`) spawning pooled falling 5-petal sakura blossoms (`buildSakuraBlossomPaths`).
4. **Top-Right Collapsible Scene Controls (`SceneControls.tsx`)** — Compact `"Controls"` pill (`bg-[#FCF6EC]/75`, `opacity-45 hover:opacity-100`) expanding into a `w-72` backdrop-blurred drawer (`fps · cameraCategory`) with `Unfold progress` slider (`0–100%`), `Play Unfold` / `Pause Unfold` (`4.2s` sequence), `Reset`, 8 toggles (`Ambient motion`, `Pointer parallax`, `Falling petals`, `Paper shadows`, `Paper texture`, `Interactive objects`, `Layer outlines`, `Depth visualization`), 3 sliders (`Wind intensity`, `Parallax strength`, `Shadow intensity`), and a hide-all button (`'H'` key to toggle/restore).

## Interactive Mechanics & Logic

- **Scroll-Controlled Pop-Up Unfolding (`unfoldMath.ts`, `useUnfoldTimeline.ts`, `KirigamiApp.tsx`):** Wheel events (`deltaY * 0.00055`, ignored inside `aside`) scrub `unfoldProgress` `[0, 1]`. `computeUnfoldState` drives 3 stages (`0–0.25` compressed folded book -> `0.25–0.65` mountains & hinges separate -> `0.65–1.0` full reference world) using cubic ease-out `subProgress` and critically-damped `paperHingeEase` (~2% pop-up overshoot settling to identity at `1.0`), plus `shadowFactor` (`0.35` -> `1.0`).
- **Wind, Petals & Interactive Objects (`useWindAnimation.ts`, `paperGeometry.ts`):** Steps sakura branch/twig sway, drifting clouds, bamboo/grasses/pine tips, and pooled falling petals originating strictly from `BLOSSOM_SPAWN_ANCHORS`, modulated by `windIntensity` (`0–2.2×`). Clicking village houses or hovering clouds toggles folded relief animations (`interactive` prop).
- **Diagnostics & Shadows (`paperTextures.ts`, `paper-world.css`):** `computeEffectiveShadowOpacity` scales drop shadows by `shadowsEnabled`, `shadowIntensity`, and `unfoldShadowFactor`. Debug modes toggle `.kirigami-outlines-on` (`#d946ef` 1.2px strokes) and `.kirigami-depth-on` (false-color `hue-rotate` filters per `[data-depth-layer="0..7"]`).

## Motion & Fallbacks

- **Reduced Motion:** Both `KirigamiWorld` and CSS (`@media (prefers-reduced-motion: reduce)`) respect reduced motion: `riverFlowDash` pauses (`kirigami-ambient-paused` / `animation: none`), pointer parallax and wind/petal loops stop, `unfoldTimeline` resolves immediately, and shadows lock to full clarity (`unfoldShadowFactor = 1`).
- **Zero-Overflow & Overscan:** `.kirigami-viewport` uses `inset: -4%; width: 108%; height: 108%` inside `h-dvh w-screen overflow-hidden` so bounded parallax (`max 52px`) never reveals edges.

## Assets, Structure & Verification

- **File Tree (`src/app/(kirigami)/`):** `layout.tsx`, `kirigami/page.tsx`, `kirigami/KirigamiApp.tsx`, `kirigami/kirigami.css`, `kirigami/styles/paper-world.css`, `kirigami/icon.svg`, `kirigami/opengraph-image.tsx`, `kirigami/assets.tsx`, `kirigami/assets.generated.ts`, `kirigami/components/{KirigamiWorld,PaperLayer,PaperSun,PaperClouds,PaperMountains,PaperRiver,PaperVillage,PaperTorii,PaperTrees,PaperForeground,PaperShadow,CherryBlossoms,SceneControls}.tsx`, `kirigami/hooks/{usePaperParallax,useUnfoldTimeline,useWindAnimation}.ts`, and `kirigami/utils/{paperGeometry,paperTextures,sceneCoordinates,unfoldMath}.ts`.
- **Unit Tests (`src/app/(kirigami)/kirigami/utils/kirigami.test.ts`):** Verifies responsive `viewBox` across desktop (`1440×900`), tablet (`900×900`), and mobile (`390×844`), monotonic parallax clamping across layers `0..7`, `buildSakuraBlossomPaths` geometry, `computeUnfoldState` identity resolution at `1.0`, and `computeEffectiveShadowOpacity`.
- **E2E Tests (`tests/e2e/kirigami.spec.ts`):** Verifies page load at `/templates/kirigami`, zero horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
