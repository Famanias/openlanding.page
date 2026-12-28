# Kivver: see both sides

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/kivver` for **Kivver**, an invented directory of licensed care homes in Kentucky. Runtime dependencies beyond React: `three` and `lenis`. All code stays inside `src/app/(kivver)/`, all assets inside `public/templates/kivver/`. No model files, no generated images, no video, no external requests.

## Central idea

Kentucky is quilt country, and "kivver" is mountain talk for a cover. The directory is a quilt. Every licensed home is a stuffed cloth house on its own patch, among pom-pom trees, felt horses and a zipper that is the railway. A quilt has two sides: the front of a patch is what the home says about itself, and the back carries the record as a sewn label, the way quilters sign their work. **The signature moment:** a patch comes loose, floats up, and you turn it over in your hand. At the end the camera pulls back, and the landscape turns out to be a quilt on a made bed. There's a room ready.

## Brand and tokens

- **Voice:** warm, plain, short. "See both sides." "What must it have?" "You call them yourself. Nobody takes a fee." "There's a room ready."
- **Palette:** nile `#A6D3BB` (the wall, the ground of the page), plum `#3A1236` (text), cherry `#C13244` (every action, thread), butter `#F0CF77` (chosen, turned over), cloth `#FFF8EC` (labels and panels). Nile green was the kitchen colour of the 1930s, when quilts were made from printed feed sacks. Those prints give the scene its other colours.
- **Type:** Caprasimo for headlines, because its letters look stuffed. Lexend for the rest, because it was drawn to be easy to read.
- **Shape:** buttons and panels are cloth labels with a running stitch along the edge. On hover the button fills up and the stitch runs.
- **Honesty:** every home, record and phone number is invented and says so. No customers, reviews or ratings.

## The quilt

- `quilt/cloth.ts`: the quilt as a grid of points: hills, the edge of the bed, folds, a wave equation, and the tent and pleats round the fingers that pull it. It is written into two small textures. The shader and the camera read the same grid.
- `quilt/top.ts`: eleven traditional blocks (Ohio Star, Flying Geese, Log Cabin and others) as polygons. Every piece is stuffed, and each vertex knows its distance to the seams, so the fragment shader can sew a sharp running stitch at any zoom.
- `quilt/sewer.ts`: a small modelling kit: cushions, plush shapes from an outline, cords, turned wood, ribbons that follow the cloth. Every vertex has a place on the flat quilt, and one vertex program carries it all.
- `quilt/house.ts`: eight looks of house from about four hundred parts: felt scallops, satin stitch round the windows, cotton-reel porch posts, French knots. Care is visible: a ribbon ramp, a lamp on the porch, a path that loops, a suitcase by the door.
- `quilt/label.ts`: the record, drawn as satin stitch with its own bump map.
- `quilt/room.ts`: bed, pillows, window, curtains, night table, braided rug, slippers, walking stick.
- `quilt/finish.ts`: contact shading and a short depth of field, on faster machines only.

## Sections

1. **See both sides.** Low over the hills. Pull the quilt anywhere and let go.
2. **What must it have?** From above. Tick a need: homes that fit fill with stuffing and get a pin, the others go flat. Names on hover, and a plain list.
3. **The patch in your hand.** Drag sideways, use the button, or keep scrolling to turn it over. Next and previous swap patches.
4. **Run a care home?** A needle sews a new house onto the empty patch as you scroll.
5. **There's a room ready.** The room around the quilt.

## Interaction and motion

- The stage is 11.2 screens long. `stage/timeline.ts` and `stage/camera.ts` are pure functions of the scroll.
- `touch-action: pan-y` keeps vertical swipes for scrolling. Only sideways drags reach the cloth.
- Checkboxes, buttons and links are real, so everything works from the keyboard.
- One animation loop. It stops off screen, draws only when something changed, and renders shadows only when something moved. A test frame picks one of four quality levels and slow frames lower it.
- **Reduced motion, no JavaScript, no WebGL:** pictures of the scene and the full list of homes with both sides. The filter and "Turn it over" still work where scripts do.

## Verification

- Test that every block covers its square exactly once, that the camera never goes under the cloth, and that the nearest side always settles.
- In a browser, check 390px, 820px and 1440px, every control, reduced motion, no JavaScript, the keyboard, and a clean console.
