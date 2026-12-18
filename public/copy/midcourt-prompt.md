# Midcourt Circuit — Arena Basketball Tournament Command Board

## Brand & Central Idea
Midcourt Circuit (`MIDCOURT`) is an Alderport Metro youth, high school, and adult basketball tournament series built around the tagline *Built for Arena Hardwood*. Because a tournament weekend runs on the live game clock and championship bracket, the entire landing page operates as a unified Arena Hardwood Scoreboard: a scroll-driven Quarter Rail (`Q1`–`Q4` + `OT`) tracks progress through the weekend, while an interactive 8-team Championship Bracket and Court Schedule Command Board syncs directly with team registration, printable tournament flyers, sponsorship tiers, media archives, and concourse vendor booths.

## Visual System & Palette
- **Palette (8-color strict system):**
  - `--mc-arena` (`#0B1220`): Dark arena backdrop and primary ink on light bands.
  - `--mc-tunnel` (`#131E33`): Elevated dark cards, bracket command board, and native `<dialog>` modals.
  - `--mc-chalk` (`#F2F4F7`): Primary light gym canvas.
  - `--mc-white` (`#FFFFFF`): Light card surface and primary ink on dark bands.
  - `--mc-steel` (`#4E5D75`): Muted metadata and secondary copy on light surfaces.
  - `--mc-orange` (`#F07A1F`): Primary basketball and CTA accent (used for primary buttons, court codes, and active highlights).
  - `--mc-open` (`#157A4F`): Registration Open status pills, confirmed receipts, and active wins.
  - `--mc-error` (`#C92A2A`): Reserved strictly for form validation errors and Closed/Sold-Out status indicators.
- **Typography:**
  - Display (`--font-mc-display`): `Antonio` uppercase (`letter-spacing: -0.015em`, `line-height: 0.94`).
  - Body (`--font-mc-body`): `Epilogue` (`line-height: 1.55`).
  - Mono (`--font-mc-mono`): `Kode_Mono` (`font-variant-numeric: tabular-nums`) for scoreboard clocks, court codes (`CT-01`–`CT-04`), and status badges.

## Layout & Responsive Architecture
- **Band Rhythm:** Alternates Dark Arena (`#home`), Light Chalk + Dark Tunnel Command Board (`#events`), Light Chalk (`#register`), Dark Arena (`#sponsors`), Light Chalk (`#media`), Dark Tunnel (`#about`), Light Chalk (`#vendors`), and Dark Arena (`#contact` + `<footer>`).
- **Breakpoints:** Desktop (`>=1024px`) uses a 12-column container (`max-width: 1280px`) with a sticky `7fr/5fr` registration split; Tablet (`768px–1023px`) uses 2-column grids; Mobile (`375px–767px`) stacks cleanly in a single column with `>=44x44px` tap targets and a horizontally scrollable bracket container so `scrollWidth <= innerWidth`.

## Sections
01. **Hero & Upcoming Spotlight:** Full-bleed dark arena hero with `MaskedLines` display headline, magnetic primary CTA to `#register`, court-blueprint hero visual, 3-card upcoming tournament spotlight strip that pre-selects the chosen event in registration, and an accessible paused-on-hover announcement marquee.
02. **Upcoming Events, Flyer & Interactive Bracket:** Filterable 2026 Alderport Metro tournament calendar (All, Youth, High School, Adult Open), native `<dialog>` Printable Tournament Flyer modal with browser print and offline `.txt` download, plus the Dark Tunnel Command Board featuring an interactive 8-team Championship Bracket (Quarterfinals -> Semifinals -> Final -> Champion with downstream cascade clearing) and a filterable Court Schedule (`CT-01`–`CT-04`, Saturday/Sunday).
03. **Team & Coach Registration:** Live Open/Closing-Soon/Closed status banner with a one-click switch from closed events to open events, full client-validated Team & Coach Registration form (team name, coach name/email/phone, age group, division tier, 1–4 teams, 5–15 roster size, optional add-ons, rules waiver), sticky live fee summary with automatic `$25` multi-team discount, and deterministic `MCT-2026-XXXX` confirmation receipt with `.txt` download.
04. **Sponsorship Packages & Partner Showcase:** Six Alderport Metro partner crests (`SponsorCrest`), four interactive `TiltCard` sponsorship tiers (`Title Court Partner`, `Bracket Board Partner`, `Bench & Hydration Partner`, `Community Supporter`), and an online Sponsorship Application form synced to the selected tier.
05. **Past Tournaments & Media Gallery:** Past champions recognition strip, category-filterable photo and video storyboard gallery, native `<dialog>` Media Lightbox with keyboard ArrowLeft/ArrowRight/Escape navigation, and an expandable Past Tournament Archives accordion.
06. **About Midcourt Circuit & Leadership:** Alderport Metro operations overview, animated `CountUp` tournament metrics (`340+` teams hosted, `1120+` certified games, `28` metro districts, `4` hardwood courts), three community pillars, and a 3-column leadership grid.
07. **Vendor Opportunities & Concourse Booths:** Three concourse booth packages (`Food & Beverage Booth`, `Apparel & Gear Pop-Up`, `Recovery & Community Table`) synced to an online Vendor Booth Application form.
08. **Contact Us & Arena Footer:** Tournament headquarters details, direct inquiry form with client validation and confirmation state, and grounded arena footer with return-to-top and section anchors.

## Interactive Mechanics
- **Bracket Cascade Reducer (`mechanic/bracket.ts`):** Advancing a team in Quarterfinals or Semifinals updates the next round and automatically clears any stale downstream slot if an earlier matchup winner changes.
- **Live Pricing & Deterministic Receipt (`mechanic/pricing.ts`):** Computes unit fee, `$25` per extra team multi-team discount, and add-on totals in real time, then generates a deterministic FNV-1a `MCT-2026-XXXX` confirmation code.
- **Offline Document Builders (`mechanic/documents.ts`):** Generates formatted `.txt` tournament flyers and registration receipts via `Blob` URLs with zero network requests.

## Motion & Accessibility
- All scroll reveals (`Reveal.tsx`) are gated strictly inside `@media (prefers-reduced-motion: no-preference)` with a `<noscript>` fallback so `h1` and `h2` headings remain visible under reduced motion and no-JS.
- `SmoothScroll.tsx` dynamically imports `lenis` only on fine-pointer, non-reduced-motion devices.
- Native `<dialog>` elements handle the Printable Flyer and Media Lightbox, and the mobile navigation drawer contains zero `<h2>` elements.

## Assets & Verification
- `<Picture>` renders an art-directed court-blueprint `<div>` placeholder whenever `ASSETS` in `assets.generated.ts` is empty, preventing broken `<img>` tags in offline standalone HTML exports, and emits responsive `-800`/`-1600` AVIF and WebP sources when populated.
- Verified with Vitest unit tests, `bun run check` (isolation, palette, media), `bun run lint`, `npx tsc --noEmit`, `bun run verify:exports -- midcourt`, and Playwright E2E tests.
