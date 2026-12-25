# Rebuild Prompt: Midnight Herbarium

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 living hero-background experience at `/templates/herbanium` for **Midnight Herbarium**, a continuously animated 19th-century cyanotype botanical photogram inspired by Anna Atkins's sun-printed algae and fern plates.

## Brand & Visual System

- **Palette:** Deep Prussian cyanotype ground `#0D2744` paired with dynamically tunable cyanotype/botanical photogram washes controlled by `lib/herbarium/palette.ts` and cotton-rag paper texture (`lib/herbarium/paperTexture.ts`).
- **Aesthetic:** Archival museum photogram — crisp bleached-ivory silhouettes of pressed botanical specimens floating over sensitized iron-salt paper grain, subtle chemical edge bloom, and gentle underwater/air drift.
- **Isolation:** Keep all rendering engines, math modules, and controls inside `src/app/(herbanium)/`.

## Architecture & Procedural Engine

1. **Full-Viewport Cyanotype Canvas (`MidnightHerbariumBackground.tsx`):** High-DPI HTML5 Canvas / procedural renderer driven by `lib/herbarium/viewport.ts` and `lib/herbarium/animation.ts`, pausing cleanly when hidden or under `prefers-reduced-motion: reduce`.
2. **Deterministic Botanical Composition (`lib/herbarium/prng.ts`, `composition.ts`, `botanicalRenderer.ts`):** Seeded pseudo-random generator arranging multi-layered fern fronds, pressed stems, seed pods, and delicate leaf venation with depth-ordered opacity and organic sway.
3. **Sensitized Paper & Chemical Grain (`lib/herbarium/paperTexture.ts`):** Procedural offscreen cotton-paper fiber and emulsion wash texture composited beneath the botanical silhouettes so the canvas feels like a physical sun-exposed print rather than flat digital vectors.
4. **Dual Color-Wheel Control (`DualColorWheelControl.tsx`):** Minimal, unobtrusive interactive control allowing visitors to shift the cyanotype bath and highlight tones in real time without cluttering the full-bleed artwork.

## Motion, Accessibility & Verification

- Smooth continuous breathing drift on individual fronds driven by phase-offset sine harmonics; settles into a complete, crisp still photogram under `prefers-reduced-motion: reduce`.
- Responsive viewport scaling (`viewport.ts`) with zero horizontal overflow on desktop and mobile.
- Keep unit tests in `lib/herbarium/herbarium.test.ts` passing and ensure clean canvas cleanup on unmount.
