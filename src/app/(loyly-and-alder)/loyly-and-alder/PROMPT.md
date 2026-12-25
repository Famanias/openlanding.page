# Rebuild Prompt: Löyly & Alder

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 architectural product landing page at `/templates/lylyalder` for **Löyly & Alder**, a maker of panoramic thermowood saunas, cast-stone steam stoves, and cold-plunge contrast-therapy suites crafted in Duluth, MN and Helsinki.

## Brand & Visual System

- **Palette:** Charred cedar `#121110` / `#1C1A18`, birch plaster `#F4EFE8` / `#F6F2EB`, cold-plunge mist `#E6ECF0`, ink `#171615`, ash `#85807A`, ember stove orange `#D45B2A`, glacial plunge teal `#2B7A8C`, and warm alder wood `#C88A52`.
- **Typography (`next/font/google`):** `Crimson_Pro` for warm architectural serif headings and prose; `Inconsolata` for temperature readouts, dimensions, and technical specs.
- **Isolation:** Keep all components, hooks, styles, and data inside `src/app/(loyly-and-alder)/`.

## Architecture & Key Sections

1. **Header & Hero (`Header.tsx`, `Logo.tsx`, `HeroSection.tsx`, `MagneticButton.tsx`):** Minimal sticky header with custom `Logo` and full-bleed architectural sauna hero paired with scroll-linked thermal atmosphere (`hooks/use-thermal-scroll.ts`).
2. **Thermal Lab (`ThermalLabSection.tsx`, `CountUpMetric.tsx`):** Interactive contrast-therapy study exploring sauna heat (`90 °C`), cold plunge (`4 °C`), and recovery cycles with animated numeric readouts.
3. **Cabin Series & Material Tour (`CabinSeriesSection.tsx`, `MaterialTourSection.tsx`, `SiteImage.tsx`):** Curated architectural sauna models (panoramic glass, barrel, and courtyard suites) paired with tactile material studies of Nordic thermowood, olivine diabase stones, and cedar joinery.
4. **Interactive Suite Configurator & Drawers (`ConfiguratorSection.tsx`, `Drawers.tsx`, `lib/thermal-config.ts`):** Pure, unit-tested configurator (`thermal-config.ts`) for selecting cabin size, stove type, glazing, and cold-plunge pairing with live pricing, footprint specs, and slide-over inquiry/spec drawers.
5. **Installations & Footer (`InstallationsSection.tsx`, `CodedFooter.tsx`):** Lakeside and Nordic architectural installations above a clean colophon footer.

## Motion & Verification

- Respect `prefers-reduced-motion: reduce` across thermal scroll transitions, magnetic buttons, and count-up metrics.
- Keep unit tests in `lib/thermal-config.test.ts` passing with zero horizontal overflow on mobile.
