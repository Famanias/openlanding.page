# Breaker image prompts

Model: `gemini-nano-banana-3` at `2K` via `POST /v1beta/interactions` (`Api-Revision: 2026-05-20`). Generate `panel-door` first as the master lighting/material anchor, attach it when generating `panel-bay`, `breaker-up`, and `cabinet-calm`, edit `breaker-down` directly from `breaker-up` for 0px silhouette drift, and attach `panel-bay` when generating `fuse-module` and `dip-rail`.

| Asset | Aspect | Background | Reference | Output sizes | Logged cost |
|---|---|---|---|---|---|
| `panel-door` | 4:3 | opaque | none (anchor) | `800w`, `1600w` AVIF/WebP | \$0.0621 |
| `panel-bay` | 4:3 | opaque | `panel-door` | `800w`, `1600w` AVIF/WebP | \$0.0702 |
| `breaker-up` | 2:3 | transparent RGBA | `panel-door` | `240w`, `480w` AVIF/WebP | \$0.0666 |
| `breaker-down` | 2:3 | transparent RGBA | `breaker-up` (edit) | `240w`, `480w` AVIF/WebP | \$0.0591 |
| `fuse-module` | 1:1 | transparent RGBA | `panel-bay` | `240w`, `480w` AVIF/WebP | \$0.0611 |
| `dip-rail` | 16:9 | opaque | `panel-bay` | `800w`, `1600w` AVIF/WebP | \$0.0606 |
| `cabinet-calm` | 16:9 | opaque | `panel-door` | `800w`, `1600w` AVIF/WebP | \$0.0560 |

**Total API calls:** 7 (0 retries required after visual inspection) · **Total spend:** \$0.4358 (hard limit \$10.00, stop cap \$9.00).

## Shared art direction

Medium-format architectural industrial product photography, Swiss Dieter Rams precision aesthetic, crisp diffused north-window daylight from upper left, clean subtle realistic metallic speculars and fine powder-coated micro-texture. Strict colour palette matching one sunlit studio: warm enamel grey-beige (`#E9E7E1`), matte brushed aluminum (`#D7D5CE`), baked charcoal steel (`#121417`), machined satin copper (`#B87344`), safety orange (`#E84112`), and emerald status green (`#0E7C42`). Zero printed text, zero numbers, zero letters, zero logos, zero brand stickers, zero watermarks, zero purple or blue neon glow, razor-sharp focus edge to edge.

## Processing

1. `panel-bay` symmetrically cropped (`left=248, width=1840, height=1752`) so Busbar #3 remains centered at exact `50.0%` with zero door-edge artifact on the left.
2. `panel-door` cropped cleanly to the matte-steel enclosure (`left=492, top=174, width=1358, height=1414`), preserving both left hinges, right handle, and recessed fault sight-slit.
3. `breaker-up` and `breaker-down` share an identical alpha trim box (`left=561, top=116, width=542, height=2265`, 0px offset between states).
4. `fuse-module` trimmed symmetrically around its opaque silhouette (`left=773, top=180, width=502, height=1688`).
5. All 7 assets encoded with `sharp` to compressed AVIF + WebP at their display sizes.
