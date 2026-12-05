# Prompt: rebuild "VECTOR/90" (retro 90s workstation runtime-map landing page with Three.js wireframe)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** landing page for **VECTOR/90** (`"VECTOR/90 — Runtime maps for systems in motion"`) at `/vector` inside `src/app/(vector)/`, using `three` for a fixed procedural 3D wireframe scene and zero external 3D models, textures, fonts, or animation libraries.

**Central visual concept:** An early-90s SGI workstation / Tron-inspired CAD observatory for teams mapping live runtime systems. A persistent fixed Three.js `<canvas>` behind the page renders a receding cyan/teal floor grid, horizon rays, a flat-shaded icosahedron wrapped in a cyan wireframe shell, twin orbital torus rings, an oscillating octahedron satellite, and a 420-point particle field beneath a subtle CRT scanline overlay (`vector-scanlines`). Avoid glassmorphism SaaS blobs, soft rounded cards, or blurred gradient meshes; keep geometry polygonal, borders 1px orthogonal, and typography strictly system monospace + crisp uppercase sans.

## Brand & Tokens

- **Positioning & Metadata (`src/app/(vector)/layout.tsx`):** `title: "VECTOR/90 — Runtime maps for systems in motion"`, `description: "A retro-futurist runtime map for teams that need to see every layer of a system."`, `icons: { icon: "/templates/vector/icon.svg" }`, `<html lang="en"><body className="vector-body">`.
- **Palette (`src/app/(vector)/vector/vector.css` `@theme` & Three.js literals):**
  - `--color-vector-black: #030706` (primary void ground, scene fog, WebGL clear color, inverse button ink).
  - `--color-vector-deep: #071713` (terminal/runtime & access chapter background).
  - `--color-vector-cyan: #51F6D3` (primary HUD ink, wireframe shell, grid primary line, hairline rules, secondary button border).
  - `--color-vector-green: #B8FF57` (signal-green active states, `<em>` headline accents, `Initialize view` primary CTA fill, `:focus-visible` `2px` outline, `::selection`, `DirectionalLight` fill, inner torus ring, octahedron satellite).
  - Additional Three.js scene literals (`VectorExperience.tsx`): `#123B38` (`GridHelper` secondary division lines) and `#23534E` (flat-shaded inner icosahedron `MeshLambertMaterial`).
  - `--color-vector-mute: #51F6D3` (muted base paired with translucent `rgba(81,246,211,...)` opacities).
- **Typography (`vector.css`):**
  - `--font-vector-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (body base, terminal trace, nav, coordinates, readouts, footer, `-webkit-font-smoothing: none`).
  - `--font-vector-display: Arial, Helvetica, sans-serif` (bold `700` uppercase display headings with tight `-0.07em` tracking and `0.9` line-height).
- **Layout Tokens (`:root`):** `--vector-gutter: clamp(20px, 5vw, 84px)`, `--vector-topbar: 72px` (`64px` at `<=850px`), `.vector-wrap` width `min(1400px, calc(100% - (var(--vector-gutter) * 2)))`.

## Layout & Architecture

- **Page Chrome (`VectorExperience.tsx`):**
  - Fixed `.vector-background` (`z-index: 0`, `pointer-events: none`) housing `<canvas ref={canvasRef} className="vector-canvas" />`, `.vector-scanlines` (`repeating-linear-gradient` `0deg` `1px`/`4px` at `screen` blend), radial vignette `::after`, and bottom-right `.vector-hud` (`VECTOR/90` | `PORT 04 / ONLINE`).
  - Fixed `.vector-topbar` (`z-index: 30`, `72px` height) with CSS geometric `<VectorMark />` + `VECTOR/90` wordmark (`#top`), 3 numbered nav links (`01 System`, `02 Runtime`, `03 Signal`), and `"Open console ↗"` CTA (`#contact`).
  - Fixed right `.vector-rail` (`z-index: 15`) listing all 4 chapters (`01 System` through `04 Contact`) with hairline indicators expanding from `17px` to `27px` on hover; text labels (`<b>`) reveal at `>=1050px`.
- **Responsive Breakpoints (`vector.css`):**
  - `<=850px`: `--vector-topbar: 64px`, hides `.vector-nav`, collapses `.vector-hero-grid`, `.vector-split-grid`, `.vector-runtime-grid`, `.vector-signal-grid`, and `.vector-contact-grid` to `1fr`, reduces `.vector-terminal` offset shadow from `9px` to `5px`, and stacks `.vector-footer`.
  - `<=500px`: constrains headings to `12ch` (`clamp(3.1rem, 14vw, 6rem)`), pulls `.vector-rail` to `right: 14px`, and stacks `.vector-signal-stats` vertically with horizontal dividers.

## Sections

1. **Hero (`section.vector-hero`, `<main id="top">`)** — `min-height: 138svh` two-column grid (`minmax(0, 1fr) 240px`): left `.vector-hero-copy` with `"Runtime intelligence / Build 0.9.4"`, uppercase `<h1>` `"Make the invisible stack visible."` (`visible.` in `#B8FF57`), lead copy, `"Initialize view ↘"` (`.vector-button-primary` to `#system`), and `"All systems nominal"` live dot; right `.vector-readout` (`data-vector-depth="-0.05"`) displaying `FIELD READOUT` `06.42` (`latency / ms`) and `PACKETS OBSERVED` `18,432` (`last 60 seconds`); plus bottom-left `.vector-coordinates` (`X 003.14 / Y 090.00 / Z 001.20`) and bottom-right `"SCROLL TO MOVE THROUGH THE MODEL ↓"`.
2. **System (`section#system.vector-section-terminal`)** — `01 — System` split grid (`minmax(0, .75fr) minmax(0, 1.25fr)`) on `#030706` (`rgba(3,7,6,.84)`): heading `"Every service leaves a shape."` and trace description paired with `.vector-terminal` (`box-shadow: 9px 9px 0 rgba(184,255,87,.18)`) titled `vector://runtime/trace` showing `$ vector trace --service api-gateway` (`edge-router 12ms`, `auth-service 08ms`, `[warn] cache-layer 61ms`, `billing-worker 14ms`, `path resolved / 04 hops`, `anomaly isolated / cache-layer`) with `::first-line` highlighted in `#B8FF57`.
3. **Runtime (`section#runtime.vector-section-runtime`)** — `02 — Runtime` band on `#071713` (`rgba(7,23,19,.9)`) pairing an oversized `02` `.vector-big-index` + `"MODEL THE MOTION"` aside with `"Observe the system while it is still moving."` and a 1px-ruled 3-column `.vector-runtime-list` (`01 Map / every dependency`, `02 Replay / every incident`, `03 Resolve / before impact`).
4. **Signal (`section#signal.vector-section-signal`)** — `03 — Signal` split band (`minmax(0, 1fr) minmax(250px, .8fr)`) featuring `"The signal is in the edges."`, `"Read the protocol ↗"` button to `#contact`, and a 3-column `.vector-signal-stats` strip (`99.98%` `requests resolved`, `04×` `faster incident review`, `00°` `blind spots`).
5. **Access & Footer (`section#contact.vector-contact`)** — `04 — Access` closing band (`min-height: 80svh`, `#071713`) with `"Enter the system."`, `"hello@vector90.dev ↗"` mailto CTA, `.vector-contact-panel` (`VECTOR/90` / `READY` / `private beta / 2026` + 7-segment `.vector-progress` bar with 4th cyan cell `#51F6D3`), and `.vector-footer` (`© 1996—2026 VECTOR SYSTEMS`, `BUILD 0.9.4 / ALL SIGNALS CLEAR`, `"Back to top ↑"`).

## Interactive Mechanics & Logic

- **Procedural Three.js Scene (`VectorExperience.tsx`):**
  - `THREE.Scene` with `Fog(0x030706, 7, 22)`, `AmbientLight(0x51f6d3, 0.35)`, `DirectionalLight(0xb8ff57, 1.2)` at `(3, 5, 4)`, `PerspectiveCamera(48, 1, 0.1, 60)` starting at `(0, 2.8, 8.5)` looking at `(0, 0, -4.2)`, and `WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })` with DPR capped at `Math.min(window.devicePixelRatio, 2)` and `setClearColor(0x030706, 1)`.
  - `world` group (`position.y = -0.6`) contains: `GridHelper(70, 70, 0x51f6d3, 0x123b38)` at `(0, -1.75, -10)` with `scale.z = 1.8`; 17 horizon `Line` rays (`i = -8..8`, alternating `#51F6D3` and `#B8FF57`, `opacity: 0.32`); `IcosahedronGeometry(1.62, 2)` flat-shaded `#23534E` (`opacity: 0.28`) + `IcosahedronGeometry(1.68, 2)` cyan wireframe (`opacity: 0.86`) at `(0, 0.55, -4.7)`; twin `TorusGeometry(radius, 0.012, 5, 96)` rings (`radius: 2.25` in `#B8FF57`, `2.7` in `#51F6D3`, `opacity: 0.68`); `OctahedronGeometry(0.14, 0)` satellite at `(2.35, 1.75, -4.5)`; and 420 `Points` (`size: 0.018`, `#51F6D3`, `opacity: 0.56`).
- **Scroll-Driven Camera & Cleanup:** Scroll listener sets `targetScroll = window.scrollY`, damped via `0.08` lerp (`1` under reduced motion). Normalized `progress` drives `body.rotation.y` (`time * 0.18 + progress * 1.5`), `body.rotation.x` (`0.2 + progress * 0.5`), `world.position.y` (`-0.6 + progress * 0.85`), `camera.position.z` (`8.5 - progress * 1.7`), `camera.position.y` (`2.8 + progress * 0.3`), and `--vector-offset` on `[data-vector-depth]`. Unmount cancels `requestAnimationFrame`, removes `resize`/`scroll` listeners, disconnects `IntersectionObserver`, and disposes renderer, geometries, and materials.

## Motion & Fallbacks

- **Reveal & Hover Choreography:** `IntersectionObserver` (`threshold: 0.14`) toggles `.is-visible` on `.vector-reveal` elements (`opacity: 0 -> 1`, `translateY(25px) -> 0` over `650ms`/`700ms cubic-bezier(.23,1,.32,1)`). Buttons and rail lines transition over `180ms ease`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables smooth scroll, removes `.vector-reveal` and button transitions, sets `.vector-canvas { opacity: .7 }`, freezes `body.rotation.y` at `0.22`, halts torus ring rotation, and fixes satellite `position.y` at `1.75`.

## Assets, Structure & Verification

- **Files (`src/app/(vector)/`):** `layout.tsx`, `vector/page.tsx`, `vector/VectorExperience.tsx`, `vector/vector.css`, `vector/icon.svg`, `vector/DESIGN.md`, `vector/PROMPT.md`, plus `public/templates/vector/vector-preview.svg`.
- **Verification:** Confirm `npx tsc --noEmit` and `npm run build` succeed, verify `VectorExperience.tsx` disposes all Three.js geometries/materials/renderer on unmount without console errors, check keyboard focus navigation across topbar links, `.vector-rail`, and CTAs, and verify `prefers-reduced-motion: reduce` freezes orbital motion while preserving full legibility.
