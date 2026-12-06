# Prompt: rebuild "MIZUNOWA" (an interactive Japanese garden with a WebGPU/WebGL 3D koi pond, living canvas fields, and seasonal paper-cut theater)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** interactive Japanese garden experience at `/mizunowa` inside `src/app/(mizunowa)/`, using **Three.js (`three/webgpu` + `three/tsl`)**, **Motion (`motion/react`)**, and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom three @types/three motion lucide-react`. Keep the entire unit self-contained inside `src/app/(mizunowa)/` with only public assets under `public/templates/mizunowa/` and zero external network dependencies beyond `next/font/google`.

**Central visual concept:** An editorial digital guide to an imagined Japanese garden ("MIZUNOWA / 水の輪") anchored by a real-time 3D WebGPU/WebGL koi pond hero (`PondStage`), transitioning across curved water-edge `<Shoreline />` dividers between deep pond green (`#112C2A`), warm archival paper (`#F4EFE2`), and deep moss (`#203D33`) through an interactive 2D koi-wake pond (`KoiGallery`), a scroll-scrubbed garden map (`GardenWalk`), a circular-wipe 4-season paper-cut theater (`Seasons`), single-open disclosures (`Questions`), and a magnetic ripple finale (`PlanYourWalk`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"MIZUNOWA — An imagined garden in motion"`, description `"Explore an imagined Japanese garden through a living koi pond, a sakura grove, and a quiet shrine courtyard."`, viewport `themeColor: "#112C2A"`, body `bg-[#0b0b0b] text-[#f4f0e8] antialiased`.
- **Canonical Palette (`mizunowa.css` & `DESIGN.md`):**
  - `--mnw-pond: #112C2A` (deep pond jade ground)
  - `--mnw-paper: #F4EFE2` (archival paper light ground)
  - `--mnw-moss: #203D33` (moss green ground)
  - `--mnw-vermilion: #9E3F32` (torii vermilion & primary CTA `.mnw-btn-primary`)
  - `--mnw-sakura: #C7A6A2` (blossom pink accent)
  - `--mnw-stone: #D6C7A9` (warm stepping-stone neutral)
  - `--mnw-leaf: #526E58` (woodland leaf green)
  - `--mnw-ink: #1E2320` (charcoal ink on paper)
  - `--mnw-porcelain: #FDFBF5` (porcelain highlight & button text)
  - `--mnw-gold: #CB9462` (gold accent & yamabuki koi)
- **Typography (`layout.tsx` & `mizunowa.css`):** Load `Newsreader` (`--font-mnw-serif`, `subsets: ["latin"]`), `Manrope` (`--font-mnw-sans`), and `IBM_Plex_Mono` (`--font-mnw-mono`, weights `["400", "500"]`) via `next/font/google`, mapped to `--mnw-font-serif`, `--mnw-font-sans`, and `--mnw-font-mono`. Base body `18px` / `28px` (`16px` / `25px` at `<= 640px`).
- **Motion & Layout Tokens (`mizunowa.css`):** `--mnw-ease-out: cubic-bezier(.22, 1, .36, 1)`, `--mnw-ease-tide: cubic-bezier(.45, 0, .2, 1)`, durations `--mnw-fast: 180ms`, `--mnw-base: 420ms`, `--mnw-slow: 800ms`, `--mnw-hero: 1100ms`, `--mnw-stagger: 70ms`; `--mnw-max-width: 1600px`, `--mnw-gutter: 24px` (`16px` mobile), `--mnw-margin: 48px` (`32px` at `<= 1024px`, `20px` at `<= 640px`), `--mnw-shore-h: clamp(48px, 6.6vw, 96px)`; keyframe animations `mnw-ping` and `mnw-ring`.

## Layout & Architecture

- **Root Shell (`MizunowaApp.tsx`):** Adds `mnw-js` to `<html>` on mount, renders skip link `"Skip to garden guide"` (`#main`), sticky `<Header />`, `<main id="main">` containing `<Hero />`, `<KoiGallery />`, `<GardenWalk />`, `<Seasons />`, `<Questions />`, `<PlanYourWalk />`, and `<Footer />`.
- **Section Ground Alternation & `<Shoreline />`:** Adjacent sections alternate dark/light grounds (`mnw-surface-dark` / `mnw-surface-light`) joined by `<Shoreline from=... to=... />` (a `1440×96` SVG with two lapping ripple paths and ground-fill curve using `--shore-from` / `--shore-to` CSS vars and optional `flip` / `overlap`).

## Sections

1. **Sticky Header & Accessible Drawer (`Header.tsx`, `BrandMark.tsx`, `pond/audio.ts`)** — Fixed/sticky bar (`is-scrolled` after `24px` scroll) with custom incomplete-concentric-ring `<BrandMark />`, `"MIZUNOWA"` + `"水の輪"` lockup, 3 `NAV_LINKS` (`PHILOSOPHY` -> `#koi`, `VIRTUAL TOUR` -> `#walk`, `ABOUT` -> `#seasons`), Web Audio `"SOUND OFF"` / `"SOUND ON"` toggle (`PondGardenAudio`), `"ENTER"` pill, no-JS fallback links (`.mnw-nojs-nav`), and focus-trapped mobile dialog drawer (`#mnw-mobile-menu`, `Escape` + `Tab` wrap, body scroll lock).
2. **3D Koi Pond Hero (`Hero.tsx`, `PondStage.tsx`, `pond/*`)** — Full-bleed hero (`#top`) displaying `public/templates/mizunowa/pond-poster.svg` (`1600×1200`) on first paint and mounting a `THREE.WebGPURenderer` canvas (`#243424` background, `#283A28` `FogExp2`, directional sun `0xffecc9`, hemisphere `0xd9e6d0`/`0x1e2e1d`, rim `0xffe7c7`). Exposes `data-pond-mode` (`poster | opt-in | loading | live | reduced | error`), `aria-live` announcements (`"Ripple added"`, `"Koi food dropped"`, `"3D pond walk view active"`, `"Returned to garden overview"`), foreground copy (`"The Interactive Japanese Garden"`, `"RECONNECT"` / `"WITH THE FLOW"`), `"EXPLORE THE GARDEN"` link, `"JOURNEY IN 3D"` / `"OVERVIEW CAMERA"` camera toggle, and `"SCROLL TO ENTER"` cue.
3. **Interactive Koi Wake Gallery (`KoiGallery.tsx`, `field/koiField.ts`)** — Chapter `01 / 錦鯉 / NISHIKIGOI` (`#koi`), entered via a scroll-scrubbed 4-ellipse `.mnw-seam` ripple (`--seam`). Hosts an interactive 2D `<canvas>` (`createKoiField`) with 12-joint articulated koi (`kohaku`, `yamabuki`, `shiro`, `sanke`), dashed/solid persistent wake trails, lily pads, click-to-feed pellets (`MAX_PELLETS = 5`), `"Feed the koi"` button, and 4 expandable `.mnw-koi-note` field-note buttons (single-open accordion via `aria-pressed`, showing `<KoiSilhouette />` SVG and wake `<LineSample />`).
4. **Scroll-Driven Garden Walk (`GardenWalk.tsx`)** — Chapter `02 / THE WALK` (`#walk`, paper ground `#F4EFE2`). Pairs a sticky `1200×900` SVG route map (`WalkMapArt` with pond contour, bank stones, sakura canopy `#C7A6A2`, stepping stones, vermilion torii, timber hall, dashed preview route, and `#9E3F32` `pathLength={1}` drawn route) with 3 `GARDEN_STOPS` (`01 Pond edge` / `池 Ike`, `02 Sakura grove` / `桜 Sakura`, `03 Shrine courtyard` / `参道 Sandō`). Scroll progress drives `useSpring` camera pan/zoom (`1 + 0.36 * sin(πq)^0.7`), walker dot, progress rail, stop reel counter, and `.is-reached` / `.is-active` markers (`data-live="true"` when active).
5. **Four Seasons Theater (`Seasons.tsx`, `SeasonScene.tsx`, `field/seasonParticles.ts`)** — Chapter `03 / 四季 / THE SEASONS` (`#seasons`, moss ground `#203D33`). Scroll-progressive word-highlight statement (`"The garden keeps its shape. The light keeps changing."`) above a pointer-parallax 4-layer SVG `<SeasonScene />` (`--d` depths `4, 10, 18, 34`) with season-specific palettes (`spring` `#0F2927`–`#3D5650` / `#F4E3D7` disc, `summer` `#0C2A25`–`#2C5C47` / `#F7F1DC` disc, `autumn` `#1B2B26`–`#6A5238` / `#EBB57D` disc, `winter` `#132D2D`–`#5B706A` / `#FDFBF5` disc + snow caps), circular `clipPath` wipe transitions (`circle(0% at 70% 86%)` to `112%`), procedural `createSeasonParticles` canvas (petals, fireflies, autumn leaves, snow), and an arrow-key-navigable `role="radiogroup"` (`"Choose a season"`) plus `.mnw-nojs-only` static `<dl>` fallback.
6. **Questions Accordion (`Questions.tsx`)** — Section `#questions` on paper ground presenting 6 `FAQ_ITEMS` using native `<details className="mnw-faq-item" name="mnw-faq">` disclosures so only one opens at a time.
7. **Magnetic Ripple Finale & Submerged Footer (`PlanYourWalk.tsx`, `Footer.tsx`, `field/rippleField.ts`)** — Section `#plan` on pond ground with a background `createRippleField` canvas (`rgb: "214, 199, 169"`, `origin: [0.5, 0.44]`, pointer hover ripples on the 3 `PLAN_STEPS`), spring-magnetic `"Explore the garden"` CTA, and `"Back to the pond"` link, followed by `<Footer />` with a half-submerged SVG `"MIZUNOWA"` wordmark whose fill rises to `.mnw-footer-mark-waterline` via `Reveal variant="water"`.

## Interactive Mechanics & Logic

- **3D Pond Simulation (`pond/model.ts`, `pond/placement.ts`, `pond/water.ts`, `pond/fish.ts`, `pond/garden.ts`, `pond/scene.ts`):**
  - Multi-harmonic asymmetrical natural pond boundary (`NATURAL_POND_RX = 2.92`, `NATURAL_POND_RZ = 4.32`, `pondContourScale`, `pondBedElevation`), plus `FISH_PATHS` (`a = 3.05, b = 2.0, speed = 0.18` and `a = 1.7, b = 1.0, speed = -0.24`), `fishPose`, `fishPolygonalExtents`, and `maxRippleRadius` keeping koi strictly inside `POND_RX = 4.2`, `POND_RZ = 3.0` with `>= 0.80` center separation.
  - `PlacementRegistry` spatial hash enforces rotated-ellipse clearance (`pointInRotatedEllipse`) across rocks, submerged river stones (`SUBMERGED_STONE_SPECS`), sakura roots (`SAKURA_CENTER`), shrine (`SHRINE_CENTER`), stepping stones (`shrinePathCenterX`), and stream trajectory (`computeCollisionFreeStreamTrajectory` from `WATERFALL_SOURCE_POINT` to `WATERFALL_IMPACT_POINT`).
  - `createPondScene` tries `WebGPURenderer({ forceWebGL: false })`, falls back to `forceWebGL: true`, detects software GL (`SwiftShader|llvmpipe`), handles `onDeviceLost`, supports `?pondError=1` failure simulation, pauses when offscreen (`setViewportActive`), and drives `MAX_SHADER_RIPPLES = 12` / `MAX_ACTIVE_RIPPLES = 4` (`RIPPLE_DURATION = 1.9`).
- **Procedural Garden Audio (`pond/audio.ts`):** `PondGardenAudio` synthesizes a 3-second looped stereo pink/brown noise stream (`AudioContext`, bandpass at `620 Hz` modulated by a `0.14 Hz` sine LFO) plus randomized bamboo-spout water trickle drops—strictly inert until user click.
- **2D Canvas Field Lifecycle (`field/mount.ts`):** `mountField` attaches `IntersectionObserver` (`rootMargin: "120px 0px"`) and `ResizeObserver` so `koiField`, `seasonParticles`, and `rippleField` pause off-screen and seed deterministically via `seededRandom`.

## Motion & Fallbacks

- **Reduced Motion & Device Capabilities (`useMotionPreference.ts`):** Detects `prefers-reduced-motion: reduce`, `pointer: coarse`, `max-width: 899px`, and `navigator.connection.saveData`. Reduced motion skips auto-starting 3D (`data-pond-mode="reduced"`, `"Still pond view"` status, clickable still SVG pond ripples via `pondEllipse` hit-test), disables scroll-driven `#walk` animation (`#walk` omits `data-live="true"`), and draws static koi/season/ripple frames.
- **Mobile & Error Fallbacks:** Supports interactive click-to-ripple on the static poster, `"Explore the 3D pond"` / `"Try 3D again"` controls, and no-JS visibility for nav links and all season notes.

## Assets, Structure & Verification

- **Files (`src/app/(mizunowa)/`):** `layout.tsx`, `mizunowa/page.tsx`, `mizunowa/MizunowaApp.tsx`, `mizunowa/mizunowa.css`, `mizunowa/data/garden.ts`, `mizunowa/components/{BrandMark,Footer,GardenWalk,Header,Hero,KoiGallery,PlanYourWalk,PondStage,Questions,Reveal,SeasonScene,Seasons,Shoreline,SplitWords}.tsx`, `mizunowa/hooks/{useInView,useMotionPreference}.ts`, `mizunowa/field/{koiField,mount,rippleField,seasonParticles}.ts`, `mizunowa/pond/{audio,fish,garden,materials,model,placement,scene,textures,water}.ts`, plus `public/templates/mizunowa/{garden-map.svg,hero-pond.webp,pond-poster.svg,preview-1600.webp}`.
- **Unit Tests:** `pond/model.test.ts` (4-koi separation `>= 0.80` over `100*PI` seconds, pond containment, `HERO_INTRO_DURATION`, `PondClock`, terrain) and `pond/placement.test.ts` (`pointInRotatedEllipse`, `PlacementRegistry` exclusions, stream trajectory).
- **E2E Tests (`tests/e2e/mizunowa.spec.ts`):** Verifies `/templates/mizunowa` load, zero horizontal overflow at `390×844` (including `#seasons`), `reducedMotion: "reduce"` section visibility and inactive `#walk` (`data-live`), single-open `.mnw-koi-note` toggling, keyboard `"Feed the koi"` announcement, `#walk` scroll stops & map marker click-back, `#seasons` radio click + `ArrowRight` navigation, and single-open `.mnw-faq-item` disclosures.
