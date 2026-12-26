# Rebuild Prompt: Alder & Crumb

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/aldercrumb` for **Alder & Crumb**, a fictional neighborhood artisan bakery and coffee shop at 5418 Ballard Ave NW, Seattle, WA 98107. All bake schedules, seasonal menu items, reviews, phone numbers, email addresses, and catering inquiries are fictional demonstration data. Catering inquiries must validate strictly client-side with zero network calls and clearly state that nothing is actually sent.

The central idea: a warm, sunlit neighborhood bakery page anchored by a live "oven pull" schedule. Instead of a generic cafe hero or static PDF menu, visitors immediately see today's weekday/weekend bake schedule with real-time status calculated against the clock, explore a filterable seasonal menu across pastries, sourdough, and espresso, check live open/closed hours, and estimate a local catering order.

## Palette and Typography
Use a warm flour-and-hearth editorial palette defined as `@theme inline` tokens in `aldercrumb.css`:
- Canvas `#FBF8F3`, Linen `#F3ECE1`, Deep Linen `#E9DFD0`, Hairline Rule `#E0D5C5`
- Ink `#1F1915`, Soft Ink `#3A3029`, Muted `#615349`
- Sage `#2F4A3C` (hover `#243B2F`, soft `#E6EDE8`) for live status and primary accents
- Wheat `#A6762D` and Rust `#8F3D2E` for seasonal and warning/closed accents

Pair **Fraunces** (`--font-fraunces`) for display headings with **DM Sans** (`--font-dm-sans`) for interface copy, body text, and tabular times/prices. Keep all text AA-contrast on its surface and expose font variables via `next/font/google` in `layout.tsx`.

## Structure
1. **Header (`Header.tsx`):** sticky editorial navigation with the Alder & Crumb wordmark, section links (`Bake Schedule`, `Seasonal Menu`, `Customer Reviews`, `Visit`), and a `Catering` action button. Collapse cleanly on mobile.
2. **Hero & Live Bake Schedule (`HeroBakeSchedule.tsx`):** full-bleed bakery photography with a legible scrim, Ballard headline, and a side-by-side interactive bake schedule panel switching between **Weekday** and **Weekend** schedules (e.g., 06:30 Butter Croissants & Pain au Chocolat, 07:30 Cardamom Buns & Citrus Danishes, 09:00 Ballard Country Sourdough Boule, plus weekend pulls). Use `getBakeSlotStatus` and `formatTime12Hour` to label each slot against the visitor's local clock. Guard `new Date()` behind a client-mount flag so Next.js prerendering (`cacheComponents`) stays clean without blocking errors.
3. **Seasonal Menu (`SeasonalMenu.tsx`):** filterable catalog across three categories (`pastries`, `sourdough`, `espresso`) and dietary tags (`vegan`, `vegetarian`, `nut-free`) powered by `filterMenuItems`:
   - **Pastries:** Cultured Butter Croissant, Blood Orange & Pistachio Danish, Swirled Cardamom Morning Bun, Salted Buckwheat Kouign-Amann, Spiced Anjou Pear Galette.
   - **Sourdough:** Ballard Country Sourdough Boule, Seeded Rye & Heritage Spelt Bâtard, Sea Salt & Rosemary Focaccia, Castelvetrano Olive & Thyme Loaf.
   - **Espresso:** Silky Oat Milk Latte, Wildflower Honey Cardamom Latte, Brown Butter Maple Cortado, Single-Origin Double Espresso.
   Each item includes price, bake window, season note, ingredients, allergens, dietary tags, pairing suggestion, and a resilient `SafeImage` preview.
4. **Customer Reviews (`CustomerReviews.tsx`):** three neighborhood testimonials (Hannah Lindholm, David Okonkwo, Claire Sato) showing ordered item, role, regular-since date, and rating.
5. **Hours & Directions (`HoursDirections.tsx`):** display `STORE_HOURS` (Monday–Tuesday 7:00 AM–3:00 PM, Wednesday–Friday 6:30 AM–4:30 PM, Saturday–Sunday 7:00 AM–4:00 PM) with a live open/closed badge computed on the client via `getStoreOpenStatus`, address (`5418 Ballard Ave NW, Seattle, WA 98107`), phone, and maps link.
6. **Catering Inquiry (`CateringSection.tsx`):** interactive package selector (`pastries`, `sourdough`, `coffee`), guest count, date (with client-only `todayIso` minimum to stay prerender-safe), contact fields, live min–max price estimate from `estimateCateringRange`, and client-side validation from `validateCateringInquiry` displaying accessible inline errors and an unsent local confirmation.
7. **Footer (`Footer.tsx`):** dark ink (`bg-ink`) footer with brand blurb, `Explore` links with sliding underline animations, address/phone/hours, catering email, and copyright year updated inside `useEffect` (never calling `new Date()` directly during render).

## Motion, Accessibility & Architecture
Keep all components, data, styles, and pure helpers under `src/app/(aldercrumb)/aldercrumb/`. Separate domain logic in `lib/bakery.ts` (filtering, time parsing, open/bake status, catering range math, validation) and fixtures in `lib/bakery-data.ts` from UI components. Use `MotionPrimitives.tsx` for subtle editorial reveals and sliding underline links, respecting `prefers-reduced-motion: reduce` globally in CSS and JS.

Provide keyboard-accessible filter controls, semantic headings, visible focus outlines, `tabular-nums` on schedules and prices, zero horizontal overflow down to 375px, route metadata, favicon, and Open Graph image. Include unit tests in `lib/bakery.test.ts` covering filtering, time parsing, bake/store status, catering estimation, and form validation.
