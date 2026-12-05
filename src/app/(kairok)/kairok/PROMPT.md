# Prompt: rebuild "KAIRO K" (an interactive 6-beat optical flythrough, 9-blade iris lab, and mirrorless camera showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** cinematic mirrorless camera showcase for **KAIRO K-01** at `/kairok` inside `src/app/(kairok)/`, using **Lucide icons (`lucide-react`)**, HTML5 Canvas frame scrubbing (`120` WebP sequence frames + MP4 fallback), and pure deterministic scroll choreography (`lib/motion.ts`). Install `npm i next react react-dom lucide-react`. Keep the entire unit self-contained inside `src/app/(kairok)/` with media under `public/templates/kairok/` and zero network submissions.

**Central visual concept:** An optical journey alternating carbon-black (`#121315`) and warm porcelain (`#F2EFE9`) editorial chapters accented with anodized copper (`#e68f63`). The hero opens into a sticky `580vh` 6-beat pinned film sequence (`CinematicStory`) that scrubs from the studio camera cutout (`kairo-02-camera-cutout-alpha.png`) directly through the copper-ringed lens barrel (`LensTunnel`) out into a rain-wet evening city street (`CityFocusExplorer`), followed by a 9-blade iris lab (`OpticalLab`), exploded engineering inspector (`SensorDetail`), exposure curtain (`PhotoFieldNotes`), 3-finish chassis explorer (`CollectionExplorer`), and local waitlist dialog (`WaitlistDialog`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"KAIRO K-01 — Concept Mirrorless Camera"`, description `"See beyond the expected. An interactive cinematic product experience and optical exploration for the fictional KAIRO K-01 mirrorless camera concept."`, viewport `themeColor: "#121315"`, `<html lang="en" className="js-ready ... scroll-smooth">`, body `bg-[#121315] text-[#f2efe9] antialiased selection:bg-[#e68f63]/30 selection:text-[#f2efe9]`.
- **Palette (`styles/globals.css`, `DESIGN.md`, `lib/assets.ts`):**
  - `--black-carbon: #121315` (primary dark chapter & `.kairo-carbon-chapter`), `--graphite: #1d2024` (controls & tab containers), `#16181c` / `#0d0e10` / `#18191c` / `#0e0f11` (studio frames & footer bar).
  - `--porcelain: #f2efe9` (light `.kairo-porcelain-chapter` surface & primary button fill), `--stone: #d2cec7` (`.kairo-stone-chapter` & pill tracks), `--titanium: #7f858d`, `--body-muted: #a8aaa9`.
  - `--copper: #e68f63` (anodized copper ring accent, focus rings, active tabs), `--copper-soft: #b8785d` (editorial chapter tags on porcelain).
  - Three camera finishes (`CAMERA_FINISHES`): `carbon` (`#1f2226`), `silver` (`#9ea3a8`), `titanium` (`#6e6963`)—all paired with `#e68f63` copper lens ring.
- **Typography (`layout.tsx` & `styles/globals.css`):** Loads `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) via `next/font/google`, defining `--font-display: 'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, sans-serif` (`.font-display-kairo`), `--font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` (`.font-sans-kairo`), and `--font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace` (`.font-mono-kairo` with `tabular-nums`).
- **Story Track & Keyframes (`styles/cinematic-story.css`, `styles/product-sections.css`):** `.kairo-story-track` (`580vh` desktop, `480vh` `<= 1024px`, `410vh` `<= 640px`), `.kairo-story-sticky` (`100svh`, `min-height: 560px`), `.kairo-cover-stage` (`16:9` cover coordinate box keeping street hotspots locked), `@keyframes kairoLensGlint`, `.kairo-reticle-corner`, and `.kairo-pan-surface` (`520ms cubic-bezier(0.16, 1, 0.3, 1)`).

## Layout & Architecture

- **Root Shell (`KairokApp.tsx`):** Tracks `activeSection` via `IntersectionObserver` across `['experience', 'optics', 'engineering', 'gallery', 'collection']`, manages `manualReducedMotion` override alongside `useReducedMotion()`, holds `selectedFinish` (`'carbon' | 'silver' | 'titanium'`) and `waitlistOpen`, and renders `<SiteHeader />`, `<main>` (`<CinematicStory />`, `<OpticalLab />`, `<SensorDetail />`, `<PhotoFieldNotes />`, `<CollectionExplorer />`), `<SiteFooter />`, and `<WaitlistDialog />`.

## Sections

1. **Fixed Adaptive Header (`SiteHeader.tsx`)** — Fixed header transitioning past `36px` scroll (`bg-[#121315]/92 backdrop-blur-md`) with `"KAIRO"` wordmark, 5 nav links (`Experience`, `Optics`, `Engineering`, `Field Notes`, `K-01`), waitlist trigger, and Escape-dismissible mobile menu with body scroll lock.
2. **6-Beat Pinned Optical Flythrough (`CinematicStory.tsx`, `CameraHero.tsx`, `LensTunnel.tsx`, `CityFocusExplorer.tsx`)** — Section `#experience` scrubbing across `STORY_BEATS`: `01 / THE OBJECT` (`See beyond the expected.`), `02 / THE APPROACH` (`Look closer.`), `03 / THE APERTURE` (`Every detail changes the story.`, rotating reticle & copper glint), `04 / THROUGH THE FRAME` (`Make the ordinary impossible to overlook.`), `05 / FIELD NOTES` (`A world worth noticing.`), and `06 / THE HANDOFF` (`Form meets focus.`). Beat 5 unlocks `CityFocusExplorer` with 4 pinned street hotspots (`CITY_HOTSPOTS`: `FN-01 LIGHT`, `FN-02 MOTION`, `FN-03 DEPTH`, `FN-04 DETAIL`) and 3 `FOCUS_EMPHASIS_MODES` (`balanced`, `shopfront`, `distant`) shifting vignette origin and edge blur.
3. **01 / Optical Architecture Lab (`OpticalLab.tsx`)** — Section `#optics` on `#f2efe9` porcelain pairing `/templates/kairok/kairo-03-lens-macro.webp` with an animated 9-blade SVG iris (`#optics svg line`) controlled by 3 `APERTURE_PRESETS`: `Open` (`irisRadiusPercent: 78`, `bladeRotationDeg: 0`, `sampleBlurPx: 4.5`), `Balanced` (`52`, `18°`, `1.5px`), and `Narrow` (`28`, `36°`, `0px`).
4. **02 / Precision Engineering Studio (`SensorDetail.tsx`)** — Section `#engineering` on `#121315` carbon showcasing `/templates/kairok/kairo-06-exploded-camera.webp` (`kairo-pan-surface` zoom/pan) plus sensor detail toggle (`full` vs `core`) across 3 `ENGINEERING_CALLOUTS` (`01 OPTICAL ASSEMBLY`, `02 IMAGE SENSOR`, `03 BODY & CONTROL`).
5. **03 / Photographic Field Notes (`PhotoFieldNotes.tsx`)** — Section `#gallery` transitioning via vertical gradient from `#121315` through `#18191c` to `#f2efe9`, toggling `City / After dark` (`kairo-08-sample-photo.webp`) vs `Field notes` (`kairo-04-city-environment.webp`) with an interactive `exposureCurtain` slider (`54%` default).
6. **04 / The K-01 Collection (`CollectionExplorer.tsx`)** — Section `#collection` on `#f2efe9` panning across `/templates/kairok/kairo-07-camera-collection.webp` between `Focus Selected` and `Full Lineup` framing modes for `Carbon`, `Silver`, and `Titanium`, linked to `"Join the KAIRO list"` with pre-selected finish.
7. **Closing Invitation Footer & Waitlist Dialog (`SiteFooter.tsx`, `WaitlistDialog.tsx`)** — Footer (`#0e0f11` bar) offers `"Join the KAIRO list"`, `"Replay optical journey"`, and a manual Reduced Motion toggle; `WaitlistDialog` (`role="dialog"`, `Escape` close) validates email via `validateWaitlistInput`, stores local preview entry under `localStorage` key `kairo_k01_demo_waitlist`, and never sends network requests.

## Interactive Mechanics & Logic

- **Pure Scroll Story Math (`lib/motion.ts`):** `computeStoryState(rawProgress)` maps `[0.06..0.64]` via `smoothstep(segment(...))` to `sequenceFrame` (`1..120`) and `videoTimeSec` (`0..7.91`), while gating `heroOpacity`, `heroCutoutOpacity` (fading out the alpha cutout `kairo-02-camera-cutout-alpha.png`—never referencing raw green-matte `kairo-02-camera-cutout.png`), `apertureRotationDeg` (`-18°..24°`), `copperGlintOpacity`, `fieldNotesInteractive` (`0.63..0.89`), and `handoffProgress` (`0.86..1.0`).
- **3-Tier Frame Scrubber (`hooks/useFrameScrubber.ts` & `hooks/useScrollProgress.ts`):** Preloads `videoFirst` & `videoLast` (`Tier 1`), every 6th frame across `1..120` (`Tier 2`), and remaining frames in batches (`Tier 3`), falling back cleanly to `<video>` seeking (`kairo-09-lens-to-city-flythrough.mp4`) if sequence frames are unavailable.

## Motion & Fallbacks

- **Reduced Motion (`hooks/useReducedMotion.ts`, `CinematicStory.tsx`, `SiteFooter.tsx`):** System `(prefers-reduced-motion: reduce)` or the footer toggle switches `<CinematicStory />` into a non-pinned static editorial layout (`#reduced-motion-field-notes`) preserving full access to `CityFocusExplorer` hotspots and CTAs, while CSS collapses transitions/animations to `0.01ms`.

## Assets, Structure & Verification

- **Files (`src/app/(kairok)/`):** `layout.tsx`, `kairok/{page.tsx,KairokApp.tsx,kairok.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `kairok/styles/{globals.css,cinematic-story.css,product-sections.css}`, `kairok/lib/{assets.ts,motion.ts,motion.test.ts}`, `kairok/hooks/{useFrameScrubber,useReducedMotion,useScrollProgress}.ts`, `kairok/components/{CameraHero,CinematicStory,CityFocusExplorer,CollectionExplorer,LensTunnel,OpticalLab,PhotoFieldNotes,SensorDetail,SiteFooter,SiteHeader,WaitlistDialog}.tsx`, and media under `public/templates/kairok/` (`sequence/frame-001.webp`..`frame-120.webp`, `kairo-01`..`kairo-09`, icons).
- **Unit & E2E Tests:** `lib/motion.test.ts` verifies `clamp01`/`segment`/`smoothstep`, all 6 `computeStoryState` beats (`hero` through `handoff`), `/templates/kairok/` asset prefix invariants (blocking `kairo-02-camera-cutout.png`), and `validateWaitlistInput`; `tests/e2e/kairok.spec.ts` checks `/kairok` load with zero hydration errors, `#optics svg line` visibility after clicking `"Balanced"`, `390×844` overflow `<= 390`, and `reducedMotion: "reduce"` visibility.
