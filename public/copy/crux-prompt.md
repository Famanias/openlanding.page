# CRUX: find your crux.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/crux` for **CRUX**, a fictional sunlit indoor bouldering gym with 52 fresh problems reset every Thursday. The only runtime dependency beyond React is `lenis`. All code stays inside `src/app/(crux)/`, all images inside `public/templates/crux/`. Images only, no video, no external runtime requests.

## Central idea

The landing page is the climbing wall itself. An empty sunlit Baltic birch plywood wall photographed straight-on holds five real transparent studio-photographed climbing holds (`cobalt` start/sloper/volume, `vermilion` crux crimp, `green` top jug). As you scroll, the wall pans smoothly from floor pad to 4.5 m, a dashed chalk route line draws itself from hold `01` to `05`, a crisp chalk ring puffs behind the vermilion crux, and the header route pill flips emerald green on `TOP · SENT`.

## Brand and tokens

- **Voice:** crisp, understated gym copy with very little on-page text. "Find your crux." "Four circuits. Fifty-two lines." "Show up. Chalk up." "Grab a pad."
- **Palette:** sunlit birch `#DFD4C3`, pale ply `#EDE6DA`, magnesium chalk `#FAF9F6`, rubber charcoal `#16181A`, muted slate `#50555C`, cobalt `#1D56D1`, dyno vermilion `#DF3D26`, AA vermilion ink `#B32B17`, pine green `#1F7A4F`, ochre `#D69618`. Zero purple gradients, zero glass dashboards, zero three-card feature grids.
- **Type (`next/font/google`):** `Bricolage_Grotesque` (variable `wdth`, `opsz` axes) for sculptural display headings and body; `Space_Mono` (`400`, `700`) for grades, wall heights, move counters, and times.
- **Controls:** 2px charcoal borders, solid 4px bottom shadow bevels that depress on click, cobalt upward fill wipes gated behind `(hover: hover) and (pointer: fine)`, and tactile chalk-puff tap rings on every wall hold.

## Sections

1. **Header:** Fixed blurred birch bar with the inline SVG climbing-hold mark + `CRUX` lockup (flips cobalt → pine green on send), a live route-progress pill (`V4 · 0.9 M` → `TOP · SENT`), rolling mono nav links, and a `First climb` CTA.
2. **Problem 14 Climb (hero + pinned 400svh scroll track):** Display headline and active move beta tape card beside the towering birch climbing wall. Scroll drives `climb/route.ts` (`wallShiftPct`, `wallScale`, `traceLength`, `cruxBurst`, `heightMeters`, `sent`). Clicking any hold fires a tactile chalk-puff ring and micro-jiggle.
3. **Interactive Problem Board (`Four circuits. Fifty-two lines.`):** Switch between four real color-coded circuits (`V0–V1 Easy Ladder`, `V2–V3 Balance Slab`, `V4–V5 North Arete`, `V6–V7 Redline Dyno`). All 18 photographed holds sit on the same birch wall; selecting a tab spotlights that color's holds, dims the others to `0.24`, draws the route curve, and updates the beta dossier (setter, angle, moves, character).
4. **Chalk & Passes (`Show up. Chalk up.`):** Minimalist waxed-canvas chalk bag cutout beside an interactive pass ledger (`Day Pass`, `10-Climb Card`, `Monthly`) with animated total price and rental toggles (`passes/pricing.ts`).
5. **First-Climb Booking & Footer (`Grab a pad.`):** Full-bleed sunlit gym interior photograph with calm plaster wall space on the left for session slot selection (`Morning 07:00`, `Midday 12:30`, `Evening 18:30`) and client-validated email booking that stamps a local demo pass code (`CX-PM-XXXX`) with zero network calls, above a dark charcoal footer with oversized `CRUX` wordmark.

## Motion, mobile, and accessibility

- Lenis smooths fine-pointer desktop wheel scrolling; touch stays native.
- One `requestAnimationFrame` scroll loop updates transforms and SVG stroke dashoffset directly; React state updates only on discrete move or send transitions via `climb/bus.ts`.
- Under `prefers-reduced-motion: reduce` or disabled JavaScript, the climbing track unpins cleanly with the full route visible and adds a manual `Step to <hold>` button.
- Zero horizontal overflow down to 375px.

## Assets and verification

Seven cohesive studio photographs made with Google's `gemini-nano-banana-3` at 2K (`wall-slab`, four transparent RGBA climbing holds `hold-cobalt`, `hold-vermilion`, `hold-green`, `hold-ochre`, transparent `chalk-bag`, and sunlit `gym-floor`), trimmed cleanly and encoded as responsive AVIF + WebP. Unit-test climb maths, circuits, pricing, and validation; verify desktop, mobile 375px, reduced motion, no-JS, and clean console in Playwright.
