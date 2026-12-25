# Fleck: small change, big picture

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/fleck` for **Fleck**, a fictional savings app that rounds up what you spend and keeps the difference. The only runtime dependency beyond React is `lenis`; the halftone is plain WebGL2. All code stays inside `src/app/(fleck)/`, all images inside `public/templates/fleck/`. No video, no external requests.

## Central idea

A halftone picture is made of tiny dots, and savings are made of tiny amounts, so every dot on the page is a bit of saved change. How much of the picture is printed is exactly how much has been saved. The whole site is one sheet of paper: a single fixed canvas prints every section, and the dots leave one picture and regroup into the next as you scroll.

## Brand and tokens

- **Voice:** plain and dry, a few words at a time. "Small change, big picture." "Paid for." "Every dot is something you bought."
- **Palette:** two inks on coloured paper. Paper `#FFF1A6`, tangerine `#FF5A1F`, cobalt `#1C3FE0`, and navy `#14144A`, which is what the two inks make where they overlap. Text is always navy; actions are cobalt. Nothing else, and no smooth gradients: every fade is made of dots.
- **Type:** Mona Sans only, using its `wdth` axis. Display is weight 860 at 116% width with very tight tracking. Unchosen options go narrow and are printed as a light screen of dots.
- **Mark:** four dots growing into a picture.

## The press

- `print/lattice.ts`: each ink has its own tilted dot grid (orange 15°, blue 45°). Finds the nearest dot to a point and lists the cells that touch the screen.
- `print/press.ts` and `print/shaders.ts`: one instanced quad per dot. The vertex shader reads how much ink the picture wants there and sets the radius to `pitch * 0.74 * sqrt(ink)`. The fragment shader also checks the picture inside each dot, so a mast stays sharp. Both inks are drawn into an offscreen texture with MAX blending, then coloured in one pass so an overlap is exactly navy.
- `print/openPress.ts` runs the press in a worker with an `OffscreenCanvas`, because starting WebGL can block a page for a quarter of a second. Browsers that can't do that print on the page instead. If frames keep coming late, the print gets slightly softer rather than jerky.
- Pictures ship as small greyscale strips of three plates stacked vertically: orange ink, blue ink, and the order the dots arrive in. The order is equalised by ink, so `reveal = 0.4` prints 40% of the picture.
- Dots swell and step aside under the pointer, every press sends a ripple through the paper, the sea has a slow swell, and dots shrink away from any words they would cross.
- `print/director.ts`: which two sections the paper is between. `print/story.ts`: the opening scroll as pure functions of one number.

## Sections

1. **The picture (hero).** A small sailing boat in front of a huge sun. The sky is empty paper with the headline on it. One dot in the sun's glow is labelled "35¢, coffee". "Start saving".
2. **One dot.** Scrolling dives through the print into that dot until it is the only thing left, filling the middle of the screen: "Coffee is $4.65", "35¢ saved", "You pay $5".
3. **The rain.** The paper is blank again. Dots fall and land: the sea first, then the sun, then the boat. A large counter climbs from $0 to $1,240 with the month and the latest purchase. "Paid for. One boat, 2,480 dots, 27 months."
4. **Goals.** Boat, Greenhouse or Piano; the dots break apart and become the new one. "Round up to the nearest" $1, $2, $5 or $10 makes the dots bigger and the wait shorter. "Yours in 2 years, 3 months."
5. **Every dot.** A coffee, bread, oranges and milk in coarse dots. Point at, tap or ask for a dot to see what it was: "62¢, stamps".
6. **The small print.** A halftone gradient climbs the page until it is solid tangerine. Free. Yours. Apart.
7. **First dot.** An email form on blank paper above the wordmark, printed in both inks. Submitting drops one dot down the page; when it lands the wordmark is printed again.

## Motion

- One `requestAnimationFrame` loop describes each sheet to the press and writes custom properties. The picture on screen loads first; the rest follow one at a time when the page is idle. Scrolling and pointer moves never re-render React.
- Load: headline lines rise while the picture prints outwards from the sun.
- Buttons fill with growing CSS dots (a registered `--fk-dot` length) until they are solid tangerine, and press to 95%. Link underlines are rows of dots that swell. Goal names widen. Values roll over when they change.
- Lenis smooths the wheel on desktop. Touch scrolling is native.
- **Reduced motion, no JavaScript or no WebGL2:** nothing is pinned. Each section shows its finished halftone as an image, and the planner and form still work.

## Images

Generate one tall picture first and use it as the reference for the rest: smooth, continuous airbrushed tone in the four colours, no dots, no texture, no outlines, no text, no people, with the empty paper left where the words go. Seven pictures: `sea-wide`, `sea-tall`, `goal-boat`, `goal-greenhouse`, `goal-piano`, `shop-wide`, `shop-tall`. Separate each into its two inks, and also print a finished `*-still` version as AVIF and WebP for the still page.

## Verification

Unit-test the grid, story, scene changes, purchases and savings plan. In a browser, check 375px and 1440px, reduced motion, no JavaScript, keyboard use of the goals and slider, no sideways scrolling and a clean console.
