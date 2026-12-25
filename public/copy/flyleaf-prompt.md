# Rebuild Prompt: flyleaf

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 editorial SaaS landing page at `/templates/flyleaf` for **flyleaf**, a lifecycle email and retention automation platform that orchestrates behavioral journeys, automates domain warm-up, and ships editorial emails that consistently land in the primary inbox.

## Brand & Visual System

- **Palette:** Warm archival paper `#FBFBF8`, deep forest ink `#15362B`, soft botanical tint `#E6EFEA`, and mist surface `#EEF3F0`.
- **Typography (`next/font/google`):** `Newsreader` for refined editorial serif headlines, `Manrope` for crisp UI and body copy, and `IBM_Plex_Mono` for deliverability metrics, DNS records, and journey triggers.
- **Isolation:** Keep all components, logic, and styles inside `src/app/(flyleaf)/`.

## Architecture & Interactive Sections

1. **Navbar & Hero (`Navbar.tsx`, `BrandLogo.tsx`, `HeroSection.tsx`, `BrandStrip.tsx`):** Clean editorial navigation with `BrandLogo`, primary trial modal trigger, high-contrast serif hero, and customer brand strip.
2. **Interactive Journey Orchestrator (`JourneyOrchestrator.tsx`, `lib/flyleaf-logic.ts`, `lib/flyleaf-data.ts`):** Interactive lifecycle flow builder letting visitors inspect and switch behavioral email journeys (onboarding, activation, win-back) with live branch logic, timing delays, and conversion projections.
3. **Deliverability & Domain Warm-Up (`DeliverabilitySection.tsx`):** Visual breakdown of SPF/DKIM/DMARC alignment, automated IP/domain warm-up schedules, and primary-inbox placement telemetry.
4. **Template Studio & Editorial Interlude (`TemplateStudio.tsx`, `EditorialInterlude.tsx`, `ScenicMedia.tsx`):** Interactive email layout previewer contrasting clean editorial typography against cluttered marketing blasts.
5. **Customer Outcomes, Pricing & Trial Modal (`CustomerOutcomes.tsx`, `PricingSection.tsx`, `TrialModal.tsx`, `FooterSection.tsx`):** Quantitative retention outcomes, transparent volume-based pricing tiers, accessible client-validated trial modal (no network calls), and quiet footer.

## Motion & Verification

- Subtle editorial reveals (`EditorialMotion.tsx`) honoring `prefers-reduced-motion: reduce`.
- Keep unit tests in `lib/flyleaf-logic.test.ts` passing and ensure zero horizontal overflow at 375px.
