# Largo: design notes

Dependencies: `npm i lenis`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

The scroll is the crane, and the brand promise is a speed limit. Scroll gently and the piano hangs still; rush and it swings.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| stucco | `#DE9A97` | the house, page background |
| ink | `#1B1012` | text, the lift buttons |
| ivory | `#F6EFE4` | painted lettering, plates, keys |
| red | `#C4271C` | slings and every action |
| oxblood | `#7D150F` | underside of red buttons |
| lacquer | `#0D0A0B` | the keyboard section |
| brass | `#C9A25B` | fallboard lettering only |
| dusk | `#3A3445` | behind the last photograph |

The remaining values (`#E9DFCF`, `#E2D6C3`, `#CDBFA9`, `#2C2627`, `#000000`) only shade the piano keys.

## The mechanic

`Hoist` reads the scroll position and splits it into rise, open, lower and release (`hoist/stage.ts`).

- The wall, the painted sign and the crew share one downward slide; the crew moves 14% faster because they stand nearer.
- The room is a second layer clipped to the open window, whose clip grows to the full screen. `.lg-frame` follows the same rectangle to give the opening its joinery.
- The piano is two images in register, the bare instrument and its slings, so the slings can leave on their own.
- The load rotates about a point 70svh above the ring, which is why a small angle reads as a long cable.

If you replace the house photograph, update `WINDOW`, `LEANS` and `STOREYS`. They are fractions of that image.

## Motion

| Element | Enter | Scroll-linked | Hover / focus | Press / state |
|---|---|---|---|---|
| Wordmark | letters broaden from narrow | narrows with scroll speed | none | none |
| Piano | dropped in from the crane | rise, enter, lower | grab cursor | swings when clicked |
| Tempo plate | none | bpm and name | none | turns red at Presto or when poked |
| Buttons | none | header button winds itself up when it isn't needed | sway, fill from the top | lose their underside |
| Instruments | lowered in | none | name broadens | old one hoisted out, drums roll |
| Keys | fallboard opens | none | photograph peeks up | key strikes, widens, sounds |
| Closing sign | none | broadens on arrival | none | none |

## Images

27 photographs were generated with Google's `gemini-nano-banana-3`, using the first piano and house front as references for the rest. The house in `facade-*` is a single 2048 x 8192 image. The blanket was darkened after generation so ivory text on it passes AA.

## Before commercial use

1. Replace the telephone number (020 7946 0xxx is reserved for drama by Ofcom) and the `.example` address in `sections/Finale.tsx`.
2. Replace the prices in `quote/price.ts`.
3. Connect the form in `quote/Quote.tsx` to a backend.
4. Replace the generated photographs with real ones, and remove the note in the footer.
