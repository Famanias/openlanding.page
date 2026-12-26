# CRUX: design notes

Dependencies: `lenis` (already in the workspace). Everything else is React, Tailwind CSS v4, and plain CSS.

## Concept

Most climbing gyms bury their best asset — the color-coded wall itself — inside generic membership boxes. **CRUX** turns the page into a sunlit Baltic birch plywood climbing wall photographed straight-on: scrolling climbs Problem 14 (`V4`) move by move from the start jug to the top finish rim, popping a chalk ring at the vermilion crux and flipping the route tape pill green on send.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| birch | `#DFD4C3` | primary page ground matching the sunlit birch wall |
| ply | `#EDE6DA` | alternating light plywood surface |
| chalk | `#FAF9F6` | crisp cards, magnesium tape, text on ink |
| ink | `#16181A` | rubber-sole charcoal borders, shadows, typography |
| slate | `#50555C` | secondary metadata and prose (AA on birch and ply) |
| cobalt | `#1D56D1` | V4–V5 overhang circuit, active links, focus ring |
| vermilion | `#DF3D26` | V6–V7 comp circuit and crux tape |
| vermilion-ink | `#B32B17` | AA form validation errors on light surfaces |
| pine | `#1F7A4F` | V0–V1 ladder circuit and confirmed send states |
| ochre | `#D69618` | V2–V3 technical slab circuit |

## Typography

`Bricolage Grotesque` (variable `wdth` and `opsz` axes) for bold sculptural headlines reminiscent of molded climbing holds; `Space Mono` for grades (`V4`), elevation (`4.5 m`), move counters (`03/05`), and timestamps.

## Signature Mechanic & Interactions

- `climb/route.ts` maps scroll progress `[0, 1]` smoothly across the 5-hold route: vertical wall pan, subtle crux zoom surge, SVG dashed chalk path draw (`stroke-dashoffset`), dual-ring chalk dust burst on Hold `04 CRUX`, and `TOP · SENT` lock at `4.5 m`.
- `climb/bus.ts` publishes discrete state transitions to the fixed header route pill without per-frame React re-renders.
- Clicking any hold directly on the hero wall triggers a tactile chalk-puff ring and micro-jiggle; under `prefers-reduced-motion: reduce`, clicking steps the problem manually.
- `board/ProblemBoard.tsx` mounts all four color-coded circuits simultaneously on one shared birch slab and spotlights the active circuit while dimming the others to `0.24` opacity.
- `passes/PassLedger.tsx` pairs the transparent chalk-bag studio cutout with live pass pricing and rental toggles.

## Imagery

Seven studio photographs generated with Google's `gemini-nano-banana-3` at 2K from one coherent Scandinavian bouldering shoot (`docs/image-prompts/crux.md`), shipped as compressed AVIF and WebP at display sizes.

## Before commercial use

1. Replace the fictional gym address (`44 Foundry Lane`), pass prices in `passes/pricing.ts`, and local booking demo in `booking/BookingFooter.tsx` with a real booking/waiver backend.
2. Replace the showcase notice in the footer.
