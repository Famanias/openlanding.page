# Prompt: rebuild "POSTMARK" (a tactile travel-memory journal & digital postcard composer)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** tactile travel-memory journal and postcard composer at `/postmark` inside `src/app/(postmark)/`, using **GSAP (`gsap` + `ScrollTrigger`)**, **Motion (`motion/react`)**, and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom gsap motion lucide-react`. Keep all routes, styles, logic, and components self-contained inside `src/app/(postmark)/` with WebP imagery in `public/templates/postmark/postmark/` and zero external persistence.

**Central visual concept:** A warm correspondence-desk editorial experience for **POSTMARK** (`"Collect Places. Keep Stories."`) rendered on archival linen `#F7F1E8`, ivory `#FFF9EF`, and parchment `#E8DDCA` surfaces with espresso `#5A3528` hairlines, charcoal `#25292C` ink, and coral-vermilion `#D85743` / `#AD4837` postal stamps. Opens with a 3D perspective `EnvelopeEntry` flap sequence that peels away into `HeroDesk`, followed by a torn-paper `KeepsakeManifesto`, a desktop-pinned 3-stage `PostcardBuilderStory` (`Choose` → `Write` → `Stamp`) with live `PostcardPreviewDialog`, an illustrated `MemoryMap` with curved Bezier flight arcs, a pointer-draggable `StampDesk` with ink cancellation rings, a 4-card flippable `TravelFilmstrip`, and `FinalLetterFooter` with perforated paper edge and locally validated postal preview form.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"POSTMARK — Collect Places. Keep Stories."`, description `"A tactile travel-memory journal for saving photos, locations, handwritten memories, and creating collectible digital postcards."`, viewport `themeColor: "#F7F1E8"`, `<noscript>` hiding `[data-envelope-overlay]`, `body` `antialiased` overridden by `postmark.css` (`background-color: var(--pm-paper); color: var(--pm-ink)`).
- **Palette (`postmark.css` & `sampleMemories.ts`):**
  - Paper & surface ramp: `--pm-paper: #F7F1E8`, `--pm-hero-paper: #F8F3EA`, `--pm-ivory: #FFF9EF`, `--pm-parchment: #E8DDCA`, `--pm-tan: #D8BD96`, `.pm-grid-scrap` `#FAF4E8`, `#EFE3CC`, `#EFE4D1`, `#F4EAD8`, `#F4EBDD`, `#FBF1E6`, `#FFF8EC`, `#DFC59E`
  - Ink & espresso tones: `--pm-ink: #25292C`, `--pm-ink-muted: #52565A`, `--pm-brown: #5A3528`, `#3B2318` closing serif headline
  - Postal & stamp accents: `--pm-red: #D85743`, `--pm-red-deep: #AD4837`, `--pm-peach: #F2C7A3`, `--pm-sky: #8FC3E6`, `--pm-butter: #F4E07A`, `--pm-teal: #77978B`, `#4F7893` Par Avion airmail stripe, `#E6EEF0` map sea tint
- **Typography (`layout.tsx` & `postmark.css`):** Load `Fraunces` (`--font-fraunces`, `.font-editorial` with `"SOFT" 30, "WONK" 0`), `DM_Sans` (`--font-dm-sans`, `.font-ui`), and `Caveat` (`--font-caveat`, `.font-hand`) via `next/font/google`.
- **Tactile Utilities (`postmark.css`):** `.pm-paper-grain` (inline SVG `fractalNoise`), `.pm-ruled-paper` (`32px` lines), `.pm-grid-scrap` (`18px` grid), `.pm-airmail-band` (`-45deg` `#D85743`/`#FFF9EF`/`#4F7893`), `.pm-washi-stripe`, `.pm-washi-sage`, `.pm-photo-print`, `.pm-postcard-sheet`, `.pm-flip-scene`/`.pm-flip-inner.is-flipped`, and `@keyframes pm-stamp-ripple`.

## Layout & Architecture

- **Root Shell (`PostmarkApp.tsx`):** Coordinates `introReady` and `introFinished` between `EnvelopeEntry`, `PostmarkHeader`, and `HeroDesk`. Checks `shouldSkipEntryIntro()` (`prefers-reduced-motion: reduce`, `?autostart=1`, or `?skipIntro=1`) on mount to bypass the envelope overlay immediately, calls `ensureGsapRegistered()`, and invokes `ScrollTrigger.refresh()` after intro completion.

## Sections

1. **Opening Envelope Sequence & Header (`EnvelopeEntry.tsx`, `PostmarkHeader.tsx`)** — 3D perspective `EnvelopeEntry` stamps a `PostalCancellationSeal`, draws SVG cancellation arcs, rotates `.pm-envelope-flap-hinge` (`rotateX: 168`), hands off to `HeroDesk`, and peels upward (`Escape`-dismissible). `PostmarkHeader` locks `POSTMARK` + seal, 4 desktop links (`Features`, `Destinations`, `Journal`, `Download`), `"Start Your Journal"` `PaperButton`, and accessible mobile drawer.
2. **Correspondence Hero Desk (`HeroDesk.tsx`)** — Section `#top` pairing `"TRAVEL MEMORIES, BEAUTIFULLY KEPT"` eyebrow, two-line `"COLLECT PLACES. / KEEP STORIES."` `Fraunces` lockup, `"Start Your Journal"` / `"See How It Works"` CTAs, and an animated bottom SVG travel route + glider over `02-hero-postmark-clean.webp` masked via `.pm-hero-art-blend` with pointer-reactive `PAR AVION` cancellation mark.
3. **The Keepsake Manifesto (`KeepsakeManifesto.tsx`)** — Section `#manifesto` topped with a torn-paper SVG edge, scroll-scrubbed clip-path wipes (`"THE TRIP ENDS. / THE STORY DOESN’T."`), hand-drawn `#D85743` underline beneath `"moments between destinations"`, continuous SVG route + paper airplane, and 3 tilted `MANIFESTO_NOTES` cards (`01 · THE PLACE`, `02 · THE FEELING`, `03 · THE LITTLE DETAIL`).
4. **Interactive Postcard Builder (`PostcardBuilderStory.tsx`, `PostcardPreviewDialog.tsx`)** — Section `#features` pinning on desktop (`min-width: 901px`, `end: '+=255%'`) across 3 stages (`STEP 01 Choose`, `STEP 02 Write`, `STEP 03 Stamp`) with clickable stage tabs (`1/3`, `2/3`, `3/3`). Lets visitors switch 3 `DESTINATION_LIST` cities (`Lisbon` `PM-LIS-014`, `Kyoto` `PM-KYO-089`, `Copenhagen` `PM-CPH-042`), 3 `PHOTO_STYLES` (`Harbor Overlook`, `Quiet Timber Street`, `Corner Café Terrace`), 3 `STAMP_DEFINITIONS` (`Atlantic Harbor` `24c`, `Cedar & Ridge` `38c`, `Northern Crossing` `50c`), edit a `180`-character `Caveat` handwritten note (`getRemainingNoteChars`), copy/reset, or open `PostcardPreviewDialog`.
5. **Illustrated Memory Atlas (`MemoryMap.tsx`)** — Section `#destinations` (`"03 · Illustrated Memory Atlas · Illustrative Demo Map"`, `"A line on a map. / A thousand stories around it."`) displaying a 2D tiltable SVG map linking `Lisbon`, `Copenhagen`, and `Kyoto` via `computeCurvedRouteGeometry` flight arcs + animated paper plane and synchronized story excerpt card.
6. **Tactile Stamp Desk Workshop (`StampDesk.tsx`, `SVGStamp.tsx`)** — Section `#stamp-desk` (`"04 · The Stamp Desk · Tactile SVG Workshop"`, `"GIVE EVERY MEMORY ITS MARK."`) where 3 `DESK_STAMPS` (`LISBOA · 14 OCT`, `KYOTO · 03 NOV`, `KØBENHAVN · 22 JUN`) can be dragged via pointer events (`isPointInPostageZone` with `32px` magnet margin) or stamped via button onto the postcard corner with `.pm-stamp-ripple-ring` cancellation feedback and `"Reset Desk"`.
7. **Archival Travel Filmstrip (`TravelFilmstrip.tsx`)** — Section `#journal` (`"05 · Archival Travel Filmstrip · A Collection of Somewhere"`, `"Every postcard is a way back."`) scrolling horizontally under a desktop pin (`min-width: 960px`) across 4 `FILMSTRIP_VIGNETTES` (`01 / THE HARBOR`, `02 / THE QUIET STREET`, `03 / THE LONG WAY HOME`, `04 / A PLACE TO RETURN TO`) with 3D `is-flipped` front/back card rotation and `01`–`04` + Prev/Next controls.
8. **Final Letter CTA, Perforated Trail & Footer (`FinalLetterFooter.tsx`)** — Section `#download` featuring fanned `memoryMap` + `postcardBuilder` prints over an airmail envelope (`TICKET · 8F77199`), `"Your memories belong in a beautiful place."`, illustrative store/guide/story/privacy disclosures, perforated torn-paper SVG transition, locally validated `validateDemoEmail` postal preview form, and `"Back to top"` button.

## Interactive Mechanics & Logic

- **Pure Postmark Engine (`lib/postmark/logic.ts`, `sampleMemories.ts`):**
  - `getBuilderStageFromProgress` maps scroll progress `[0..1]` onto 3 dwell plateaus (`0.00–0.30` Stage `0` / `1/3`, `0.33–0.64` Stage `1` / `2/3`, `0.67–1.00` Stage `2` / `3/3`) with `stageWeights`; `getProgressForBuilderStage` resolves manual stage clicks to `[0.14, 0.48, 0.84]`.
  - `sanitizePostcardNote` normalizes `\r\n` and clamps to `POSTCARD_NOTE_MAX_LENGTH` (`180`), paired with `getRemainingNoteChars`.
  - `selectBuilderDestination` updates default photo/stamp while optionally preserving custom notes (`preserveCustomNote`).
  - `isPointInPostageZone` performs hit-testing with configurable `magnetMarginPx` (`28` default / `32` in `StampDesk`); `computeCurvedRouteGeometry` generates quadratic Bezier paths, `(x, y)` plane positions, and tangent rotation angles; `validateDemoEmail` validates and lowercases demo email input.

## Motion & Fallbacks

- **GSAP + Motion (`lib/postmark/motion.ts`, `postmark.css`):** `ensureGsapRegistered` configures `ScrollTrigger.config({ ignoreMobileResize: true })`. Scroll-triggered `clipPath` paper slices, SVG `strokeDashoffset` pen draws, 3D card flips, and pinned horizontal/vertical sequences clean up via `gsap.context()` / `ScrollTrigger` teardown.
- **Reduced Motion & Mobile Fallbacks:** `usePrefersReducedMotion()` and `@media (prefers-reduced-motion: reduce)` skip `EnvelopeEntry`, unpin `PostcardBuilderStory` (`< 901px` or reduced motion) and `TravelFilmstrip` (`< 960px` or reduced motion into snap-scroll), collapse CSS transitions/animations, and place SVG routes directly at their end coordinates.

## Assets, Structure & Verification

- **Files (`src/app/(postmark)/`):** `layout.tsx`, `postmark/{page.tsx,PostmarkApp.tsx,postmark.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `postmark/components/postmark/{EnvelopeEntry,FinalLetterFooter,HeroDesk,KeepsakeManifesto,MemoryMap,MotionText,PaperButton,PostcardBuilderStory,PostcardPreviewDialog,PostmarkHeader,SVGStamp,StampDesk,TravelFilmstrip}.tsx`, `postmark/lib/postmark/{assets,logic,logic.test,motion,sampleMemories}.ts`, plus WebP assets under `/templates/postmark/postmark/` (`02-hero-postmark-clean.webp`, `03-feature-postcard-builder.webp`, `04-feature-memory-map.webp`, `05a-ephemera-collage.webp`, `05b-ephemera-stamp-sheet.webp`).
- **Unit & E2E Tests:** `src/app/(postmark)/postmark/lib/postmark/logic.test.ts` tests `getBuilderStageFromProgress`, `getProgressForBuilderStage`, `sanitizePostcardNote`, `getRemainingNoteChars`, `selectBuilderDestination`, `isPointInPostageZone`, `computeCurvedRouteGeometry`, and `validateDemoEmail`; `tests/e2e/postmark.spec.ts` checks `/templates/postmark` load, `390x844` mobile `scrollWidth <= 390`, `reducedMotion: "reduce"`, and interactive builder stage clicks with zero page/console errors.
