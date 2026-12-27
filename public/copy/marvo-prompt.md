# Marvo: wash me

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/marvo` for **Marvo**, a fictional drive-through car wash in the desert. The only runtime dependency beyond React is `lenis`. All code stays inside `src/app/(marvo)/`, all images inside `public/templates/marvo/`. No video, no external requests.

## Central idea

The screen is the windscreen. You sit in the driver's seat behind filthy glass, somebody has written WASH ME in the dust, and scrolling is the conveyor that pulls you through the wash: pink foam swallows the screen, two giant red brushes scrub it, water sheets off, a blower chases the last drops away and you roll out into the sun. The page itself gets washed.

## Brand and tokens

- **Voice:** the signs inside a car wash, two or three words each. "Windows up." "Put it in neutral." "Breathe." "Squeaky." "How bad is it?" "Don't ask."
- **Palette:** tomato `#D3301D` (logo and actions), butter `#FFD25E` (hanging signs), foam `#FF9DC4`, ink `#07353C` (text), shade `#1B4C5A`, tile `#72ABAC`, dusk `#4D5685`, white `#FFFFFF`. Flat colour only.
- **Type:** Bowlby One for everything that would be painted on a sign, Gabarito for the rest. No small caps labels above headings.
- **Shape:** the zigzag roof of the building is the one ornament. It cuts the logo tag, the hanging signs, the ticket and the top edge of every section. Buttons are pills.

## Layout and architecture

- `ride/stage.ts` turns scroll into the whole ride: `rideAt(u)` is a pure function where one unit is one screen height and the ride is 7.6 long. It returns the view, zoom, dust, foam, brush gap, rinse, drops, blower, glare and cabin light.
- `ride/shaders.ts` is a single WebGL2 fragment shader that composites photographs back to front: the view outside, water that really refracts it, dust, foam, brushes, the car interior.
- The view outside only changes while foam or glare hides it, so three photographs read as one drive.
- The car interior is a transparent photograph whose corners stay 1:1 while its plain middle stretches, so it fits any screen. Portrait screens use their own interior and entrance photographs.

## Sections

1. **The glass (hero).** The first moments of one WebGL canvas that The ride continues; don't build a second one. On load an invisible finger writes WASH ME in the dust, with a ridge of dust beside every stroke and the car wash sharp through the letters. The cursor is a sponge and rubs the dust off. "Start the wash" runs the conveyor for you; any input stops it.
2. **The ride.** Jets streak the dust down the glass under a hanging sign, "Windows up." Foam covers everything and carries "Put it in neutral." in huge letters. The brushes close, scrub, part and take the foam with them. "Breathe." The rinse, the blower, then glare.
3. **Squeaky.** A spotless windscreen, an empty road, one word across the sky and "Pick your wash".
4. **How bad is it?** The yellow coupe in profile against turquoise tiles. Choose Dusty $9, Muddy $16 or Don't ask $24 (weeds on the bonnet, a nest on the roof) and the car gets that dirty. "Wash it for $16" sends the brush across; or drag it yourself. A ticket prints with a four digit gate code.
5. **We do the bits you don't.** Foam pink. A muddy wheel really rolls across the headline and arrives clean. Two dirty close-ups, "Bugs." and "Mirrors.", are wiped by a squeegee on hover, press or, on touch, when they come into view.
6. **Dusk.** Foam drips over the evening sky. The clean car is parked outside, one pigeon on the neon roof. "Enjoy it while it lasts." A second and a half later: splat. "That was quick." "Go again."

## Interactive mechanics and logic

- `ride/letters.ts`: the headline as hand-drawn pen strokes, one line on wide screens and two on tall ones, drawn into a mask by dash length. Rubbing draws into the same mask.
- `ride/conveyor.ts`: steady automatic scroll with a soft start and stop, cancelled by wheel, touch, pointer or key.
- `wash/menu.ts`: prices, brush position, how much is still dirty, and the gate code. The brush is a real range input, so it works from the keyboard. Nothing is sent or charged, and the ticket says so.

## Motion

- One `requestAnimationFrame` loop for the ride. It stops off screen and only redraws at rest when something changed.
- The brushes are two photographs, mirrored for four frames, swapped 13 times a second with sideways blur.
- Lenis smooths the wheel on desktop. Touch scrolling is native.
- Buttons are crossed by a squeegee blade on hover and squash when pressed. Signs swing down on their rods. Letters of "Squeaky." tilt under the pointer.
- **Reduced motion, no JavaScript or no WebGL:** nothing is pinned. The page opens on a still of the dusty windscreen with the headline, then a still of the clean one, and every control works.

## Assets and verification

One photo shoot: medium-format film look, hard midday desert sun, crisp shadows. Generate the building and the car interior first, then use them as reference images for everything else.

- `ride/`: `world-0` (entrance, plus `-tall`), `world-1` (tunnel), `world-2` (road), `car` and `car-tall` (transparent windscreen), `dust`, `foam`, `brush-a` and `brush-b` (transparent), and six stills captured from the running ride.
- `car-clean`, `car-dusty`, `car-muddy`, `car-worse`: one photograph and three edits of it, in register, in 16:9 and a portrait crop. `lamp`, `mirror` and `wheel` in dirty and clean pairs. `dusk` in both shapes, `drip`, `splat` and `sponge`.
- Ship AVIF with a WebP fallback, in the sizes displayed. Textures are WebP.
- Unit-test the pure modules. In a browser, check 390px, 820px, 1440px and 2560px, reduced motion, no JavaScript, keyboard use, no sideways scrolling and a clean console.
