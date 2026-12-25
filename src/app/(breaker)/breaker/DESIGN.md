# Breaker: design notes

Dependencies: `lenis` (already in the workspace). Everything else is React, Tailwind CSS v4, and plain CSS.

## Concept

An autonomous on-call coding agent should feel like engineered industrial protection, not a glowing chatbot. The entire landing page is built around a physical matte-steel circuit-breaker cabinet: at 03:14 UTC, `CKT-03 BILLING` trips down into safety orange, and scrolling swings the photographed steel door open on its hinge, traces the fault down the copper busbar to commit `8f3a91c`, seats a verified patch cartridge, and snaps the physical breaker back to green with zero engineers paged.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| enamel | `#E9E7E1` | sunlit wall ground |
| steel | `#D7D5CE` | recessed chassis and test bench surface |
| ink | `#121417` | baked charcoal steel cabinet, all primary typography |
| muted | `#52575F` | technical telemetry and secondary copy (AA on enamel) |
| paper | `#FAF9F6` | crisp spec cards, switch nameplates, text on ink |
| fault | `#E84112` | tripped breaker safety orange, alert fills, hover wipe |
| fault-ink | `#B62E08` | small fault text and form validation errors (AA on enamel) |
| live | `#0E7C42` | live emerald circuit indicators and verified patches |
| copper | `#B87344` | busbar trace accents matching photographed copper bars |

## Typography

`Archivo` (variable `wdth` axis, 62–125) for monumental engraved industrial headlines (`wdth` 110–122) and UI; `IBM Plex Mono` for circuit IDs (`CKT-03`), UTC timestamps, commit hashes, and code diffs.

## Signature Mechanic & Motion

- `panel/stage.ts` maps normalized scroll progress `[0, 1]` across four physical beats: `opening` (`0.03–0.28`, left-hinged 3D door swing `0° → 108°`), `tracing` (`0.26–0.54`, fault pulse down Busbar #3), `patching` (`0.54–0.78`, copper cartridge seats and sandbox test count climbs `0 → 42/42`), and `restored` (`0.81–1.00`, `CKT-03 BILLING` snaps back UP and header LEDs flip all green).
- One `requestAnimationFrame` scroll listener updates transforms and CSS custom properties directly; React state only updates on discrete phase or tripped-state transitions (`panel/bus.ts`).
- `lab/BreakerLab.tsx` mounts four pixel-registered photographed circuit breakers (`breaker-up` / `breaker-down` sharing identical `542×2265` alpha geometry) you can trip by hand to watch the 3-step reproduce/patch/verify flow and throw back on.
- `guardrails/Guardrails.tsx` puts four machined DIP switches over a photographed anodized aluminum faceplate to configure deployment authority live.
- Under `prefers-reduced-motion: reduce` or `<noscript>`, nothing is pinned: the cabinet renders open with full controls and instant state transitions.

## Imagery

Seven studio photographs generated with Google's `gemini-nano-banana-3` at 2K from one coherent Swiss industrial hardware shoot (`docs/image-prompts/breaker.md`), shipped as compressed AVIF with WebP fallback at display dimensions.

## Before commercial use

1. Replace the fictional incident telemetry and repository connect demo in `sections/Connect.tsx` with a real OAuth / GitHub App install flow.
2. Replace `.example` placeholder emails and remove the fictional showcase notice in the footer.
