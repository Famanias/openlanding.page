# Breaker: sleep through the incident.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/breaker` for **Breaker**, a fictional autonomous on-call and self-healing production coding agent. The only runtime dependency beyond React is `lenis`. All code stays inside `src/app/(breaker)/`, all images inside `public/templates/breaker/`. Images only, no video, no external runtime requests.

## Central idea

Production protection works like a circuit breaker. At 03:14 UTC, `CKT-03 BILLING` trips down into safety orange. Scrolling swings a studio-photographed matte-steel electrical cabinet door open on its left hinge, reveals five real DIN-rail circuit breakers mounted over five copper busbars, traces the fault down Busbar #3 to commit `8f3a91c`, seats a photographed copper patch cartridge as 42/42 sandbox tests pass, and physically snaps the `BILLING` toggle back UP to green with zero engineers paged.

## Brand and tokens

- **Voice:** calm, deadpan, hardware-exact engineering copy. Very little text on screen. "Sleep through the incident." "Trip one. Watch it heal." "Rules in steel." "Keep your phone quiet."
- **Palette:** warm enamel `#E9E7E1`, brushed steel `#D7D5CE`, cabinet ink `#121417`, muted slate `#52575F`, crisp paper `#FAF9F6`, tripped safety orange `#E84112`, AA fault ink `#B62E08`, live emerald `#0E7C42`, satin copper `#B87344`. No purple gradients, no glass dashboards, no three-card feature grids.
- **Type (via `next/font/google`):** `Archivo` with variable `wdth` axis for tight industrial display headings (`wdth` 110–122) and UI; `IBM Plex Mono` for circuit IDs, UTC clocks, commit hashes, and diffs.
- **Shape & controls:** 3px corners, 2px steel borders, 4px mechanical bottom bevels that depress on press, and hover wipe fills gated behind `(hover: hover) and (pointer: fine)`.

## Sections

1. **Header:** Fixed bar with the inline SVG breaker mark + `BREAKER` lockup, a live five-LED circuit busbar strip (`API`, `AUTH`, `BILLING`, `QUEUE`, `EDGE`) synchronized with the scroll sequence, rolling mono nav links, and a machined `Connect repo` CTA.
2. **The 03:14 Panel Reset (hero + pinned 410svh scroll track):** Editorial headline and live phase readout beside a 3D perspective steel cabinet (`perspective: 1800px`). Scroll drives four pure mathematical phases (`panel/stage.ts`): door hinge swing (`0° → 108°`), Busbar #3 orange fault trace, copper fuse cartridge seating + 4-line surgical diff + `42/42` test counter, and mechanical breaker restoration (`03:15 UTC · 0 ENGINEERS PAGED`).
3. **Interactive Trip Lab:** Four clickable studio-photographed circuit breakers (`Null Guard`, `Pool Leak`, `Retry Storm`, `Schema Drift`). Click any green switch to trip it down into safety orange, watch Breaker run its 3-step trace (`Reproduce → Patch → Verify`), inspect the diff, and throw the switch back ON (or enable `Auto-throw after verify`).
4. **Hardware DIP-Switch Guardrails:** Four tactile mechanical DIP switches (`Draft PR Only`, `5% Canary Gate`, `15s Auto-Rollback`, `Ephemeral Sandbox`) mounted over a photographed brushed-aluminum faceplate, updating live posture code, time to green, blast radius, and pager policy (`guardrails/policy.ts`).
5. **Connect & Footer:** Wide sunlit control-room cabinet photograph with clean enamel wall space on the left for a host selector (`GitHub`, `GitLab`, `GitHub + Linear`) and client-validated work email input that stamps a deterministic local demo serial ticket (`BK-GH-XXXX`) without network calls, above a dark charcoal colophon footer with oversized `BREAKER` display wordmark.

## Motion, mobile, and accessibility

- Lenis smooths desktop wheel scrolling; touch remains native.
- One `requestAnimationFrame` scroll loop updates transforms and custom properties directly; React state only flips on discrete phase/tripped changes via `panel/bus.ts`.
- Under `prefers-reduced-motion: reduce` or disabled JavaScript, the hero unpins cleanly with the steel door open, provides a manual button to toggle the fault/restored state, and keeps every interactive lab switch, DIP guardrail, and form functional.
- Zero horizontal overflow down to 375px.

## Assets and verification

One cohesive medium-format Swiss industrial hardware studio shoot with Google's `gemini-nano-banana-3` at 2K (`panel-door`, `panel-bay`, pixel-registered transparent `breaker-up` & `breaker-down`, transparent `fuse-module`, `dip-rail`, `cabinet-calm`), cropped tightly and shipped as responsive AVIF + WebP (`240w`/`480w` and `800w`/`1600w`). Unit-test stage maths, incident transitions, guardrail policies, and form validation; verify desktop, mobile 375px, reduced motion, no-JS, keyboard access, and clean console in Playwright.
