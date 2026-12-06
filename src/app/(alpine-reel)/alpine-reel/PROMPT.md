# Prompt: rebuild "Alpine Reel" (horizontal eight-thousander reel with fast-forward intro, parallax & door-tilt dossier)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** horizontal film-reel landing page for **Alpine Reel** (`"Alpine Reel"`, `"Fourteen peaks. One moving frame."`) at `/alpine-reel` inside `src/app/(alpine-reel)/`, using **zero third-party runtime animation or icon libraries**—the 5-copy continuous loop track, `power3.out` fast-forward sweep, SVG motion blur, vertical scanlines, 1.2× image parallax, 104px magnetic cursor, and 3D door-tilt peak dossier run on native TypeScript math (`mechanic/deck.ts`, `motion/math.ts`), `requestAnimationFrame`, and CSS variables. Install `npm i next react react-dom`. Keep the unit self-contained inside `src/app/(alpine-reel)/` with local 16:9 WebP/AVIF stills in `public/templates/alpine-reel/` and zero external network dependencies.

**Central visual concept:** The fourteen 8,000-metre summits are rendered as a continuous lateral cinema reel. On load (when motion is allowed), the track starts on `K2` in the middle loop copy, sweeps 13 slides across one full loop via a `3000ms` `power3.out` fast-forward driven by horizontal SVG blur (`#arl-motion-blur`) and vertical scanlines (`.arl-scanlines`), folds seamlessly back to the middle copy's `Mount Everest`, and reveals the frame copy as it settles. Clicking `"Explore ↗"` swings the active frame open `rotateY(15deg)` on its left hinge (`0% 50%`) while a scroll-isolated field dossier slides in from the right.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"Alpine Reel — Fourteen peaks. One moving frame."`, description `"A cinematic horizontal reel through the fourteen eight-thousanders."`, icon `"/templates/alpine-reel/icon.svg"`, `html` `lang="en"`, `body` `.arl-body`.
- **Palette (`alpine-reel.css` `:root` — strict 4-color palette + `color-mix` derivatives):**
  - `--arl-abyss: #040B16` (full-bleed ground, dark vignette gradients, backdrop, and dossier shadow base)
  - `--arl-navy: #08162A` (slide inner frame surface, image `mix-blend-mode: color` tint at `62%`, dossier gradient top, and Explore button fill)
  - `--arl-ice: #6EA8D2` (second line of split `<h2>` peak titles, cursor edge chevrons, active star `✦` markers, Explorer arrow, and live readout numbers/elevation)
  - `--arl-snow: #FFFFFF` (primary display/body ink, active pip, and hairline borders via `--arl-ink-soft` `78%`, `--arl-ink-muted` `56%`, `--arl-ink-faint` `24%`, `--arl-line` `15%`)
- **Typography (`layout.tsx` & `alpine-reel.css`):** Load `Playfair_Display` (`weight: ["400", "500", "600", "700"]`, `--font-playfair` → `--font-arl-display`), `Geist` (`--font-geist-sans` → `--font-arl-body`), and `Geist_Mono` (`--font-geist-mono` → `--font-arl-mono`, `--font-outlier`) via `next/font/google` with `display: "swap"`. Display headlines scale `clamp(3.25rem, 9.2dvh, 9rem)` on desktop (`clamp(2rem, 6.4dvh, 3.7rem)` below `800px`).
- **Layout & Motion Tokens (`alpine-reel.css`):** `--arl-pad-y: 7.5dvh` (`2dvh` below `800px`), `--arl-ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--arl-ease-door: cubic-bezier(0.22, 1, 0.36, 1)`, `--arl-ease-settle: cubic-bezier(0.65, 0, 0.35, 1)`, `--arl-dur-fast: 180ms`, `--arl-dur-base: 420ms`, `--arl-dur-door: 700ms`, `--arl-dur-reveal: 900ms`, `--arl-scan-opacity: 0`, `--arl-initial-transform: translate3d(calc(10vw - 29 * 85vw), 0, 0)` (shifting to `calc(7vw - 29 * 90vw)` below `800px`).

## Layout & Architecture

- **Cinema Stage (`sections/CinemaReel.tsx`):** Full-viewport `100dvh` `<main className="arl-reel">` with `overflow: clip`, `touch-action: none`, hidden `<h1>`, inline `<svg className="arl-defs">` hosting `#arl-motion-blur` (`feGaussianBlur`), `.arl-scanlines` overlay, `.arl-header` (`Logo` + `"14 peaks / 8,000m+"` + `"Drag or scroll to move"`), `.arl-stage` wrapping `.arl-track`, edge vignette masks (`.arl-mask--left/--right`), custom `104px` `.arl-cursor`, 14-pip `.arl-indicator`, bottom-right `.arl-readout`, and `<DetailsPanel />` (`aside.arl-details` + `.arl-backdrop`).
- **5-Copy Continuous Loop:** Renders `LOOP_COPIES = 5` copies (`copy = 0..4`) of the `14` `PEAKS` (`70` slide slots total). Only `copy === 2`, `copy === 1` (`index >= 11`), and `copy === 3` (`index < 3`) mount full image + `PeakContent` (`EDGE_SLIDES = 3`); non-middle copies carry `aria-hidden="true"` and `inert`. Desktop slides measure `80vw` wide with `5vw` margin (`PITCH_VW = 85`, `10vw` left pad); below `800px`, slides switch to `86vw` with `4vw` margin (`90vw` pitch, `7vw` left pad) and hide `.arl-cursor`, `.arl-badge`, `.arl-slide__awards`, and `.arl-readout`.

## Sections

1. **Floating Cinema Header & Edge Masks (`CinemaReel.tsx`)** — Top overlay bar (`padding: 3.2dvh 5dvh`) with the SVG mountain-ring `Mark` + italic/roman `Alpine Reel` lockup and right-hand `"14 peaks / 8,000m+"` / `"Drag or scroll to move"` status, flanked by `10vw` `.arl-mask--left` / `.arl-mask--right` abyss fade zones and a `104px` circular `.arl-cursor` that reads `"Scroll"` in the center and switches to ice-blue `‹` / `›` chevrons inside the outer `10%` edge zones.
2. **Continuous 14-Peak Horizontal Reel (`SlideFrame`, `PeakContent`, `slides/data.ts`)** — Renders all 14 eight-thousanders (`Mount Everest`, `K2`, `Kangchenjunga`, `Lhotse`, `Makalu`, `Cho Oyu`, `Dhaulagiri I`, `Manaslu`, `Nanga Parbat`, `Annapurna I`, `Gasherbrum I`, `Broad Peak`, `Gasherbrum II`, `Shishapangma`) inside `120vw` grayscale/navy-tinted parallax image frames (`.arl-slide__image` shifted `-20vw`, `scale(1.03)`). Each frame displays topline (`year`, split `eyebrow`, `8,000 metres` pill), `titleLines` two-line `<h2>`, `First ascent` + `Elevation` row, 3 `AwardRow` items with 5-star `✦` ratings, and the `"Explore ↗"` trigger.
3. **14-Pip Contact-Sheet Indicator & Live Readout (`Indicator`, `.arl-readout`)** — Bottom-center `01`–`14` contact-sheet bar of clickable circular pips (`Go to {peak.name}`, `aria-pressed`) that swells the active pip (`scale(1)` snow) and fades out while the dossier is open (`data-hidden="true"`), paired with the bottom-right `aria-live="polite"` `.arl-readout` showing active index, peak name, and elevation.
4. **Door-Tilt Peak Dossier (`DetailsPanel`)** — Clicking `"Explore ↗"` sets `data-open="true"` on the active `copy === 2` slide (hinging `.arl-slide__inner` `rotateY(15deg)` under `perspective: 2000px`), sets `document.body.dataset.arlModal = "open"`, blurs the backdrop (`.arl-backdrop`), hides the custom cursor, and slides in `<aside className="arl-details">` (`width: min(640px, 52%)`, `80vw` on mobile) with its own vertical scroll container (`.arl-details__scroll`), full peak still, eyebrow, title, ascent metadata, editorial description, 6-stat grid (`Success %`, `Survival %`, `Elevation`, `Prominence`, `Coordinates`, `Season`) + `Country`, accolades list, and `90°`-rotating close button (`Escape`, `X`, or backdrop click).

## Interactive Mechanics & Logic

- **Pure Reel Math (`mechanic/deck.ts` & `motion/math.ts`):**
  - Constants: `LOOP_COPIES = 5`, `SLIDE_WIDTH_VW = 80`, `SLIDE_GAP_VW = 5`, `PITCH_VW = 85`, `AUTO_START_INDEX = 1` (`K2`), `AUTO_END_INDEX = 0` (`Mount Everest`), `DRAG_THRESHOLD = 0.14`.
  - `wrapIndex(index, total)`: `((index % total) + total) % total` for negative-safe looping across 14 peaks.
  - `targetX(leftPadPx, pitchPx, index)`: `leftPadPx - index * pitchPx`.
  - `springStep(current, target, factor = 0.11)`: `current + (target - current) * factor` per RAF frame when not dragging or in intro.
  - `parallaxOffset(deltaX, ratio = 1.2)`: `-deltaX / ratio`, applied to `--arl-parallax` on `.arl-slide__image` so images travel slower than frames.
  - `indexForDrag(deltaX, viewportWidth, current, total, threshold = 0.14)`: advances ±1 only when `Math.abs(deltaX) >= viewportWidth * threshold`.
  - `indexForWheel(current, delta, pitchPx, total)`: maps positive/negative wheel delta to ±1 wrapped index.
  - `contentProgress(deltaX, slideWidthPx)`: `smoothstep(1 - Math.abs(deltaX) / (slideWidthPx * 0.55))`, driving `--arl-content-opacity`, `--arl-content-x` (`(1 - progress) * 56px`), and `--arl-content-blur` (`(1 - progress) * 12px`).
- **3-Second Fast-Forward & Input Isolation (`CinemaReel.tsx`):**
  - Intro runs `3000ms` from `INITIAL_SLOT` (`29`, `K2` in copy `2`) to `SWEEP_END_SLOT` (`42`, `Everest` in copy `3`) with `eased = 1 - Math.pow(1 - t, 3)` and velocity `speed = Math.pow(1 - t, 2)` driving `stdDeviation="${speed * 18} 0"` and `--arl-scan-opacity`, then folds back to `COPY_OFFSET` (`28`, `Everest` in copy `2`).
  - `navigate(direction)` pre-wraps early near copy boundaries and schedules `normalizeSlot` after `760ms`; wheel/pointer/arrow handlers yield completely when `.arl-details` is open so dossier vertical scroll never moves the reel.

## Motion & Fallbacks

- **Reduced Motion & No-JS (`alpine-reel.css`, `CinemaReel.tsx`, `useReducedMotion.ts`):** `@media (prefers-reduced-motion: reduce)` and `data-reduced="true"` skip the 3-second entrance (landing directly on `COPY_OFFSET` Everest), disable `#arl-motion-blur`, `.arl-scanlines`, `.arl-cursor`, image parallax, and `rotateY(15deg)` door tilt, set `transition-duration: 1ms`, and keep slide content at `opacity: 1`. Before JS hydration (`data-enhanced`/`data-js` unset) or with `<noscript>`, all `.arl-slide__content` stays visible at `opacity: 1`.

## Assets, Structure & Verification

- **Files (`src/app/(alpine-reel)/`):** `layout.tsx`, `alpine-reel/{page.tsx,alpine-reel.css,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `alpine-reel/sections/CinemaReel.tsx`, `alpine-reel/slides/data.ts`, `alpine-reel/mechanic/{deck.ts,deck.test.ts}`, and `alpine-reel/motion/{math.ts,math.test.ts,Reveal.tsx,useInView.ts,useReducedMotion.ts}`.
- **Public Assets (`public/templates/alpine-reel/`):** 14 peak image sets (`<peak-id>-800.avif/.webp` and `<peak-id>-1600.avif/.webp`, with lazy images warmed to `eager` on window `load`), `icon.svg`, and `preview-1600.svg`.
- **Unit & E2E Tests:** `mechanic/deck.test.ts` and `motion/math.test.ts` verify `wrapIndex`, `targetX`, `springStep`, `parallaxOffset`, `indexForDrag`, `indexForWheel`, `contentProgress`, `clamp`, `lerp`, and `stagger`; `tests/e2e/alpine-reel.spec.ts` checks landing on `Mount Everest`, `Explore` `matrix3d` door tilt + `Escape` close, visible cursor & isolated dossier scrolling, `ArrowRight`/`ArrowLeft` full 14-peak loop traversal with loaded images, `390x844` mobile layout, and `reducedMotion: "reduce"`.
