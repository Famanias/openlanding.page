# Rebuild Prompt: LARKMOOR

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 editorial hospitality landing page at `/templates/larkmoor` for **LARKMOOR — The whole course. Yours for the day.**, an 18-hole private coastal links golf course on Northmere Coast available for full-day tournaments, private rounds, and casual twilight outings.

## Brand & Visual System

- **Palette:** Links cream `#F5F2EA`, clubhouse ivory `#FDFCF8`, deep gorse pine `#0E241C` / `#163529`, forest ink `#12231B`, muted sage `#475A50`, mist `#A9BDB2`, fairway emerald `#1F5C3F`, and brass trophy gold `#C99A3B`.
- **Typography (`next/font/google`):** `Cormorant_Garamond` for ceremonial editorial headlines, `Plus_Jakarta_Sans` for readable body copy, and `JetBrains_Mono` for yardages, par tables, and tee-sheet metadata.
- **Isolation:** Keep all components, data, audio, and game logic inside `src/app/(larkmoor)/`.

## Architecture & Key Sections

1. **Header & Hero (`Header.tsx`, `LarkmoorLogo.tsx`, `HeroSection.tsx`):** Refined sticky header with custom `LarkmoorLogo` and full-bleed coastal links hero establishing the private full-day buyout proposition.
2. **The Course & Formats (`CourseSection.tsx`, `FormatsSection.tsx`, `lib/larkmoor-data.ts`):** Hole-by-hole coastal links highlights, wind/yardage notes, and three distinct outing formats (Full-Day Tournament, Private Foursome Buyout, Twilight Outing).
3. **Amenities, Gallery & Rates (`AmenitiesSection.tsx`, `GallerySection.tsx`, `RatesSection.tsx`, `AssetFrame.tsx`):** Clubhouse dining, caddie program, photographic gallery plates, and transparent seasonal buyout rate ledger.
4. **Inquiry Form (`InquireSection.tsx`):** Accessible client-validated private-day inquiry form with clear demo confirmation state and zero network requests.
5. **Interactive Footer Golf Mini-Game (`FooterGolfGame.tsx`, `lib/golf-engine.ts`, `lib/golf-scene-builders.ts`, `lib/golf-audio.ts`, `FooterSection.tsx`):** Playable coastal putting/chipping mini-game built with pure, unit-tested physics (`golf-engine.ts`) and optional synthesized Web Audio feedback.

## Motion & Verification

- Coordinated scroll reveals (`MotionSystem.tsx` & `Reveal.tsx`) that settle immediately under `prefers-reduced-motion: reduce`.
- Keep unit tests in `lib/golf-engine.test.ts` and `lib/larkmoor-data.test.ts` passing with zero horizontal overflow at 375px.
