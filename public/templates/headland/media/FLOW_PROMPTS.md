# Headland Google Flow Media Swap Guide

Drop your Google Flow generated `.jpg` / `.webp` photos or looping `.mp4` videos into `public/templates/headland/media/` and set the matching `videoSrc` or `imageSrc` path inside `src/data/mediaManifest.ts`.

Every `<MediaSlot>` automatically:
- Plays muted looping `<video>` clips with the still photograph as `poster`
- Shows a quiet pill Pause/Play toggle whenever a video clip is active
- Falls back to the static photograph when `prefers-reduced-motion: reduce` is enabled

## Recommended Google Flow Video & Photo Slots

| Slot Key | Aspect | Suggested File | Google Flow Prompt |
| --- | --- | --- | --- |
| `hero-weekender` | `16:9` | `hero-harbor-pier.mp4` | Slow 6-second tripod coastal shot on pale sunlit Maine granite pier, gentle sea mist drifting behind a waxed olive canvas weekender with rain beads on the fabric and warm bridle leather handles, bright coastal gallery daylight. |
| `pack-harbor-38l` | `4:3` | `pack-harbor-38l.mp4` | Slow studio turntable reveal of a 38L waxed olive canvas weekender duffel on pale limestone plinth in sunlit gallery window light, crisp brass buckles and bridle leather straps. |
| `pack-rolltop-24l` | `4:3` | `pack-rolltop-24l.mp4` | Soft natural daylight studio pan across a 24L storm-slate waxed canvas rolltop backpack on travertine stone, solid brass G-hook clasp and bridle haul loop. |
| `pack-locker-45l` | `4:3` | `pack-locker-45l.mp4` | Bright coastal gallery tracking shot along a 45L warm saddle-ochre waxed canvas expedition duffel with English bridle cross-straps and brass nameplate. |
| `craft-duck` | `4:3` | `craft-duck.mp4` | Macro slow-motion studio clip of clear water droplets rolling off 18 oz waxed olive shelter duck canvas on a sunlit oak sail-loft table. |
| `craft-liner` | `4:3` | `craft-liner.mp4` | Crisp close-up atelier clip tracing a matte RF-welded 420D TPU waterproof inner seam under soft coastal studio light. |
| `craft-brass` | `4:3` | `craft-brass.mp4` | Macro sunlit detail glide over a heavy sand-cast solid unlacquered brass roller buckle and corner rivets on warm leather. |
| `craft-leather` | `4:3` | `craft-leather.mp4` | Close-up workshop clip of a craftsperson hand-burnishing an 11 oz English bridle leather handle edge with warm beeswax in window light. |
| `dispatch-0142` | `16:10` | `dispatch-0142.mp4` | Calm documentary handheld clip of a weathered waxed olive weekender resting on a wooden coastal ferry bench as pale Atlantic harbor mist passes behind. |
| `dispatch-0289` | `16:10` | `dispatch-0289.mp4` | Clean editorial clip of a structured storm-slate waxed rolltop sliding smoothly into a bright regional jet overhead bin. |
| `dispatch-0317` | `16:10` | `dispatch-0317.mp4` | Warm sunlit workbench clip brushing melted Martexin beeswax balm onto a weathered ochre canvas pack shell. |
