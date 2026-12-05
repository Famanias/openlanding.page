# Prompt: rebuild "ZENO." (an independent creative practice landing page & studio archive)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** creative studio showcase at `/zeno` inside `src/app/(zeno)/`, using **GSAP (`gsap` + `gsap/ScrollTrigger`)**. Install `npm i next react react-dom gsap`. Keep the entire unit self-contained inside `src/app/(zeno)/` with cutout photography and orbital graphics in `public/templates/zeno/` and zero network form submissions.

**Central visual concept:** A dark editorial manifesto for **ZENO.** (`INDEPENDENT CREATIVE PRACTICE / 2026`) rendered on deep charcoal-obsidian (`#111117`) with archival print grain (`body::before`), warm ivory ink (`#F2F0EB`), Electric Violet (`#A58AFF`) italic accents and signal lines, and Signal Cobalt (`#5367F9`) looping SVG ribbons. A continuous unbroken `#A58AFF` SVG signal path threads vertically through all four full-width stages (`#home` -> `#expertise` -> `#work` -> `#contact`), paired with 4 interactive modal dialogs (`StudioDialog`, `ApproachDialog`, `ProjectDetailDialog`, `ContactDialog`).

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"ZENO. — Independent Creative Practice"`, description `"ZENO is an independent creative practice building identities, campaigns, and digital experiences for brands ready to challenge convention."`, viewport `themeColor: "#111117"`, `<html lang="en" className="dark ... scroll-smooth">`, `body` `bg-[#111117] text-[#F2F0EB] antialiased selection:bg-[#A58AFF]/30 selection:text-[#F2F0EB] overflow-x-hidden`.
- **Palette (`zeno.css` & `projects.ts`):**
  - `--bg: #111117` (primary charcoal-obsidian canvas)
  - `--bg-soft: #17171E` (soft dark surface) and `#14141C` (modal dialog surface)
  - `--ivory: #F2F0EB` (primary editorial ink & primary pill button fill)
  - `--violet: #A58AFF` (eyebrows, italic accents, focus outline, continuous signal spine)
  - `--cobalt: #5367F9` (center intersection node, CTA ring mid-stop `#485EF8`/`#5367F9`/`#6577FF`, ribbon `#4A60F8`/`#5B6EFB`/`#9D86FF`)
  - `--lilac: #D8CFF2` (artifact tags & discipline metadata) and `--muted: #96939F` (secondary copy)
  - Case study swatches: Auren House (`#E6DEC8` Travertine, `#6E5A4F` Warm Umber, `#F3EFE6` Parchment, `#181715` Obsidian Ink); Morrow Field (`#3B52F6` Signal Cobalt, `#F2F0EB` Stark Ivory, `#121216` Carbon Black, `#B8B6C2` Silver Halide).
- **Typography (`layout.tsx` & `zeno.css`):** Load `Cormorant_Garamond` (`--font-cormorant-garamond`), `Bodoni_Moda` (`--font-bodoni-moda`), `DM_Sans` (`--font-dm-sans`), and `Playfair_Display` (`--font-playfair-display`) via `next/font/google` (`subsets: ["latin"]`). Map `--font-display` to `'Cormorant Garamond', 'Bodoni Moda', Georgia, serif` (`.font-editorial`, `.zeno-display-hero` `clamp(3.3rem, 7.1vw, 8.2rem)`, `.zeno-display-section` `clamp(3.1rem, 6.6vw, 7.6rem)`, `.zeno-display-work` `clamp(2.85rem, 6.0vw, 6.9rem)`, `.zeno-accent-italic` in `#A58AFF`) and `--font-sans` to `'DM Sans'` (`.font-grotesk`).
- **Layout Tokens (`zeno.css`):** `--section-pad-x: clamp(22px, 3vw, 58px)`, `--header-h: clamp(68px, 7vw, 104px)`, `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`, `.perspective-stage` (`perspective: 1200px`), `.cutout-shadow-hero`, `.cutout-shadow-card`, `.cutout-shadow-card-active`, `.cutout-shadow-world`, and `.writing-vertical`.

## Layout & Architecture

- **Root Shell (`ZenoApp.tsx`):** Coordinates `studioOpen`, `approachOpen`, `contactOpen`, and `selectedProject` modal states across `<SiteHeader />`, `<main id="main-content" className="relative w-full max-w-[1920px] mx-auto overflow-x-hidden">` (`<HeroSection />`, `<ExpertiseSection />`, `<WorkSection />`, `<ContactSection />`), and the four dialogs (`StudioDialog`, `ApproachDialog`, `ProjectDetailDialog`, `ContactDialog`).
- **Continuous Signal Spine:** A `1920`-unit SVG coordinate frame links `HeroSection` (exiting bottom at `x=978`), `ExpertiseSection` (`x=978` curving to `x=1322` through the diagram and returning to `x=978`), `WorkSection` (`x=978` curving to `x=1322` at bottom), and `ContactSection` (entering at `x=1322` and arcing around the CTA ring).

## Sections

1. **Sticky Editorial Header & Mobile Drawer (`SiteHeader.tsx`, `Wordmark.tsx`, `ParadoxMark.tsx`, `MobileMenu.tsx`)** — Sticky header transitioning past `36px` scroll (`bg-[#111117]/92 backdrop-blur-md`) with an extending `1px` bottom keyline. Displays `Wordmark` (`ZENO.` + `ParadoxMark` interrupted circle & diagonal slash SVG), bullet-separated `navItems` (`Work`, `Expertise`, `Studio` opening `StudioDialog`, `Contact`), a `"START A PROJECT ↗"` pill button opening `ContactDialog`, and a mobile `"MENU +"` button opening `MobileMenu`.
2. **Editorial Collage Hero (`HeroSection.tsx`)** — Section `#home` (`lg:aspect-[1920/980]`) with eyebrow `"INDEPENDENT CREATIVE PRACTICE / 2026"`, clipped 3-line display heading `"WE MAKE / THE EXPECTED / IRRELEVANT."` (`EXPECTED` in `.zeno-accent-italic`), lead copy, `"EXPLORE OUR WORK"` (`#work`) + `"GET TO KNOW US"` (`StudioDialog`) CTAs, and right-column cutout collage (`/templates/zeno/hero-collage.webp`) driven by scroll parallax (`yPercent: -5`) and fine-pointer 3D tilt (`gsap.quickTo` for `x`, `y`, `rotation`, `rotationX`, `rotationY`).
3. **Interactive Expertise Anatomy (`ExpertiseSection.tsx`)** — Section `#expertise` (`lg:aspect-[1920/1143]`, `01 / WHAT WE DO`, `"GOOD IDEAS AREN'T ACCIDENTS."`) pairs a left editorial column—featuring `"OUR APPROACH"` button (`ApproachDialog`) and a live inspected-discipline readout—with a 7-column `"THE ANATOMY OF AN IDEA"` coordinate box. Inside, a scroll-scrubbed cobalt ribbon and lilac S-bridge connect 4 interactive nodes (`01 — STRATEGY`, `02 — IDENTITY`, `03 — CAMPAIGNS`, `04 — DIGITAL` with transparent cutout WebPs `strategy-print.webp`, `identity-print.webp`, `campaign-print.webp`, `digital-print.webp`) framed by vertical `"SERVICES"`, `"S 26° 18'"`, and `"STUDIO ARCHIVE"` labels.
4. **Selected Work Archive (`WorkSection.tsx`)** — Section `#work` (`02 / SELECTED WORK`, `"WORK THAT CHANGES PERSPECTIVE."`) overlays a scroll-scrubbed cobalt/violet gradient ribbon (`#workCobaltGrad`) behind an asymmetric 12-column showcase of two fictional archive worlds (`01 — AUREN HOUSE` with `/templates/zeno/auren-world.webp` on 7 cols, and `02 — MORROW FIELD` with `/templates/zeno/morrow-world.webp` on 5 cols). Clicking either collage, title, or `"EXPLORE PROJECT ↗"` opens `ProjectDetailDialog`.
5. **Next Chapter CTA & Studio Footer (`ContactSection.tsx`)** — Section `#contact` (`03 / THE NEXT CHAPTER`, `"LET'S MAKE SOMETHING MATTER."`) centers `/templates/zeno/cta-ring.webp` inside an archive coordinate frame (`STUDIO ARCHIVE / 2026`, `111 11:30`, `250 X0135`, `258 X0238`), pairs a magnetic-hover `"START A CONVERSATION ↗"` pill (`ContactDialog`) with `"EXPLORE OUR WORK"` (`#work`), and finishes with a 3-zone footer (large `Wordmark`, nav links, `hello@zeno.studio` click-to-copy email, and sample `INSTAGRAM` / `BEHANCE` / `LINKEDIN` notice toggles).
6. **Interactive Modal Suite (`StudioDialog.tsx`, `ApproachDialog.tsx`, `ProjectDetailDialog.tsx`, `ContactDialog.tsx`)** — Accessible `role="dialog" aria-modal="true"` overlays locking body scroll, focusing the close button, and closing on `Escape` or backdrop click. `StudioDialog` presents the 2026 manifesto, 3 studio principles, and 4 disciplines; `ApproachDialog` maps the 4-stage `DISCOVER -> DEFINE -> DESIGN -> DELIVER` workflow; `ProjectDetailDialog` shows `THE BRIEF`, `CREATIVE DIRECTION`, numbered `DELIVERABLES`, palette swatches, and sibling-project switcher; `ContactDialog` validates inputs locally (`validateContactForm`) and generates a copyable brief (`formatProjectBrief`) plus `mailto:` URI (`buildMailtoHref`).

## Interactive Mechanics & Logic

- **Pure Validation & Brief Builder (`utils/contactValidation.ts`):** Exports `PROJECT_TYPES` and validates `name` (`>= 2` chars), `email` (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), `projectType`, and `message` (`>= 12` chars) with field-keyed `ContactValidationErrors` (`aria-invalid` + `aria-describedby`), formatting structured briefs via `formatProjectBrief` and `buildMailtoHref` with zero backend transmission.
- **Data Modules (`data/siteConfig.ts`, `data/services.ts`, `data/projects.ts`):** Typed registries for navigation, manifesto principles, 4-step approach methodology, 4 discipline nodes, and 2 case studies.

## Motion & Fallbacks

- **GSAP Choreography (`HeroSection.tsx`, `ExpertiseSection.tsx`, `WorkSection.tsx`, `ContactSection.tsx`):** Scoped inside `gsap.context(..., sectionRef)` with `ScrollTrigger` line-mask reveals, 4-vector node entrances, SVG `strokeDashoffset` ribbon scrubbing, and fine-pointer `gsap.quickTo` parallax/magnetic CTA hover.
- **Reduced Motion (`hooks/useReducedMotion.ts` & `zeno.css`):** Subscribes to `(prefers-reduced-motion: reduce)` to skip all GSAP timelines, `ScrollTrigger` scrubs, and pointer listeners while setting `html { scroll-behavior: auto; }`, keeping all sections and SVG paths immediately visible.

## Assets, Structure & Verification

- **Files (`src/app/(zeno)/`):** `layout.tsx`, `zeno/{page.tsx,ZenoApp.tsx,zeno.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `zeno/components/{ApproachDialog,ContactDialog,ContactSection,ExpertiseSection,HeroSection,MobileMenu,ParadoxMark,ProjectDetailDialog,SiteHeader,StudioDialog,Wordmark}.tsx`, `zeno/data/{projects,services,siteConfig}.ts`, `zeno/hooks/useReducedMotion.ts`, `zeno/utils/{contactValidation.ts,contactValidation.test.ts}`, and assets under `public/templates/zeno/` (`hero-collage.webp`, `strategy-print.webp`, `identity-print.webp`, `campaign-print.webp`, `digital-print.webp`, `auren-world.webp`, `morrow-world.webp`, `cta-ring.webp`, `preview-1600.webp`).
- **Unit & E2E Tests:** `src/app/(zeno)/zeno/utils/contactValidation.test.ts` tests empty/invalid/valid `validateContactForm`, `formatProjectBrief`, `buildMailtoHref`, `servicesData` (4 disciplines), and `projectsData` (2 case studies); `tests/e2e/zeno.spec.ts` checks `/zeno` load, `390×844` mobile `scrollWidth <= 390`, and `reducedMotion: "reduce"` visibility.
