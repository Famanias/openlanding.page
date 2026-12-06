# Prompt: rebuild "NIGHTLINE" (European sleeper-train page with raw WebGL2 rain window, pointer fog-wiping & station rail)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** editorial sleeper-train booking landing page for **NIGHTLINE** (`"sleeper trains for the long way through"`, `"Take the long way."`) at `/nightline` inside `src/app/(nightline)/`, using **zero external WebGL/3D or animation libraries**—the moving rain-covered train window is a **raw WebGL2 GLSL `#version 300 es` full-screen fragment shader** (`RainWindow.tsx`, `shaders.ts`, `wipes.ts`), while native scroll drives the four-chapter journey rail and local booking validation runs purely client-side. Install `npm i next react react-dom`. Keep the unit self-contained inside `src/app/(nightline)/` with responsive AVIF/WebP imagery in `public/templates/nightline/` and zero external network dependencies.

**Central visual concept:** The entire page acts as a rain-condensated European sleeper-train window at night. Behind the accessible DOM (`z-0`, `.nli-webgl`), a raw WebGL2 shader renders a deep-blue atmospheric sky transitioning into warm dawn (`smoothstep(.68, .94, progress)`), three parallax layers of defocused blue/amber city lamps and building silhouettes driven by scroll velocity (`travel` + `progress`), two refractive falling rain-droplet layers with lit lower-left rims, and an interactive 32-segment pointer ring-buffer (`wipes[32]` / `ends[32]`) that lets the visitor's cursor wipe condensation clear before fog slowly returns (`exp(-age * .38)`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"NIGHTLINE — sleeper trains for the long way through"`, description `"A European sleeper-train booking experience that turns every journey into a moving night window."`, viewport `themeColor: "#081423"`, `colorScheme: "dark"`, `html` `lang="en"` with `suppressHydrationWarning`, inline `NL_MOTION_SCRIPT` setting `document.documentElement.dataset.nlMotion = 'live'` only when `(prefers-reduced-motion: no-preference)` matches, plus `<noscript>` forcing `[data-reveal]` visible and `.nli-webgl` hidden.
- **Palette (`nightline.css` `@theme` — strict 6-color palette):**
  - `--color-nl-ink: #081423` (deep midnight ground, header/hero/midnight/booking/footer base, and text on light paper/amber bands)
  - `--color-nl-deep: #0D2238` (elevated carriage panels, journey rail band, border section, booking form card, couchette/berth contrast text)
  - `--color-nl-paper: #F4E8C1` (warm cream primary ink on dark sections and full background of `#cabins` band)
  - `--color-nl-amber: #F4B65E` (station rail active signal, primary pill buttons, focus outlines, italicized display highlights, and full background of the Dawn band)
  - `--color-nl-mist: #A7B4C7` (quiet narrative copy, metadata, hairline rules via `color-mix`)
  - `--color-nl-rose: #C97972` (form `aria-invalid="true"` borders, validation messages, and sleeper cabin window accent)
- **Typography (`layout.tsx` & `nightline.css`):** Load `Instrument_Serif` (`weight: "400"`, `--font-instrument-serif` → `--font-nl-display`), `DM_Sans` (`--font-dm-sans` → `--font-nl-body`), and `IBM_Plex_Mono` (`weight: ["400", "500"]`, `preload: false`, `--font-ibm-plex-mono` → `--font-nl-mono`) via `next/font/google`.
- **Timing & Easing Tokens (`nightline.css` `@theme`):** `--ease-nl-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-nl-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-nl-spring: linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)`, `--dur-nl-instant: 90ms`, `--dur-nl-fast: 180ms`, `--dur-nl-base: 420ms`, `--dur-nl-slow: 800ms`, `--dur-nl-hero: 1200ms`, `--nli-stagger: 70ms`.

## Layout & Architecture

- **Page Shell (`page.tsx`):** Wraps `<RainWindow />`, fixed blurred `<Header />`, `<main>` (`Hero`, `Journey`, `Cabins`, `Midnight`, `Border`, `Dawn`, `Booking`), `<Footer />`, `<Reveals />`, and `<SmoothScroll />` inside `.nli-page` (`overflow: clip`), layering `.nli-webgl` at `z-0`, radial vignette `::before` at `z-1`, and `<main>`/`<footer>` at `z-2`.
- **Responsive Breakpoints (`nightline.css`):** Below `800px`, `.nli-header nav` hides, `.nli-line`, `.nli-section-head`, `.nli-midnight`, `.nli-border`, `.nli-dawn`, `.nli-book`, and `.nli-cabin-grid` collapse to single-column flow, `.nli-line__rail` turns into a horizontal scrollable station strip, and `.nli-station` switches to `36px 1fr auto`.

## Sections

1. **Fixed Timetable Header (`sections/Header.tsx`)** — `fixed inset-0 auto` bar (`backdrop-filter: blur(16px)`) housing the `Logo` mark, 3 navigation links (`The line` `#line`, `Cabins` `#cabins`, `The night` `#night`), and `<Magnetic>` pill CTA `"Plan a night ↗"` (`#book`).
2. **Hero Departure Window (`sections/Hero.tsx`)** — Section `#top` (`min-height: 100svh`) over `<Picture assetKey="window-hero" />` backdrop (`nli-hero__backdrop`), displaying `"01 / DEPARTURE · PARIS GARE DE L’EST"`, `SplitText` display headline `"Take the long way."`, lead copy, `<Magnetic>` `"Find your night ↗"` CTA + `"Follow the window ↓"` link, corner stamp (`EUROPE · 2026`), and `"Scroll to travel ↓"` hint.
3. **Scroll-Synced Journey & Station Rail (`sections/Journey.tsx`)** — Section `#line` on `--color-nl-deep` (`88%`) with a sticky left `.nli-line__rail` linking `#station-0`..`#station-3` (`01 Departure`, `02 Midnight`, `03 Border crossing`, `04 Dawn`), intro `"02 / THE LINE"` / `"One window. Four kinds of dark."` + `station-lights` `<Picture>`, and 4 timetable station rows (`19:42 · Paris → Vienna`, `00:18 · Somewhere in the Alps`, `03:26 · Passau → Linz`, `06:51 · Vienna`) where the active row receives `.is-current`.
4. **Cabins & Tilt Compartments (`sections/Cabins.tsx`)** — Section `#cabins` on `--color-nl-paper` (`"03 / FIND YOUR BERTH"`, `"Sleep how you travel."`) rendering 3 `<TiltCard>` cards from `CABINS` (`C-04` `The couchette` `from €59` `amber`, `B-12` `The berth` `from €119` `blue`, `S-01` `The sleeper` `from €189` `rose`), each featuring an animated diagonal rain streak window (`.nli-cabin__window::after`) over `<Picture>` and a `"Choose this berth ↗"` link to `#book`.
5. **Midnight Dining Car Service (`sections/Midnight.tsx`)** — Section `#night` on `--color-nl-ink` (`"04 / MIDNIGHT SERVICE"`, `"The hours between cities."`) with `.nli-midnight__texture` diagonal beam overlay, drawn `.nli-specs` (`01:18 Last pour`, `04 Countries crossed`, `0 Notifications`), `midnight-service` `<Picture>`, and quote `"A room that moves without taking you with it."`.
6. **Border Crossing Route Map (`sections/Border.tsx`)** — Section `.nli-border` on `--color-nl-deep` pairing a rotated `-18deg` concentric-ring CSS `.nli-border__map` (3 glowing `.nli-border__dot` markers along a dashed amber line) with `"05 / THE BORDER"`, `"One night, four countries."`, and cascaded station chain `PAR → STR → MUC → VIE`.
7. **Dawn Arrival Statistics (`sections/Dawn.tsx`)** — Section `.nli-dawn` on `--color-nl-amber` (`"06 / ARRIVAL"`, `"Wake on the right side."`) pairing `dawn-platform` `<Picture>` with 3 `<CountUp>` metrics (`11` cities from Paris before breakfast, `38k` tonnes of CO₂ saved each season, `4.8/5` average window-seat rating).
8. **The Night Desk Booking & Footer (`sections/Booking.tsx`, `forms/BookingForm.tsx`, `sections/Footer.tsx`)** — Section `#book` pairing `footer-night` `<Picture>` with `<BookingForm />` (`Name`, `Work email`, `Departure city`, `"Show me the line ↗"` → `520ms` `"Coupling…"` → `"Your night is already moving."` success replacement), followed by `.nli-footer` with `© 2026 Nightline Rail Co.`, continuous `PARIS · STRASBOURG · MUNICH · VIENNA · PRAGUE ·` marquee, and `"Back to departure ↑"` / `"Contact the desk"` links.

## Interactive Mechanics & Logic

- **Raw WebGL2 Shader & Pointer Wipes (`journey/RainWindow.tsx`, `journey/shaders.ts`, `journey/wipes.ts`):**
  - Vertex/fragment shaders (`#version 300 es`) run on a full-screen `TRIANGLE_STRIP` quad at `dpr = Math.min(devicePixelRatio, 1.5)`.
  - Smooth scroll easing in `frame`: `eased += (progressRef.current - eased) * (1 - Math.exp(-dt * 5))` and `travel += dt * 0.35 + Math.abs(progressRef.current - eased) * 60` pass `uResolution`, `uTime`, `uTravel`, `uProgress`, `uWipes[0]`, and `uEnds[0]` every frame.
  - `createWipes()` allocates `Float32Array(MAX_WIPES * 4)` (`starts`, `MAX_WIPES = 32`) and `Float32Array(MAX_WIPES * 2)` (`ends`). `pushWipe(wipes, from, to, time)` skips segments shorter than `MIN_LENGTH = 0.004` and writes `[from.x, from.y, time, 1]` + `[to.x, to.y]` into the circular buffer.
  - Touch-first guard: on `(pointer: coarse)`, WebGL waits for a single `pointerdown` tap before initializing; if compilation/linking fails, `canvas.dataset.fallback = "true"` preserves the DOM over `#081423`.
- **Journey & Motion Pure Math (`journey/journey.ts`, `motion/math.ts`):**
  - `STATIONS = ["Departure", "Midnight", "Border crossing", "Dawn"]`. `stationAt(progress)` clamps progress via `clamp01` and returns `{ index, local }`. `windowOffset(progress, depth)` computes parallax `{ x, y }`.
  - `validateBooking(input)` (`forms/booking.ts`) checks non-empty `name.trim()`, email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and non-empty `city.trim()` with error strings `"Add your name"`, `"Enter a work email"`, and `"Choose a departure city"`.

## Motion & Fallbacks

- **Scroll Reveals & Pointer Choreography (`motion/*`, `nightline.css`):** `Reveals` observes `.nli-reveal-trigger` (`threshold: 0.16`, `rootMargin: "0px 0px -8%"`) when `dataset.nlMotion === "live"`. `Reveal` supports `rise`, `mask`, `clip`, `draw`, `label`, `cascade`, and `count` variants. `Magnetic` shifts CTAs by `0.08×` cursor offset and `TiltCard` rotates cabins `±2deg` only on `(hover: hover) and (pointer: fine)`.
- **Reduced Motion & No-JS:** When `(prefers-reduced-motion: reduce)` matches, `RainWindow` never calls `getContext("webgl2")`, `SmoothScroll` skips smooth scrolling, `.nli-webgl` is `display: none`, `.nli-footer__marquee` and `.nli-cabin__window::after` animations stop, and all `[data-reveal]` elements stay visible immediately.

## Assets, Structure & Verification

- **Files (`src/app/(nightline)/`):** `layout.tsx`, `nightline/{page.tsx,nightline.css,assets.tsx,assets.generated.ts,assets.test.tsx,icon.svg,opengraph-image.tsx}`, `nightline/brand/Logo.tsx`, `nightline/content/{cabins,stations}.ts`, `nightline/forms/{booking,booking.test,BookingForm}.ts*`, `nightline/journey/{RainWindow.tsx,shaders.ts,wipes.ts,wipes.test.ts,journey.ts,journey.test.ts}`, `nightline/motion/{CountUp,Magnetic,Reveal,Reveals,SmoothScroll,SplitText,TiltCard}.tsx` + `{math,math.test,mode,useScrollProgress}.ts`, and `nightline/sections/{Booking,Border,Cabins,Dawn,Footer,Header,Hero,Journey,Midnight}.tsx`.
- **Public Assets (`public/templates/nightline/`):** `800`/`1600` `.avif` & `.webp` pairs for `window-hero`, `station-lights`, `cabin-couchette`, `cabin-berth`, `cabin-sleeper`, `midnight-service`, `dawn-platform`, `footer-night`, `og-base`, plus `preview.svg`.
- **Unit & E2E Tests:** Unit suites (`assets.test.tsx`, `booking.test.ts`, `journey.test.ts`, `wipes.test.ts`, `math.test.ts`) test asset keys, `validateBooking`, `stationAt`/`windowOffset`, `pushWipe` ring buffer, and math helpers; `tests/e2e/nightline.spec.ts` verifies `/nightline` booking validation & success, WebGL2 shader compilation + pixel diff after mouse wipe (`data-fallback` null), zero `getContext("webgl2")` calls under `reducedMotion: "reduce"`, and full content visibility in reduced motion.
