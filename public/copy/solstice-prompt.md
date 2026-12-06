# Prompt: rebuild "Solstice" (an interactive 2.5D painted desert canyon background with living brushwork)

Paste everything below the line into your AI coding agent.

---

Build a full-bleed, scroll-reactive 2.5D interactive painted desert environment in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/solstice`, using procedural HTML5 2D Canvas dry-brush/gouache layers, SVG living brushwork (`LivingBrushOverlay`), and Lucide icons (`lucide-react`). Install `npm i next react react-dom lucide-react` (and keep `gsap` available if extending timelines). Keep the whole copy unit self-contained inside `src/app/(solstice)/`, importing only npm packages and files from that folder, with zero external image assets.

**Central visual concept:** An archival gouache-and-ink desert painting (`1920×1080` logical artboard with `140×90` overscan bleed) that draws itself over an 8-second opening reveal (`PaintingRevealTimeline`)—from blank warm chalk paper to sun bloom, diagonal atmospheric washes, stepped canyon strata, monumental right cliff monolith, flora, geological ink hatching, and a solitary traveler—before settling into a living 2.5D parallax and 4-act scroll-choreographed landscape.

## Brand & Tokens

- **Positioning & Metadata:** Title `"Solstice — Interactive Painted Desert"`, description `"A full-bleed 2.5D interactive painted desert background environment with dry-brush canyon strata, atmospheric haze, pointer parallax, and scroll-reactive depth."`, viewport `themeColor: "#0B0B0B"`.
- **Palette (`DESERT_PALETTE` in `utils/desertPalette.ts` + layout/HUD tokens):**
  - Sky & archival paper: `chalkCream` `#F5EEE0`, `warmCream` `#F3E9DA` (stage & `<main>` ground), `paleSand` `#E7D4BF`, `warmPaperEdge` `#E8D8C4`, `mistCream` `#F4ECDF`.
  - Sun & golden glow: `sunTop` `#E5BE78`, `sunMid` `#DDB876`, `sunLower` `#DEC08A`, `sunGlow` `#EFE0C4`.
  - Atmospheric haze & dunes: `dustHazeLight` `#E8D5C4`, `dustHaze` `#D8C0B0`, `dustHazeDeep` `#CAA893`, `duneBeige` `#DFBE9F`, `warmDune` `#D9B49A`, `sunlitOchre` `#D59C73`, `mutedOchre` `#C98962`.
  - Terracotta & burnt sienna canyons: `terracottaLight` `#C57B55`, `terracotta` `#B96B4A`, `terracottaDeep` `#A35538`, `burntSienna` `#8A4C38` (primary HUD button fill, `#733D2C` hover), `burntSiennaDeep` `#6E392B`.
  - Deep shadows, fissures, flora & HUD inks: `umberShadow` `#543029`, `deepUmber` `#4A2E2B`, `charcoalUmber` `#331D1A`, `inkDark` `#261412`, `dryGrassLight` `#ECD6BE`, `dryGrassMid` `#7D4B3A`, `dryGrassDark` `#361E1B`, HUD surface `#F6EFE2` (`/96`), pill `#EFE4D3` (`#F7F1E4` text on sienna).
  - Document shell (`layout.tsx`): `bg-[#0b0b0b] text-[#f4f0e8] antialiased`.
- **Typography (`layout.tsx` & `solstice.css`):** Uses system sans/mono stacks (`font-sans`, `font-mono tabular-nums`) without external `next/font` imports; `solstice.css` imports Tailwind v4 and styles `.solstice-slider`.
- **Brand Assets (`icon.svg`, `opengraph-image.tsx`, `assets.tsx`):**
  - `icon.svg`: 64×64 rounded square (`rx="14"`, `#0B0B0B`) with centered bold `"S"` in `#F4F0E8`.
  - `opengraph-image.tsx`: 1200×630 `ImageResponse` on `#0B0B0B` with `#F4F0E8` text, `#A65D46` `/` slash and stack footer (`openlanding.page` · `Next.js 16 · React 19 · Tailwind v4`).

## Layout & Architecture

- **Scrollable Runway (`SolsticeApp.tsx`):** `<main className="relative min-h-[320vh] w-full bg-[#F3E9DA]">` creates a `320vh` scroll runway while `<SolsticeBackground>` stays `fixed inset-0 overflow-hidden bg-[#F3E9DA] select-none` (`data-testid="solstice-background"`, `role="img"`, exposing `data-scroll-progress`, `data-viewport-profile`, `data-ambient`, `data-dust`, `data-brush`, `data-traveler`, `data-vegetation`, `data-shimmer`, `data-pointer`, `data-textures`, `data-reduced-motion`, `data-reveal-progress`, `data-reveal-stage`, `data-scroll-act`, `data-traveler-mode`).
- **Logical Artboard & Bleed (`utils/sceneLayout.ts`):** `SCENE_WIDTH = 1920`, `SCENE_HEIGHT = 1080`, `SCENE_BLEED_X = 140`, `SCENE_BLEED_Y = 90` (`BLEED_WIDTH = 2200`, `BLEED_HEIGHT = 1260`), `LAYER_CANVAS_SCALE = 0.52` (`1144×655` offscreen painterly caches). `computeViewportFraming` selects `desktop`, `tablet` (`< 1024px`, `focalX: 0.52, focalY: 0.52, parallaxScale: 0.72`), or `mobile` (`< 640px`, `focalX: 0.53, focalY: 0.56, parallaxScale: 0.45`) with `1.07` overscan cover scaling.
- **Query Params (`SolsticeApp.tsx`):** Supports `?skipReveal=1` and `?reveal=0.38` for deterministic opening-state inspection.

## Sections

1. **Archival Sky & Golden Sun (`DesertSky.tsx`, `DesertSun.tsx`)** — Layer 0 (`sky`: `parallaxX: 3, parallaxY: 2`) renders the chalk-cream sky and paper substrate; Layer 1 (`sun`: `parallaxX: 11, parallaxY: 7, scrollShiftY: -18`) blooms the muted golden solar disc and sun wash (`sunProgress` in Stage 1, `0.02–0.185`).
2. **Distant Ridges & Atmospheric Washes (`DistantRidges.tsx`)** — Layer 2 (`distantRidges`: `parallaxX: 20, parallaxY: 10`) paints diagonal gouache haze bands and far mesas (`distantWashProgress` `0.06–0.26`).
3. **Midground Canyon Strata (`CanyonLayers.tsx`, `LivingBrushOverlay` `"canyonMid"`)** — Layer 3 (`canyonMid`: `parallaxX: 34, parallaxY: 15, scrollScaleDelta: 0.036`) layers stepped sandstone benches (`canyonMidProgress` `0.175–0.45`) overlaid by SVG geological strokes (`x: -40, y: 380, w: 1490, h: 660`) animated via `strokeDashoffset`.
4. **Monumental Right Cliff Wall (`CliffWall.tsx`, `LivingBrushOverlay` `"cliffWall"`)** — Layer 4 (`cliffWall`: `parallaxX: 48, parallaxY: 20, scrollScaleDelta: 0.052`) builds the terraced right cliff monolith and fissure (`cliffWallProgress` `0.22–0.52`) plus SVG cliff contours (`x: 1200, y: 0, w: 800, h: 760`).
5. **Live Atmosphere Canvas (`AtmosphereLayer.tsx`, `DustWashSystem.ts`)** — Renders sweeping dust washes, canyon gusts, sun-dust motes, cliff light shifts, heat shimmer, and paper grain (`atmosphere`: `parallaxX: 26, parallaxY: 12`), driven by `DesertWindField` and `CinematicScrollController`.
6. **Foreground Promontory, Traveler & Flora (`ForegroundLedge.tsx`, `TravelerFigure.tsx`, `DesertVegetation.tsx`)** — Layer 5 (`foreground`: `parallaxX: 64, parallaxY: 26, scrollScaleDelta: 0.072`) anchors the foreground ledge (`x: 540, y: 820, w: 1460, h: 320`), wind-animated desert grasses/shrubs (`VegetationAnimator.ts`), and the articulated solitary traveler (`TravelerAnimator.ts`, responding to wind gusts and scroll acts).
7. **Solstice Developer Controls (`DebugControls.tsx`)** — Fixed bottom-right drawer toggled by keyboard `'D'` or trigger button, displaying live FPS (`data-testid="fps-readout"`), `revealStageLabel` (`data-testid="reveal-stage-label"`), `"Pause Ambient"` / `"Play Ambient"`, `"Reset"`, `"Replay Opening"`, `"Skip to Complete"`, `Scrub Creation` slider (`0–8.0s`), 8 system toggles (`Brushstroke Animation`, `Dust & Atmosphere`, `Traveler Animation`, `Vegetation Wind`, `Heat Shimmer`, `Pointer Interaction`, `Paper & Textures`, `Show FPS`), motion/wind/brush intensity sliders, and `Scroll Progress` override.

## Interactive Mechanics & Logic

- **8-Second Opening Creation Timeline (`PaintingRevealTimeline.ts`):** `OPENING_DURATION_SEC = 8.0`. `evaluatePaintingReveal` maps `[0, 1]` across four stages: `'paper'` (`Paper & First Pigment`, `0–0.1875`), `'brushwork'` (`Canyon Brushwork`, `0.1875–0.5`), `'details'` (`Fine Details & Traveler`, `0.5–0.75`), and `'alive'` (`Coming Alive` / `Living Painting`, `>= 0.75`), driving imperative `applyReveal` handles without React re-renders.
- **4-Act Cinematic Scroll (`CinematicScrollController.ts`):** `evaluateCinematicScroll` maps `scrollProgress` across `'establishing'` (`Establishing View`, `0–0.25`), `'entering'` (`Enter the Landscape`, `0.25–0.5`), `'passage'` (`Atmospheric Passage`, `0.5–0.75`), and `'settled'` (`Final Scenic State`, `0.75–1.0`), controlling `cameraZoom` (`1.0` to `1.1`, bounded `<= 1.11` inside bleed), `cameraPanX` (`0` to `-34`), `cameraPanY` (`0` to `-16`), `depthSeparation` (`0.32` to `1.18`), `hazeMultiplier` (`0.65–1.38`), `passageDustBoost`, `geologicalDetailReveal`, `cliffLightShift`, and `scrollGustBoost`.
- **Imperative Animation Loop & Dirty-Checked DOM (`SolsticeBackground.tsx`, `LivingBrushOverlay.tsx`):** A `50ms` interval steps `DesertWindField`, `TravelerAnimator`, `VegetationAnimator`, `DustWashSystem`, and `LivingBrushSystem` (skipping SVG DOM writes when `dashOffset|opacity|width` signatures match), while `requestAnimationFrame` applies bounded `computeLayerTransform` CSS transforms (`tx`, `ty`, `scale`) clamped to `maxOffsetX` / `maxOffsetY`.

## Motion & Fallbacks

- **Reduced Motion:** `SolsticeBackground` detects `(prefers-reduced-motion: reduce)` (`data-reduced-motion="true"`), zeroes parallax and scroll scale (`computeLayerTransform(..., reducedMotion=true)`), and pauses ambient drift (`data-ambient="paused"`) while presenting the complete static canyon composition immediately.
- **Responsive Clamping & Overscan:** `SCENE_BLEED_X = 140` and `SCENE_BLEED_Y = 90` with `1.07` overscan guarantee parallax and `1.10` zoom never expose blank edges on `1280×800` or `390×844`.

## Assets, Structure & Verification

- **File Tree (`src/app/(solstice)/`):** `layout.tsx`, `solstice/page.tsx`, `solstice/SolsticeApp.tsx`, `solstice/solstice.css`, `solstice/icon.svg`, `solstice/opengraph-image.tsx`, `solstice/assets.tsx`, `solstice/assets.generated.ts`, `solstice/components/{SolsticeBackground,DesertSky,DesertSun,DistantRidges,CanyonLayers,CliffWall,ForegroundLedge,LivingBrushOverlay,TravelerFigure,DesertVegetation,AtmosphereLayer,DebugControls}.tsx`, `solstice/hooks/{useAmbientMotion,useParallax,useScrollProgress}.ts`, `solstice/systems/{CinematicScrollController,DesertWindField,DustWashSystem,LivingBrushSystem,PaintingRevealTimeline,TravelerAnimator,VegetationAnimator}.ts`, and `solstice/utils/{brushTextures,desertPalette,sceneLayout}.ts`.
- **Unit Tests:** `src/app/(solstice)/solstice/utils/sceneLayout.test.ts` (scroll progression, strict parallax depth order from `sky` to `foreground`, bleed-bound clamping) and `systems/livingSystems.test.ts` (4-stage `PaintingRevealTimeline`, `DesertWindField` directional flow & pointer impulse, `TravelerAnimator`, `CinematicScrollController`, `LivingBrushSystem`, `DustWashSystem`, `VegetationAnimator`).
- **E2E Tests (`tests/e2e/solstice.spec.ts`):** Verifies page load at `/templates/solstice`, no horizontal overflow at `390×844`, and `reducedMotion: "reduce"` visibility. Run `npm run check` (`eslint`, `tsc --noEmit`, `vitest`).
