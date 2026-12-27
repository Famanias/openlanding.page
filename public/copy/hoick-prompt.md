# Hoick: pull the roof

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/hoick` for **Hoick**, an invented company that makes software for home builders: design a house, show it in live 3D and price it, all in one model. Runtime dependencies beyond React: `three` and `lenis`. All code stays inside `src/app/(hoick)/`, all assets inside `public/templates/hoick/`. No model files, no video, no external requests.

## Central idea

"Hoick" means to pull something up sharply. The page opens on one finished house with a pink handle on its ridge. Pull it and the whole roof follows: thousands of shingles are laid again, the gable walls grow with it, the chimney keeps clear, the pitch is read out, and the tall letters of the headline behind the house stretch as well. Everything else on the page is the same house, seen as a drawing, as a building site, as a showroom and from inside.

## Brand and tokens

- **Voice:** short and dry, like someone on a building site. "Pull the roof." "Draw it once." "Your buyer picks." "They stay for dinner." "Sold before it's built."
- **Palette:** spruce `#17342B` (text), frost `#F4F8F7` (ground of the page), string `#D6156A` (every action, the front door, the section cut), string deep `#A80C50` (pressed), white `#FFFFFF`. The pink is a mason's string line. The rest of the colour comes from the sky, the lawn and the house.
- **Type:** Roboto Flex only, because its parts can be moved like the parts of the house. The axes `YTAS` and `YTUC` raise tall letters and capitals with the ridge.
- **Shape:** flat rectangles. On hover the top edge of a button is pulled up into a gable.
- **Honesty:** quantities are counted in the model. Prices are called demo prices. No invented customers, ratings or awards.

## Layout and architecture

- `house/plan.ts`: walls, openings, rooms and stairs as numbers in metres. Everything reads from here.
- `house/kit.ts`: a small modelling kit (boxes with soft edges, turned shapes, cushions, cloth, bars) that writes one mesh per material. Each vertex knows its room, the middle of its piece and when that piece arrives.
- `house/shell.ts`, `cladding.ts`, `rooms.ts`, `garden.ts`: foundations, studs, joists, boards, plaster, windows, stairs, chimney, four claddings, eight furnished rooms, trees and beds.
- `house/roof.ts`: one roof as a cross-section of five points plus a hip. Gable, hip, barn, shed and butterfly are sets of numbers, so each turns into any other. `roofing.ts` lays rafters, boards, shingles, clay tiles or metal on it.
- `house/surface.ts`: extends the standard material. Walls run past the roof and are trimmed by its formula. Rooms are lit by their own windows and lamps, so light never leaks through a wall and no extra lights are needed.
- `house/light.ts`: sun, sky, lamps and stars for any hour.
- `stage/timeline.ts` and `stage/camera.ts`: what happens at each point of the scroll, and where the camera is, as pure functions. One unit is one screen, and the stage is 17.8 long.

## Sections

1. **Pull the roof.** The headline stands behind the live 3D house. The handle is a slider and also works with the arrow keys.
2. **Draw it once.** In the same 3D scene the camera climbs and a cut runs down through the house, pink wherever a wall is sliced. It stops as a floor plan with room sizes.
3. **The build.** Still in 3D: the plan stays behind as string on the lawn. Slab, studs, joists, rafters, boards, windows, shingles and siding arrive in the right order, and a list counts them.
4. **Your buyer picks.** The 3D house changes with every choice: five roofs, three coverings, four claddings, the time of day. Price and quantities follow.
5. **They stay for dinner.** The sun goes down over the 3D scene and the windows light up.
6. **The walk.** The 3D camera goes through the front door, living room, dining room, kitchen, up the stairs, into the bedroom and out over the balcony at sunrise.
7. **Sold before it's built.** The chosen house in 3D, its price, and "Book a demo".

## Interactive mechanics and logic

- Drag sideways to turn the house, or indoors to look around. `touch-action: pan-y` keeps vertical swipes for scrolling. Only the handle itself takes the finger.
- Choices travel: tiles flip over from the ridge down, siding is replaced from left to right, and the price runs to its new value.
- The dock uses real radio buttons and a real range input. Below 1060px it folds into four tabs.
- "Watch it get built" scrolls for the visitor and lets go at the first input.

## Motion

- One `requestAnimationFrame` loop. It stops off screen, draws only when something changed, and renders shadows only when the house or the sun moved.
- A test frame at the start picks one of four quality levels. Slow frames lower it further.
- **Reduced motion:** the house stands still in front and can still be changed, without transitions. The story follows as pictures. **No JavaScript or no WebGL:** pictures only.

## Assets and verification

- Generated images are used only for surfaces, leaves, clouds, far trees and the paintings on the walls. The house and everything in it is geometry.
- Test that the roof never dips below a ceiling, that the camera path keeps clear of every box in the model, and that time never runs backwards.
- In a browser, check 390px, 820px and 1440px, every roof with every covering, day and night, reduced motion, no JavaScript, the keyboard, and a clean console.
