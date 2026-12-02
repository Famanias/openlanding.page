# Sonde — Image & Visual Art-Direction Prompts

Sonde ships complete with zero external photographs: its signature halftone cloudscape, cross-modal aperture bands, and overnight watch horizons are rendered procedurally via WebGL2 shaders and deterministic SSR SVG posters (`mediaExempt: true`).

The prompts below capture the brand's exact art direction should you ever want optional high-resolution photographic cloud plates to process through `npm run images -- sonde` (saved into `assets/incoming/sonde/`).

## Style Preamble

Paste this preamble before every individual prompt:

> Minimalist fine-art atmospheric photography translated into high-contrast monochrome print halftone; deep obsidian night sky (`#0A0B0E`) transitioning downward into dramatic towering cumulus clouds lit from behind in warm bone ivory (`#EFECE0`) and pale silver (`#A4AAB8`), with cool midnight-cobalt shadows (`#2B4168`); crisp orthogonal circular dot-screen halftone texture, analog meteorological plate aesthetic, medium-format Leica clarity, ample dark quiet negative space in the upper 45% for clean white typography, strictly no text, no logos, no watermarks, no airplanes, no buildings, no people.

## Image Inventory

| Filename | Aspect Ratio | Where Used |
|---|---|---|
| `hero-cloudscape.png` | `16:10` | Optional fallback plate for Hero obsidian halftone window |
| `aperture-band.png` | `21:5` | Optional plate for Cross-Modal Aperture horizontal strip (`#modalities`) |
| `watch-dawn.png` | `16:5` | Optional plate for Overnight Watch horizon (`#watch`) |

## Prompts

### `hero-cloudscape.png`

Minimalist fine-art atmospheric photography translated into high-contrast monochrome print halftone; deep obsidian night sky (`#0A0B0E`) transitioning downward into dramatic towering cumulus clouds lit from behind in warm bone ivory (`#EFECE0`) and pale silver (`#A4AAB8`), with cool midnight-cobalt shadows (`#2B4168`); crisp orthogonal circular dot-screen halftone texture, analog meteorological plate aesthetic, medium-format Leica clarity, ample dark quiet negative space in the upper 45% for clean white typography, strictly no text, no logos, no watermarks, no airplanes, no buildings, no people. Wide 16:10 composition looking slightly upward at twin billowing stratocumulus formations flanking a calm dark sky opening along the bottom half of the frame, luminous ivory rims dissolving through ordered stippled cobalt dots into pure obsidian blackness above.

### `aperture-band.png`

Minimalist fine-art atmospheric photography translated into high-contrast monochrome print halftone; deep obsidian night sky (`#0A0B0E`) transitioning downward into dramatic towering cumulus clouds lit from behind in warm bone ivory (`#EFECE0`) and pale silver (`#A4AAB8`), with cool midnight-cobalt shadows (`#2B4168`); crisp orthogonal circular dot-screen halftone texture, analog meteorological plate aesthetic, medium-format Leica clarity, strictly no text, no logos, no watermarks, no airplanes, no buildings, no people. Ultra-wide 21:5 panoramic horizontal slice through bright cloud peaks breaking across deep obsidian storm pockets, high contrast dot-matrix transition running cleanly edge to edge so small white square interface tiles can float cleanly across the center line.

### `watch-dawn.png`

Minimalist fine-art atmospheric photography translated into high-contrast monochrome print halftone; deep obsidian night sky (`#0A0B0E`) transitioning downward into dramatic towering cumulus clouds lit from behind in warm bone ivory (`#EFECE0`) and pale silver (`#A4AAB8`), with cool midnight-cobalt shadows (`#2B4168`); crisp orthogonal circular dot-screen halftone texture, analog meteorological plate aesthetic, medium-format Leica clarity, strictly no text, no logos, no watermarks, no airplanes, no buildings, no people. Panoramic 16:5 horizontal atmospheric cross-section transitioning left-to-right from deep midnight cobalt dusk on the left to quiet moonlit silver at center and luminous warm ivory pre-dawn light along the right horizon, rendered in fine uniform circular halftone dots.

## Save & Process

Place optional generated images in `assets/incoming/sonde/` using the exact filenames above, then run:

```bash
npm run images -- sonde
```
