# PANCHRO: mail-in 35mm & 120 analog film lab.

Build an isolated Next.js 16 / React 19 / TypeScript / plain scoped CSS landing page at `/templates/panchro` for **PANCHRO**, a fictional mail-in 35mm and 120 analog film developing, scanning, and print lab in Chicago. The only runtime dependency beyond React is `lenis`. Keep all source code inside `src/app/(panchro)/` and all images inside `public/templates/panchro/`. Images only, no video, no external runtime requests.

## Central idea

A dual-room analog photography journey connecting ruby-red darkroom safelight (`#180605` / `#C82114`) straight into crisp 5000K archival lightbox paper (`#F6F3EC`). Scrolling scrubs a 24-frame reference-chained darkroom photograph sequence (`LOAD` → `DEVELOP` → `WASH` → `SCAN`) while the room opens optically from crimson darkroom light into daylight white, revealing positive frames ready for proof prints.

## Brand and tokens

- **Voice:** quiet, exact darkroom language with minimal on-page copy. "Shoot it. Mail it." "Run at 38.0 °C." "Pulled clean." "Back in two days." "Push it two stops. See the grain." "Circle a frame. Print it on rag." "Drop it in the post."
- **Palette:** paper `#F6F3EC`, sheet `#EFECE3`, white `#FCFBF7`, ink `#120E0D`, slate `#574F4B`, rule `#D4CEC2`, safelight `#C82114`, safelight-ink `#9F180E`, darkroom `#180605`, darkroom-mid `#2B0A07`, ember `#F28C28`, amber-ink `#9A530B`, fixer `#176A63`, fog `#BDB4AE`, safelight-error `#F26B5E`. Zero purple gradients, zero glass dashboards, zero centered three-card grids.
- **Type (`next/font/google`):** `Big_Shoulders` (`600`, `700`, `800`, `900`) for stamped film-canister display titles and monumental footer wordmark; `IBM_Plex_Sans` (`400`, `500`, `600`) for lab copy; `IBM_Plex_Mono` (`400`, `500`) for frame numbers, temperatures, timers, ISO stops, and slip counters.
- **Controls:** sharp 1px architectural hairlines, upward safelight/ink hover fill wipes gated behind `(hover: hover) and (pointer: fine)`, tactile active depression, sliding tab underline, shutter flash on stock/stop switch, and grease-pencil oval loop SVG draw on print marks.

## Sections

1. **Fixed Lab Header & Beat Rail:** Shifts seamlessly from darkroom ruby to 5000K lightbox paper based on scroll polarity. Includes inline SVG film-frame aperture mark + `PANCHRO` wordmark, live status indicator dot (`safelight` → `fixer` teal), anchor links (`Push/Pull`, `Contact Sheet`, `Mail a Roll`), `Slip (00)` drawer button, and hairline beat jump rail (`00A LOAD` | `01A DEVELOP` | `02A WASH` | `03A SCAN`).
2. **Pinned 24-Frame Darkroom-to-Lightbox Stage (`520svh`):** Scroll scrubs 24 cohesive real studio photographs on a DPR-capped `<canvas>` backed by an instant SSR poster, accompanied by a right-edge 35mm sprocket rail, directional protective scrims transitioning dark→light, and live DOM-ref telemetry (`TEMP`, `TIME`, `FRAME`). Beat 0 holds semantic `<h1>` and `Mail a roll` / `Test push/pull` CTAs.
3. **Interactive Push / Pull Exposure Bench (`#lab`):** Bright 5000K lightbox paper with sliding underline tabs (`C-41 Color`, `HP5 B&W`, `ECN-2 Cinema`) and four exposure detents (`-1 PULL`, `0 BOX`, `+1 PUSH`, `+2 PUSH`) swapping 12 genuine matched studio plates. Includes a pointer-tracking 8× circular magnifying loupe on fine-pointer desktops, transparent loupe cutout prop, chemistry ledger, and `Use this recipe` shortcut synced to the roll builder.
4. **Archival Contact Sheet (`#sheet`):** 3×2 dark acetate proof board with sprocket strips and six cohesive Chicago analog frames. Clicking the frame number draws a red grease-pencil oval loop (`stroke-dashoffset`) and adds/removes an 8×10 rag print on the slip. Clicking a photo opens a keyboard-accessible lightbox modal (`←`/`→`, `Escape`).
5. **Mail-In Order Slip & Closing Bench (`#order`):** Moody walnut darkroom closing photograph left unobstructed across the right half (while the neutral-lit 35mm canister, spiral reel, thermometer, loupe, strip, and print-tong cutouts live harmoniously on the bright 5000K paper benches above). Live roll builder (`35mm`/`120`, chemistry, push/pull stop, `Web JPEG`/`16-Bit TIFF`, `Cut & sleeved`/`Uncut`, optional 4×6 prints, quantity stepper) with dynamic price and turnaround readout, `Add to slip`, and client-validated email reservation stamping a deterministic local demo mailer code (`PN-XXXX`) with zero network calls.
6. **Footer & Slide-Over Slip Drawer:** Monumental `PANCHRO` dark colophon footer with showcase notice, plus accessible slide-over slip drawer (`aria-modal="true"`, Escape/backdrop dismissal, focus return) managing rolls and prints.

## Motion, mobile, and accessibility

- Lenis smooths fine-pointer desktop wheel scrolling; touch stays native.
- One `requestAnimationFrame` loop updates `<canvas>`, scrim opacity, sprocket rail transform, and telemetry refs directly; React updates only on discrete beat/frame-stamp changes via `bath/bus.ts`.
- Under `prefers-reduced-motion: reduce` or disabled JavaScript, the track unpins cleanly into four readable vertical plates with static keyframe photography, zero loupe tracking, zero loops, and full interactive controls.
- Zero horizontal overflow down to 375px.

## Assets and verification

Cohesive 4K shoot generated with Google's `gemini-nano-banana-3` (`anchor-darkroom`, `anchor-lightbox`, `closing-bench`, 24 progressive `bath-01..24` scroll frames, 12 matched `pp-*` push/pull exposure plates, 6 `sheet-01..06` Chicago proof frames, and 6 native RGBA transparent studio cutouts), shipped as compressed responsive WebP + AVIF. Unit-test choreography math, exposure specs, and slip state; verify desktop, 375px mobile, reduced motion, no-JS, and zero console errors in Playwright.
