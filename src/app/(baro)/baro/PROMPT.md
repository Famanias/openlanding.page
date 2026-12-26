# Rebuild Prompt: Baro

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 direct-to-consumer flagship landing page at `/templates/baro` for **Baro — Model 01**, a hand-calibrated 9-bar rotary dual-boiler home espresso machine engineered in Seattle & Milan with 180-second thermal warmup, dual PID stability, and a 60-day home trial.

## Brand & Visual System

- **Palette:** Warm crema `#F7F3EB`, linen `#ECE6DA`, espresso burgundy `#2C0E16`, roast ink `#171110`, porcelain `#FAF6EE`, muted stone `#665B53`, brass `#B98332`, botanical green `#2A5E4B`, and pressure-gauge crimson `#C23B2B`.
- **Tone:** Precision Italian-meets-Pacific-Northwest industrial craft — editorial photography, machined instrumentation readouts, and tactile hardware interactions (`motion`, `lucide-react`).
- **Isolation:** Keep all code and data inside `src/app/(baro)/`.

## Architecture & Interactive Sections

1. **Header & Brand (`Header.tsx` & `BaroLogo.tsx`):** Sticky minimal navigation with custom `BaroLogo`, anchor links, and live Bag Drawer trigger with item badge.
2. **Flagship Hero (`HeroSection.tsx` & `MagneticButton.tsx`):** Editorial product showcase highlighting the Model 01 silhouette, 180-second heat-up, 9-bar rotary pump, and magnetic primary configurator CTA.
3. **Dual-Boiler Architecture (`DualBoilerSection.tsx` & `ScrollEngine.tsx`):** Scroll-choreographed breakdown of independent brew and steam boilers, PID thermal stability, and brass group-head engineering.
4. **Interactive Shot Profiler (`ShotProfilerSection.tsx` & `lib/extraction.ts`):** Pure, unit-tested extraction curve simulator (`extraction.ts`) letting visitors adjust pre-infusion, brew temperature, and pressure profile to inspect flow rate, yield, and extraction balance live.
5. **Model 01 Configurator & Bag Drawer (`ConfiguratorSection.tsx`, `BagDrawer.tsx`, `lib/cart.ts`):** Interactive colorway, trim, and accessory configurator wired to a client-side shopping bag drawer with live subtotal calculation and demo checkout state (`cart.ts`).
6. **Comparison, Reviews, Care FAQ & Footer (`ComparisonSection.tsx`, `ReviewsSection.tsx`, `CareFaqSection.tsx`, `FooterSection.tsx`):** Spec comparison matrix, owner reviews, descaling/warranty FAQ accordion, and quiet footer.

## Motion & Verification

- Respect `prefers-reduced-motion: reduce` across all scroll reveals and magnetic hover effects.
- Keep unit tests in `lib/cart.test.ts` and `lib/extraction.test.ts` passing with zero horizontal overflow at 375px.
