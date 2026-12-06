# Prompt: rebuild "DAYMARK" (architectural sunlight study & illustrative residential solar page)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** editorial residential solar landing page for **DAYMARK** (`"◒ DAYMARK"`, `"A brighter way to power home."`) at `/daymark` inside `src/app/(daymark)/`, using **zero external animation, chart, or icon libraries**—the interactive SVG sun-path arc, dynamic shadow polygon, warm-light multiply overlay, scroll-linked study, and native `<dialog>` consultation flow run purely in React + TypeScript + CSS. Install `npm i next react react-dom`. Keep the unit self-contained inside `src/app/(daymark)/` with supplied photography in `public/assets/daymark/` and zero external network requests.

**Central visual concept:** An architectural daylight study rather than a hard-sell solar calculator. The hero cuts a diagonal `clip-path` photograph behind a copper solar arc (`Track`), leading into a `180vh` sticky sun-path instrument (`#study`) where visitors scrub or step from `06:00` to `18:00` in 15-minute increments, toggle seasonal elevation curves (`Spring`, `Summer`, `Autumn`, `Winter`), and inspect three qualitative roof zones (`01 Main roof`, `02 West wing`, `03 East edge`). All readouts explicitly state that the study is illustrative and never invent energy or savings figures.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"DAYMARK — A brighter way to power home"`, description `"An illustrative study in sunlight and residential solar design."`, `html` `lang="en"`.
- **Palette (`daymark.css` scoped under `.dm`):**
  - `--paper: #F0E8D9` (limestone warm paper canvas, button ink, active zone outline, and native `<dialog>` background)
  - `--ink: #252821` (graphite primary ink, dark `#factors` canvas, roof zone markers, shadow polygon fill at `0.15` opacity, and footer/dialog accents)
  - `--copper: #C46D48` (solar arc stroke & halo, section kickers, ruled dividers, warm multiply overlay `.dm-warm`, and `#consultation` invite background)
  - `--blue: #2C4EEA` (primary CTA fill `.dm-button`, `:focus-visible` `3px` outline, active study tab/season/zone highlight, and time slider `accent-color`)
  - `--sun: #F6D873` (SVG sun core circle fill and `.dm-noscript` banner background)
- **Typography (`daymark.css`):** System editorial grotesk stack `Arial, Helvetica, sans-serif` for `.dm`, `Georgia, serif` (`font-weight: 400`, `-0.065em` tracking) on italicized `<em>` display phrases inside `h1`/`h2`, and `ui-monospace, monospace` (`10px`–`11px`, `0.05em`–`0.08em` tracking) for kickers, nav items, section headers, factor labels, and coordinates.

## Layout & Architecture

- **Single-Page Client Module (`sections/DaymarkPage.tsx`):** `page.tsx` renders `<DaymarkPage />`, which encloses `<noscript>` guidance (`.dm-noscript`), sticky/top `.dm-nav` header (`68px`, `"◒ DAYMARK"`, `01 / SUN` `#study`, `02 / ROOF` `#approach`, `03 / PLAN` `#factors`, `"LET’S TALK ↗"` `#consultation`), 6 main architectural bands (`Hero`, `SunPathStudy`, `Approach`, `ProjectFactors`, `FieldJournal`, `Consultation`), and `.dm-footer` (`"◒ DAYMARK"`, `"Made for a brighter way of living."`, `"FICTIONAL CONCEPT / ILLUSTRATIVE ONLY"`, `"BACK TO TOP ↑"`).
- **Responsive Breakpoints (`daymark.css`):** Below `800px`, `.dm-nav-cta` hides, `.dm-hero` stacks the `60svh` house image above `.dm-hero-copy` without diagonal `clip-path`, `.dm-study` releases sticky positioning (`height: auto`, `position: static`), `.dm-study-grid` stacks vertically, `.dm-instrument` reflows into a 4-column grid, `.dm-strip` compresses to `30px 1fr 80px`, and `.dm-factors` and `.dm-field` collapse to `1fr`, maintaining `scrollWidth === 390` at `390x844`.

## Sections

1. **Top Navigation & Diagonal Split Hero (`DaymarkPage.tsx`)** — Section `#top` (`height: calc(100svh - 68px)`, `min-height: 650px`) pairing left `.dm-hero-copy` (`"SOLAR, CONSIDERED / 01—04"`, `"A brighter way to power home."`, `"Explore your roof ↗"` blue CTA to `#study`, `"See the approach ↗"` text link to `#approach`) with `.dm-hero-image` (`clip-path: polygon(18% 0, 100% 0, 100% 100%, 0 100%)` over `/assets/daymark/01-home-hero.webp`) overlaid with `<Track minutes={600} />` and bottom footer strip (`RESIDENTIAL SOLAR DESIGN` / `FOLLOW THE LIGHT ↓`).
2. **Sticky Daylight & Sun-Path Study (`SunPathStudy`)** — `180vh` section `#study` housing a `100vh` sticky `.dm-study-inner` frame labeled `"01 / THE SUN STUDY"` · `"ILLUSTRATIVE · NOT A SOLAR ASSESSMENT"`: left copy (`"A DAY, IN LIGHT"`, `"Every roof has a rhythm."`) with `"Daily path"` / `"Seasonal variation"` tabs and 4 season buttons (`Spring`, `Summer`, `Autumn`, `Winter`); right `.dm-study-visual` over `01-home-hero.webp` combining dynamic warm copper overlay (`.dm-warm`), dynamic SVG shadow polygon (`.dm-shadow`), `<Track />` quadratic Bezier arc + sun dot + halo, and 3 clickable circular roof zone pins (`01` Main roof at `63%, 40%`, `02` West wing at `40%, 50%`, `03` East edge at `81%, 43%`); and bottom `.dm-instrument` control bar showing daypart (`MORNING LIGHT` / `MIDDAY` / `LATE AFTERNOON`), `HH:MM` readout, `−`/`+` 15-minute step buttons, `<input type="range" min="360" max="1080" step="15" aria-label="Time of day" />`, and `aria-live="polite"` zone note.
3. **Ruled Architectural Approach (`#approach`)** — `"02 / THE APPROACH"` · `"FROM FIRST LIGHT TO A THOUGHTFUL PLAN"`, `"A little more considered. Every step of the way."`, followed by 3 horizontal ruled `.dm-strip` rows (`01 / Survey` + `02-roof-aerial.webp`, `02 / Shape` + `03-solar-detail.webp`, `03 / Review` + `04-site-visit.webp`).
4. **Qualitative Project Factors (`ProjectFactors`)** — Dark `--ink` section `#factors` (`"03 / A STARTING POINT"`, `"Consider the whole picture."`) with 3 native `<select>` controls (`01 / Roof orientation`: `South-facing` / `East or west-facing` / `Not sure yet`; `02 / Surrounding shade`: `Little shade` / `Some shade` / `Significant shade` / `Not sure yet`; `03 / Your priorities`: `Everyday living` / `Future flexibility` / `Understanding options`) updating the `aria-live="polite"` `"YOUR ILLUSTRATIVE BRIEF"` readout.
5. **In the Field Editorial Band (`.dm-field`)** — Two-column spread pairing `/assets/daymark/04-site-visit.webp` (`680px` desktop height) with `"IN THE FIELD / DAYMARK JOURNAL"`, `"Good ideas start on the ground."`, and `"Meet us at the beginning ↗"` link to `#consultation`.
6. **Consultation Invitation & Native Dialog (`Consultation`)** — Copper section `#consultation` (`"04 / THE NEXT CHAPTER"`, `"Let’s find your place in the sun."`, `"Start a conversation ↗"`, `"Fictional service · inquiry demonstration"`) opening a native `<dialog className="dm-dialog">` (backdrop click & `Escape` dismissible) containing `Name`, `Email`, and `What are you imagining?` fields and a `"Preview inquiry ↗"` button that swaps locally to `"DEMONSTRATION COMPLETE"` / `"Thank you for imagining with us."` stating `"Your inquiry was not sent. This is a local demonstration with no backend."`.

## Interactive Mechanics & Logic

- **Pure Sun-Path Math (`sun/model.ts`):**
  - `sunPosition(minutes, elevation)`: clamps `t = Math.max(0, Math.min(1, (minutes - 360) / 720))` (`06:00` = `360` to `18:00` = `1080`) and computes `{ x: 10 + 80 * t, y: 70 - 52 * elevation * Math.sin(Math.PI * t) }`.
  - `formatTime(minutes)`: zero-pads hours and minutes to `"HH:MM"`.
- **Seasonal Elevation, Warmth, Shadow & Scroll Precedence (`DaymarkPage.tsx`):**
  - `seasons = { Spring: 0.82, Summer: 1, Autumn: 0.72, Winter: 0.5 }` scales both the SVG quadratic path control point `Q 50 ${70 - 104 * elevation} 90 70` and `sunPosition`.
  - Warmth multiply opacity equals `0.08 + Math.abs(minutes - 720) / 360 * 0.19`; shadow polygon shifts `(720 - minutes) / 120` horizontally and `Math.abs(minutes - 720) / 90` vertically.
  - Scroll listener updates `--track-scale` (`1 - Math.max(0, (progress - 0.85) / 0.15) * 0.9`) and advances `minutes` snapped to 15-minute increments only while `!manual.current`; any slider or `−`/`+` click sets `manual.current = true` so manual input always takes precedence.
  - Daypart labels: `< 660` (`"Morning light"`), `< 840` (`"Midday"`), `>= 840` (`"Late afternoon"`).

## Motion & Fallbacks

- **CSS Keyframes & Scroll Reveals (`daymark.css`, `DaymarkPage.tsx`):** Keyframes `dm-wipe` (`900ms cubic-bezier(.22,1,.36,1)` diagonal hero reveal), `dm-rise` (`900ms .12s`), and `dm-draw` (`1.5s` stroke dashoffset `150` → `0`). An `IntersectionObserver` (`threshold: 0.12`) sets `data-motion="reveal"` and `data-visible="true"` on `.dm-strip, .dm-field img, .dm-factors > div`.
- **Reduced Motion & No-Script:** `@media (prefers-reduced-motion: reduce)` disables all animations/transitions, unpins `.dm-study` (`height: auto`, `.dm-study-inner { position: static }`), resets `--track-scale` transform, and skips observer hiding; `<noscript>` shows `.dm-noscript` warning banner while keeping all sections legible.

## Assets, Structure & Verification

- **Files (`src/app/(daymark)/`):** `layout.tsx`, `daymark/{page.tsx,daymark.css,icon.svg}`, `daymark/sections/DaymarkPage.tsx`, and `daymark/sun/{model.ts,model.test.ts}`.
- **Public Assets (`public/assets/daymark/`):** `01-home-hero.webp`, `02-roof-aerial.webp`, `03-solar-detail.webp`, `04-site-visit.webp`, and `05-evening-house.webp`.
- **Unit & E2E Tests:** `src/app/(daymark)/daymark/sun/model.test.ts` verifies `sunPosition` clamping/midday peak (`x: 10..90`, `y: 18` at `720`) and `formatTime(735) === "12:15"`; `tests/e2e/daymark.spec.ts` checks `/templates/daymark` render, `"Time of day"` slider `900` → `"15:00"`, `"Seasonal variation"` → `"Winter"`, local inquiry dialog submission (`"inquiry was not sent"`), `ArrowRight` keyboard step to `735`, `position: static` + `scrollWidth === 390` + `Escape` dialog close under `reducedMotion: "reduce"`, and `javaScriptEnabled: false` noscript visibility.
