# Hoick: design notes

Dependencies: `npm i three lenis`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

To hoick is to pull something up sharply. The page is one house, and its roof can be pulled. The same model is the drawing, the building site, the showroom and the walk through the rooms, because that is what the product does.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| spruce | `#17342B` | text, footer |
| frost | `#F4F8F7` | page ground |
| string | `#D6156A` | actions, handle, front door, string lines |
| string deep | `#A80C50` | pressed buttons |
| white | `#FFFFFF` | dock, labels, text at night |

The sky colours in the CSS are only the starting values. `house/light.ts` replaces them on every change of time. Colours of building materials live in `house/` and are exempt from the palette check.

## Type

Roboto Flex, alone. `YTAS` (height of tall letters) and `YTUC` (height of capitals) follow the height of the roof through `--lift`.

## The house

- About 450,000 triangles, one mesh per material, all made in the browser at load. No model files.
- Units are metres. To change the house, change `house/plan.ts` and let the tests tell you what no longer fits.
- **The roof** is a line through five points plus a hip (`house/roof.ts`). The shader has the same formula, so walls, siding and tiles are cut to it without rebuilding anything.
- **The build** is a clock from 0 to 10. `WHEN` in `house/shell.ts` says when each trade arrives.
- **Light indoors** is calculated per room from its windows and lamps in `house/surface.ts`. Near a doorway the light of both rooms is mixed. Sunlight and its shadows come from one shadow map.
- **The section cut** counts surfaces in the stencil buffer and fills what is solid with pink.
- **The sky** is CSS behind a transparent canvas, so the headline can stand between the sky and the house.

## The stage

| Screens | What happens |
|---|---|
| 0 to 0.75 | headline, handle on the ridge |
| 1 to 3 | the cut goes down, the plan stands still |
| 3 to 4 | string lines on the lawn |
| 4 to 7 | the house is built and counted |
| 7 to 9.9 | dock: roof, cover, walls, time. Then evening |
| 9.9 to 15.9 | through the front door, all rooms, out over the balcony |
| 15.9 to 17.8 | sunrise, the end |

## Motion

| Element | Enter | Scroll-linked | Hover / focus | Press / state |
|---|---|---|---|---|
| Headline | pulled up | slides away | none | letters stretch with the roof |
| Handle | ring, four times | none | grows, arrow stretches | squeezes |
| Tiles | drop into place | build | none | ruffle while pulled, flip when swapped |
| Siding | none | build | none | replaced left to right |
| Buttons | none | none | top edge becomes a gable | edge dips |
| Dock | slides up | none | icons lift, name appears | price runs to its new value |
| Logo | none | none | roof is pulled up | none |

## Fallbacks

`still.ts` holds the page without its camera move. It is used for reduced motion, for `noscript` and when WebGL is missing or a frame takes longer than 0.6 seconds. The reduced-motion rule is inside the page and not in the layout, because the HTML download only takes the page.

## Images

Made with Google's `gemini-nano-banana-3`: surfaces (oak, brick, grass, timber, walnut, paving, linen, board, stone, shingle, bark, two rugs), plants and leaves, clouds, the far treeline, and five paintings. The `still*` pictures are renders of the page's own model.

## Before use as a real site

Set the address in `ui/Finale.tsx`, and replace the rates in `ui/price.ts`.
