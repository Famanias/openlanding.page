# FERRULE: turned brass fountain pens & archival inks.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/ferrule` for **FERRULE**, a fictional precision fountain pen and archival ink atelier in Bath and Kyoto. The only runtime dependency beyond React is `lenis`. Keep all source code inside `src/app/(ferrule)/` and all images inside `public/templates/ferrule/`. Images only, no video, no external runtime requests.

## Central idea

A three-chapter dark obsidian inkstone showcase inspired by museum studio cinematography. Scrolling glides through `The Architect` (solid hexagonal brass), `The Ledger` (fluted obsidian ebonite), and `The Forge` (hand-hammered copper). Inside each chapter, the photographed matching cap slides straight off the 14k gold nib along the barrel axis, drafting calipers fade in and out, the pen pivots into a writing pitch, and a live tapered SVG calligraphic ink stroke draws across the slate in the currently selected archival ink color.

## Brand and tokens

- **Voice:** quiet, exact, sculptural copy with very little text on screen. "The Architect." "The Ledger." "The Forge." "Four inks. No bleed." "Tuned to your hand."
- **Palette:** obsidian `#0C0D10`, deep slate `#14161B`, graphite `#191B20`, cotton rag `#F1ECE2`, pewter `#A39C90`, paper muted `#544F47`, satin brass `#C4A15D`, burnished copper `#B86F4B`, Iron Gall `#4E6178` / `#2D3A4B`, Oxblood `#C24A55` / `#8F2730`, Prussian `#4F89B8` / `#255A82`, Pine Gall `#4B9475` / `#245B46`, AA error `#E06B60`. No purple gradients, no glass dashboards, no centered three-card grids.
- **Type (`next/font/google`):** `Cormorant_Garamond` (`400`, `500`, `600`, italic) for display titles and prices; `DM_Sans` for UI copy; `JetBrains_Mono` for instrument numbers, millimeter calipers, weights, nib widths, and tray counters.
- **Controls:** crisp 1px hairline borders, upward brass/ink hover fill wipes gated behind `(hover: hover) and (pointer: fine)`, tactile press depression on every button and stepper, sliding hairline tab underline, and ink-dot bloom pulse on swatch changes.

## Sections

1. **Header & Sliding Tab Rail:** Fixed obsidian bar with inline SVG fountain-nib mark + `FERRULE` wordmark, primary anchors (`Instruments`, `Inks`, `Atelier`), live active-ink dot pill, and `Tray (00)` drawer toggle. Beneath it sits a hairline-separated tab rail (`01 ARCHITECT` | `02 LEDGER` | `03 FORGE`) with a sliding underline synced to scroll and a discrete beat readout (`SEALED`, `UNCAP`, `INKING`, `POISED`).
2. **Pinned 3-Chapter Instrument Stage (`540svh`):** Dark obsidian honed-slate photography protected by a left directional scrim so every headline and button holds strong WCAG AA contrast. Scroll drives `instruments/choreography.ts` directly via one `requestAnimationFrame` loop (cap slide-off, specular gleam sweep, pen pitch, caliper fade, SVG ink ribbon draw, vertical chapter cross-slide). Each chapter includes ink swatch preview dots, nib-grind selector (`EF 0.3`, `F 0.45`, `M 0.6`, `Arch 0.9`, `Stub 1.1`), quantity stepper, and `Add to tray`.
3. **Archival Ink Lab (`Four inks. No bleed.`):** Contrast shift onto warm archival cotton-rag paper photography (`#F1ECE2`). Features a transparent macro gold-nib cutout poised beside a live animated SVG stroke specimen reacting to all four archival inks and four nib grinds, paired with a faceted crystal ink-bottle studio cutout, live label swatch ring, and `Add bottle to tray`.
4. **Bench Commission & Colophon Footer (`Tuned to your hand.`):** Wide moody walnut-and-slate studio photograph with calm obsidian negative space on the left for engraving style selection (`Initials`, `Date mark`, `No stamp`), optional hand-angle note, and client-validated email reservation stamping a deterministic local demo ticket (`FR-IN-XXXX`) with zero network calls, above a dark colophon footer with monumental `FERRULE` display wordmark.
5. **Slide-Over Order Tray Drawer:** Accessible dialog (`aria-modal="true"`, Escape/backdrop dismissal, focus return) listing added instruments (with chosen grind and ink) and bottled inks, quantity steppers, remove button, live subtotal, and demo notice.

## Motion, mobile, and accessibility

- Lenis smooths fine-pointer desktop wheel scrolling; touch remains native.
- One `requestAnimationFrame` loop writes transforms, opacity, and SVG `stroke-dashoffset` directly; React updates only on discrete chapter/beat changes via `instruments/bus.ts`.
- Under `prefers-reduced-motion: reduce` or disabled JavaScript, the `540svh` track unpins cleanly into three readable vertical plates with complete ink strokes, full controls, and zero motion loops.
- Zero horizontal overflow down to 375px.

## Assets and verification

Cohesive dark-studio macro shoot generated with Google's `gemini-nano-banana-3` at 2K (`stage-slate`, three uncapped pen + matching cap transparent RGBA pairs, `ink-bottle`, `nib-macro`, `cotton-paper`, and `desk-closing`), reference-chained from one lighting world, tightly alpha-trimmed, and encoded as responsive AVIF + WebP. Unit-test choreography math, tray state, and commission validation; verify desktop, mobile 375px, reduced motion, no-JS, and clean console in Playwright.
