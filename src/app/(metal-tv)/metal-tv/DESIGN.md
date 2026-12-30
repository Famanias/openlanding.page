# Metal TV: design notes

Dependencies: `npm i three lenis`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

"You had to be there" is what you say when nobody recorded it. The page opens a second too late, in the rubble of a crash. Scrolling rewinds it, F8 saves it, and the same crash plays again inside the real app, until it no longer fits in the window.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| tv | `#F5820B` | sky and floor of the game, first and last section |
| glow | `#FFC23D` | the sun, light bricks, the "No" section |
| iron | `#23282D` | text, buttons, bricks |
| steel | `#AEB8C0` | light bricks, the F8 key |
| plate | `#E9EEF2` | chrome, the tools section |
| rust | `#A33F00` | shadows on orange, "No" |
| white | `#FFFFFF` | text on iron, lamps |

`#3A4249` and `#59636C` are only shades of the bricks and the sides of the key.

## Type

Anybody, alone. Its letters are rounded rectangles like the screen in the logo, and its width axis runs from 50% to 150%. Width is the page's one typographic device: the headline is squeezed while time runs backwards, and the chosen tool stretches while the others make room.

## The stage

`Stage` reads the scroll position once per frame and asks `momentAt(u)` in `stage/timeline.ts` what should be on screen.

| Screens | What happens |
|---|---|
| on load | the crash is already ending, the headline lands |
| 0 to 0.75 | headline squeezed and pulled up |
| 0.1 to 2.35 | the crash runs backwards, the camera goes round the tower |
| 1.9 to 2.95 | "Not anymore." |
| 2.75 to 3.7 | "Press it after it happens." and the key, pressed at 3.35 |
| 3.5 to 4.35 | the picture shrinks into the player of the app |
| 4.35 to 6.25 | the clip plays forwards and pieces fly out of the window |

- **The crash** is recorded, not simulated in the browser. `scripts/bake-metal-tv-crash.mjs` runs the physics once with Rapier and writes every pose to `crash.json` (gzipped inside, 140 KB). `crash/track.ts` reads any moment of it, so it plays in both directions and always ends the same.
- **Out of the window:** `crash/scene.ts` draws the scene twice. First inside the player's picture, then over the whole canvas with a clipping plane that keeps only what has passed the glass.
- **The app** is a screenshot. `stage/frame.ts` knows where its picture is. If you replace `player.webp`, update `PICTURE`. The lower half is swapped for one of ten captures in `player-strip.webp`, so the real playhead, clock and sound meters follow the scroll.

## Motion

| Element | Enter | Scroll-linked | Hover / focus | Press / state |
|---|---|---|---|---|
| Headline | slams down | squeezed, pulled up | none | none |
| Tower | falls | rewinds, replays | none | none |
| F8 key | rises | pressed by the scroll | sinks a little | goes down, also with the real F8 |
| Buttons | none | none | light sweeps over, sink a little | go all the way down |
| Notification | slides in | none | none | once per saved clip |
| Section edges | none | racks driven sideways | none | none |
| Logo | none | gear turns, name steps aside | name returns | none |
| Tools | none | scroll pins and steps through all four | word widens | word stretches, screen is wiped |
| Auto clips | none | full-bleed wipe shrinks into 2x2 grid | none | quiet clip-saved notification on land |
| Drive / Phone / Discord | none | sticky right showcase slides and fans | none | none |
| "No" words | none | knocked over by a ball | none | none |
| Robot | none | none | none | jumps off the key |

With reduced motion, without JavaScript or without WebGL, `still.ts` replaces the stage with two still screens. The words then stay standing, and without JavaScript the four tool screens stand below each other.

## Images

- **App:** `player`, `player-strip`, `find`, `cut`, `hide`, `send`, `toast`, `toast-auto`, `phone-drive`, `phone-library`, `phone-player` and `discord-clip` are captures of Metal TV. Nothing in the PC or phone UI was drawn or generated.
- **Auto Clips:** `auto-rivals-1`, `auto-valorant`, `auto-league` and `auto-rivals-2` show gameplay highlights from Valorant, Marvel Rivals and League of Legends.
- **Game:** the crash clip in the PC screens is this page's own scene. The other PC clips are invented games.
- **Robot and ball:** `robot-*`, `ball` and `rubble*` are renders of the page's own models.

## Before use as the real site

1. Take the screenshots again when the app changes.
