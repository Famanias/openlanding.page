# Metal TV: you had to be there

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/metal-tv` for **Metal TV**, a free, open-source clip recorder for Windows games. The replay buffer is always running, and F8 saves the last moments. Runtime dependencies beyond React: `three` and `lenis`. All code stays inside `src/app/(metal-tv)/`, all assets inside `public/templates/metal-tv/`. No video, no external requests.

## Central idea

"You had to be there" is what you say when nobody recorded it. The page opens a second too late: a tower has just collapsed and a small robot sits dizzy in the rubble. Scrolling rewinds the crash brick by brick. Then F8 goes down, the whole picture shrinks into the player of the real app, and the crash plays again, until bricks fly out of the window and land on the page.

## Brand and tokens

- **Voice:** a friend on voice chat. "You had to be there." "Not anymore." "Press it after it happens." "It was already recording."
- **Palette:** tv `#F5820B`, glow `#FFC23D`, iron `#23282D`, steel `#AEB8C0`, plate `#E9EEF2`, rust `#A33F00`, white `#FFFFFF`; brick shades `#3A4249` and `#59636C`. Orange is the world, dark metal stands in it.
- **Type:** Anybody only, for its television-shaped letters and its width axis. Width is the one typographic device.
- **Shape:** buttons are keys with a visible side, and pressing pushes them down. Section edges are gear racks. The sun is the rounded screen from the logo.
- **Honesty:** claim only what the app does. No invented users, ratings or numbers.

## Layout and architecture

- `scripts/bake-metal-tv-crash.mjs`: a rigid-body simulation of 167 pieces, run once with Rapier. A chrome ball enters from behind and rolls towards the camera. Poses are stored as differences in 16-bit numbers and gzipped to about 105 KB inside a JSON file.
- `crash/track.ts`: decodes the recording and returns every pose at any second, so time can run both ways.
- `crash/scene.ts`: instanced metal bricks, a studio of lamps as environment map, a live cube map on the ball, shadows, a flat orange floor without a horizon. A view offset places the scene in any rectangle of the canvas. A second pass with a clipping plane draws only the pieces that have passed the glass, over the rest of the page.
- `crash/robot.ts`: the television from the logo on legs, with its gear on the back and four faces drawn on a canvas.
- `stage/timeline.ts`: `momentAt(u)`, a pure function of the scroll position. One unit is one screen, and the stage is 6.6 long.
- `stage/frame.ts`: where the app window rests, where its picture is, and the way there. On phones the picture fills the width and the window runs off both sides.

## Sections

1. **The stage.** A pinned 3D crash that scrolling rewinds. Headline over the rubble and a "Rewind" key that scrolls for you. "Not" and "anymore." on either side of the standing tower. A steel F8 key. The app with "It was already recording."
2. **Find, Cut, Hide, Send.** Four huge words as tabs over one large screenshot. The chosen word stretches from 50% to 122% width, and scrolling pins and steps through all four tools. One short line per tool.
3. **Or press nothing (Auto Clips).** Dark iron section with a scroll-pinned reel: four gameplay highlights wipe in full-bleed and settle into a 2x2 grid while showing the auto-saved notification.
4. **Then it sends itself (Drive, Phone, Discord).** Split showcase on plate steel: sticky visual rail on desktop (stacked on smaller screens) covering Google Drive sync, the upcoming Android companion app, and Discord webhook posting.
5. **No account, no watermark, no telemetry, no injection.** Chrome balls roll through the rows and knock the letters over. "No" stays standing.
6. **Next time, press F8.** The robot stands on a big F8 key and jumps when you press it. "Download for Windows", one honest note with a link to the code, done.

## Interactive mechanics and logic

- The real F8 works wherever a key is on screen. On the stage it plays the clip, in the finale the robot jumps. Both show the app's own notification.
- `motion/glide.ts` scrolls for the visitor and lets go at the first input.
- Tabs follow the ARIA pattern with arrow keys, Home and End.
- Letters tip by a pure function of their distance from the ball, so scrolling back stands them up again.

## Motion

- One `requestAnimationFrame` loop for the stage. It stops off screen and draws only when something changed.
- Lenis smooths the wheel on desktop. Touch scrolling is native.
- Keys sink on hover while light sweeps across them, and go down on press.
- **Reduced motion, no JavaScript or no WebGL:** with reduced motion or without JavaScript, nothing is pinned and the stage becomes two stills (the rubble with the headline, then the app); without WebGL (when JavaScript is enabled and reduced motion is off), only the 3D stage falls back to those two stills while Tools, Auto Clips, and Drive/Phone/Discord keep their scroll-pinned behavior. Every control still works, and without JavaScript the four tool screens stand below each other.

## Assets and verification

- PC app screenshots come from the real program in its demo mode, with clips from invented games; the Auto Clips highlights and phone companion screenshots (`phone-library`, `phone-player`) show real captures with clips from the named games (Valorant, Marvel Rivals, and League of Legends). Never draw or generate the PC or phone interface.
- Capture the player ten times while the clip plays and stack the lower halves in one file, so that the real playhead follows the scroll.
- Generated stills of the invented games on the PC screens share one look: bevelled gunmetal blocks, chrome, one flat colour per world, always the same robot. Use renders of the page's own scene as references.
- Unit-test the timeline, the layout and the recording. In a browser, check 390px, 820px, 1440px and 2560px, reduced motion, no JavaScript, keyboard use, no sideways scrolling and a clean console.
