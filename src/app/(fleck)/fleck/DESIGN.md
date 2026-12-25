# Fleck: design notes

Dependencies: `npm i lenis`. Everything else is React, Tailwind CSS v4, plain CSS and WebGL2.

## Requirements

A fintech landing page with a dithered, halftone look. Images only, very little text, one memorable scroll moment, and a finished page with motion turned off.

## Concept

A halftone is small dots making a picture; savings are small amounts making a thing. So every dot is a bit of change, and the share of the picture that is printed is the share that has been saved.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| paper | `#FFF1A6` | the sheet, text on cobalt and navy |
| orange | `#FF5A1F` | first ink: suns, single dots, hover fill, the small print |
| blue | `#1C3FE0` | second ink: seas and every action |
| navy | `#14144A` | both inks together, and all text |

Orange is never used for text on paper; it does not have the contrast.

## Type

Mona Sans, one family. Display 860 at 116% width, titles 840 at 110%, body 500 to 650. Width shows choice: a chosen goal is wide, the others are narrow.

## Layout

Words sit flush left on empty paper and the picture sits right (above, on portrait screens). There are no cards, panels or rules.

## The mechanic

One fixed canvas prints the whole page (`print/Print.tsx`). Sections are transparent and only hold words.

- `sceneAt` says which two sections the paper is between. Their pictures and dot sizes are blended, dot by dot.
- `storyFrame` turns the opening scroll into dive, sum, pull back, rain and paid. The switch from the full picture to blank paper happens while one dot fills the view, so it is never seen.
- The labelled dot in the hero is a real cell of the orange grid, found with `nearestCell`.
- Elements with `data-clear` keep dots away from their words. The shader takes four boxes at a time.
- The press runs in a worker (`openPress.ts`, `press.worker.ts`). If the worker can't draw, it runs on the page; if WebGL2 is missing altogether, the still version shows.
- `stage.ts` carries messages between React and the press, so nothing re-renders on scroll.

To change a picture, redo its plate strip and its `-still` image, then check the dot position in `Print.tsx` (`0.552, 0.47` wide and `0.25, 0.5` tall, as fractions of the sea pictures).

## Motion

Personality: printed and exact, with weight. Verbs: **print** and **land**. Signature moment: the dive into one dot, and the rain that follows it. Tokens are in `@theme` in `fleck.css`.

| Element | Enter | Scroll-linked | Hover / focus | Press / state | Handoff |
|---|---|---|---|---|---|
| Header | settles in at 200 ms | button appears after the hero, links slide to make room | logo dots swap sizes, underline dots swell | mark shrinks | mark turns navy on tangerine |
| Hero | lines rise, picture prints outwards | dives through the headline | dots swell and step aside | ripple | becomes the single dot |
| One dot | grows from the print | sum slides in from both sides | ripple only | ripple | shrinks back to its place |
| Rain | dots fall and land | counter, month, purchase | dots step aside | ripple | "Paid for." rises |
| Goals | rows rise in turn | picture regroups | names thicken and widen | dots break apart, values roll | words fade, dots scatter |
| Every dot | copy drops in | coarser dots | nearest dot grows, neighbours clear, label follows | picks and ripples | dots scatter |
| Small print | rows wipe in | gradient climbs the page | words narrow | ripple | tangerine breaks up |
| Form | rises | wordmark prints | button fills with dots | shake on error, falling dot on success | the end |
| Buttons | with their section | none | dots grow until solid tangerine | 95%, springs back | none |

Ambient motion is the sea's slow swell. The loop stops when the tab is hidden.

## Signature details

1. Two inks a little out of register.
2. The 35¢ coffee, which is in the hero, the sum and the rain.
3. Hover fills and underlines made of growing dots.
4. Bigger round-ups print bigger dots.

## Files

`print/` the press and its logic, `savings/` the plan, `sections/`, `motion/`, `brand/`, `assets.tsx` the still pictures.

## Imagery

Seven pictures made with Google's `gemini-nano-banana-3`, all from one reference. Prompts are in `docs/image-prompts/fleck.md`.

## Before commercial use

1. Replace the claims in `sections/Terms.tsx` and the prices in `savings/plan.ts`. They are invented, and a real savings product needs its licence and protection details stated.
2. Connect the form in `sections/Close.tsx` to a backend.
3. Replace the `.example` address and the note in the footer.
