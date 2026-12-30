# Kivver: design notes

Dependencies: `npm i three lenis`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

A care home has two stories: its own and the inspector's. A quilt patch has two sides. The page sews one to the other and lets you turn it over.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| nile | `#A6D3BB` | the wall, ground of the page |
| plum | `#3A1236` | text, footer |
| cherry | `#C13244` | actions, thread |
| butter | `#F0CF77` | the chosen side, hover |
| cloth | `#FFF8EC` | labels, panels |

Dyes of the fabrics live in `quilt/fabrics.ts` and are exempt from the palette check.

## The quilt

- One patch is one unit. The quilt is 13 by 13 and lies on a bed whose top is at y = 0.
- About 720,000 vertices, made in the browser in under two seconds. No model files.
- `aRest` is a vertex's place on the flat quilt, `position` is measured from there. To put something on the quilt, set `sewer.place` and add parts.
- Homes are data in `homes.ts`. `at` is the column and row of the patch. West is left and the Ohio River is at the top.
- To change what a need looks like, edit `sewHouse` in `quilt/house.ts`.

## The stage

| Screens | What happens |
|---|---|
| 0 to 0.8 | low over the hills, pull the quilt |
| 1.5 to 3.7 | from above, choose |
| 3.8 to 7.4 | a patch comes loose, turns over at 5.2 to 6, goes back |
| 7.5 to 9 | the needle sews a new home on |
| 9 to 11.2 | the camera leaves, and there is a room |

## Quality levels

0: full resolution up to 2x, contact shading, depth of field. 1: up to 1.5x. 2: no finishing pass, smaller shadows. 3: below screen resolution. A machine that needs more than 420 ms for a frame gets the pictures.
