# All Hands: meet the team. It's one guy.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 portfolio at `/templates/allhands` for **Sam Avila**, a fictional full-stack developer who also does design, automation, search (SEO, AEO, GEO), AI and video. It is a template: name, email, city, time zone and code link all come from `profile.ts`. The only runtime dependency beyond React is `lenis`. All code stays inside `src/app/(allhands)/`, all images inside `public/templates/allhands/`. No video.

## Central idea

A company staff photo where all six colleagues are the same man. Each one's face is hidden behind the tool of his trade. As you scroll they file in behind each other until one man is left, holding a card with his name on it, and then six arms fan out from behind him, each with a different tool. The claim "jack of all trades" becomes a joke you get in one second.

## Brand and tokens

- **Voice:** deadpan company language, very few words. "Meet the team." "It's one guy." "Everyone reports to Sam." "Seven jobs. Same guy." "Hire one. Get six."
- **Palette:** studio green `#2FB457`, lilac `#C9B2FF`, ink `#0E120E`, paper `#F6F7F1`, white `#FFFFFF`. Flat colour only, one ground per section.
- **Type:** Special Gothic only. Weight 700 at 75% width for headlines, normal width for everything else.
- **Shape:** square corners. White cards, like the one he holds, carry the header, the tags and the tool lists.

## Layout and architecture

- `lineup/geometry.ts` is the staff photo as pure functions of scroll: where everyone stands, how they file in, the head count, and the arm angles. Desktop is one row; portrait screens get two rows, like a class photo.
- Every figure is cut to the same 950 x 2510 box, so they stack exactly and the swap to the man with the card is invisible.
- `team.ts` is the one list of departments that the photo, the arms, the org chart and the structured data all read.

## Sections

1. **The staff photo.** "Meet the team." across the full width, six men standing in front of it. Hovering one makes him hop and shows his department. A header card reads "Sam Avila, Staff: 6".
2. **One guy.** They shuffle in, the count drops to 1, "It's one guy." rises either side of him, and the arms swing out with their department names.
3. **Work.** On lilac, two hands hold up a board with a product screenshot; each new board lands in front of the last. Beside it: the project, one line, and a credit list where every name is Sam. Then four smaller projects.
4. **Org chart.** "Everyone reports to Sam." Lines draw down to six portraits, all him. Point at or press one for its tools.
5. **Record.** "Seven jobs. Same guy." Seven rows of dates, titles and employers. The man at the side changes tools to match the row you point at. One line of schooling and a button to ask for the full record.
6. **Contact.** Six hands reach in from the edges for a handshake around "Hire one. Get six." and the email address, with the current time where Sam lives.

## Interactive mechanics and logic

- `lineup/geometry.ts`: slots, stagger, head count that never goes back up, arms that only appear once there is one man.
- `work/projects.ts`: which board is up, with the next landing before the last drops so the stage is never empty. A project without a `url` has no button.
- `contact/clock.ts`: the developer's local time, whatever the visitor's zone.
- Every button label rolls over on hover to admit who will do the job: "Hire the team" becomes "It's just Sam".

## Motion

- One `requestAnimationFrame` loop per scene, running only near the screen, writing `transform` and custom properties. React state changes only when the board, head count or open portrait changes.
- Men shuffle with a small bob and tilt. Arms overshoot and settle. Section edges are six strips, one per colleague.
- **Reduced motion:** the same pictures with straight cuts between them. **No JavaScript:** the staff photo, then every project in a list.

## Assets and verification

One studio shoot: medium-format look, soft key light from the upper left, straight-on, transparent backgrounds. Generate the man with the laptop first and use him as the reference for every other picture.

- `man-design`, `man-dev`, `man-auto`, `man-search`, `man-ai`, `man-tv`, `man-front` (blank card; the name is live text), six matching `arm-*` cutouts, `arm-shake`, `board`, and six `work-*` screens of invented products, designed in HTML and captured at 1300 x 929, each with its own typeface and colours.
- Ship AVIF with a WebP fallback at the sizes displayed.
- Unit-test the geometry. In a browser, check 375px and 1440px, reduced motion, no JavaScript, keyboard use, no sideways scrolling and a clean console.
