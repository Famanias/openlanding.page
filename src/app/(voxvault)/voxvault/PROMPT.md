# VoxVault — 100% Offline Biometric Vault

Build an isolated Next.js 16 / React 19 / TypeScript landing page at `/templates/voxvault` for **VoxVault**, a fictional zero-network Android password and secrets vault unlocked simultaneously by face, hand gesture, and voice. All security checks, gate sweeps, password generation, cipher toggles, and APK notices run strictly locally in the browser with zero network calls.

## Visual Direction
Deep obsidian (`#07090C`) paired with architectural forest emerald (`#1E3B2F`), pine shadow (`#10211A`), and restrained luminous emerald accents (`#34D399`, `#10B981`, `#A7F3D0`). Pair **Instrument Serif** for editorial display headlines, **Plus Jakarta Sans** for crisp interface copy, and **JetBrains Mono** for cryptographic readouts, step counters, and audit pills. Use sharp architectural corners (`3px` / `4px`), faint 48px blueprint grids, hairline emerald seam highlights, subtle film grain, and full-bleed photographic/procedural backdrops.

## Structure
1. **Floating frosted-glass navbar:** brand shield mark, pulsing `OFFLINE · 0 NET` status pill, numbered scroll-spy section links (`01 Architecture`, `02 Air-Gap`, `03 Lifecycle`), and `Air-Gap Check` / `Get VoxVault` CTAs.
2. **Hero (`#hero`):** centered headline ("Your face, gesture, and voice only.") above a dedicated breathing stage for a bottom-middle **Three.js 3D geodesic vault core** wrapped in twin gyroscopic rings and floating emerald embers. Mouse movement tilts the core; scroll velocity boosts ring rotation and zooms the camera slightly.
3. **Security ticker marquee:** infinite obsidian strip separated by luminous emerald diamonds highlighting offline guarantees (pauses on hover).
4. **Forest asymmetric bento studio (`#bento`):** background inline SVG vault dial whose outer and inner rings counter-rotate on scroll, pointer-tracking ambient emerald wash, and 5 interactive cards:
   - Tall left **Simultaneous 3-Factor Gate** card (face + lip liveness, hand gesture, live voice match) with sweep animation.
   - **Instant Local Scoring** card with animated cosine/match progress bars.
   - **Zero-Permission Import** cycler (`.txt`, `.env.production`, `.md`).
   - **Live Password Forge** using Web Crypto `crypto.getRandomValues` with entropy readout and clipboard copy toast.
   - Full-width **AES-256-GCM Cipher Strip** toggling between encrypted JSON envelope and volatile RAM plaintext view.
5. **Air-Gap audit band (`#airgap`):** monumental right-edge archway backdrop, interactive `verifyReleaseMergedManifest` terminal checking 6 manifest/security rows with live progress bar and verdict badge, plus a high-contrast 2-column editorial pair (obsidian peekable login row + crisp white `.env` / BIP-39 recovery card).
6. **Scroll-scrubbed lifecycle timeline (`#steps`):** bespoke topographic contour SVG with rotating reticle, sticky left column with live step counter and jump pills (`01`–`04`), and a vertical emerald rail filling across four step cards.
7. **Full-bleed cinematic footer (`#download`):** emerald CTA, toast notification, and compact footer navigation.

## Motion & Accessibility
Use **Three.js** for the hero 3D core, **GSAP ScrollTrigger** for hero entrance, media parallax, SVG counter-rotation, reveals, and timeline rail scrubbing, and **Lenis** for smooth wheel scrolling. On `(hover: hover) and (pointer: fine)` desktop devices, enable the biometric reticle cursor, magnetic buttons with ripple, hover text scramble, and subtle 3D card tilt. Respect `prefers-reduced-motion: reduce` by disabling WebGL loops, smooth scroll, cursor tracking, and CSS animations while keeping all content visible and interactive. Include `<noscript>` fallback styles, explicit button/link labels, and `role="status"` live toast announcements.
