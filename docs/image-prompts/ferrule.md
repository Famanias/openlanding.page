# FERRULE image prompts

Model: `gemini-nano-banana-3` at `2K` via `POST /v1beta/interactions` (`Api-Revision: 2026-05-20`). One initial lighting exploration (`style-anchor`, retained as lighting/material reference only after noticing the anchor prompt leaked a pen onto the stone), followed by an empty `stage-slate` backdrop, `architect-pen` chained from `style-anchor`, sibling pens `ledger-pen` and `pocket-pen` chained from `architect-pen` for identical 0° scale and barrel silhouette, matching caps chained from their respective pens, and `desk-closing` chained from `stage-slate`, `architect-pen`, and `ink-bottle`.

| Asset | Aspect | Background | Reference | Output sizes | Logged cost |
|---|---|---|---|---|---|
| `style-anchor` (ref only) | 16:9 | opaque | none | not shipped | \$0.0775 |
| `stage-slate` | 16:9 | opaque | none | `800w`, `1600w` AVIF/WebP | \$0.0556 |
| `architect-pen` | 16:9 | transparent RGBA | `style-anchor` | `800w`, `1600w` AVIF/WebP | \$0.0629 |
| `ledger-pen` | 16:9 | transparent RGBA | `architect-pen` | `800w`, `1600w` AVIF/WebP | \$0.0615 |
| `pocket-pen` | 16:9 | transparent RGBA | `architect-pen` | `800w`, `1600w` AVIF/WebP | \$0.0601 |
| `ink-bottle` | 1:1 | transparent RGBA | `style-anchor` | `400w`, `800w` AVIF/WebP | \$0.0636 |
| `nib-macro` | 4:3 | transparent RGBA | `architect-pen` | `400w`, `800w` AVIF/WebP | \$0.0720 |
| `cotton-paper` | 16:9 | opaque | none | `800w`, `1600w` AVIF/WebP | \$0.0570 |
| `architect-cap` | 16:9 | transparent RGBA | `architect-pen` | `480w`, `960w` AVIF/WebP | \$0.0704 |
| `ledger-cap` | 16:9 | transparent RGBA | `ledger-pen` | `480w`, `960w` AVIF/WebP | \$0.0625 |
| `pocket-cap` | 16:9 | transparent RGBA | `pocket-pen` | `480w`, `960w` AVIF/WebP | \$0.0729 |
| `desk-closing` | 16:9 | opaque | `stage-slate`, `architect-pen`, `ink-bottle` | `800w`, `1600w` AVIF/WebP | \$0.0598 |

**Total API calls:** 12 (11 shipped assets + 1 initial style anchor; 0 retries required on any shipped asset) · **Total spend:** \$0.7757 (hard limit \$10.00, stop cap \$9.00).

## Shared art direction

Museum-grade luxury industrial macro studio photography. Single soft diffused warm-ivory key light from the upper left with crisp specular roll-off and deep cool obsidian rim separation. Strict palette harmony: inkstone obsidian (`#0C0D10`), warm cotton ivory (`#F1ECE2`), satin brushed brass (`#C4A15D`), matte charcoal resin (`#1B1D22`), burnished hammered copper (`#A86544`). Zero text, zero letters, zero numbers, zero engravings, zero logos, zero brand stamps, zero watermarks, zero purple or blue neon glow, razor-sharp focus edge to edge.

## Processing & alignment

1. Alpha-trimmed every pen and cap with `16px` margin; measured vertical barrel height and centerline excluding clips so every cap locks coaxially onto its pen barrel (`architect` `2383x298` / `ledger` `2383x296` / `pocket` `2384x299`).
2. `ink-bottle` centered on a square transparent canvas (`+48px` breathing margin).
3. Encoded all 11 shipped assets with `sharp` into responsive AVIF (`q=54–60`) and WebP (`q=82–86`) pairs.
4. Generated `src/app/(ferrule)/ferrule/opengraph-image.jpg` (1200×630) and gallery preview assets from the verified production build.
