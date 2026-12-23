# Largo: we move pianos. Slowly.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/largo` for **Largo**, a fictional London piano-moving firm. The only runtime dependency beyond React is `lenis`. All code stays inside `src/app/(largo)/`, all images inside `public/templates/largo/`. No video, no external requests.

## Central idea

The scroll is the crane. A concert grand hangs in red slings in the middle of the screen while the front of a pink townhouse slides down behind it, five storeys, until it reaches an open window, goes through, and is set down on the floor. "Largo" is both the slowest tempo in music and the word for broad, so the page reads scroll speed as a tempo: slow is Largo and the lettering is as broad as it goes; fast is Presto, the lettering is squeezed narrow and the piano swings.

## Brand and tokens

- **Voice:** deadpan, five words or fewer wherever possible. "We move pianos. Slowly." "Nobody runs." "Down."
- **Palette:** stucco pink `#DE9A97`, ink `#1B1012`, ivory `#F6EFE4`, sling red `#C4271C` (every action), oxblood `#7D150F` (its shadow), lacquer `#0D0A0B`, brass `#C9A25B` (the fallboard lettering only), dusk `#3A3445`.
- **Type:** Roboto Serif only, using its `wdth` (50 to 150), `wght` and `opsz` axes. The wordmark is weight 900. Width is the expressive axis: chosen things get broader.
- **Shape:** 3px corners. Buttons have a solid 6px underside, like a piano key, and lose it when pressed. The header button hangs from the top of the screen on a red strap.

## Layout and architecture

- `hoist/stage.ts` holds the geometry: where the windows are on the wall photograph, how far the wall travels, and the four beats (rise, open, lower, release). Everything is a pure function of scroll position.
- The wall photograph is 1:4, as wide as the screen on desktop and at least 205vw on portrait screens, cut into four square tiles. The pinned track is `wall width * 3.296 + 345svh`.
- On portrait screens the wall leans sideways towards each neighbour so nobody is cropped out, and the painted words move the other way.

## Sections

1. **The pavement (hero).** LARGO painted across the wall in ivory. The piano hangs in front of it, its slings crossing the letters, with a real cast shadow on the stucco. Headline and "Price my piano" at the left; two movers in ivory overalls look up at the right, one holding the red guide rope, which runs out of the top of the screen. Where the logo would be, a small ivory plate shows the tempo, so at rest it reads "♩ = 40 Largo"; the plain logo replaces it indoors.
2. **The climb.** Five storeys, each with a line painted on the wall level with a neighbour: Nobody runs. Nobody shouts (a cat). Nobody waves (a man with a teacup). Nobody plays (a girl with a trumpet). Nearly there (a woman watering geraniums).
3. **The room.** The open window grows into the whole screen. The piano is lowered onto a herringbone floor, the page thuds, "Down." drops in, and the slings unhook and fly out of the top. "Level. In tune. Tea's on."
4. **The price.** A red quilted removal blanket is drawn over the room. Pick Upright, Grand, Harp or Harpsichord and the old one is hoisted away while the new one is lowered in. Pick a floor on the lift buttons and the instrument rises with it. The price rolls on number drums, with the crew, hours and route. "Book this lift" opens a day and email form.
5. **The keyboard.** A black fallboard with brass lettering swings open on a full-width octave. Plain ivory keys; press one and it widens to hold a photograph and one line, and plays its note. "Play us."
6. **Dusk.** The same house in blue light, the movers on the tail of an ivory van. The wordmark spreads from its narrowest to its broadest as you arrive. "Take your time." "Then get a price."

## Interactive mechanics and logic

- `hoist/tempo.ts`: scroll speed to 40 to 200 bpm, tempo name, and letter width.
- `hoist/swing.ts`: a damped pendulum in fixed 1/120 s steps, driven by changes in scroll speed, clamped at 7 degrees. Clicking the piano pushes it and the plate says "Hands off."
- `quote/price.ts`: base price, price per floor, door / stairs / window route (heavy instruments go through the window from floor 3), crew, hours, and form validation. The form sends nothing and says so.
- `keyboard/keys.ts`: seven white keys, five black, arrow keys with wrapping. Notes are synthesised with Web Audio and only ever start from a click or key press. There is a sound switch.

## Motion

- One `requestAnimationFrame` loop drives the hoist and stops when it is off screen. It writes `transform`, `opacity` and `clip-path`; React state changes only when the tempo name or the landing changes.
- Lenis smooths the wheel on desktop. Touch scrolling is native.
- Hover: buttons sway from their strap and fill from the top; instrument names broaden; white keys lift a corner of their photograph. Press: buttons and keys go down.
- **Reduced motion and no JavaScript:** nothing is pinned. The hero is a still, the room follows with the piano already standing in it, the keyboard is open, and every control works.

## Assets and verification

One photo shoot: medium-format film look, hard early-afternoon sun from the upper left, crisp shadows to the lower right. Generate the slung piano (transparent, straight side elevation) and the 1:4 house front first, then use them as reference images for everything else, so the slings, the two movers and the house stay the same.

- `facade-0..3`, `grand-bare`, `grand-slings` and `grand-shadow` (split from one cutout so the slings can leave), `grand`, `upright`, `harp`, `harpsichord` (one shared crop with the lifting ring at the top centre), `crew`, `room-wide` / `room-tall`, `blanket`, `dusk-wide` / `dusk-tall`, and seven lift photographs in 4:3 and 9:16.
- Ship AVIF with a WebP fallback, in the sizes displayed.
- Unit-test the pure modules. In a browser, check 375px and 1440px, a fast fling, reduced motion, no JavaScript, keyboard use, no sideways scrolling and a clean console.
