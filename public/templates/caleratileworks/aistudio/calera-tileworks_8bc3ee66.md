# Calera Tileworks — Revised Master Prompt (Anti-AI Slop Verified)

- **Source proposal:** `C:\Users\PC\.orca\bots\openlandingpage-bot\proposals\calera-tileworks.md`
- **Verified by:** Agent 1 (`primary-slop-checker`) → Agent 2 (`final-slop-checker`)
- **Initial audit count:** `6 critical · 6 major · 4 minor` (plus additional Hallmark `H1` mislabeling fix, `DM Mono` 2-slot tightening, `320px` filter-chip & icon-only header collapse math, single-SKU Bento Tile #5 split, Big Sur Hearth terracotta restoration, exact WCAG luminance corrections, `Literata 600` weight refinement, skip-link / ARIA live hooks, and honest `data-endpoint=""` demo-preview framing by Agent 2)
- **Final Hallmark critique:** `/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */`

---

## Copy-Paste Master Prompt

````markdown
You are a principal frontend architect and editorial ceramic-studio designer. Build a complete, production-grade, single-page React + TypeScript + Tailwind CSS flagship storefront, specification bench, and architectural trade studio website for **Calera Tileworks** (Aromas, California, Est. 1986: an open-air ceramic tile factory at 521 Quarry Rd, Aromas, CA 95004 with design showrooms in San Francisco, Los Angeles, and Austin, extruding 5/16″ Original Ceramic field tiles, geometric motifs, glazed thin brick, specialty murals, and recycled glass from locally sourced recycled California granite clay with natural 1/16″ to 1/8″ non-modular handmade edge variance, hand-sprayed in lead-free mineral glazes and vitrified at Cone 5, 2,185 °F).

Build every band from the inline `⌘K` search navigation bar through the 3-column architectural catalog and showroom directory footer, Spotlight Spec Finder modal, Specification Sheet drawer, and Sample Box & Tile Scope Bag drawer in clean, semantic HTML, CSS, and TypeScript with zero placeholder stubs, zero broken image requests, and zero `// TODO` comments.

---

### 1. DESIGN DIRECTION & HALLMARK STRUCTURAL FINGERPRINT

- **Product:** Calera Tileworks extrudes, hand-glazes, and Cone-5 fires architectural ceramic tiles in Aromas, California: **Original Ceramic Field Tile** (`3×6 Field`, `2×8 Field`) across **Color Levels 1 to 3** (`$43/sq ft`, `$48/sq ft`, `$53/sq ft`; Quick Ship `2×8 Warm Alabaster` `$44/sq ft`), **Geometric Motifs** (`3″ Hexagon` `$48/sq ft`, `Ogee Drop` `$58/sq ft`, `Star & Cross` `$64/sq ft`, `Chaine Homme` `$73/sq ft`), **Glazed Thin Brick** (`$45/sq ft`), **Specialty Glazes & Murals** (`$72 to $96/sq ft`), and **Recycled Glass**, with **Quick Ship** bestsellers leaving Aromas in **3 to 5 business days** (vs. **4 to 6 weeks** Made-to-Order), **`$3`** individual sample swatches with **First 5 Samples Free** plus **`$15` flat Continental US shipping** (`$20` Alaska, Hawaii, and Canada), transparent **`+$95` small-batch setup fee** on tile orders under `25 sq ft`, **`V1` to `V4` glaze variation** grading with intentional **crackle/crazing** guidance and **`$42/qt` Grout Release Sealer**, and a free **Architectural Trade Program** (free to join, unlimited complimentary samples, preferred trade pricing, dedicated Aromas representative, and complimentary 3D renderings).
- **Character:** Kiln-vitreous, hand-cut, quarry-grounded. *(Never chase decorative trends or use generic direction clichés like clean, modern, sleek, minimal, or premium.)*
- **World:** Dry California bisque slip, reclaimed Aromas granite clay, Cone-5 kiln carbon, refractory kiln shelf brick, pooled Monterey Celadon glaze, warm Aromas terracotta, and Salinas cobalt mineral slip.
- **Signature Visual Moments:**
  1. **Asymmetric Ceramic Specimen Mosaic (`F1 · Bento Grid`):** Rising directly into the `1280×800` opening viewport beneath the compact left-biased Bento fold, a filterable 7-tile mosaic of mixed spans (`2×2`, `1×2`, `2×1`, `1×1`) presents seven single-SKU ceramic specimens like an architect’s physical sample board, showing real Color Level (`L1` to `L3`), `V1` to `V4` drift rating, crazing guidance, lead time, and direct `Add sample` / `Spec tile` controls.
  2. **Deterministic `24-Tile` Handmade Bond, `V1` to `V4` Drift & Grout-Release Specifier Bench (`<canvas>`):** An interactive studio bench where selecting Tile Shape (`3×6 Field`, `3″ Hexagon`, `Ogee Drop`, `Star & Cross`, `Chaine Homme`), Glaze & Color Level (`Monterey Celadon L1`, `Aromas Terracotta L1`, `Salinas Cobalt L2`, `Dry Bisque Crackle L2`, `Kiln Carbon Matte L3`), Variation Intensity (`V1` to `V4`), and Grout Mortar (`Warm Alabaster`, `Bisque Sand`, `Kiln Charcoal`) immediately redraws a crisp static high-DPI 24-tile elevation showing true `5/16″` extruded body chamfers, `1/16″` to `1/8″` non-modular edge variance, directional mineral pooling, and crackle hairlines, paired with a real-time **Grout Release Safety Guard** and live Sq.-Ft. Calculator (`+15%` handmade overage, Color Level pricing tiers, automatic `+$95` small-batch setup fee under `25 sq ft`, Quick Ship vs. Made-to-Order lead time). Zero ambient `<canvas>` animation loops.
- **Hallmark Structural Fingerprint (`01 · Bento Grid` Macrostructure):**
  - **Sequence:** `N13 · Inline ⌘K Search Pill` Nav (`--color-paper`, sticky solid bar) -> Compact Left-Biased Bento Fixed Fold (`--color-paper`) rising directly into `F1 · Asymmetric Ceramic Specimen Bento Grid` (`--color-paper-2`) -> Interactive `V1` to `V4` Glaze Variation, Crackle & Sq.-Ft. Specifier Bench (`--color-dark`) -> `F4 · Four-Stage Aromas Kiln Process` + `F3` Tabular Ceramic Tolerance & Pricing Ledger (`--color-paper`) -> Representative Architectural Specification Lookbook with Slide-Over Dossier (`--color-paper-2`) -> `5 / 7` Aromas Open-Air Factory & Free Trade Program Intake (`--color-paper`) -> `0fr -> 1fr` Kiln & Installation FAQ Accordion (`--color-paper-2`) -> `Ft3 · 3-Column Architectural Catalog & Showroom Directory Footer` (`--color-dark`).
  - **Variation Knobs (Zero overlap with prior `Workbench`/`N7`/`Ft4`, `Catalogue`/`N12`/`Ft1`, `Portfolio Grid`/`N5`/`Ft5`, `Split Studio`/`N1b`/`Ft2`, `Photographic`/`N6`/`Ft7`, or `Feature Stack`/`N11`/`Ft6` builds):**
    - `Bento Fold`: `height=compact-fixed`, `alignment=left-bias`, `underlay=single-rule-below` *(native `01 · Bento Grid` fixed-height opening fold directly above `F1`, NOT `H1` Marquee)*
    - `F1`: `tiles=7`, `spans=mosaic`, `border=hairline-all`
    - `N13`: `pill-placement=centred`, `result-groups=grouped`, `footer-hints=shown`, `open-trigger=pill+cmdk`
    - `F3`: `columns=4`, `rule-density=every-row`, `numbers=tabular`
    - `F4`: `numbering=01/02/03/04`, `layout=horizontal-flow`, `connector=none`
    - `Ft3`: `columns=3`, `heading-style=sentence-case`, `bullet=none`
- **Brand Mark (`<CaleraMark />`):**
  - Crisp `24×24` (`20×20` below `40rem`) geometric extruded-tile glyph: two overlapping chamfered tile silhouettes (`currentColor`) bisected by a single diagonal glaze-pool line (`var(--mark-accent, var(--color-accent))`), rendered with `aria-hidden="true"`, `flex-shrink: 0; display: block`.
  - **Dark-Surface Contrast Switch (Mandatory):** Inside every `--color-dark` / `--color-dark-2` section (including Section 3 Specifier Bench and the `Ft3` footer), explicitly declare `color: var(--color-dark-ink); --mark-accent: var(--color-accent-on-dark);` (`#6CC5D4`, `7.80:1` to `8.90:1` AAA on dark kiln carbon) so the glaze-pool line never renders raw `--color-accent` (`#0D5663`) on dark surfaces.
- **Navigation (`N13 · Inline ⌘K Search Pill`, Sticky Solid Bar):**
  - Single sticky `<header>` (`position: sticky; top: 0; height: var(--nav-height); z-index: var(--z-sticky-nav); background-color: var(--color-paper); color: var(--color-ink); border-bottom: 1px solid var(--color-rule-light)` where `--nav-height: 4rem` / `64px` and `--z-sticky-nav: 300`). **Zero `backdrop-blur` glass**, **zero scroll-hiding header jumps**, **zero scroll telemetry pills**, **zero `[G]` loupe overlay buttons**, and **zero sticky bottom mobile CTA bars**.
  - Include `<a className="skip-link" href="#main">Skip to content</a>` revealed cleanly on `:focus-visible` above the header.
  - **Desktop (`>= 64rem` / `1024px`):**
    - Left: `<a href="#top">` holding `<CaleraMark />` (`24×24`) + upright roman `Literata 600` wordmark `Calera Tileworks` (`white-space: nowrap; line-height: 1`).
    - Center: Visible **`N13` Inline Search Pill** (`<button type="button" aria-label="Search glazes, shapes, and specifications">`, `min-height: 40px` fine / `44px` coarse, `background: var(--color-paper-2)`, `border: 1px solid var(--color-border-control)`, `border-radius: 999px`, holding `Search` `16px` icon, `Search glazes` label in `--color-ink-muted`, and right-aligned `<kbd>` keycap `⌘K` in `--font-mono` on `--color-paper` with `1px solid var(--color-border-control)`). Clicking the pill or pressing `⌘K` / `Ctrl+K` (ignored when typing inside inputs/textareas) opens the **Spotlight Spec Finder** modal.
    - Right utility cluster (`display: flex; align-items: center; gap: var(--space-md)`): 3 concise sentence-case links (`Glazes` -> `#glazes`, `Specifier` -> `#specifier`, `Trade` -> `#trade`, `white-space: nowrap; line-height: 1`) plus outlined `Box (N/5)` button (`ShoppingBag` `16px` icon, `tabular-nums`, `border: 1px solid var(--color-border-control)`, `min-height: 40px` fine / `44px` coarse, `white-space: nowrap; line-height: 1`, opening the Sample Box & Tile Scope Bag Drawer).
  - **Spotlight Spec Finder Modal (`N13`):** Accessible dialog (`position: fixed; inset: 0; z-index: var(--z-modal)` over `--color-scrim-light` dim-only backdrop; on desktop centered near `14vh`, `width: min(35rem, calc(100% - 2rem))`, solid `--color-paper` surface with `1px solid var(--color-border-control)` border; below `40rem` expanding cleanly into a full-height accessible sheet `inset: 0; width: 100%; height: 100dvh; border-radius: 0` with a visible `44×44px` `X` close button). Traps focus, sets `inert` on `<main>`, locks body scroll, closes on `Esc` or backdrop click, and restores focus to its trigger. Live-filters grouped results across **Glazes and shapes** (including `2×8 Warm Alabaster` and `Recycled Glass`), **Kiln specs and pricing**, and **Showrooms and programs**; supports `↑` / `↓` keyboard selection and `Enter` to jump to that tile/section or load that glaze directly into the Section 3 Specifier Bench; bottom footer on desktop shows keyboard hints in `DM Mono` `<kbd>` keycaps (`↑`, `↓`, `↵`, `Esc`).
  - **Tablet (`40rem` to `63.99rem` / `640px` to `1023px`):** Left `<CaleraMark />` (`20×20`) + `Calera Tileworks` (`1.0625rem`, `white-space: nowrap`); Right compact `Search` pill button (`min-height: 44px`), `Box (N/5)` (`min-height: 44px`), and `Menu` (`min-width: 44px; min-height: 44px`, `white-space: nowrap`).
  - **Mobile (`< 40rem` / `< 640px`, verified at `320px`, `375px`, `414px`):** Render ONLY `<CaleraMark />` (`20×20`) + `Calera Tileworks` (`1rem`, `white-space: nowrap`, `~160px`) on the left and two crisp `44×44px` icon-only square buttons (`gap: var(--space-xs)`, total `96px`) on the right — `Search` (`Search` `16px` icon, `aria-label="Search glazes and shapes"`, `border: 1px solid var(--color-border-control)`) and `Menu` (`Menu` `16px` icon, `aria-label="Open navigation menu"`, `border: 1px solid var(--color-border-control)`) — leaving `~32px` spare clearance inside the `288px` inner container at `320px` with zero wrapping or overflow. Opening `Menu` launches a `--color-paper` modal sheet (`z-index: var(--z-drawer)`, focus trap, `Esc` close, `inert` on `<main>`, body scroll lock) listing `Sample box (N/5)` (opens Bag Drawer), `Glazes`, `Specifier`, `Kiln process`, `Installations`, `Trade`, `FAQ`, and filled `Order free samples` CTA (all `>= 44px` tall).
  - Add `scroll-margin-top: 5.5rem` to every anchored section (`#top`, `#glazes`, `#specifier`, `#kiln`, `#installations`, `#trade`, `#faq`) so jump links clear the `64px` sticky header cleanly.
- **Footer (`Ft3 · 3-Column Architectural Catalog & Showroom Directory`):**
  - Grounded closing band on Cone-5 kiln carbon `--color-dark` (`color: var(--color-dark-ink); --mark-accent: var(--color-accent-on-dark); border-top: 1px solid var(--color-rule-dark)`):
  - Top provenance + **2026 Glaze and Architectural Guide** inline form strip (`C2`, separated cleanly by `1px solid var(--color-rule-dark)`): Left `<CaleraMark />` + `Calera Tileworks`, `521 Quarry Rd, Aromas, CA 95004`, and `Est. 1986` (plain flex items, zero middots); Right single-field `<form data-endpoint="" noValidate>` email capture (`Email address` visible top label, `44px` `--color-dark-2` input, `44px` filled `--color-dark-ink` / `--color-ink` `Preview guide` or `Request guide` button, `min-height: 1lh` status/error slot with `aria-live="polite"`, stacking full-width below `40rem`). On valid submission when `data-endpoint=""`, show an honest inline summary (`Guide request ready (demo preview, not sent)`) with a `Reset` action.
  - **3 Genuine Domain Directory Columns** (`grid-template-columns: repeat(3, minmax(0, 1fr))` on desktop, `repeat(2, minmax(0, 1fr))` at `40rem` to `59.99rem`, `minmax(0, 1fr)` below `40rem`, sentence-case `Encode Sans 500` headings, zero bullet dots, zero small-caps/italic headings, zero generic `Product / Company / Resources / Legal` labels):
    1. *Tile collections:* `Original Ceramic`, `Quick Ship stock`, `Geometric motifs`, `Glazed thin brick`, `Specialty glazes and murals`.
    2. *Specification and care:* `V1 to V4 glaze bench`, `Crackle and grout release`, `5/16″ extruded tolerances`, `First 5 samples free`, `Architectural trade program`.
    3. *Aromas factory and showrooms:* `Aromas Factory: 521 Quarry Rd, CA`, `San Francisco Showroom`, `Los Angeles Showroom`, `Austin Showroom`, `Trade and 3D rendering desk`.
  - Bottom utility strip (`border-top: 1px solid var(--color-rule-dark)`): Left quiet notes `Locally sourced recycled California granite clay` and `Lead-free mineral glazes` (separated by flex spacing, zero middots); Right `Back to top` button (`ArrowUp` `16px` icon, `white-space: nowrap`, `min-height: 44px`).
  - **Zero social-icon rows, zero giant cropped `CALERA` background wordmarks, and zero fake live kiln telemetry.**

---

### 2. ENVIRONMENT DETECTION, TOKEN SYNC & PHOTOGRAPHY / PLATE CONTRACT

Detect the target runtime automatically and obey the matching contract with zero broken imports or 404 image requests:

- **Target A — Existing Next.js Repository (when `next` is in `package.json` and `app/` exists):**
  - Load `Literata` (`weight: '600'`, `style: ['normal']`, `subsets: ['latin']`, `display: 'swap'`, `variable: '--font-literata'`), `Encode_Sans` (`weight: ['400', '500']`, `subsets: ['latin']`, `display: 'swap'`, `variable: '--font-encode-sans'`), and `DM_Mono` (`weight: ['400', '500']`, `subsets: ['latin']`, `display: 'swap'`, `variable: '--font-dm-mono'`) via `next/font/google` in `app/layout.tsx`, attach their `.variable` classes to `<html>`, and map `--font-display`, `--font-body`, and `--font-mono` inside `:root` with zero self-referential CSS variable collisions.
  - Never overwrite existing Tailwind directives (`@tailwind` / `@import "tailwindcss"`) in global CSS; append `:root` tokens and base rules cleanly below them.
  - Keep `'use client'` strictly on interactive leaf components inside `src/components/calera-tileworks/`, and store typed collections, glaze formulas, Color Level pricing tiers, kiln stages, tolerance rows, representative specification dossiers, and FAQs in `src/data/caleraData.ts`.
  - Stamp both Hallmark headers at the very top of the primary stylesheet:
    ```css
    /* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
    /* Hallmark · macrostructure: Bento Grid · fold: compact-left-bias-into-F1 · F1 bento knobs: tiles=7, spans=mosaic, border=hairline-all · N13 nav knobs: pill-placement=centred, result-groups=grouped, footer-hints=shown, open-trigger=pill+cmdk · F3 ledger knobs: columns=4, rule-density=every-row, numbers=tabular · F4 kiln knobs: numbering=01/02/03/04, layout=horizontal-flow, connector=none · Ft3 footer knobs: columns=3, heading-style=sentence-case, bullet=none · genre: editorial · tone: quarry-vitreous-craft · anchor hue: 190deg-monterey-celadon-on-bisque · nav: N13 · footer: Ft3 · contrast: pass (40-41) · slop: pass (42-45) · honest: pass (46) · chrome: pass (47) · tokens: pass (48) · responsive: pass (49) · icons: pass (30) · mobile: pass (34, 49, 50-57) */
    ```
  - Render `<img src="/images/calera-tileworks/..." width={...} height={...}>` (with `fetchPriority="high"` and NO `loading="lazy"` on the opening `2×2` Bento LCP plate; `loading="lazy"` below the fold) **ONLY** if verified photography files actually exist inside `public/images/calera-tileworks/` (or are generated via an available image tool and saved locally there). Otherwise render the bespoke token-synced architectural ceramic specimen & elevation `<svg>` plates below so zero 404 requests occur.
- **Target B — Standalone Vite / Google AI Studio Single-Shot Preview (default when `next` is absent):**
  - **NEVER import `next/font/google`, `next/image`, or `next/link`**, and **NEVER reference `/images/...` local paths or unverified `images.unsplash.com` URLs**.
  - Load ONLY the used upright weights via `<link rel="preconnect">` + Google Fonts stylesheet in `index.html`: `Literata:opsz,wght@7..72,600`, `Encode+Sans:wght@400;500`, and `DM+Mono:wght@400;500`.
- **Photography-First & Ceramic Specimen Plate Strategy (Both Targets):**
  - When real photography is bundled locally (or generated with an available image generation tool), display crisp aspect-locked `<img>` frames (`object-cover`, explicit `width`/`height`, natural California daylight, zero baked text) with these exact art-directed briefs attached as `data-image-prompt` attributes:
    1. *Opening Bento Anchor Plate `2×2` (`tile-monterey-celadon-kiln`):* Editorial studio close-up of handmade glossy Monterey Celadon 3×6 extruded ceramic tiles cooling on a scarred silicon-carbide kiln shelf beside raw unglazed Aromas granite clay bisque tiles, natural window light revealing subtle 1/16″ edge undulation and pooled mineral glaze, no text.
    2. *Bento Glaze & Shape Portraits (`tile-ogee-cobalt`, `tile-hex-crackle`, `tile-star-terracotta`, `tile-brick-mist`, `tile-chaine-carbon`, `tile-specialty-mural`):* Studio daylight macro photographs on raw limestone showing true glaze depth, crackle webbing, and hand-cut chamfered edges across Ogee Drop Salinas Cobalt, 3″ Hexagon Dry Bisque Crackle, Star & Cross Aromas Terracotta, Glazed Thin Brick Kiln Mist, Chaine Homme Kiln Carbon Matte, and Handpainted Cone-5 Specialty Mural tile.
    3. *Four-Stage Aromas Kiln Plates (`kiln-clay`, `kiln-extrude`, `kiln-spray`, `kiln-fire`, 4:3):* Documentary California pottery factory plates showing locally sourced recycled granite clay pug, 5/16″ wire-cut wet clay slabs on timber drying racks, technician hand-spraying lead-free mineral glaze mist, and Cone-5 kiln car at 2,185 °F vitrification.
    4. *Representative Architectural Specification Plates (`spec-pac-heights`, `spec-austin-bath`, `spec-big-sur-hearth`, `spec-sf-tasting`, mixed 16:10 & 4:5):* Sunlit San Francisco kitchen backsplash in Monterey Celadon 3×6 with soapstone counters; modernist Austin shower wall in Salinas Cobalt Ogee Drop with unlacquered brass; Big Sur plaster fireplace clad in Aromas Terracotta glazed thin brick with Douglas fir beams; hospitality tasting counter faced in Star & Cross Aromas Terracotta ceramic tile.
    5. *Aromas Factory & Trade Library (`studio-aromas-trade`, 4:3):* Sunlit Aromas California tile showroom worktable with glaze sample boards, 3D architectural elevation sheets, and wall racks of numbered ceramic color chips.
  - **Bulletproof Fallback When Photos Are Not Bundled on Disk:** NEVER ship broken `<img>` elements, empty gray boxes, or cartoonish clipart. Render precision architectural **inline `<svg className="ceramic-plate">` tile-bond, shape-geometry, and elevation plates** built strictly from CSS token colors (stacked running-bond 3×6 celadon courses, interlocking Ogee Drop scallops, 3″ Hexagon honeycomb with fine crackle mesh, Star & Cross tessellation, Glazed Thin Brick stretcher courses, Chaine Homme interlocking geometry, handpainted geometric mural relief, and architectural room wall elevations) inside `1px` hairline `<figure>` frames.
  - Give every informative `<svg>` plate and the Section 3 `<canvas>` `role="img"` and a descriptive `aria-label`; place `aria-hidden="true"` on purely decorative hairlines and UI icons. Set internal `<svg>` technical labels to `font-family: var(--font-body)` (`Encode Sans`, `tabular-nums`) so `DM Mono` remains strictly within its 2 outlier slots.
  - **Canvas Token Sync & HiDPI Scaling:** Read all `<canvas>` stroke and fill colors dynamically from `:root` CSS custom properties once on mount via `getComputedStyle(document.documentElement)` (never hardcode literal hex, `rgb()`, or `oklch()` strings inside JSX or canvas draw calls). Size `<canvas>` crisply using `ResizeObserver` + `window.devicePixelRatio` with `max-width: 100%; display: block`.
  - **Zero Re-Drawn OS / Browser / Phone Chrome (Gate 47):** Never draw fake browser windows, URL pills, traffic-light dots, or phone bezels around any visual.
- **Icon & Punctuation Contract (Both Targets):**
  - Use `lucide-react` **exclusively** for all UI icons (`16px`, `strokeWidth={1.5}`, aligned in consistent square boxes, inheriting `currentColor`), including `Search`, `ShoppingBag`, `Plus`, `Minus`, `AlertTriangle`, `ArrowUp`, `ArrowRight`, `Check`, `Menu`, `X`, `SlidersHorizontal`, and `Layers`.
  - **Zero emojis** anywhere. **Zero Unicode arrows or symbols (`→`, `↓`, `↑`, `↗`, `+`, `×`, `✓`, `!`) glued to button/link labels or alert text** (use `lucide-react` icons cleanly beside text where helpful). **Zero em-dashes (`—`), en-dashes (`–`), double hyphens (`--`), double slashes (`//`), or middle-dot (`·`) joined metadata strings** in rendered UI copy. Separate multi-item metadata with flex/grid spacing or `1px` vertical hairline CSS borders (never literal `|` characters in rendered HTML).

---

### 3. COLOR TOKENS, CONTRAST & SPACING SYSTEM

Declare every color, font stack, z-layer, and 4px spacing step inside `:root` (and map via `@theme inline` if using Tailwind v4). **Never write literal `#hex`, `oklch(...)`, `rgb(...)`, `rgba(...)`, or arbitrary bracket classes (`bg-[#15191C]/90`, `mt-[13px]`) inside component JSX or utility classes.**

- **Dry Bisque Slip & Cone-5 Kiln Carbon Neutral Ramp (Warm ~75° bisque light surfaces & cool ~205° kiln-carbon dark surfaces, `C >= 0.007` across all neutrals; zero pure `#000000`, zero pure `#FFFFFF`, zero zero-chroma grays):**
  - `--color-paper`: `#F6F2EB` (dry bisque slip: `N13` header, Bento fold, Aromas kiln process & tolerance ledger, Trade Program band, light modals/drawers, `<kbd>` chips)
  - `--color-paper-2`: `#EBE5D9` (reclaimed Aromas granite clay: `N13` inline search pill, `F1` Ceramic Specimen Bento band, Representative Installations Lookbook, FAQ band)
  - `--color-paper-3`: `#DFD7C7` (pressed clay control well / subtle light hover surface step)
  - `--color-ink`: `#181B1E` (kiln soot ink on light surfaces: `15.50:1` on `--color-paper`, `13.79:1` on `--color-paper-2`, `12.09:1` on `--color-paper-3` — AAA)
  - `--color-ink-secondary`: `#38342F` (secondary prose on light surfaces: `11.07:1` on `--color-paper`, `8.63:1` on `--color-paper-3` — AAA)
  - `--color-ink-muted`: `#524C44` (captions, tolerances, `<kbd>` text, and helper notes on `--color-paper`, `--color-paper-2`, and `--color-paper-3`: `5.93:1` to `7.60:1` — AA+/AAA)
  - `--color-dark`: `#15191C` (Cone-5 kiln carbon: Section 3 `V1` to `V4` Specifier Bench band, `Ft3` closing directory footer)
  - `--color-dark-2`: `#1F252A` (refractory kiln brick: elevated dark panels, dark control surfaces, footer input surface)
  - `--color-dark-ink`: `#F6F2EB` (primary bisque ink on dark surfaces: `15.85:1` on `--color-dark`, `13.88:1` on `--color-dark-2` — AAA)
  - `--color-dark-ink-secondary`: `#D1CBC0` (secondary prose on dark surfaces: `10.96:1` on `--color-dark`, `9.60:1` on `--color-dark-2` — AAA)
  - `--color-dark-ink-muted`: `#A49E94` (captions, tolerances, and dark input placeholders on `--color-dark` and `--color-dark-2`: `5.82:1` to `6.65:1` — AA+)
  - `--color-rule-light`: `rgba(24, 27, 30, 0.14)` (decorative structural mortar hairlines on light bands ONLY)
  - `--color-rule-dark`: `rgba(246, 242, 235, 0.16)` (decorative structural mortar hairlines on dark bands ONLY)
  - `--color-scrim-light`: `rgba(21, 25, 28, 0.34)` (dim-only modal/drawer backdrop token, zero blur)
  - `--color-border-control`: `#70685E` (opaque interactive border for inputs, outlined buttons, search pill, `<kbd>` chips, and mobile triggers on light surfaces: `3.83:1` to `4.91:1` — WCAG 1.4.11 AA+)
  - `--color-border-control-dark`: `#858B92` (opaque interactive border for controls and dark inputs on `--color-dark` / `--color-dark-2`: `4.50:1` to `5.14:1` — WCAG 1.4.11 AA+)
- **Single UI Chrome Accent — Monterey Celadon Deep Ceramic Teal (`~190°`, `<= 5%` viewport area footprint, WCAG AA/AAA verified across every surface):**
  - `--color-accent`: `#0D5663` (deep Monterey Celadon mineral glaze: single primary CTA fill per light band, active filter/swatch border, 5-Sample progress bar fill, `<CaleraMark />` glaze line on light surfaces; `5.81:1` to `7.44:1` AA+/AAA across all light surfaces)
  - `--color-accent-hover`: `#09414B` (`10.07:1` AAA with `--color-accent-ink`)
  - `--color-accent-ink`: `#F6F2EB` (`7.44:1` AAA against `--color-accent` — ALWAYS pair `--color-accent-ink` with `--color-accent` button fills)
  - `--color-accent-on-dark`: `#6CC5D4` (luminous celadon glaze highlight for interactive links, active state borders, and `<CaleraMark />` `--mark-accent` inside `--color-dark` / `--color-dark-2` ONLY: `7.80:1` on `--color-dark-2`, `8.90:1` on `--color-dark` — AAA; NEVER use raw `#0D5663` on dark surfaces)
  - `--color-focus`: `#07353D` (instant `:focus-visible` outline for ALL controls on light surfaces INCLUDING filled `--color-accent` buttons over light paper via mandatory `outline-offset: 2px`: `9.26:1` to `11.87:1` — AAA)
  - `--color-focus-dark`: `#99E0EC` (instant `:focus-visible` outline for ALL controls inside dark `--color-dark` / `--color-dark-2` sections and dark modals ONLY: `10.49:1` to `11.98:1` — AAA; pair with `outline-offset: 3px` on light-filled buttons over dark kiln carbon so the dark moat separates the ring cleanly from the button fill)
  - **Primary Button on Dark Surfaces:** Inside `--color-dark` bands (Section 3 `Add scope to bag` and `Ft3` `Request guide`), use `--color-dark-ink` (`#F6F2EB`) fill with `--color-ink` (`#181B1E`) text (`15.50:1` AAA; hover `--color-paper-2` at `13.79:1` AAA) so dark-band CTAs read crisply without inflating accent area.
- **Ceramic Glaze Specimen, `<canvas>` & Semantic Validation Tokens (Strictly confined to `<canvas>`, `<svg>` tile plates, crazing safety alert, and form validation — NEVER competing UI chrome accents):**
  - `--color-glaze-celadon`: `#2B7A82` / `--color-glaze-cobalt`: `#2B4B7D` / `--color-glaze-bisque`: `#E5DDD0` / `--color-glaze-terracotta`: `#B85633` / `--color-glaze-carbon`: `#2B3036`
  - `--color-grout-alabaster`: `#EAE4DA` / `--color-grout-sand`: `#C6BAA8` / `--color-grout-charcoal`: `#2A2D31` / `--color-bisque-edge`: `#C7B6A0`
  - `--color-warning-ink`: `#8C3619` (light surfaces, `5.53:1` to `7.08:1` AA+/AAA) / `--color-warning-dark`: `#F2A285` (dark Section 3 Grout-Release Safety Guard text & icon, `7.58:1` to `8.66:1` AAA)
  - `--color-error`: `#9B241E` (light surfaces, `5.51:1` to `7.06:1` AA+/AAA) / `--color-error-dark`: `#F59690` (dark surfaces, `7.11:1` to `8.12:1` AAA)
- **Dark-Surface Inheritance & Browser Chrome Rules:**
  - Every CSS rule declaring `background-color: var(--color-dark)` or `var(--color-dark-2)` MUST explicitly declare `color: var(--color-dark-ink)` and `--mark-accent: var(--color-accent-on-dark)` in the same rule block.
  - Theme selection, caret, and scrollbar via tokens: `::selection` (`background: var(--color-accent); color: var(--color-accent-ink)`), `caret-color: var(--color-accent)`, and `scrollbar-color: var(--color-ink-muted) var(--color-paper-2)`.
- **4px Spacing Scale, Z-Layers & Container Cap:**
  ```css
  :root {
    --space-3xs: 0.125rem; /* 2px */
    --space-2xs: 0.25rem;  /* 4px */
    --space-xs:  0.5rem;   /* 8px */
    --space-sm:  0.75rem;  /* 12px */
    --space-md:  1rem;     /* 16px */
    --space-lg:  1.5rem;   /* 24px */
    --space-xl:  2.5rem;   /* 40px */
    --space-2xl: 4rem;     /* 64px */
    --space-3xl: 6rem;     /* 96px */
    --nav-height: 4rem;    /* 64px */
    --z-sticky: 200;
    --z-sticky-nav: 300;
    --z-scrim: 400;
    --z-drawer: 450;
    --z-modal: 500;
  }
  ```
  - Cap main layout width inside `.container`: `max-width: 85rem` (`1360px`), `margin-inline: auto`, `padding-inline: clamp(1rem, 4vw, 3.5rem)`.
  - Enforce `html, body { overflow-x: clip; }` (NEVER `overflow-x: hidden`, NEVER `100vw`, Gate 34) and `minmax(0, 1fr)` on every CSS Grid column track containing images, plates, or `<canvas>` (Gate 50).
  - Vary vertical rhythm purposefully across bands: compact Bento fold uses `padding-block-start: 2rem` (`32px`) and `padding-block-end: 3rem` (`48px`, `end = 1.5 × start >= 1.3 × start`, Gate 44a) so the `64px` nav + `~253px` fold leave `~330px` of the opening `F1` Ceramic Specimen Bento plates unmistakably visible inside `1280×800`.

---

### 4. TYPOGRAPHY, COPY & HONESTY DISCIPLINE

- **Three-Face, Three-Weight Ceiling (`2+1` Rule, Upright Weights `400`, `500`, `600` Only):**
  - **Display (`--font-display`):** `Literata` (`600` — **upright roman ONLY**).
    - `h1`: `clamp(2.125rem, 4vw, 3.75rem)` (`60px` max at `1440px`, `51px` / 2 crisp lines at `1280×800`), `line-height: 1.05`, `letter-spacing: -0.025em`, `text-wrap: balance`, `overflow-wrap: anywhere; min-width: 0`.
    - `h2`: `clamp(1.75rem, 2.8vw, 2.625rem)`, `line-height: 1.1`, `letter-spacing: -0.02em`, `text-wrap: balance`, `overflow-wrap: anywhere; min-width: 0`. Also use upright `Literata 600` for the `Calera Tileworks` wordmark.
    - `h3`: `clamp(1.125rem, 1.4vw, 1.375rem)`, `line-height: 1.24`, `font-weight: 600`, `text-wrap: balance`, `overflow-wrap: anywhere; min-width: 0`.
  - **Body & UI (`--font-body`):** `Encode Sans` (`400` prose, `500` UI controls / nav links / storefront prices / `F4` step numerals `01` to `04` / table `<th>` headers / form labels / `Ft3` directory headings, `font-variant-numeric: tabular-nums` on all prices, counts, step numerals, and dimensions) — `16px` (`1rem`) body, `line-height: 1.6`, `text-wrap: pretty`, prose paragraphs constrained to `max-width: 62ch` (`45` to `75ch`).
  - **Outlier Technical Register (`--font-mono`):** `DM Mono` (`400`, `500`, `font-variant-numeric: tabular-nums`) — **strictly confined to 2 slots only (Gate 38)**:
    1. Kiln tolerances and mineral glaze ratings inside the Section 3 Specifier Bench & Section 4 Tolerance Ledger (`2,185 °F`, `Cone 5`, `5/16″`, `1/16″ to 1/8″`, `V1 to V4`, `L1 to L3`), and
    2. `<kbd>` keyboard shortcut hints (`⌘K`, `↑`, `↓`, `↵`, `Esc`) inside the `N13` Spotlight Spec Finder.
    - **Never** use monospace on `F4` step numerals, nav links, headings, buttons, storefront dollar prices (`$43/sq ft`), table `<th>` headers, footer headings, or form labels.
- **Hard Typographic & Copy Bans:**
  - **Zero italic display headings** (`font-style: normal` on `h1` through `h4` and wordmark; Gate 38a). Never italicize a single word inside a headline.
  - **Zero `700–900` heavy weights** anywhere (keeping upright `400`, `500`, and `600` strictly across all faces).
  - **Zero section eyebrows** (`01 // ...`, pill badges over headings, or tag-left / header-right two-column splits — Gate 54). Open every section directly with its single-column `h2` and optional single lead sentence stacked vertically (`display: flex; flex-direction: column; gap: var(--space-xs)`).
  - **Sentence case, untracked (`letter-spacing: 0`)** on all navigation links, buttons, tabs, table headers, footer column headings, and form labels.
  - Use curly typographic quotes (`“ ”`, `’`), prime marks (`5/16″`, `1/16″`, `1/8″`, `3″`, `3×6`) for dimensions, `"to"` in every numeric range (`$43 to $53/sq ft`, `3 to 5 business days`, `4 to 6 weeks`, `V1 to V4`, `Levels 1 to 3`), and consistent pricing format (`$43/sq ft`, `$3`, `$15`, `$20`, `$95`, `$42/qt`). Zero exclamation marks, zero trailing periods on headings/labels/buttons, zero em-dashes (`—`), zero en-dashes (`–`), zero `--`, zero `//`, zero middot chains in rendered UI copy.
  - **Single-Line Clickable Affordances (Gate 49):** Keep every button, filter chip, tab, and nav label 1 to 3 concise words with `white-space: nowrap; line-height: 1` (e.g., `Order free samples`, `Calculate sq ft`, `All stock`, `Original Ceramic`, `Quick Ship`, `Motifs`, `Brick and murals`, `Add sample`, `Spec tile`, `Add scope to bag`, `Request trade account`).
- **Strict Honesty & Verified Domain Facts (Gate 46):**
  - State *"locally sourced recycled California granite clay"* (never invent an unverified *"100% recycled"* percentage).
  - Label Band 5 installations honestly as **Representative Studio Specifications** (never fabricate customer testimonials, review stars, square footages, or real architect endorsements).
  - **Honest Zero-Backend Forms:** Set `data-endpoint=""` on the Sample Box & Tile Scope Bag Drawer, Trade Account Form, and `Ft3` Glaze Guide Form by default. On valid submission when no endpoint is configured, display a calm, honest **"Demo preview, not sent"** summary listing all entered/selected items and explicitly stating `"No order, reservation, or inquiry was sent because no backend endpoint is configured yet."`, paired with a `Reset` or `Continue browsing` action.

---

### 5. RESTRAINED MOTION & EIGHT-STATE INTERACTION SYSTEM

- **Motion Tokens (Exponential Ease-Out Only — Zero Bounce, Zero Parallax, Zero Lenis, Zero Scroll Listeners):**
  ```css
  :root {
    --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-in:  cubic-bezier(0.7, 0, 0.84, 0);
    --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
    --dur-micro: 120ms;
    --dur-short: 220ms;
    --dur-long:  380ms;
  }
  ```
- **Permitted Motion (Animate ONLY `transform`, `opacity`, `background-color`, `border-color`, `color`, and accordion `grid-template-rows`):**
  1. **One Calm Load Entrance (Visible Without JS):** Content is visible by default (`CLS = 0`). Apply one calm CSS `@keyframes` load entrance inside `@media (prefers-reduced-motion: no-preference)` on the compact Bento fold and top `F1` ceramic plates (`opacity: 0.01; transform: translateY(8px)` -> `1 / none` over `380ms var(--ease-out)`, staggered `50ms`, total cap `<= 420ms`). Below the fold, sections stand immediately ready with zero scroll-triggered fade-ups, zero scroll-scrubbed pinning, and zero ambient infinite loops.
  2. **Deterministic Interactive Feedback:** Single-channel hover strictly inside `@media (hover: hover) and (pointer: fine)` (subtle background or border shift; zero multi-property lift+zoom+spotlight+sibling-dimming circus; zero magnetic pointer pulling). Active press translates `1px` down in `120ms`. FAQ accordions expand via `grid-template-rows: 0fr -> 1fr` (`220ms var(--ease-in-out)`).
  3. **Instant Focus Rings & Eight-State Inputs (Gates 15, 26, 39):** Every interactive control implements all 8 states (`default`, `hover`, `:focus-visible`, `:active`, `disabled`, `loading`, `error`, `success`). Inputs keep constant `1px solid var(--color-border-control)` (or `--color-border-control-dark` on dark surfaces) across all states, reserve `outline: 2px solid transparent; outline-offset: 2px` snapping instantaneously to `--color-focus` / `--color-focus-dark` on `:focus-visible` (never transition `outline`), share exact `44px` height with adjacent buttons, place visible static `<label>` elements above inputs, reserve `min-height: 1lh` for helper/error slots, validate on `blur` then `change`, render `role="alert"` on form-level validation summaries, and mark disabled states with `opacity: 0.55`, `cursor: not-allowed`, and native `disabled`.
  4. **ARIA Live Announcements:** Attach `aria-live="polite"` to Band 2 filter results, Section 3 `<canvas>` Grout Release Safety Guard & live Sq.-Ft. total readout, Sample Box & Tile Scope Bag Drawer totals/free-swatch meter, and all three form demo-preview confirmations.
  5. **Reduced Motion (`prefers-reduced-motion: reduce`):** Forces `animation: none !important;`, collapses transitions to `<= 120ms` color/opacity only, disables `translateY` entry motion, and renders all content immediately visible.

---

### 6. SECTION-BY-SECTION ARCHITECTURE & REAL CALERA TILEWORKS CONTENT

1. **Header (`N13 · Inline ⌘K Search Pill`, `--color-paper`):**
   - Sticky `64px` solid bar with `<CaleraMark />` + `Calera Tileworks`, centered `Search glazes` pill (`⌘K` keycap opening the Spotlight Spec Finder modal), 3 sentence-case links (`Glazes`, `Specifier`, `Trade`), and `Box (N/5)` trigger opening the Sample Box & Tile Scope Bag Drawer (pre-seeded transparently with `2/5` clearly removable swatches: `Monterey Celadon` 3×6 Field and `Salinas Cobalt` Ogee Drop so visitors immediately see the `First 5 Samples Free` credit working live).
2. **Band 1 — Compact Left-Biased Bento Fold (`#top`, `--color-paper`, inside `<main id="main">`):**
   - Asymmetric two-column row (`minmax(0, 7fr) minmax(0, 5fr)` on desktop, `minmax(0, 1fr)` stacked below `60rem`, `align-items: end`, `gap: var(--space-xl)`, `padding-block: 2rem 3rem`):
     - Left: Upright `Literata 600` `<h1>`: `Handmade California tile, fired to live with light` (zero trailing period) + concise 2-line lede (`max-width: 56ch`): `Extruded in Aromas from locally sourced recycled granite clay at 5/16″ thickness, hand-sprayed in lead-free mineral glazes, and fired to Cone 5 at 2,185 °F.`
     - Right: Quiet provenance notes (`521 Quarry Rd, Aromas, CA`, `Est. 1986`, `Showrooms in San Francisco, Los Angeles, and Austin` — plain stacked or flex-spaced text, zero middots) above two deterministic single-line actions (`align-items: center`): primary filled `--color-accent` button `Order free samples` (opens Sample Box & Tile Scope Bag Drawer directly) and secondary outlined button `Calculate sq ft` (smooth-scrolls to `#specifier`).
   - Closed beneath by `1px solid var(--color-rule-light)` (`underlay=single-rule-below`), leading immediately into Band 2 so `~330px` of the opening `F1` Ceramic Specimen Bento plates sit cleanly inside `1280×800`.
3. **Band 2 — `F1` Ceramic Specimen Bento Grid (`#glazes`, `--color-paper-2`):**
   - Single-column heading (`Glazes, shapes, and Quick Ship stock`) + compact wrapping filter bar (`role="group" aria-label="Filter tile collections"`, every button `white-space: nowrap`, `min-height: 44px` coarse / `40px` fine, `aria-pressed`): `All stock`, `Original Ceramic`, `Quick Ship`, `Motifs`, `Brick and murals`, paired with a polite live summary line (`aria-live="polite"`, e.g., `Showing 7 tiles`, plus active collection price range in separate flex text, zero middots).
   - **7-Tile Single-SKU Asymmetric Ceramic Mosaic** (`grid-template-columns: repeat(4, minmax(0, 1fr))` desktop forming an exact 12-cell `4×3` rectangle; `repeat(2, minmax(0, 1fr))` tablet `40rem` to `59.99rem` with Tile 1 & Tile 5 spanning 2 cols and Tile 2 `1×2` beside Tiles 3 and 4 for zero orphan gaps; `minmax(0, 1fr)` below `40rem`, `gap: var(--space-md)`). Every card uses `--color-paper` with `1px solid var(--color-rule-light)` border, stacked title + shape subtitle (zero em-dashes, zero nested inner cards), quiet typographic metadata, and single-line `Add sample` + `Spec tile` controls:
     1. *`2×2` Anchor Tile:* **Monterey Celadon** (`3×6 Field`, `Color Level 1`, `$43/sq ft`, `V3 Moderate`, `Quick Ship 3 to 5 business days`, `Add sample` / `Spec tile`).
     2. *`1×2` Tall Motif Tile:* **Salinas Cobalt** (`Ogee Drop`, `Color Level 2`, `$58/sq ft`, `V4 High drift`, `Made-to-Order 4 to 6 weeks`, `Add sample` / `Spec tile`).
     3. *`1×1` Crackle Tile:* **Dry Bisque Crackle** (`3″ Hexagon`, `Color Level 2`, `$48/sq ft`, `V2 Slight`, `Intentional crazing`, `Grout release recommended`, `Made-to-Order 4 to 6 weeks`, `Add sample` / `Spec tile`).
     4. *`1×1` Warm Motif Tile:* **Aromas Terracotta** (`Star & Cross`, `Color Level 2`, `$64/sq ft`, `V3 Moderate`, `Made-to-Order 4 to 6 weeks`, `Add sample` / `Spec tile`).
     5. *`2×1` Wide Quick Ship Tile:* **Kiln Mist** (`Glazed Thin Brick`, `Color Level 1`, `$45/sq ft`, `V3 Moderate`, `Quick Ship 3 to 5 business days`, `Add sample` / `Spec tile`).
     6. *`1×1` Architectural Motif Tile:* **Kiln Carbon Matte** (`Chaine Homme`, `Color Level 3`, `$73/sq ft`, `V1 Uniform`, `Made-to-Order 4 to 6 weeks`, `Add sample` / `Spec tile`).
     7. *`1×1` Specialty Tile:* **Specialty Glazes and Murals** (`Handpainted Ceramic`, `$72 to $96/sq ft`, `Custom Cone-5 batch`, `Made-to-Order 4 to 6 weeks`, `Add sample` / `Inquire trade`).
   - Clicking `Add sample` adds that single `$3` swatch directly into the 5-Sample Box (inline swap to `In box` with `Check` icon, zero toast); clicking `Spec tile` loads that exact shape and glaze into Band 3 and scrolls cleanly to `#specifier` (`Inquire trade` scrolls to `#trade`).
4. **Band 3 — Interactive `V1` to `V4` Glaze Variation, Crackle & Sq.-Ft. Specifier Bench (`#specifier`, `--color-dark`):**
   - Single-column heading (`V1 to V4 glaze bench and square-footage specifier`) on Cone-5 kiln carbon (`color: var(--color-dark-ink); --mark-accent: var(--color-accent-on-dark)`).
   - Asymmetric `7 / 5` split (`minmax(0, 7fr) minmax(0, 5fr)` desktop, `minmax(0, 1fr)` below `60rem`):
     - **Left (`<canvas>` 24-Tile Handmade Bond Renderer + Grout Release Safety Guard):**
       - High-DPI `<canvas role="img" aria-label="...">` (sized via `ResizeObserver` + `devicePixelRatio`) rendering a crisp 24-tile masonry/geometric bond matching the selected Shape (`3×6 Field`, `2×8 Field`, `3″ Hexagon`, `Ogee Drop`, `Star & Cross`, `Chaine Homme`), Glaze & Color Level (`Monterey Celadon L1`, `Aromas Terracotta L1`, `Warm Alabaster L1`, `Salinas Cobalt L2`, `Dry Bisque Crackle L2`, `Kiln Carbon Matte L3`), Variation Scrubber (`V1 Uniform` to `V4 High Kiln Drift`), and Grout Mortar (`Warm Alabaster`, `Bisque Sand`, `Kiln Charcoal`). Redraws deterministically whenever any control changes (zero continuous animation loops), displaying authentic `1/16″ to 1/8″` organic edge variation, `5/16″` extruded body chamfer edges, mineral glaze pooling, and crackle hairlines on crazing glazes.
       - Quiet 3-metric technical strip below the canvas in `DM Mono` (`Slot 1`): active `Color Level` (`L1`, `L2`, or `L3`), `Variation` (`V1` to `V4`), and `Firing` (`2,185 °F Cone 5`).
       - **Live Grout Release Safety Guard (`role="status" aria-live="polite"`):** Whenever a crackle/crazing glaze (`Dry Bisque Crackle`, or explicit crazing toggle enabled) is paired with contrasting dark `Kiln Charcoal` grout, displays a high-contrast `--color-warning-dark` (`7.58:1+` AAA) notice with `AlertTriangle` `16px` icon: `Crazing glaze paired with dark grout. Use non-contrasting mortar or apply Grout Release Sealer ($42/qt) before grouting to prevent pigment staining.` plus a direct `Add Grout Release` button (`$42/qt`).
     - **Right (Interactive Spec Controls & Live Sq.-Ft. Scope Calculator):**
       - Shape buttons, Glaze swatches, native `<input type="range" min={1} max={4} step={1}>` Variation (`V1` to `V4`) slider with `44px` touch thumb, Grout mortar selector, and visible-label numeric inputs for **Wall width (ft)** and **Wall height (ft)** (`44px` height, `--color-dark-2` fill, `--color-border-control-dark` border).
       - Dynamic Color Level pricing: `3×6 Field` prices cleanly across Color Levels 1 to 3 (`$43/sq ft` L1, `$48/sq ft` L2, `$53/sq ft` L3); `2×8 Field` Quick Ship (`$44/sq ft` L1, `$49` L2, `$54` L3); motifs price from `$48/sq ft` (`3″ Hexagon`) through `$58` (`Ogee Drop`), `$64` (`Star & Cross`), and `$73/sq ft` (`Chaine Homme`, scaling cleanly for higher Color Levels).
       - Live `tabular-nums` breakdown (`aria-live="polite"`): **Net area**, mandatory **+15% handmade overage**, **Orderable sq ft**, **Unit rate**, **Small-batch setup fee (`+$95` whenever orderable area is `> 0` and `< 25 sq ft`, `$0` at `>= 25 sq ft`)**, **Lead time** (`3 to 5 business days` Quick Ship vs. `4 to 6 weeks` Made-to-Order), and **Estimated tile total**.
       - Two clean actions: primary `--color-dark-ink` / `--color-ink` button `Add scope to bag` (pushes configured sq ft + applicable small-batch fee into Bag Drawer and opens drawer) and secondary outlined dark button `Add $3 sample` (adds active glaze swatch to 5-Sample Box).
5. **Band 4 — `F4` Four-Stage Aromas Kiln Process & `F3` Tolerance Ledger (`#kiln`, `--color-paper`):**
   - Single-column heading (`Extruded in Aromas and fired to Cone 5`).
   - `F4` 4-column horizontal step row on desktop (`repeat(4, minmax(0, 1fr))`, stacking cleanly below `60rem`, step numerals `01` to `04` set in `Encode Sans 500` `tabular-nums`, `--color-ink-muted` — NOT `DM Mono`): `01 Reclaimed granite clay` (locally sourced California granite clay pugged wet at 521 Quarry Rd), `02 5/16″ wet extrusion` (wire-cut damp clay slabs with natural `1/16″ to 1/8″` non-modular handmade edges), `03 Hand-sprayed mineral glaze` (lead-free mineral glazes applied by hand for subtle depth and pooling), `04 Cone-5 vitrification` (fired to `2,185 °F` and sorted by `V1 to V4` natural kiln variation).
   - `F3` **Tabular Ceramic Tolerance & Pricing Ledger** (`4` columns on desktop: `Parameter`, `Specification`, `Unit or tier`, `Installation note`; `2` columns at `40rem` to `59.99rem`; stacked `dt`/`dd` definition cards below `40rem`; `1px solid var(--color-rule-light)` row dividers; `Encode Sans 500` sentence-case `<th>` headers; kiln tolerances in `DM Mono` Slot 1 and dollar pricing in `Encode Sans 500` `tabular-nums`):
     - Body thickness (`5/16″`, Extruded recycled granite clay, Standard architectural wall and floor grade)
     - Handmade variance (`1/16″ to 1/8″`, Non-modular edges, Set with wedges rather than rigid spacers)
     - Firing temperature (`2,185 °F`, Cone 5 vitrification, Sorted across V1 to V4 natural glaze drift)
     - Original Ceramic field (`$43, $48, $53/sq ft`, Color Levels 1 to 3, `3×6` field and `$44/sq ft` `2×8` Quick Ship)
     - Geometric motifs (`$48 to $73+/sq ft`, Hexagon, Ogee, Star & Cross, Chaine Homme, Made-to-Order 4 to 6 weeks)
     - Thin brick, murals, and recycled glass (`$45 to $96/sq ft`, Glazed thin brick `$45/sq ft`, Murals `$72 to $96/sq ft`, Architectural brick, handpainted murals, and recycled glass lines)
     - Small-batch setup & overage (`+$95 under 25 sq ft`, `+15%` recommended overage, Waived at `25 sq ft` and above)
     - Sample swatches & shipping (`$3` per swatch, First 5 samples free, `$15` Continental US flat shipping or `$20` Alaska, Hawaii, and Canada)
6. **Band 5 — Representative Architectural Specification Lookbook (`#installations`, `--color-paper-2`):**
   - Single-column heading (`Representative studio specifications`) + honest 1-line subtitle (`Reference wall schedules pairing Calera shapes, mineral glazes, and mortar joints across residential and hospitality rooms.`).
   - Asymmetric `2`-row gallery (`minmax(0, 7fr) minmax(0, 5fr)` then `minmax(0, 5fr) minmax(0, 7fr)`, collapsing to `minmax(0, 1fr)` below `60rem`), presenting room title and flex-spaced material notes (zero middots):
     1. `Pacific Heights Kitchen` (`3×6 Field`, `Monterey Celadon L1`, `Warm Alabaster grout`)
     2. `Austin Courtyard Bath` (`Ogee Drop`, `Salinas Cobalt L2`, `Bisque Sand grout`)
     3. `Big Sur Coastal Hearth` (`Glazed Thin Brick`, `Aromas Terracotta L1`, `Bisque Sand grout`)
     4. `San Francisco Tasting Bar` (`Star & Cross`, `Aromas Terracotta L2`, `Warm Alabaster grout`)
   - Clicking any card opens a clean slide-over **Specification Sheet Drawer** (`--color-paper`, `Esc` close, focus trap, `inert` on `<main>`, body scroll lock) displaying full glaze formula, color level, `V`-rating, grout pairing, installation note, and a single primary `Load samples into box` button that adds the study’s swatches directly into the 5-Sample Box and switches cleanly to the Bag Drawer.
7. **Band 6 — `5 / 7` Aromas Open-Air Factory & Free Architectural Trade Program (`#trade`, `--color-paper`):**
   - Left (`minmax(0, 5fr)`): Factory & showroom plate (`studio-aromas-trade`), heading (`Free architectural trade program`), and structured list of verified trade perks (**Free to join**, **Unlimited complimentary samples**, **Preferred trade pricing**, **Dedicated Aromas representative**, **Complimentary 3D renderings**) plus showroom cities (`Aromas Factory`, `San Francisco`, `Los Angeles`, `Austin`).
   - Right (`minmax(0, 7fr)`): Clean 5-field **Trade Account & Design Consultation Form** (`<form data-endpoint="" noValidate>`: `Full name`, `Studio or role`, `Project city and estimated sq ft`, `Email address`, `Timeline and glaze notes`). Visible labels above inputs, `44px` height parity, constant `1px` borders, `blur`-then-`change` validation, `min-height: 1lh` reserved error slot (`aria-invalid` + `aria-describedby`), `role="alert"` form summary on invalid submit, zero shake animation, and honest inline demo-preview confirmation (`Trade request summary (demo preview, not sent)`) with a `Reset form` action.
8. **Band 7 — Kiln & Installation FAQ Accordion (`#faq`, `--color-paper-2`):**
   - Single-column heading (`Kiln, glazing, and installation questions`).
   - 5 accessible `<button aria-expanded aria-controls>` accordion items expanding smoothly via `grid-template-rows: 0fr -> 1fr` covering: (1) Why extruded Calera tiles carry `1/16″ to 1/8″` non-modular variance, (2) Intentional crackle/crazing glazes and `$42/qt` Grout Release Sealer, (3) Quick Ship (`3 to 5 business days`) vs. Made-to-Order (`4 to 6 weeks`), (4) Under-`25 sq ft` `+$95` small-batch setup fee and `+15%` overage, and (5) `$3` swatches with First 5 Free (`$15` Continental US / `$20` Alaska, Hawaii, and Canada) vs. unlimited Trade Program samples.
9. **Slide-Over Sample Box & Tile Scope Bag Drawer (Accessible Overlay):**
   - Triggered from `Box (N/5)` in the header, `Order free samples` in Band 1, `Add sample` in Band 2, `Add scope to bag` / `Add Grout Release` in Band 3, or `Load samples into box` in Band 5.
   - Displays a clear **5-Free-Samples Meter** (`n of 5 complimentary swatches filled`, `--color-accent` fill, `aria-live="polite"`), individual swatch rows (`$3` each, automatically crediting up to `-$15` for the first 5 swatches), **Shipping Region Selector** (`Continental US: $15 flat` vs. `Alaska, Hawaii, and Canada: $20 flat`), **Tile Scope Lots** (with automatic `+$95` small-batch setup fee whenever total tile area is `> 0` and `< 25 sq ft`), and **Grout Release Sealer (`$42/qt`)** quantity controls (`Minus` / `Plus` `lucide-react` icons at `44×44px` touch targets on coarse pointers).
   - Submitting the drawer form (`data-endpoint=""`) transitions cleanly in place to an honest inline `"Sample and scope summary (demo preview, not sent)"` summary listing itemized totals and explicitly stating `"No order or kiln reservation was sent because no backend endpoint is configured yet."`, with a `Continue browsing` reset (zero celebratory toast, zero fake credit-card inputs).
10. **Band 8 — `Ft3` 3-Column Architectural Catalog & Showroom Directory Footer (`--color-dark`).**

---

### 7. FINAL PRE-DELIVERY VERIFICATION CHECKLIST

Before finishing, verify every single check in code:
1. Both Hallmark CSS stamps (`pre-emit critique` + `macrostructure: Bento Grid · fold: compact-left-bias-into-F1 ... nav: N13 ... footer: Ft3`) sit at the top of the primary stylesheet.
2. Zero literal `#hex`, `oklch(...)`, `rgb(...)`, `rgba(...)`, or arbitrary bracket spacings (`bg-[#...]`, `mt-[13px]`) appear inside JSX or `<canvas>` calls—everything reads CSS custom properties from `:root`.
3. Every dark-surface rule sets `color: var(--color-dark-ink)` and `--mark-accent: var(--color-accent-on-dark)`; every `--color-accent` fill sets `color: var(--color-accent-ink)`.
4. `Literata 600` is strictly upright roman everywhere (zero italic headings, zero `700–900` weights), `DM Mono` appears in at most 2 outlier slots (never on `F4` step numerals), zero section eyebrows exist, and all UI labels are sentence case with `white-space: nowrap` on clickable affordances and zero em-dashes, en-dashes, or middots in rendered copy.
5. `<a className="skip-link" href="#main">` works on keyboard focus; `N13` Spotlight Spec Finder (`⌘K` / `Ctrl+K`, `↑`/`↓`/`↵`/`Esc`, full-height mobile sheet with visible `44×44px` close button), Sample Box & Tile Scope Bag Drawer, Specification Dossier Drawer, and mobile `Menu` sheet all trap focus, apply `inert` to `<main>`, lock body scroll, and close cleanly on `Esc` or backdrop click.
6. All three forms (`data-endpoint=""`) show honest `"demo preview, not sent"` summaries with zero fabricated backend confirmation messages.
7. Zero horizontal scroll (`overflow-x: clip` on `html, body`, zero `100vw`; `minmax(0, 1fr)` on all image/plate grids; `overflow-wrap: anywhere; min-width: 0` on headings) across `320px`, `375px`, `414px`, `768px`, and `1280×800`, with Band 1 headline + CTAs + `~330px` of the opening `F1` Ceramic Specimen Bento visible inside `1280×800`.
````
