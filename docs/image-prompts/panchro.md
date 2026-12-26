# PANCHRO image prompts

Model: `gemini-nano-banana-3` at `4K` via `POST https://generativelanguage.googleapis.com/v1beta/interactions` (`Api-Revision: 2026-05-20`). Reference-chained from two master room anchors (`anchor-darkroom` ruby safelight darkroom and `anchor-lightbox` 5000K archival frosted lightbox) so every plate, cutout, push/pull stop comparison, and scroll-scrubbed sequence frame shares one cohesive Chicago analog film lab world.

| Group | Assets | Aspect | Res | Background | Reference Chain | Shipped Formats |
|---|---|---|---|---|---|---|
| World Anchors | `anchor-darkroom`, `anchor-lightbox` | 16:9 | 4K | opaque | none | ref anchors (not duplicated on disk) |
| Closing Bench | `closing-bench` | 16:9 | 4K | opaque | `anchor-darkroom` | `800w`, `1600w` AVIF/WebP |
| Contact Sheet | `sheet-01` .. `sheet-06` | 3:2 | 4K | opaque | none (6 cohesive Chicago 35mm plates) | `800w`, `1600w` AVIF/WebP |
| Studio Cutouts | `cutout-canister`, `cutout-reel`, `cutout-loupe`, `cutout-thermometer`, `cutout-tongs`, `cutout-strip` | 1:1 / 4:3 | 4K | transparent RGBA | `anchor-darkroom` / `anchor-lightbox` | `320w`, `640w` alpha-trimmed AVIF/WebP |
| Push/Pull Lab | `pp-c41-{m1,0,p1,p2}`, `pp-bw-{m1,0,p1,p2}`, `pp-ecn2-{m1,0,p1,p2}` | 3:2 | 4K | opaque | `sheet-02` / `sheet-04` / `sheet-01` | `800w`, `1600w` AVIF/WebP |
| Bath Sequence | `bath-01` .. `bath-24` (4 acts × 6 chained frames: Load → Develop → Wash → Scan) | 16:9 | 4K | opaque | sequential frame-to-frame chain bridged to `anchor-lightbox` & `sheet-01` | `640w`, `1280w` WebP for fast 60fps canvas scrubbing |

## QA Redo Pass (10 targeted 4K replacements)

Every generated frame was inspected visually before shipping. Ten frames were re-shot and replaced to eliminate artifacts and sharpen narrative continuity:
- `cutout-tongs`: replaced multi-hinge/rivet geometry with classic one-piece bent brushed stainless-steel tongs with matte vermilion rubber tips.
- `bath-05`: lowered the spiral reel visibly two-thirds inside the open steel developing tank.
- `bath-07` & `bath-08`: replaced floating glass beaker with black nitrile-gloved hands gripping a smooth unmarked pouring beaker.
- `bath-11`: stood the brushed stainless dial thermometer cleanly upright inside the red tempering water tray.
- `bath-21`: centered the 8× viewing loupe directly atop the amber 35mm strip so the vivid Chicago elevated train blooms inside the convex optical lens.
- `pp-c41-m1`, `pp-c41-p2`, `pp-bw-m1`, `pp-bw-p2`: widened tonal/contrast/grain separation between `-1 PULL` and `+2 PUSH` stops.

**Total API calls:** 61 (51 initial + 10 targeted QA redos) · **Total spend:** \$7.4886 (minimum \$5.00, stop cap \$9.00, hard limit \$10.00).

## Shared art direction

Authentic Chicago independent analog film lab photography. Split dual-room lighting: deep ruby-red darkroom safelight (`#C82114`) over wet matte slate (`#180605`) and brushed stainless-steel Nikor tanks transitioning optically into bright 5000K frosted-glass daylight (`#F6F3EC`) and matte cotton sleeves. Organic Portra / HP5 / Vision3 grain, natural incandescent halation, crisp optical focus, zero text, zero brand names, zero logos, zero purple/cyan neon glow.

## Processing & sizing

1. Alpha-trimmed all 6 native RGBA studio cutouts with `sharp` (`threshold: 10`, `+24px` breathing margin).
2. Downsampled all 4K masters to exact display breakpoints: `640w`/`1280w` WebP for the 24-frame scroll sequence (`q=72–78`), `800w`/`1600w` AVIF (`q=55–56`) + WebP (`q=82`) for contact sheet, push/pull plates, and closing bench, and `320w`/`640w` AVIF (`q=58`) + WebP (`q=86`) for cutouts.
3. Captured `src/app/(panchro)/panchro/opengraph-image.jpg` (1200×630) and `public/gallery/panchro.webp` (880×495) + `public/templates/panchro/preview-1600.webp` from the verified production build.
