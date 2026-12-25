# Rebuild Prompt: WINDWARD

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 living 2.5D hero-background illustration at `/templates/windward` for **WINDWARD — Ligne Claire Cloud-Sea Citadel**, a sunlit sandstone windmill citadel rising above an endless sea of clouds.

## Brand & Visual System

- **Palette:** Sunlit parchment `#FAF4E8`, crisp Ligne Claire ink `#241E20`, terracotta sandstone `#CA5A38`, and warm vermilion sailcloth `#DF673C` (defined in `utils/palette.ts`).
- **Typography (`next/font/google`):** `Plus_Jakarta_Sans` for clean UI labels and `JetBrains_Mono` for wind telemetry and controls.
- **Visual language:** Hand-inked Franco-Belgian Ligne Claire architectural illustration — uniform ink line weights, flat sunlit color fills, fine cotton paper texture (`geometry/paperTexture.ts`), and multi-plane 2.5D parallax depth.

## Procedural 2.5D Scene Systems

1. **Main Canvas Stage (`WindwardBackground.tsx`):** Full-viewport layered 2.5D renderer orchestrating the intro reveal (`systems/IntroRevealTimeline.ts`), pointer parallax, and continuous animation loop.
2. **Architecture & Ink Renderer (`geometry/spireGeometry.ts`, `geometry/inkRenderer.ts`):** Procedural sandstone towers, arched viaducts, balconies, and stepped citadel terraces drawn with crisp Ligne Claire ink outlines.
3. **Wind Field & Living Motion Systems:**
   - `systems/WindField.ts`: Shared directional wind vector field driving every animated element coherently.
   - `systems/WindmillAnimator.ts`: Rotating slatted windmill sails with realistic angular inertia.
   - `systems/ClothAndBridgeSystem.ts`: Fluttering terracotta pennants, awnings, and catenary suspension bridges.
   - `systems/CloudSeaSystem.ts`: Multi-layer drifting cloud banks rolling beneath the citadel.
   - `systems/GliderFlightSystem.ts` & `systems/VegetationSystem.ts`: Soaring paper-wing gliders and swaying cliffside foliage.
4. **Controls Dock (`ControlsDock.tsx`):** Minimal interactive dock to tune wind speed, pause/play, or replay the intro reveal.

## Accessibility & Verification

- Under `prefers-reduced-motion: reduce`, render a complete static Ligne Claire composition immediately with zero continuous motion.
- Keep unit tests in `systems/windward.test.ts` passing and dispose all animation frames and listeners on unmount.
