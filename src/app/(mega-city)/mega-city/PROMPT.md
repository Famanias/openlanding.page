# Rebuild Prompt: Cyberpunk Megacity

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 living retro-futuristic hero-background illustration at `/templates/megacityhero` for **Cyberpunk Megacity**, a multi-layered illustrated nocturnal cityscape with sweeping elevated railways, articulated trains, and atmospheric motion.

## Brand & Visual System

- **Palette:** Deep charcoal nocturnal ink `#141312` paired with layered retro-futuristic atmospheric hues, warm sodium transit lights, and distant skyline haze managed in `scene/palette.ts`.
- **Visual language:** Hand-illustrated anime/graphic-novel megacity — dense architectural silhouettes, elevated concrete viaducts, glowing train windows, and subtle film-grain atmosphere without generic 3D clutter.
- **Isolation:** Keep all scene modules, shaders, and components inside `src/app/(mega-city)/`.

## Procedural Scene Architecture

1. **Cityscape Canvas (`CyberpunkCityscape.tsx`):** Full-bleed responsive canvas driving the intro sequence (`scene/introTimeline.ts`), subtle pointer parallax, and continuous 60fps simulation.
2. **Layered Architectural Skyline (`scene/cityLayers.ts` & `scene/textures.ts`):** Depth-sorted parallax tiers of brutalist megastructures, rooftop antennas, illuminated window grids, and procedural surface grain.
3. **Elevated Railway & Articulated Trains (`scene/railwayMath.ts` & `scene/railwayRenderer.ts`):** Pure curve mathematics (`railwayMath.ts`) guiding multi-car articulated commuter trains smoothly along sweeping elevated tracks with synchronized headlamp cones and window glows.
4. **Atmosphere & Dynamic Effects (`scene/atmosphereShader.ts` & `scene/dynamicEffects.ts`):** Layered aerial perspective, drifting mist bands, beacon blinks, and distant transit lights creating living depth.

## Motion, Accessibility & Verification

- Respect `prefers-reduced-motion: reduce` by rendering a crisp, fully composed static frame without continuous loop animation.
- Cap device pixel ratio cleanly, pause when offscreen or hidden, and keep unit tests in `scene/simulation.test.ts` passing.
