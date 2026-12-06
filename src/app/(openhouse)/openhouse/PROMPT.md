# Prompt: rebuild "OPENHOUSE" (front-desk conversion landing page for small businesses)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** conversion landing page for **OPENHOUSE** (`"OPENHOUSE — Make the next step easy"`) at `/openhouse` inside `src/app/(openhouse)/`, using **zero third-party animation, icon, or form libraries**—all stationery geometry, threshold light transitions, `IntersectionObserver` reveals, scroll progress, and validation run on native React, CSS tokens, and `requestAnimationFrame`.

**Central visual concept:** A small-business landing page designed like a lit front door and front desk on warm paper (`#F7F2E9`) and desk linen (`#EDE5DA`). There is **no navigation menu, no testimonials, no logo wall, no invented metrics, and no photographs**—only built stationery, sentence-case typography, and one repeated conversion object (`BookingForm`): visitors pick one goal (`Fill my calendar`, `Capture enquiries`, or `Sell one service`) and enter only their name and work email, lighting the `.oh-threshold-light` edge and terracotta `.oh-door-status` indicator until a valid local submit settles the door open (`"Door is open ↗"`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** `title: "OPENHOUSE — Make the next step easy"`, `description: "A focused conversion page for small businesses that want more good conversations."`, `icons: { icon: "/templates/openhouse/icon.svg" }`, `<html lang="en" className="overflow-x-clip">`, `<body className="openhouse-body overflow-x-clip">`, plus `<noscript>` rule forcing `[data-oh-reveal]` visible (`opacity: 1`, `transform: none`, `clip-path: none`).
- **Palette (`tokens.css` `:root`):**
  - Paper & ink surfaces: `--color-paper: #F7F2E9`, `--color-paper-2: #EEE6D9`, `--color-paper-3: #E6DACB`, `--color-cotton: #FFF9F0` (threshold stationery card), `--color-desk: #EDE5DA` (hero & process bands), `--color-board: #344A3E` (board green Fit section), `--color-ink: #171414` (primary ink, closing dark band, footer), `--color-ink-2: #2A2521`, `--color-print: #1D1917`, `--color-muted: #6B6359`, `--color-rule: #D7CDBF`, `--color-rule-2: #C7B9A8`.
  - Accents & states: `--color-accent: #D86B4A` (terracotta threshold light, door status dot on focus/checked, SVG doorframe center stroke), `--color-accent-2: #A9472E` (deep terracotta progress bar, section numbers, focus ring `--color-focus`, error `--color-error`), `--color-success: #3E7658`.
- **Typography (`layout.tsx` & `tokens.css`):** `DM_Sans` (`weight: ["400", "500", "600", "700"]`, `subsets: ["latin"]`, `--font-openhouse-sans` mapped to `--font-display` and `--font-body`) and `Geist_Mono` (`weight: ["400", "500"]`, `subsets: ["latin"]`, `--font-openhouse-mono` mapped to `--font-outlier`). Keep labels sentence case; avoid tracked uppercase eyebrow text, middle-dot metadata, and nested card-inside-card stacks.
- **Layout, Elevation & Motion Tokens (`tokens.css`):** `--container: 1440px`, `--gutter: 64px` (`24px` at `<=60rem`, `16px` at `<=40rem`), `--section-gap-s: 120px`, `--section-gap: 144px`, `--section-gap-l: 176px`, `--radius-card: 8px`, `--radius-input: 6px`, `--shadow-stock: 6px 5px 10px -6px rgb(23 20 20 / 30%)`, `--shadow-stock-lift: 12px 10px 18px -8px rgb(23 20 20 / 30%)`, `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`, `--ease-spring: linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)`, `--dur-long: 800ms`, `--dur-hero: 1200ms`, `--stagger: 70ms`.

## Layout & Architecture

- **Page Shell (`page.tsx`):** `.oh-site` renders a keyboard `.oh-skip` link to `#main`, fixed top `.oh-progress` bar (`border-top: 3px solid var(--color-accent-2)` scaled by `--oh-progress`), sticky blurred `.oh-header` (`72px` min-height with `<Logo />` openhouse arched-door SVG mark and `"Conversion pages for small teams"` note—zero `<nav>` landmarks), `<main id="main">` with 5 sections, `.oh-footer` (`<Logo compact />` + `"Openhouse is a page template. The form is ready for your endpoint; nothing is sent yet."`), `<Reveals />`, and `<ScrollVars />`.
- **Responsive Breakpoints (`openhouse.css`):**
  - `<=60rem`: `--gutter: 24px`, `.oh-hero-grid`, `.oh-close-grid`, `.oh-section-grid`, and `.oh-fit-grid` collapse to `1fr`, `.oh-hero` drops `min-height: auto`.
  - `<=40rem`: `--gutter: 16px`, `--header` `min-height: 64px`, `.oh-goals`, `.oh-field-grid`, `.oh-fit-list`, and `.oh-process-list` collapse to `1fr`, `.oh-sticky-inner` stacks full-width with 100% button width, and `.oh-footer-inner` aligns left.

## Sections

1. **Hero Banner & Threshold Desk (`sections/Hero.tsx`, `forms/BookingForm.tsx`)** — Section `#top` (`min-height: calc(100svh - 72px)`, `--color-desk` with radial cotton glow) pairing left `.oh-hero-copy` (`"A focused page for owner-led businesses"`, `<h1>` `"Turn more first clicks into good conversations."`, lead `"A clear offer and one next step that feels easy."`, ruled note `"Book a 20-minute call. Leave with page direction."`) against right `.oh-threshold#booking`: cotton `#FFF9F0` stationery card with `.oh-threshold-light` 2px terracotta edge strip, `"The front desk"` + `.oh-door-status` (`"Ready when you are"` with 7px dot), `"Open the right invitation."` heading, and `<BookingForm />`, anchored by `.oh-hero-foot` (`One action`, `Short form`, `Clear handoff`).
2. **Outcomes Ruled List (`sections/Outcomes.tsx`)** — Section `#outcomes` on `--color-paper` (`#F7F2E9`) pairing `"Make the next step feel obvious."` with a 3-row `.oh-outcome-list` (`01 One offer`, `02 One path`, `03 One handoff`), each row animating via `data-oh-reveal="draw"` and indexed stagger (`--oh-index`).
3. **Fit Board (`sections/Fit.tsx`)** — Section `#fit` on `--color-board` (`#344A3E`) pairing `"Warm enough to welcome. Clear enough to act."` (`data-oh-reveal="mask"`) and team-fit rules with 3 non-interactive `.oh-fit-item` blocks (`01 Service business`, `02 Local shop`, `03 Specialist practice`, `data-oh-reveal="settle"`).
4. **Desk Process Strip (`sections/Process.tsx`)** — Section `#process` on `--color-desk` (`#EDE5DA`) presenting `"The welcome, the question, the next step."` above a 3-column ruled `.oh-process-list` (`01 Welcome`, `02 Listen`, `03 Invite`).
5. **Dark Close, Compact Form & Sticky Bar (`sections/BookingClose.tsx`)** — Section `#close` on `--color-ink` (`#171414`) pairing `"Bring the work. We will bring the questions."` with `.oh-close-card` hosting `<BookingForm compact />` (using inverted paper primary button), followed by `.oh-sticky-cta` (`"One clear action starts here."`, `"Book my 20-minute call ↗"` anchor to `#booking`).

## Interactive Mechanics & Logic

- **Threshold Light & Door Status (`openhouse.css`):** `.oh-threshold-light` stays at `transform: scaleY(0.12)` (`transform-origin: bottom`) and `.oh-door-status i` stays rule grey (`#C7B9A8`) at rest; when `.oh-threshold:focus-within` or `.oh-threshold:has(input:checked)` matches, `.oh-threshold-light` unfurls to `scaleY(1)` (`800ms var(--ease-out-expo)`) and `.oh-door-status i` turns terracotta `#D86B4A`.
- **Booking Form Validation (`forms/booking.ts` & `forms/BookingForm.tsx`):**
  - Radio goals: `["calendar", "Fill my calendar"]`, `["enquiries", "Capture enquiries"]`, `["service", "Sell one service"]`.
  - Inputs: `name` (`"Your name (required)"`, `autoComplete="name"`) and `email` (`"Work email (required)"`, `autoComplete="email"`).
  - `validateBooking(values)` returns `name: "Add your name so the invitation has a person on it."` if `!values.name.trim()`, `email: "Use an email address we can reply to."` if `!/^\S+@\S+\.\S+$/.test(values.email.trim())`, and `goal: "Choose the work you want the page to do."` if `!values.goal`.
  - Any input change clears that field's error and resets `status` to `"idle"`. Invalid submit sets `status = "error"` (`aria-busy="true"`, status `"One detail still needs your attention."`); valid submit sets `status = "success"`, disables the submit button, swaps button text to `"Door is open"`, and displays `"Ready to connect. Nothing was sent; this template is not connected yet."` in `aria-live="polite"`.

## Motion & Fallbacks

- **Staged Hero & Reveals (`motion/Reveals.tsx`, `motion/ScrollVars.tsx`, `openhouse.css`):**
  - Hero elements animate via `oh-hero-rise` (`translateY(24px) -> 0`) and `oh-hero-settle` (`translateY(30px) rotate(1deg) -> 0`) with `0ms`, `90ms`, `180ms`, `260ms` delays.
  - `Reveals` adds `html.has-js` and triggers `data-oh-in="true"` on `[data-oh-reveal]` (`rise`, `mask`, `settle`, `draw`) via `IntersectionObserver` (`rootMargin: "0px 0px -12% 0px"`, `threshold: 0.12`) plus a `1.25 * innerHeight` near-viewport scroll sweep; `ScrollVars` runs one `requestAnimationFrame` loop writing `--oh-progress`.
- **Reduced Motion & No-JS Fallbacks:** `@media (prefers-reduced-motion: reduce)` turns off smooth scroll, flattens `.oh-progress` (`transform: none`), clears `[data-oh-reveal]` and `[data-oh-hero]` animations/clip-paths (`opacity: 1`, `transform: none`), and disables `.oh-threshold-light` transitions; `Reveals` immediately sets `data-oh-in="true"` on all reveal nodes.

## Assets, Structure & Verification

- **Files (`src/app/(openhouse)/`):** `layout.tsx`, `openhouse/{page.tsx,tokens.css,base.css,openhouse.css,icon.svg,opengraph-image.tsx,DESIGN.md,PROMPT.md}`, `openhouse/brand/Logo.tsx`, `openhouse/forms/{booking.ts,booking.test.ts,BookingForm.tsx}`, `openhouse/motion/{Reveals.tsx,ScrollVars.tsx}`, and `openhouse/sections/{Hero,Outcomes,Fit,Process,BookingClose}.tsx`, plus `public/templates/openhouse/preview.svg`.
- **Unit & E2E Tests:** `src/app/(openhouse)/openhouse/forms/booking.test.ts` covers `validateBooking` error and valid paths; `tests/e2e/openhouse.spec.ts` verifies `"Turn more first clicks into good conversations."` `<h1>`, zero `<nav>` landmarks, checking `"Fill my calendar"` turning `.oh-door-status i` to `#D86B4A` (`rgb(216, 107, 74)`), local form submission displaying `"Door is open"` and `"Nothing was sent; this template is not connected yet."`, and `390×844` mobile layout without horizontal overflow.
