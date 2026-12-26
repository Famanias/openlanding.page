# Rebuild Prompt: Kurotaki Foundry

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 architectural landing page at `/templates/kurotakifoundry` for **Kurotaki Foundry**, a fictional fourth-generation Kanazawa architectural bronze and kinetic daylight-shutter foundry established in 1928. All commissions, architect names, accession numbers, technical notes, dispatch signups, and dossier requests are fictional client-side demonstrations with zero network calls.

The central idea: cast metal tuned for daylight. The page transitions seamlessly from a dark charcoal kiln atmosphere through molten sand-casting chapters, into a bright daylight patina and louver-angle laboratory, and down to a calm water-reflection footer.

## Palette and Typography
Use dark foundry obsidian (`#0C0B0A`), warm bone ink (`#F2EDE4`), daylight stone (`#F3F0EA` / `#161412`), and molten bronze accent (`#C46A2B`). Configure custom range sliders (`.foundry-slider`) with precision hairline tracks and circular thumbs that shift to bronze on hover and show a crisp focus ring.

Pair **Cormorant Garamond** (`--font-cormorant-garamond`) for architectural serif display headlines, **Plus Jakarta Sans** (`--font-plus-jakarta-sans`) for crisp editorial body copy, and **IBM Plex Mono** (`--font-ibm-plex-mono`, weights 400/500) for accession numbers, temperatures, alloy formulas, and Kanazawa live clock readouts. Load all three via `next/font/google` in `layout.tsx`.

## Structure
1. **Header (`SiteHeader.tsx`):** sticky architectural header with the Kurotaki Foundry wordmark, section links (`Craft`, `Aperture`, `Patina`, `Archive`), and a `Request Dossier` button that opens the slide-over dossier drawer.
2. **Hero (`HeroSection.tsx`):** full-bleed dark hero showcasing bronze louvers illuminated by a warm shaft of daylight (`hero-bronze-louvers.jpg`), Kanazawa 1928 eyebrow, serif headline ("Cast metal tuned for daylight."), primary `Enter the Aperture` button, secondary `Sample plates` trigger, and coordinate footer line (`36.5613° N, 136.6562° E`).
3. **Craft Prelude (`CraftPrelude.tsx`):** introduces the fourth-generation foundry ethos and key metrics (`FOUNDRY_METRICS`).
4. **Kinetic Aperture (`KineticAperture.tsx`):** scroll-driven three-chapter narrative powered by pure math in `computeApertureState`:
   - `01 The Pour` — "Molten bronze meets volcanic sand." (`foundry-molten-pour.jpg`, Kanazawa Kiln · 1,180°C, `88 Cu · 10 Sn · 2 Zn`).
   - `02 Carving` — "Carved before the metal cools." (`artisan-sand-mold.jpg`).
   - `03 Balance` — "Heavy metal balanced like air."
   As scroll progresses, split bronze louver seams part smoothly, tracking chapter progress, temperature cooling, blade angle, opening ratio, and warmth.
5. **Patina & Daylight Simulator (`PatinaSimulator.tsx`):** interactive architectural sample lab switching between four patinas (`PATINA_FINISHES`):
   - **Raw Sand-Cast** (`Suna-Hada`, code `RC`)
   - **Smoked Ochre** (`Ibushi-Ōdo`, code `SO`)
   - **Verdigris Sea** (`Rokushō`, code `VS`)
   - **Obsidian Wax** (`Kuro-Urushi`, code `OW`)
   Includes a precision daylight-hour range slider driving `computeDaylightStudy` to update solar elevation, blade pitch angle, light transmission percentage, shadow offset/opacity, color temperature (K), and live gradient louver blades. Displays alloy ratio, curing time, maintenance, and coastal lifespan.
6. **Commission Archive (`CommissionArchive.tsx`):** filterable index (`all`, `facade`, `acoustic`, `residence`) powered by `filterCommissions`, featuring:
   - `KTF.2025.01` — Komatsu Light Pavilion (Ishikawa, 2025)
   - `KTF.2024.08` — Silent Courtyard Bell (Kyoto, 2024)
   - `KTF.2026.02` — Noto Headland Residence (Noto Peninsula, 2026)
   - `KTF.2023.11` — Foundry Street Colonnade (Kanazawa, 2023)
   Each commission displays accession number, architect, dimensions, alloy formula, performance readout, provenance, and technical notes.
7. **Proof & Testimonial (`ProofAndTestimonial.tsx`):** architectural validation and studio quote.
8. **Water Reflection Footer (`WaterReflectionFooter.tsx`):** interactive water-ripple canvas/physics driven by `addWaterRipple`, `stepWaterRipples`, and `sampleRippleDisplacement`, live Kanazawa time (`formatKanazawaTime`), and a validated dispatch email signup (`validateDispatchEmail`).
9. **Dossier Drawer (`DossierDrawer.tsx`):** accessible slide-over form for requesting bronze sample plates and technical dossiers (`fullName`, `email`, `practice`, `projectType`, `patinaId`, `timeline`, `notes`), validated via `validateDossierForm` with deterministic reference IDs from `generateDossierRef`. Clearly states the submission is stored locally for demonstration only.

## Motion Physics & Architecture
Keep everything isolated inside `src/app/(kurotakifoundry)/kurotakifoundry/`. Separate pure computation into `lib/foundry.ts` (aperture kinematics, daylight study math, filtering, dossier validation) and `lib/motion-physics.ts` (atmosphere phase, background zone resolution, magnetic offset, water ripple simulation, particle field generation, email validation, Kanazawa clock formatting). Pair with `LiveAtmosphere.tsx` and `MotionPrimitives.tsx` for smooth scroll-linked background tone transitions and subtle ambient particles, honoring `prefers-reduced-motion: reduce`.

Provide responsive layouts down to 375px with zero horizontal overflow, keyboard-accessible sliders and drawers, route metadata, favicon, and Open Graph image. Include unit tests in `lib/foundry.test.ts` and `lib/motion-physics.test.ts`.
