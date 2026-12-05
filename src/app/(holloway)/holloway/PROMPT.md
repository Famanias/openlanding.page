# Prompt: rebuild "HOLLOWAY" (modular living collection and interactive 12 × 8 architectural room-design studio)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** modular furniture showcase and interactive architectural room studio at `/holloway` inside `src/app/(holloway)/`. Keep the entire unit self-contained inside `src/app/(holloway)/` with imagery, textures, and floor-plan JSON/SVG stored in `public/templates/holloway/holloway/`, using zero external runtime dependencies beyond Next.js and React.

**Central visual concept:** A sunlit architectural domesticity landing page for **HOLLOWAY (Series No. 092)** rendered on warm lime-plaster ivory (`#F5F2EA`) and stone (`#EBE5D8` / `#ECE7DC` / `#EFECE3`) grounds with charcoal ink (`#262824`) drafting hairlines. The page pairs editorial photography of five modular pieces (`sofa`, `chair`, `table`, `shelf`, `lamp`) with a live collision-validated `12 × 8` SVG floor-plan studio (`RoomStudio`, `RoomCanvas`, `FurnitureControls`) featuring wall-kick rotation, preset arrangements, open-floor telemetry, and copyable architectural schedules.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"HOLLOWAY — Modular Living & Architectural Room Studio"`, description `"Objects for the spaces we live in. Explore the HOLLOWAY modular furniture collection and interactive architectural room-design studio."`, viewport `themeColor: "#F5F2EA"`, body `bg-[#F5F2EA] text-[#262824] antialiased selection:bg-[#262824] selection:text-[#F5F2EA]`.
- **Palette (`holloway.css`, `DESIGN.md`, `floorPlan.ts`):**
  - Grounds & surfaces: `--hw-ivory: #F5F2EA`, `--hw-stone: #EBE5D8`, `#ECE7DC` (studio band), `#EFECE3` (philosophy & controls), `#F1E8D9` / `#EAE0D0` (drafting sheet), `#EAE5D9` (transition band), `#F3EFE6` (footer), `#E6E0D4` (hero fallback).
  - Ink & hairline: `--hw-ink: #262824`, `--hw-graphite: #777974`, `--hw-line: rgba(38, 40, 36, 0.16)`, `--hw-line-strong: rgba(38, 40, 36, 0.42)`, `#3A3D37` button hover.
  - Five module material accents (`FURNITURE_CATALOG` & `MATERIAL_STUDIES`): `--hw-blue: #A6BBC7` (`sofa`, `#B5C8DA` grid fill), `--hw-burgundy: #874C54` (`chair`, `#76404B` grid fill), `--hw-oak: #B88C60` (`table`, `#604431` grid fill), `#343536` (`shelf` steel), `#C89D66` (`lamp` warm glow), `#E8E2D5` (lime plaster study).
- **Typography (`layout.tsx` & `holloway.css`):** Load `Cormorant_Garamond` (`--font-cormorant-garamond`, `.font-editorial`) and `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`, `.font-ui`) via `next/font/google`, paired with `.font-drafting` (`'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`, `tabular-nums`).
- **Keyframes (`holloway.css`):** `@keyframes hwFadeLift` (`translateY(10px)` to `0` over `0.7s`–`0.8s cubic-bezier(0.16, 1, 0.3, 1)`) via `.animate-hw-reveal`, `.animate-hw-reveal-delay-1`, `.animate-hw-reveal-delay-2`.

## Layout & Architecture

- **Root Shell (`HollowayPage.tsx` & `useRoomStudio.ts`):** Initializes `useRoomStudio()` state and renders `<main>` with 6 vertical sections (`HollowayHero`, `CollectionOverview`, `RoomStudio`, `FeaturedObjects`, `DesignPhilosophy`, `FinalTransition`) followed by `<HollowayFooter />`. Selecting a piece in the hero instrument strip, collection ledger, or material archive calls `handleSelectAndScrollToStudio` to highlight that piece and smooth-scroll to `#room-studio`.

## Sections

1. **Full-Bleed Architectural Hero & Navigation (`HollowayHero.tsx`, `HollowayNav.tsx`)** — `min-h-screen` sunlit room scene (`/templates/holloway/holloway/00-hero-room-scene.jpg`), top `<HollowayNav />` (`HOLLOWAY` wordmark, `COLLECTION`, `ROOM STUDIO`, `MATERIALS`, `ABOUT` links, mobile `INDEX` dropdown), left/right drafting ruler numerals (`LEFT_RULER_NUMS`, `RIGHT_RULER_NUMS`), eyebrow `"A STUDY IN MODULAR LIVING — NO. 092"`, display `<h1>` `"SPACE, MADE PERSONAL."`, subtitle `"Thoughtful pieces. Infinite arrangements. A room that becomes yours."`, `"EXPLORE THE ROOM"` + `"VIEW THE COLLECTION"` CTAs, and an interactive bottom instrument strip selecting any of the 5 `ORDERED_FURNITURE_IDS` plus reset.
2. **Collection Overview & Typology Ledger (`CollectionOverview.tsx`)** — Section `#collection` (`01 / MODULAR COLLECTION SYSTEM`, `SCALE 1:20`). Left 5 columns present `"OBJECTS PROPORTIONED FOR EVOLVING ROOMS."` and an interactive `role="tablist"` over `FURNITURE_CATALOG` (`01` `Atelier 01 Modular Sofa` `HW-092-S1` `3 × 2 Cells`, `02` `Vesper Lounge Chair` `HW-092-C2` `2 × 2 Cells`, `03` `Plinth Low Table` `HW-092-T3` `1 × 1 Cell`, `04` `Cadence Open Shelving` `HW-092-SH4` `1 × 3 Cells`, `05` `Column Floor Lamp` `HW-092-L5` `1 × 1 Cell`); right 7 columns inspect the active piece photograph and dimensions with `"Inspect in Room Studio"`.
3. **Interactive 12 × 8 Room Design Studio (`RoomStudio.tsx`, `RoomCanvas.tsx`, `FurnitureControls.tsx`)** — Section `#room-studio` (`02 / INTERACTIVE ROOM DESIGN STUDIO`, `REF. 12-ROOM-FLOOR-PLAN`). Pairs `<RoomCanvas />` (`768×600` interactive SVG drafting sheet with `12 × 8` `48px` grid, column numerals `01–12`, row letters `A–H`, reserved `blockedCells` for service fixture & entry clearance, hover placement validity ghost, collision highlights, and `"VIEW STATIC CAD SHEET"` toggle showing `12-room-floor-plan.svg`) with `<FurnitureControls />` (5 module buttons, 4-way directional nudge, `90°` rotate button, 3 `ROOM_PRESETS`—`Canonical`, `Reading Sanctuary`, `Architect’s Atelier`—live `openPercentage`, `"Reset"`, and `"Copy Schedule"`).
4. **Featured Objects & Material Palette (`FeaturedObjects.tsx`)** — Section `#materials` (`03 / FEATURED OBJECTS & MATERIAL PALETTE`, `ARCHIVE 092-M`). Displays three tactile `MATERIAL_STUDIES` (`MAT-W07` Oiled Quartersawn Walnut & Oak, `MAT-F09` Powder-Blue Architectural Wool Weave, `MAT-S08` Warm Mineral Lime & Travertine Finish) pairing close-up material swatches with isolated furniture cutouts and quick-select studio actions.
5. **Design Philosophy & Joinery Craft (`DesignPhilosophy.tsx`)** — Section `#about` (`04 / DESIGN PHILOSOPHY & JOINERY CRAFT`). Full-width `16:9` lifestyle studio plate (`FIG. 04`) above an asymmetric joinery study (`FIG. 05 — THREE-WAY INTERLOCKING TIMBER JOINT`), `"THE HOME AS AN EVOLVING COMPOSITION."`, and three hairline editorial tenets.
6. **Final Transition & Inquiry Dossier (`FinalTransition.tsx`)** — Section `#transition` over `13-collection-room-scene.jpg` with `"MAKE ROOM FOR WHAT MATTERS."`, `"DESIGN YOUR SPACE"` + `"EXPLORE THE COLLECTION"` links, and an expandable local inquiry dossier (`#studio-inquiries`) validating name and email client-side without network calls.
7. **Measured Architectural Footer (`HollowayFooter.tsx`)** — `#F3EFE6` ground topped by a full-width rule with 5 vertical ruler ticks, oversized `"HOLLOWAY"` wordmark (`"OBJECTS FOR THE SPACES WE LIVE IN."`), and 3 navigation columns (`01 / EXPLORE`, `02 / INFORMATION`, `03 / CONNECT`).

## Interactive Mechanics & Logic

- **Collision & Wall-Kick Engine (`lib/holloway/collision.ts`):**
  - `getFootprint` swaps `widthCells` and `heightCells` for `90°` / `270°` rotations; `validatePlacement` enforces `0..12 × 0..8` bounds (`out-of-bounds`), `blockedCells` (`blocked-cell`: `[9,0]`, `[10,0]` service fixture and `[0,6]..[1,7]` entry clearance), and non-overlapping footprints (`module-overlap`).
  - `rotatePieceWithKick` tries in-place `90°` clockwise rotation followed by 6 architectural wall-kick offsets (`[-1,0]`, `[0,-1]`, `[1,0]`, `[0,1]`, `[-2,0]`, `[0,-2]`).
  - `calculateRoomMetrics` computes `totalCells` (`96`), `blockedCount` (`6`), `occupiedCount`, `openCount`, and `openPercentage`; `formatConfigurationSummary` outputs a monospaced `NO. 092` schedule.
- **Studio State & Hydrated Floor Plan (`lib/holloway/useRoomStudio.ts`, `floorPlan.ts`):** Fetches `/templates/holloway/holloway/12-room-floor-plan.data.json` on mount, normalizes via `normalizeFloorPlanData` (guaranteeing all 5 pieces including `lamp`), and exposes keyboard controls (`ArrowUp`/`Down`/`Left`/`Right` nudge, `R` rotate, `Escape` clear selection).

## Motion & Fallbacks

- **Reduced Motion (`holloway.css`):** `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto` and collapses `.animate-hw-reveal*` durations/transitions to `0.01ms`.
- **JSON & Static Fallbacks:** If fetching `12-room-floor-plan.data.json` fails, `useRoomStudio` seamlessly uses `DEFAULT_FLOOR_PLAN`; `RoomCanvas` toggles to `12-room-floor-plan.svg` on demand.

## Assets, Structure & Verification

- **Files (`src/app/(holloway)/`):** `layout.tsx`, `holloway/{page.tsx,holloway.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `holloway/components/holloway/{HollowayPage,HollowayNav,HollowayHero,CollectionOverview,RoomStudio,RoomCanvas,FurnitureControls,FeaturedObjects,DesignPhilosophy,FinalTransition,HollowayFooter}.tsx`, `holloway/lib/holloway/{collision.ts,collision.test.ts,floorPlan.ts,useRoomStudio.ts}`, and `public/templates/holloway/holloway/*` (`00`–`13` scenes, alpha cutouts, textures, `12-room-floor-plan.data.json`, `12-room-floor-plan.svg`).
- **Unit & E2E Tests:** `collision.test.ts` verifies footprint rotation, all 3 `ROOM_PRESETS` validity, out-of-bounds/blocked/overlap rejection, `rotatePieceWithKick` wall kick on `shelf`, `normalizeFloorPlanData`, and `calculateRoomMetrics` (`96` total, `6` blocked, `15` occupied, `75` open); `tests/e2e/holloway.spec.ts` checks `/templates/holloway` load, `390×844` overflow `<= 390`, and `reducedMotion: "reduce"` visibility.
