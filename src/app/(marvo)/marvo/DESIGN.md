# Marvo: design notes

Dependencies: `npm i lenis`. Everything else is React, Tailwind CSS v4, plain CSS and one WebGL2 shader.

## Concept

A car wash is the rare business you experience from inside, looking out through a screen. The page takes that literally.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| tomato | `#D3301D` | logo and every action |
| butter | `#FFD25E` | hanging signs, the button on the blue sky |
| foam | `#FF9DC4` | the details section, the edge of the squeegee |
| ink | `#07353C` | text |
| shade | `#1B4C5A` | page ground, wash menu on phones |
| tile | `#72ABAC` | behind the photographs of the tiled wall |
| dusk | `#4D5685` | behind the last photograph |
| white | `#FFFFFF` | text on red, sky and shade |

## The ride

`Ride` reads the scroll position once per frame and hands it to the renderer, which asks `rideAt(u)` what the glass should look like.

| Screens | What happens |
|---|---|
| 0 to 0.7 | dusty glass, the finger writes, the sponge rubs |
| 0.75 to 2.1 | jets, dust runs down, "Windows up." |
| 1.75 to 2.85 | foam comes down. The tunnel photo replaces the entrance at 3.05 |
| 3.35 to 5.2 | brushes close, scrub, part and clear the foam |
| 4.7 to 6.2 | rinse, "Breathe." |
| 5.8 to 7.05 | blower, glare. The road replaces the tunnel at 6.55 |
| 6.85 to 7.6 | "Squeaky." |

To change the outside photographs, update `VIEWS` in `ride/renderer.ts`: `focus` is the point the car drives towards, as a fraction of the photo. To change the car interior, update `CAR`: `slice` is the plain band that is allowed to stretch, across then down.

The six `ride/still-*` images are screenshots of the canvas itself, so retake them if you change the dust, the letters or the interior.

## Motion

| Element | Enter | Scroll-linked | Hover / focus | Press / state |
|---|---|---|---|---|
| Headline | written by a finger | washed away | rubbed by the sponge | none |
| Signs | swing down on rods | shown for their stretch of the ride | none | none |
| Brushes | none | close and part | none | spin while on screen |
| "Squeaky." | letters pop up in turn | none | letters tilt | none |
| Buttons | header button drops in when it is needed | none | squeegee crosses, label leans | squash |
| Wash bay brush | parked at the right | none | grab cursor | dragged, or sent across |
| Ticket | prints in steps | none | none | reprinted per wash |
| Wheel | none | rolls and comes clean | none | none |
| Close-ups | wiped in view on touch | none | wiped by the squeegee | toggled by keyboard |
| Foam drip | none | sags as it arrives | none | none |
| Pigeon | none | none | none | splat after 1.5 s |

## Images

The photographs were generated with Google's `gemini-nano-banana-3`: the building and the car interior first, then everything else from those two as references. The transparent layers use the model's native alpha channel.

## Before commercial use

1. Replace the address and the telephone number (555 01xx is reserved for fiction) in `sections/Finale.tsx`.
2. Replace the prices in `wash/menu.ts`.
3. Connect the ticket in `wash/WashBay.tsx` to a payment provider and your gate.
4. Replace the generated photographs with real ones, and remove the note in the footer.
