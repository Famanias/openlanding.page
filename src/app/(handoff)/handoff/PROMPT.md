# Prompt: rebuild "HANDOFF" (operator-routing conversion page with scroll-driven pipeline & dispatch desk)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** conversion landing page for **HANDOFF** (`handoff.`, `"Good work, routed well."`) at `/handoff` inside `src/app/(handoff)/`, using **zero third-party runtime animation or icon libraries**—all dispatch desk geometry, scroll choreography, pointer tilt, and form validation run on native React, CSS tokens, `IntersectionObserver`, and `requestAnimationFrame`. Install `npm i next react react-dom`. Keep the unit self-contained inside `src/app/(handoff)/` with zero external media or network requests.

**Central visual concept:** A warm, editorial, Webflow/WordPress-ready conversion system built on a `16px × 16px` dotted paper canvas (`.hf-site`) that turns an incoming visitor inquiry into a legible five-stage route (`01 INQUIRY` → `02 QUALIFIED` → `03 MATCHED` → `04 MANAGED` → `05 DONE`). The hero renders a pure CSS/DOM tilted dispatch desk (`hf-desk`) with floating status cards (`NEW REQUEST 09:42`, `ROUTE / 02 Qualified`, `STATUS / LIVE Managed`) and a live terminal readout (`brief.received · routing to operator _`), leading into a dark-ink scroll-reactive pipeline (`#pipeline`) and a local-only fit brief form (`#close`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"HANDOFF — Good work, routed well."`, description `"A conversion landing page for small businesses that need reliable operators."`, icon `"/templates/handoff/icon.svg"`, `html` `lang="en"` with `overflow-x-clip`, `body` `handoff-body overflow-x-clip`, plus `<noscript>` override forcing `[data-hf-reveal]` elements visible.
- **Palette (`tokens.css` `:root`):**
  - Surfaces & inks: `--hf-paper: #F7F6F1` (warm dotted paper canvas), `--hf-paper-2: #EEEDE7` (service lanes band), `--hf-ink: #171817` (primary ink, pipeline & close dark canvas, terminal surface), `--hf-ink-2: #202320` (dispatch desk frame/rails), `--hf-line: #D9D7CF` (1px hairline borders and grid gaps), `--hf-muted: #6C6D67`, `--hf-white: #FFFFFF` (main dispatch card).
  - Signal & status accents: `--hf-orange: #F35B2A` (signal orange CTAs, eyebrow labels, progress bar, route line, active markers, ticket badges, form focus outlines), `--hf-blue: #9BC9D8` (`ROUTE / 02 Qualified` card), `--hf-green: #9CB99C` (`STATUS / LIVE Managed` card).
- **Typography (`layout.tsx` & `tokens.css`):** Load `DM_Serif_Display` (`weight: "400"`, `--font-handoff-display`), `Geist` (`--font-handoff-body`), and `Geist_Mono` (`--font-handoff-mono`) via `next/font/google` (`latin` subset). Map `--hf-display`, `--hf-body`, and `--hf-mono` in `:root`. Italic `<em>` phrases inside display headings render upright (`font-style: normal`) in `--hf-orange`.
- **Layout & Motion Tokens (`tokens.css`):** `--hf-container: 1320px`, `--hf-gutter: clamp(20px,4vw,64px)` (`16px` below `640px`), `--hf-ease: cubic-bezier(.16,1,.3,1)`, `--hf-ease-route: cubic-bezier(.77,0,.175,1)`, `--hf-dur-fast: 180ms`, `--hf-dur-slow: 800ms`, `--hf-dur-hero: 1200ms`, `--hf-stagger: 70ms`, `--hf-radius: 6px`, `--hf-pill: 999px`.

## Layout & Architecture

- **Page Shell (`page.tsx`):** Renders `.hf-site` with a keyboard skip link (`.hf-skip` to `#main`), fixed top scroll progress bar (`.hf-progress` scaled via `--hf-progress`), sticky blurred `.hf-header` (`76px` min-height, `Logo`, 3 nav links `#pipeline` `How it works`, `#lanes` `Services`, `#fit` `Fit check`, `"Book a call"` link, and `"Get matched ↗"` orange pill button), `<main id="main">` containing all 7 modular sections, `.hf-footer` (`Logo compact`, disclaimer, `© 2026 HANDOFF BUREAU`), and global motion helpers (`<Reveals />`, `<ScrollVars />`, `<PointerMotion />`).
- **Responsive Breakpoints (`handoff.css`):** Below `900px`, `.hf-nav` hides and `.hf-hero-grid`, `.hf-pipeline-grid`, `.hf-fit-grid`, and `.hf-close-grid` collapse to `1fr`. Below `640px`, `.hf-gap-cards`, `.hf-proof-grid`, and `.hf-lane-grid` collapse to `1fr`, hero CTAs stack full-width, `.hf-hero-art` scales to `0.9`, and `.hf-ticket` flows statically beneath the active pipeline stage instead of right-docking.

## Sections

1. **Hero & CSS Dispatch Desk (`sections/Hero.tsx`)** — Section `#top` (`min-height: calc(100svh - 76px)`) pairing left-column `"Managed growth ops for small teams ↗"`, `DM Serif Display` `<h1>` `"Stop chasing every lead. Start with the right work."`, lead copy, `"Get matched ↗"` (`.hf-button--dark`) + `"See the route ↓"` (`.hf-button--ghost`) CTAs, and microproof (`Replies in 2 business days · No retainers · Built for lean teams`) against `.hf-hero-art`: a `-5deg` tilted CSS dispatch desk (`THE DISPATCH DESK 01 / 04`) containing `.hf-desk-rail--one/--two`, orange `INBOX 03` tray, three overlapping route cards (`NEW REQUEST 09:42`, `ROUTE / 02 Qualified`, `STATUS / LIVE Managed`), curved orange `.hf-route-line` with 3 pulsing `.hf-route-dot` nodes, floating editorial annotations, bottom `.hf-terminal` (`brief.received · routing to operator _`), and `.hf-hero-foot` builder cues (`WEBFLOW READY`, `CMS-LIKE BLOCKS`, `NO LOCK-IN`).
2. **The Gap Diagnosis (`sections/Gap.tsx`)** — Section `#gap` (`"01 / THE GAP"`, `"Good leads do not disappear. They get stuck."`) with centered editorial intro and a 3-column hairline-separated `.hf-gap-cards` grid (`01 Too many maybes`, `02 No owner on the route`, `03 Good work, badly timed`), each sporting a bottom orange hover bar.
3. **Scroll-Driven Pipeline Route (`sections/Pipeline.tsx`)** — Section `#pipeline` on `--hf-ink` dotted canvas (`"02 / THE ROUTE"`, `"Every brief deserves a clear lane."`) with sticky/left intro housing the `.hf-pipeline-status` live indicator (`LIVE ROUTING 01 / 05`..`05 / 05`) and right-column vertical track `.hf-pipeline-stage` featuring 5 stages (`01 INQUIRY`, `02 QUALIFIED`, `03 MATCHED`, `04 MANAGED`, `05 DONE`), `--hf-route-progress` fill rail, `.is-active` / `.is-past` stage states, and a contextual `.hf-ticket` (`HANDOFF TICKET`, stage title, `status: moving →`) rendered on the active stage.
4. **Proof of Process & Marquee (`sections/Proof.tsx`)** — Section `#proof` (`"03 / PROOF OF PROCESS"`, `"Capacity is a design decision."`) displaying a 3-column `.hf-proof-grid` (`2.4×` more follow-ups kept warm, `48h` to a clear fit signal, `01` operator on the thread) followed by an `aria-hidden="true"` `.hf-proof-marquee` ticker (`ROUTE WELL · KEEP MOVING · ROUTE WELL · KEEP MOVING ·`).
5. **Service Lanes (`sections/Lanes.tsx`)** — Section `#lanes` on `--hf-paper-2` (`"04 / SERVICE LANES"`, `"Take on the work that fits."`) presenting 3 staggered CMS-like `.hf-lane-card` blocks (`01 SALES OPS`, `02 WEB + CONTENT`, `03 ADMIN + OPS`) with `OPEN LANE ↗` labels and hover tilt/lift.
6. **Fit Check List (`sections/Fit.tsx`)** — Section `#fit` (`"05 / FIT CHECK"`, `"Good work needs a good handoff."`) pairing left narrative + `"Run the fit check ↗"` underlined link to `#close` with a 3-row hairline `.hf-fit-list` (`01 YOU HAVE A REAL OFFER`, `02 YOU KNOW YOUR CAPACITY`, `03 YOU WANT THE THREAD OWNED`).
7. **Dark Close & Local Fit Brief (`sections/Close.tsx`, `forms/IntakeForm.tsx`)** — Section `#close` on `--hf-ink` dotted canvas (`"06 / START THE HANDOFF"`, `"Tell us what you can take on."`, `01 / No pitch deck`, `02 / No retainer required`, `03 / One clear reply`) paired with `.hf-close-card` hosting `<IntakeForm compact />` (`What should we route?` radio lanes, `Name`, `Work email`, `"Send the brief ↗"`, and local `"Brief received."` confirmation with `"Back to the top ↗"` link).

## Interactive Mechanics & Logic

- **Scroll Pipeline Observer (`Pipeline.tsx`):** Observes `[data-stage]` elements with `IntersectionObserver` (`rootMargin: "-40% 0px -40% 0px"`, `threshold: 0`) to update `active` (`0`–`4`), driving the live counter `"0" + (active + 1) + " / 05"`, `.is-active`/`.is-past` classes, ticket placement, and `--hf-route-progress` (`(active / 4) * 100%`).
- **Local Intake Validation (`forms/intake.ts` & `forms/IntakeForm.tsx`):**
  - `IntakeValues`: `{ name: string; email: string; goal: string }`.
  - Service lanes (`goals`): `["sales", "Follow-up + sales ops"]`, `["content", "Web + content"]`, `["admin", "Admin + delivery"]`.
  - `validateIntake(values)` returns `IntakeErrors` (`name: "Add your name."` if `!values.name.trim()`, `email: "Enter a work email."` if `!/^\S+@\S+\.\S+$/.test(values.email.trim())`, `goal: "Choose a service lane."` if `!values.goal`).
  - Form `data-status` transitions `"idle" | "error" | "success"` cleanly in React state; `status === "error"` triggers `.hf-form[data-status="error"]` nudge (`hf-nudge`) and displays `"One detail still needs your attention."` in `aria-live="polite"`; `status === "success"` renders `.hf-success` (`"Brief received."`) without any network request.

## Motion & Fallbacks

- **Global Motion Primitives (`motion/ScrollVars.tsx`, `motion/Reveals.tsx`, `motion/PointerMotion.tsx`, `handoff.css`):**
  - `ScrollVars` updates `--hf-progress` on `:root` via `requestAnimationFrame` on scroll and resize.
  - `Reveals` adds `html.has-js` and marks `[data-hf-reveal]` (`rise`, `mask`, `settle`, `draw`) with `data-hf-in="true"` via `IntersectionObserver` (`rootMargin: "0px 0px -12% 0px"`, `threshold: 0.12`), or immediately marks all nodes visible under `prefers-reduced-motion: reduce`.
  - `PointerMotion` attaches only when `(hover: hover) and (pointer: fine)` matches, writing `--hf-px`/`--hf-py` (`±8px`/`±6px` on `.hf-hero-art`), `--hf-mx`/`--hf-my` (`±2.5px`/`±2px` on `.hf-button`), and `--hf-tilt-x`/`--hf-tilt-y` (`±1.5deg`/`±2deg` on `.hf-lane-card`, `.hf-gap-cards article`, `.hf-proof-grid article`).
  - CSS keyframes (`hf-marquee`, `hf-desk-breathe`, `hf-dot-pulse`, `hf-cursor`, `hf-marker-pop`, `hf-label-scan`, `hf-ticket-in`, `hf-live`, `hf-nudge`, `hf-success-in`, `hf-success-pop`, `hf-mask`, `hf-error-in`) and `@media (prefers-reduced-motion: reduce)` disable all loops, transforms, clip masks, and transitions while keeping every reveal visible.

## Assets, Structure & Verification

- **Files (`src/app/(handoff)/`):** `layout.tsx`, `handoff/{page.tsx,tokens.css,base.css,handoff.css,icon.svg,opengraph-image.tsx}`, `handoff/brand/Logo.tsx`, `handoff/forms/{intake.ts,intake.test.ts,IntakeForm.tsx}`, `handoff/motion/{PointerMotion.tsx,Reveals.tsx,ScrollVars.tsx}`, and `handoff/sections/{Hero,Gap,Pipeline,Proof,Lanes,Fit,Close}.tsx`.
- **Public Assets (`public/templates/handoff/`):** `icon.svg` and `preview.svg` (all page illustrations are pure CSS/SVG DOM geometry).
- **Unit & E2E Tests:** `src/app/(handoff)/handoff/forms/intake.test.ts` tests `validateIntake` error cases and valid submission; `tests/e2e/handoff.spec.ts` verifies `/handoff` hero render, clicking `"Get matched"`, selecting `"Follow-up + sales ops"`, submitting valid brief to see `"Brief received."`, and `[data-hf-reveal]` visibility under `reducedMotion: "reduce"`.
