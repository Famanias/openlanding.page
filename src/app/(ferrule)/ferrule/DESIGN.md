# FERRULE: design notes

Dependencies: `lenis` (already in the workspace). Everything else is React, Tailwind CSS v4, and plain CSS.

## Concept

**FERRULE** is a fictional precision brass fountain pen and archival ink atelier (Bath & Kyoto). Rather than a generic catalog grid, the page stages three instruments across an obsidian inkstone writing stage (`The Architect`, `The Ledger`, `The Forge`). Scrolling glides through all three chapters: each cap slides smoothly clear of its 14k gold nib along the barrel axis, a drafting caliper dims away as the pen settles into a writing pitch, and a live tapered calligraphic ink stroke flows across the slate in the currently selected ink color.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| obsidian | `#0C0D10` | primary dark inkstone stage and footer ground |
| slate-deep | `#14161B` | slide-over desk tray and form field surfaces |
| graphite | `#191B20` | primary text and buttons on cotton rag paper |
| cotton | `#F1ECE2` | crisp copy on dark and Ink Lab cotton-paper surface |
| pewter | `#A39C90` | muted metadata and body copy on obsidian (AA) |
| paper-muted | `#544F47` | muted metadata and copy on cotton rag (AA) |
| brass | `#C4A15D` | primary hairline, tab rule, caliper ticks, active grind fill |
| copper | `#B86F4B` | accent glow for The Forge |
| iron-gall / light | `#4E6178` / `#2D3A4B` | archival blue-black ink swatch (dark stage / paper) |
| oxblood / light | `#C24A55` / `#8F2730` | archival crimson ink swatch (dark stage / paper) |
| prussian / light | `#4F89B8` / `#255A82` | mineral cobalt ink swatch (dark stage / paper) |
| pine-gall / light | `#4B9475` / `#245B46` | botanical green ink swatch (dark stage / paper) |
| error-dark | `#E06B60` | AA form validation error text on obsidian |

## Typography

`Cormorant Garamond` (400/500/600, italic) for sculpted display titles and engraved prices; `DM Sans` for quiet crisp UI copy; `JetBrains Mono` for instrument codes, millimeter calipers, weights, nib widths, and tray counters.

## Signature Mechanic & Interactions

- `instruments/choreography.ts` maps scroll progress `[0, 1]` across a pinned `540svh` track into three continuous chapter frames: cap slide-off uncap, pen writing pitch, specular gleam sweep, live SVG calligraphic ink stroke reveal, and vertical chapter handoff.
- `instruments/bus.ts` publishes discrete chapter index, beat label (`SEALED` / `UNCAP` / `INKING` / `POISED`), and stage visibility to the sticky header without per-frame React re-renders.
- Selecting any archival ink swatch (`Iron Gall`, `Oxblood`, `Prussian`, `Pine Gall`) re-inks the live SVG ribbon across every instrument chapter, updates the Ink Lab specimen bench, pulses the header ink indicator dot, and tags items added to the tray.
- `inks/InkLab.tsx` flips the canvas to sunlit warm cotton-rag paper, pairing our transparent `nib-macro` and `ink-bottle` studio cutouts with live nib-grind width switching (`EF 0.3` / `F 0.45` / `M 0.6` / `Stub 1.1`).
- `tray/TrayDrawer.tsx` manages SKU + grind + ink combinations cleanly via `tray/state.ts` with Escape/backdrop dismissal and live subtotals.
- `atelier/AtelierFooter.tsx` validates engraving style, monogram initials, and email locally to issue a deterministic demo bench ticket (`FR-IN-XXXX`, zero network calls).

## Imagery

Cohesive macro studio photography generated with Google's `gemini-nano-banana-3` at 2K (`docs/image-prompts/ferrule.md`) using reference chaining from one master lighting world, tightly alpha-trimmed and shipped as compressed AVIF and WebP at display widths.

## Before commercial use

1. Replace the fictional workshop addresses (`18 Walcot Yard, Bath` / `Sakyo-ku, Kyoto`), prices, and local demo tray/commission flow with a real storefront and checkout backend.
2. Replace the showcase colophon notice in the footer.
