# PANCHRO: design notes

Dependencies: `lenis` (already in the workspace). Everything else is React, plain scoped CSS, and Next.js 16.

## Concept

**PANCHRO** is a fictional mail-in 35mm and 120 analog film developing, scanning, and print lab in Chicago. Instead of a generic service grid, the landing page pairs two real photographic rooms: deep ruby-red darkroom safelight (`#180605` / `#C82114`) breaking straight into crisp 5000K archival lightbox paper (`#F6F3EC`). Scrolling guides one exposed roll through a 24-frame chemical development bath, washes away the safelight, and lands on bright color positives ready for print.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| paper | `#F6F3EC` | 5000K archival lightbox ground |
| sheet | `#EFECE3` | contact-sheet background surface |
| white | `#FCFBF7` | button ink on accent fills and crisp control grounds |
| ink | `#120E0D` | film-base acetate black, contact-sheet borders, primary text on light |
| slate | `#574F4B` | secondary metadata and copy on light (AA) |
| rule | `#D4CEC2` | hairline section and ledger dividers |
| safelight | `#C82114` | primary darkroom safelight accent, grease-pencil marks, hover wipes |
| safelight-ink | `#9F180E` | AA small text and markers on light paper |
| darkroom | `#180605` | deep ruby-black hero stage and order drawer ground |
| darkroom-mid | `#2B0A07` | recessed roll-builder cabinet surface |
| ember | `#F28C28` | film-edge sprocket frame amber, telemetry readouts |
| amber-ink | `#9A530B` | AA amber text on light paper |
| fixer | `#176A63` | active status dot when the header crosses onto the lightbox |
| fog | `#BDB4AE` | secondary metadata on darkroom ground (AA) |
| safelight-error | `#F26B5E` | AA validation error text on darkroom |

## Typography

`Big Shoulders` (600/700/800/900) for stamped film-canister condensed display headlines and monumental footer wordmark; `IBM Plex Sans` (400/500/600) for quiet lab prose; `IBM Plex Mono` (400/500) for frame numbers (`04A`), chemistry timers, ISO ratings, temperatures, and slip counters.

## Signature Mechanic & Interactions

- `bath/choreography.ts` maps scroll progress `[0, 1]` across a pinned `520svh` track to 24 progressive studio photographs (`LOAD` → `DEVELOP` → `WASH` → `SCAN`), optical darkroom-to-lightbox transition, live 35mm sprocket rail travel, chemistry temp (`21.0 °C` → `38.0 °C` → `22.0 °C`), and frame counter.
- `bath/bus.ts` publishes discrete beat transitions, frame stamp, and header polarity to `Header.tsx` without per-frame React re-renders.
- `lab/PushPullLab.tsx` swaps real matched `-1 / 0 / +1 / +2` stop photographs across three chemistry lines (`C-41 Color`, `HP5 B&W`, `ECN-2 Cinema`) with a pointer-tracking 8× magnifying loupe on fine-pointer desktops.
- `sheet/ContactSheet.tsx` mounts six Chicago analog plates with grease-pencil oval loop SVG animation (`stroke-dashoffset`) synced to the Mail-In Slip drawer, plus a keyboard-accessible lightbox (`←`/`→`, `Escape`).
- `slip/MailOrderSection.tsx` frames the unobstructed walnut darkroom closing bench photograph with live roll pricing/turnaround math and a deterministic local demo mailer code generator (`PN-XXXX`, zero network calls), while the six neutral daylight RGBA cutouts rest cleanly across the 5000K paper benches.

## Imagery

Cohesive 4K analog film photography generated with Google's `gemini-nano-banana-3` (`docs/image-prompts/panchro.md`), reference-chained from two master room anchors (`anchor-darkroom` and `anchor-lightbox`), visually inspected frame by frame, alpha-trimmed for RGBA cutouts, and shipped as compressed WebP and AVIF at display widths.

## Before commercial use

1. Replace the fictional Chicago address (`2148 N Milwaukee Ave`), pricing in `lab/exposures.ts` / `slip/state.ts`, and local demo mailer flow with a real shipping label and checkout backend.
2. Replace the showcase colophon notice in the footer.
