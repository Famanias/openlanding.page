# CRUX image prompts

Model: `gemini-nano-banana-3` at `2K` via `POST /v1beta/interactions` (`Api-Revision: 2026-05-20`). Generate `wall-slab` first as the lighting/surface anchor, attach it when generating `hold-cobalt`, `chalk-bag`, and `gym-floor`, and attach `hold-cobalt` when generating `hold-vermilion`, `hold-green`, and `hold-ochre` so every hold shares identical upper-left skylight, urethane pores, stainless bolt style, and magnesium chalk smudges.

| Asset | Aspect | Background | Reference | Output sizes | Logged cost |
|---|---|---|---|---|---|
| `wall-slab` | 3:4 | opaque | none (anchor) | `800w`, `1400w` AVIF/WebP | \$0.0574 |
| `hold-cobalt` | 1:1 | transparent RGBA | `wall-slab` | `240w`, `480w` AVIF/WebP | \$0.0626 |
| `chalk-bag` | 1:1 | transparent RGBA | `wall-slab` | `400w`, `800w` AVIF/WebP | \$0.0592 |
| `hold-vermilion` | 1:1 | transparent RGBA | `hold-cobalt` | `240w`, `480w` AVIF/WebP | \$0.0619 |
| `hold-green` | 1:1 | transparent RGBA | `hold-cobalt` | `240w`, `480w` AVIF/WebP | \$0.0640 |
| `hold-ochre` | 1:1 | transparent RGBA | `hold-cobalt` | `240w`, `480w` AVIF/WebP | \$0.0612 |
| `gym-floor` | 16:9 | opaque | `wall-slab`, `hold-cobalt` | `800w`, `1600w` AVIF/WebP | \$0.0589 |

**CRUX API calls:** 7 (0 retries required after visual inspection) · **CRUX spend:** \$0.4250 · **Session cumulative (breaker + crux):** \$0.8608 (hard limit \$10.00, stop cap \$9.00).

## Shared art direction

Architectural editorial studio photography for a modern Scandinavian indoor bouldering gym. Crisp diffused daylight from a high skylight on the upper left, honest tactile matte materials, subtle natural shadows to the lower right. Cohesive colour world: sunlit Baltic birch plywood (`#DFD4C3`), warm off-white plaster (`#EDE6DA`), magnesium chalk white (`#FAF9F6`), matte rubber charcoal (`#16181A`), cobalt blue (`#1D56D1`), dyno vermilion red-orange (`#DF3D26`), forest pine green (`#1F7A4F`), and ochre yellow (`#D69618`). Zero text, zero logos, zero people, zero neon or purple glow.

## Processing

1. Centered square alpha-trimmed crops (`28px` padding) on all four holds and `chalk-bag` so CSS percentage transforms rotate around exact hold mass centers.
2. Responsive AVIF + WebP encoded via `sharp` at display widths.
