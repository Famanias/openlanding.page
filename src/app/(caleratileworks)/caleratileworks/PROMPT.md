# Rebuild Prompt: Calera Tileworks

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 architectural ceramic tile storefront at `/templates/caleratileworks` for **Calera Tileworks**, an Aromas, California studio producing hand-pressed and kiln-fired architectural ceramic tiles with V1–V4 glaze variation, square-footage specification tools, and a free architectural trade studio.

## Brand & Visual System

- **Palette:** Warm clay paper `#F6F2EB`, stoneware `#EBE5D9`, bisque `#DFD7C7`, kiln charcoal `#181B1E`, fired umber `#38342F`, muted glaze `#524C44`, dark slate `#15191C` / `#1F252A`, and light travertine hairlines `#D1CBC0` / `#A49E94`.
- **Visual language:** Tactile architectural catalog aesthetic with crisp hairline ledgers, ceramic glaze plates, quiet daylight photography, and measured kiln-weighted motion (`motion` / `lucide-react`).
- **Isolation:** Keep all components, data, styles, and media helpers inside `src/app/(caleratileworks)/`.

## Architecture & Key Sections

1. **Header (`HeaderNav.tsx` & `CaleraMark.tsx`):** Sticky editorial navigation with custom geometric `CaleraMark`, collection anchors, Spotlight Finder trigger, and Sample Box drawer counter.
2. **Hero & Storefront (`CaleraStorefront.tsx` & `CeramicPlate.tsx`):** High-contrast architectural ceramic hero introducing the Aromas kiln, followed by filterable tile collections presented as numbered ceramic plates with glaze variation ratings (`V1` uniform through `V4` substantial variation), dimensions, and finish tags.
3. **Interactive Specifier Bench (`SpecifierBench.tsx` & `lib/caleraCalc.ts`):** Pure, unit-tested square-footage and overage calculator (`caleraCalc.ts`) letting architects and builders pick tile format, V1–V4 glaze variation, room dimensions, and waste allowance to compute exact box counts, weight, and estimated lead time.
4. **Kiln Tolerance Ledger & Trade Studio (`TradeSection.tsx` & `SpecificationDrawer.tsx`):** Technical firing tolerance specifications (water absorption, slip resistance, thickness variance) paired with a slide-over specification drawer and free architectural trade sample program.
5. **Sample Box Drawer & Spotlight Finder (`SampleBoxDrawer.tsx`, `SpotlightFinder.tsx`, `useOverlayA11y.ts`):** Keyboard-accessible sample box builder and quick collection finder with focus trapping, Escape dismissal, and zero network calls.
6. **FAQ & Footer (`FaqSection.tsx` & `FooterSection.tsx`):** Accessible accordion covering lead times, custom glazes, and shipping, above a structured architectural colophon.

## Motion & Verification

- Use `KilnMotion.tsx` for subtle, calm reveal choreography respecting `prefers-reduced-motion: reduce`.
- Maintain zero horizontal overflow down to 375px and keep unit tests in `lib/caleraCalc.test.ts` passing.
