# Prompt: rebuild "TRACE" (spatial-intelligence dark observatory with scroll-reactive Three.js orb)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** landing page for **TRACE** (`"TRACE — Spatial intelligence for the moving city"`) at `/trace` inside `src/app/(trace)/`, powered by a fixed procedural `three` WebGL signal orb, multi-depth scroll parallax (`--trace-parallax`), and `IntersectionObserver` reveals. Keep all styling and logic self-contained inside `src/app/(trace)/` with zero external 3D models, bitmap textures, or third-party animation packages.

**Central visual concept:** A dark spatial-intelligence observatory for teams reading what a city is becoming. Behind crisp `#E7ECE7` and `#081115` editorial spreads, a fixed procedural Three.js wireframe signal orb (`IcosahedronGeometry` shells, three concentric torus rings, three orbiting satellites, and a 320-point spherical particle field) rotates with eased scroll progress and subtle pointer parallax, accented solely by acid signal `#C9F458` and muted steel `#849694`.

## Brand & Tokens

- **Positioning & Metadata (`src/app/(trace)/layout.tsx`):** `title: "TRACE — Spatial intelligence for the moving city"`, `description: "TRACE turns city-scale signals into a readable future, with spatial intelligence for teams shaping what comes next."`, `icons: { icon: "/templates/trace/icon.svg" }`.
- **Palette (`src/app/(trace)/trace/trace.css` `@theme` & Three.js literals):**
  - `--color-trace-ink: #081115` (primary observatory ground, `trace-section-paper` text, `trace-section-cta` primary button & text).
  - `--color-trace-paper: #E7ECE7` (primary light ink, `Shape` chapter paper ground, inner orb shell, outer rings, particle points, hover solid CTA state).
  - `--color-trace-accent: #C9F458` (acid signal accent: `<em>` spans, outer orb wireframe, middle torus ring, satellites, primary hero CTA fill, `Contact` chapter background, `:focus-visible` 2px outline, `::selection`, orbital `<TraceMark />`).
  - `--color-trace-muted: #849694` (secondary steel for `Shape` chapter `<em>`, numbered method indices, and method arrows).
- **Typography (`layout.tsx` & `trace.css`):**
  - `Space_Grotesk` (`weight: ["400", "500", "600", "700"]`, `subsets: ["latin"]`, `variable: "--font-trace-sans"`, mapped to `--font-trace-display`) for display headings and body copy (`font-weight: 500`, `letter-spacing: -0.075em`, `line-height: 0.92`).
  - `DM_Mono` (`weight: ["400", "500"]`, `subsets: ["latin"]`, `variable: "--font-trace-mono-source"`, mapped to `--font-trace-mono`) for kickers, coordinates, HUD, chapter rail, readouts, and footer.
- **Layout Tokens (`:root`):** `--trace-gutter: clamp(20px, 5vw, 84px)`, `--trace-topbar: 76px` (`66px` at `<=900px`), `.trace-wrap` width `min(1400px, calc(100% - (var(--trace-gutter) * 2)))`.

## Layout & Architecture

- **Fixed Scene & Chrome (`TraceExperience.tsx`):**
  - `.trace-scene-shell` (`position: fixed`, `inset: 0`, `z-index: 0`, `pointer-events: none`) contains `<canvas ref={canvasRef} className="trace-scene" />`, a radial vignette `::after` centered at `70% 45%`, and `.trace-scene-hud` (`LIVE FIELD` | `03.17.26 / 35°41′N`).
  - `.trace-topbar` (`z-index: 20`, blurred `#081115` glass bar) renders `<TraceMark />` + `TRACE.` (`#top`), 3 numbered nav links (`01 Signal`, `02 Shape`, `03 System`), and `"Start a read ↗"` (`#contact`).
  - `.trace-chapter-rail` (`position: fixed; right: 28px; top: 50%`) links `01 Signal` through `04 Contact`, expanding its hairline indicator from `16px` to `27px` in `#C9F458` on hover and revealing chapter names (`<b>`) at `>=1050px`.
- **Responsive Breakpoints (`trace.css`):**
  - `<=900px`: `--trace-topbar: 66px`, hides `.trace-nav`, sets `.trace-scene { opacity: .7 }`, stacks `.trace-scene-hud`, collapses `.trace-hero-grid`, `.trace-split`, `.trace-shape-layout`, and `.trace-system-layout` to `1fr`, and unsticks `.trace-shape-heading`.
  - `<=540px`: hides `.trace-hero-type` and `.trace-method-arrow`, switches `.trace-readout` to 1 column with bottom rules, narrows `.trace-method` to `34px 1fr`, and stacks `.trace-footer`.

## Sections

1. **Hero (`section.trace-hero`, `<main id="top">`)** — `min-height: 138svh` grid (`minmax(0, 1.1fr) minmax(230px, .9fr)`): `"Spatial intelligence / Issue 01"` kicker (`data-trace-depth="-0.02"`), `.trace-hero-copy` (`data-trace-depth="-0.06"`) with `"/ 00 — orientation"`, `<h1>` `"Read what the city is becoming."` (`becoming.` in `#C9F458`), lead copy, `"Enter the field ↓"` solid `#C9F458` CTA to `#signal`, right `.trace-hero-note` (`"Scroll to change the lens"`, `data-trace-depth="-0.12"`), bottom-left coordinates `"35°41′22″N / 139°41′30″E"` (`data-trace-depth="-0.15"`), and vertical right stamp `"SIGNAL / SHAPE / SYSTEM"` (`data-trace-depth="-0.03"`).
2. **Signal (`section#signal.trace-section-dark`)** — `01 — Signal` dark band (`rgba(8,17,21,.9)`): left `"The invisible becomes legible."` (`legible.` in `#C9F458`) paired with right `.trace-section-body` showing `4.8m` `.trace-large-number`, body copy on movement/heat/dwell/drift, and a 3-column `.trace-readout` (`OBSERVED 12,406`, `RESOLVED 08.3%`, `LATENCY 00:42`), anchored by an oversized slash `.trace-band` (`data-trace-depth="-0.08"`).
3. **Shape (`section#shape.trace-section-paper`)** — `02 — Shape` high-contrast `#E7ECE7` paper chapter pairing sticky left `.trace-shape-heading` (`"A map is a choice about attention."`, `attention.` in `#849694`) with a ruled `.trace-method-list` of three rows (`01 Find the pulse`, `02 Model the friction`, `03 Make the next move`) and rotated background `.trace-contour` labels (`CONTOUR / 240`, `180`, `120` at `data-trace-depth="-0.18"`).
4. **System (`section#system.trace-section-system`)** — `03 — System` dark band (`min-height: 122svh`) pairing `"The future is a field."` + `"See the field guide ↗"` outline button (`#contact`) with `.trace-system-stats` (`01 Observe / Signals, joined`, `02 Simulate / Moves, before they land`, `03 Align / People, in sequence`) and vertical `"TRACE / FIELD 01"` `.trace-system-stamp` (`data-trace-depth="-0.22"`).
5. **Contact & Footer (`section#contact.trace-section-cta`)** — `04 — Contact` full-signal `#C9F458` closing chapter (`min-height: 86svh`, `#081115` ink): `"Make the next move visible."` (underlined `visible.`), `"Bring us the messy version. We’ll bring a clearer field of view."`, solid ink `"hello@trace.field ↗"` mailto button, and `.trace-footer` (`© 2026 TRACE FIELDWORKS`, `Tokyo / Rotterdam / Everywhere`, `"Back to top ↑"`).

## Interactive Mechanics & Logic

- **Procedural Three.js Signal Orb (`TraceExperience.tsx`):**
  - `THREE.PerspectiveCamera(32, 1, 0.1, 100)` at `(0, 0.15, 6.6)`; `WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" })` with DPR `Math.min(window.devicePixelRatio, 2)`, `SRGBColorSpace`, and `ACESFilmicToneMapping` (`toneMappingExposure = 1.15`).
  - `world` group (`rotation.set(0.2, -0.35, 0.08)`) holds: `orb` (`IcosahedronGeometry(1.55, 3)` in `#C9F458` wireframe `opacity: 0.52` + `IcosahedronGeometry(1.28, 2)` in `#E7ECE7` wireframe `opacity: 0.16`); 3 `TorusGeometry` rings (`radius` `1.92`, `2.24`, `2.56`, tube `0.018` / `0.012` / `0.018`, radial `8`, tubular `160`, middle ring in `#C9F458` `opacity: 0.58` and outer/inner in `#E7ECE7` `opacity: 0.18`); `satelliteGroup` with 3 `IcosahedronGeometry(scale, 1)` nodes (`0.105`, `0.07`, `0.055`) in `#C9F458`; and 320 spherical `Points` (`radius` `3.05..4.7`, `#E7ECE7`, `size: 0.018`, `opacity: 0.48`, `sizeAttenuation: true`).
- **Scroll, Pointer & Parallax Loop:** `requestAnimationFrame` damps `scrollPosition` (`0.08` factor, `1` under reduced motion) and `pointerPosition` (`0.055` factor from `pointermove`), driving `world.rotation.y` (`-0.35 + pointerPosition.x * 0.12 + progress * 1.9`), `world.rotation.x` (`0.2 + pointerPosition.y * 0.08 + progress * 0.65`), `world.position.y` (`(progress - 0.5) * 0.7`), `orb.rotation.z` (`progress * 1.25`), `particles.rotation.y` (`progress * -0.9`), and `--trace-parallax` on `[data-trace-depth]:not(.trace-reveal)` decorative layers (`scrollPosition * depth`) so flow content boxes never shift out of layout. Unmount cleans up `requestAnimationFrame`, listeners, `IntersectionObserver`, renderer, geometries, and materials.

## Motion & Fallbacks

- **Intersection Reveals (`trace.css` & `TraceExperience.tsx`):** `IntersectionObserver` (`threshold: 0.18`) toggles `.is-visible` on `.trace-reveal` (`opacity: 0 -> 1`, `translateY(30px) -> 0` over `700ms`/`900ms cubic-bezier(.23,1,.32,1)`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables smooth scrolling, freezes `.trace-reveal` visible (`opacity: 1`, `transform: none`), clears button/nav/rail transitions, flattens `.trace-scene-shell::after` overlay to `rgba(8,17,21,.48)`, sets scroll damping to `1`, and pauses continuous orb/shell/ring idle increments (`+ 0`).

## Assets, Structure & Verification

- **Files (`src/app/(trace)/`):** `layout.tsx`, `trace/page.tsx`, `trace/TraceExperience.tsx`, `trace/trace.css`, `trace/icon.svg`, `trace/DESIGN.md`, `trace/PROMPT.md`, plus `public/templates/trace/trace-preview.svg`.
- **Verification:** Confirm `npx tsc --noEmit` and `npm run build` succeed; verify `/trace` renders the WebGL orb, `#signal` `4.8m` readout, `#shape` paper sticky heading, `#system` rows, and `#contact` `#C9F458` closing band cleanly on desktop and `<=540px` mobile without console errors or WebGL leaks on unmount; verify `prefers-reduced-motion: reduce` halts continuous rotation and keeps all `.trace-reveal` sections visible.
