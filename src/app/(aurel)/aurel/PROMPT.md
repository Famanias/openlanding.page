# Prompt: rebuild "AUREL" (an independent luxury horology showcase for Collection 01 — The Origin)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** luxury horology landing page at `/aurel` inside `src/app/(aurel)/`, using **GSAP (`gsap` + `gsap/ScrollTrigger`)** and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom gsap lucide-react`. Keep the entire unit self-contained inside `src/app/(aurel)/` with imagery stored in `public/templates/aurel/` and zero network submissions.

**Central visual concept:** An architectural Swiss-atelier editorial showcase for **AUREL Collection 01 — The Origin (Calibre AU-01)** set against deep obsidian (`#0A0B0D`) and soft graphite (`#111317`) stages, threaded together by bespoke SVG calibration rings (`CalibrationField`), a pointer-tilting hero watch stage (`WatchStage`), an interactive 4-station exploded-movement inspector (`AnatomySection`), a swipeable 3-study material gallery (`GallerySection`), and a locally validated Private Viewing inquiry modal (`PrivateViewing`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"AUREL — Independent Luxury Horology"`, description `"An exploration of precision, permanence, and the art of making time. Discover AUREL Collection 01 — The Origin."`, viewport `themeColor: "#0A0B0D"`, `<html lang="en" className="dark ... scroll-smooth">`, `body` `bg-[#0A0B0D] text-[#F0ECE5] antialiased selection:bg-[#9DB8C9]/25 selection:text-[#F0ECE5] overflow-x-hidden`.
- **Palette (`aurel.css` & `DESIGN.md`):**
  - `--bg: #0A0B0D` (primary obsidian stage)
  - `--bg-soft: #111317` (secondary graphite section & modal surface)
  - `--metal-dark: #23272B` (active anatomy tab fill)
  - `--ivory: #F0ECE5` (primary editorial ink)
  - `--silver: #C7CDD2` (body & secondary text)
  - `--muted: #89919A` (metadata labels & micro-captions)
  - `--ice: #9DB8C9` (steel-blue accent, focus rings, active callouts)
  - `--rule: #374047` (1px hairline borders & SVG calibration strokes)
  - `--button-light: #F1EEE9` (primary pill CTA fill with `#0A0B0D` ink)
- **Typography (`layout.tsx` & `aurel.css`):** Load `Cormorant_Garamond` (`--font-cormorant-garamond`) and `Manrope` (`--font-manrope`) via `next/font/google`, mapped to `--font-display`, `--font-sans` (`.font-sans-ui`), and `--font-mono: 'IBM Plex Mono', monospace` (`.font-mono-tech` with `tabular-nums`).
- **Layout & Motion Tokens (`aurel.css`):** `--gutter: clamp(20px, 4.6vw, 84px)`, `--max-content: 1600px` (`.aurel-container`), radial vignette `.hero-radial-stage`, `@keyframes aurelWatchFloat` (`7.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite`, `0px` to `-6px`), and `@keyframes aurelSlowRing` (`240s linear infinite`).

## Layout & Architecture

- **Root Shell (`AurelApp.tsx`):** Wraps `<Header />`, `<main className="flex-1">` (containing `<Hero />`, `<CollectionIntroduction />`, `<AnatomySection />`, `<GallerySection />`, `<AtelierSection />`, `<ManifestoSection />`, `<PrivateViewing />`), and `<Footer />` inside `<MotionProvider>`. Lifts `isPrivateViewingOpen` state so both `<Header />` drawer CTA and `<PrivateViewing />` open the shared inquiry modal.

## Sections

1. **Fixed Header & Chapter Drawer (`Header.tsx`)** — Fixed `72px` (`82px` `md`) header transitioning from transparent to `bg-[#0A0B0D]/85 backdrop-blur-md` past `24px` scroll. Displays `"AUREL"` wordmark (`#top`), 4 desktop `NAV_ITEMS` (`COLLECTIONS` -> `#collections`, `SAVOIR-FAIRE` -> `#savoir-faire`, `MANIFESTO` -> `#manifesto`, `ATELIER` -> `#atelier`), and a `"MENU"` button opening `#aurel-index-drawer` (`role="dialog"`, `Escape` closes & restores focus) listing numbered chapters `01`–`06`, specification summary, and `"REQUEST A PRIVATE VIEWING"` CTA.
2. **Calibration Hero (`Hero.tsx`, `WatchStage.tsx`, `CalibrationField.tsx`)** — `min-h-[100svh]` `.hero-radial-stage` backed by `CalibrationField variant="hero"` (`1440×960` SVG with `r=650`/`532`/`398` rings, 180 radial ticks, and horizontal/vertical graduations). Top headline (`HERO_METADATA`: `"INDEPENDENT HOROLOGY / COLLECTION 01"`, `"TIME, REIMAGINED."`, `"An exploration of precision, permanence, and the art of making time."`), center `<WatchStage />` (`/templates/aurel/aurel-hero-watch.png` `1140×1046` with `perspective: 1200px` pointer tilt capped at `rx: ±2.4deg`, `ry: ±2.6deg` + `.animate-watch-float`), and lower hairline-intersecting `"EXPLORE THE COLLECTION"` pill flanked by `"CALIBRE AU-01 / 42MM BRUSHED TITANIUM / 50-HOUR RESERVE"` and `"LIMITED EDITION / COLLECTION 01 / NO. 01–50"`.
3. **Collection Introduction (`CollectionIntroduction.tsx`)** — Section `#collections` (`01 / THE COLLECTION`) on `#0A0B0D` with `CalibrationField variant="origin"`. Asymmetric `lg:grid-cols-12`: left 5 columns render `"THE ORIGIN."`, `"EXPLORE THE DETAILS"` anchor (`#anatomy`), and 2-column `ORIGIN_SPECS` `<dl>` (`CALIBRE`, `CASE MATERIAL`, `DIMENSIONS`, `POWER RESERVE`, `STRAP`, `EDITION CONCEPT`); right 7 columns show `/templates/aurel/aurel-still-life.webp` (`aspect-[16/10]`, `FIG. 00 / SCULPTURAL STILL LIFE · REF. AU-01`) revealed by a scroll-scrubbed `circle(42%)` to `circle(75%)` `clipPath`.
4. **Exploded Calibre Anatomy (`AnatomySection.tsx`)** — Section `#anatomy` (`02 / INSIDE THE CALIBRE`, `"PRECISION, EXPOSED."`) on `#111317`. Left 8 columns present `/templates/aurel/aurel-movement-exploded.webp` (`16:9`) overlaid with an SVG metrology reticle (`1000×562.5`), elbowed `<polyline>` connectors, and 4 interactive numbered pins (`ANATOMY_HOTSPOTS`: `01 / THE ESCAPEMENT`, `02 / THE BALANCE`, `03 / THE GEAR TRAIN`, `04 / THE BRIDGES`). Right 4 columns provide an accessible `role="tablist"` (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` cycling via `getAdjacentHotspotId`) and `role="tabpanel"` displaying `frequencyOrMetric`, `description`, and `specNote`.
5. **Material & Study Gallery (`GallerySection.tsx`)** — Section `#gallery` (`OBJECT / MATERIAL / MOVEMENT`, `"STUDIES IN MATTER."`) on `#0A0B0D`. Three tabs (`GALLERY_SLIDES`: `01 / DIAL`, `02 / CASE`, `03 / MOVEMENT`) sync with an `aspect-[4/3]` cross-fading stage (`/templates/aurel/aurel-dial-macro.webp`, `aurel-case-side.webp`, `aurel-caseback.webp`), corner progress readout (`formatGalleryProgress`), segmented progress bar, prev/next buttons (`getAdjacentGalleryIndex`), keyboard arrows, touch-swipe (`> 42px` delta), and a 4-column typographic specification rail.
6. **Full-Bleed Atelier (`AtelierSection.tsx`)** — Section `#savoir-faire` (plus `#atelier` offset anchor) featuring `/templates/aurel/aurel-atelier.webp` with GSAP scroll parallax (`yPercent: -3.5` to `3.5`, `scale: 1.06`), directional `#0A0B0D/95` scrim, `"MADE WITH INTENTION."`, and `"OUR PHILOSOPHY"` CTA (`#manifesto`).
7. **Manifesto Statement (`ManifestoSection.tsx`)** — Section `#manifesto` (`04 / THE MANIFESTO`) with an off-center vertical rule (`left-[22%] lg:left-[28%]`), rotating `CalibrationField variant="manifesto"` (`-14deg` to `14deg`), staggered word reveal for `MANIFESTO_WORDS` (`NOT MORE TIME. BETTER TIME.` with italic `#9DB8C9` `"BETTER"`), and `"HOROLOGICAL CONCEPT 01 · MEASURED PERMANENCE"`.
8. **Private Viewing & Inquiry Modal (`PrivateViewing.tsx`)** — Section `#private-viewing` (`05 / PRIVATE ENQUIRIES`, `"SOME THINGS DESERVE TIME."`) framed by `CalibrationField variant="cta"`, watch close-up, `"REQUEST A PRIVATE VIEWING"` modal trigger, and `"RETURN TO THE ORIGIN"`. The modal (`role="dialog"`) validates `name` (`>= 2` chars), `email` (regex), and `message` (`>= 10` chars) via `validatePrivateViewingInquiry` locally with zero network transmission, rendering a `"LOCAL DEMO VALIDATION COMPLETE"` summary with `"EDIT DEMO INPUTS"` reset.
9. **Editorial Footer (`Footer.tsx`)** — Large `"AUREL"` wordmark, `"BACK TO TOP"` button, anchor nav (`NAV_ITEMS`, `#anatomy`, `#gallery`, `#private-viewing`), and fictional horology concept disclosure.

## Interactive Mechanics & Logic

- **Pure Domain Module (`data/collection.ts`):** Centralizes `NAV_ITEMS`, `HERO_METADATA`, `ORIGIN_SPECS`, `ANATOMY_HOTSPOTS`, `GALLERY_SLIDES`, `getHotspotById`, `getAdjacentHotspotId`, `getAdjacentGalleryIndex`, `formatGalleryProgress`, and `validatePrivateViewingInquiry`.
- **GSAP Scroll Choreography (`MotionProvider.tsx`, `Hero.tsx`, `CollectionIntroduction.tsx`, `AtelierSection.tsx`, `ManifestoSection.tsx`):** `MotionProvider` refreshes `ScrollTrigger` on `load` and after `450ms`; each section scopes animations inside `gsap.context(..., sectionRef)` and reverts cleanly on unmount.

## Motion & Fallbacks

- **Reduced Motion (`hooks/useReducedMotion.ts` & `aurel.css`):** Subscribes to `(prefers-reduced-motion: reduce)` and provides `reducedMotion` via `MotionProvider`. Disables GSAP timelines/ScrollTriggers, `WatchStage` 3D tilt, `GallerySection` slide offsets, and CSS `.animate-watch-float` / `.animate-ring-crawl`.
- **Image Fallbacks:** Every `<img>` (`WatchStage`, `CollectionIntroduction`, `AnatomySection`, `GallerySection`, `AtelierSection`, `PrivateViewing`) tracks `onError` state and renders a bordered typographic plate fallback.

## Assets, Structure & Verification

- **Files (`src/app/(aurel)/`):** `layout.tsx`, `aurel/{page.tsx,AurelApp.tsx,aurel.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `aurel/data/{collection.ts,collection.test.ts}`, `aurel/hooks/useReducedMotion.ts`, `aurel/components/{AnatomySection,AtelierSection,CalibrationField,CollectionIntroduction,Footer,GallerySection,Header,Hero,ManifestoSection,MotionProvider,PrivateViewing,WatchStage}.tsx`, and images under `public/templates/aurel/` (`aurel-hero-watch.png`, `aurel-still-life.webp`, `aurel-movement-exploded.webp`, `aurel-dial-macro.webp`, `aurel-case-side.webp`, `aurel-caseback.webp`, `aurel-atelier.webp`, `preview-1600.webp`).
- **Unit & E2E Tests:** `src/app/(aurel)/aurel/data/collection.test.ts` covers the 4 hotspots, cyclic hotspot/gallery indexing, `formatGalleryProgress`, and `validatePrivateViewingInquiry` edge cases; `tests/e2e/aurel.spec.ts` checks `/aurel` load, `390×844` overflow `<= 390`, and `reducedMotion: "reduce"` visibility.
