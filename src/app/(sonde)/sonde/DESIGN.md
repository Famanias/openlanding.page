# Sonde: design spec

`npm i lenis` (already a repo dependency). Route: `/templates/sonde` (`/sonde` redirects permanently). CSS prefix: `snd-`.

## Requirements

- Fictional autonomous overnight operations analyst and cross-channel brief engine (**Sonde**) built for distributed engineering and product teams.
- Crisp alabaster paper canvas framed around softly rounded (`12–16px`) pure obsidian windows containing a real-time procedural halftone dot-matrix cloudscape, hairline modular icon rails (`1px` structural dividers), and full-pill CTAs and nav pills.
- Zero photographs required: every visual is authored via a lightweight raw WebGL2 ordered halftone fragment shader (with deterministic SSR halftone SVG poster fallback), inline geometric SVG brand and channel iconography, and CSS.
- Strict folder isolation inside `src/app/(sonde)/` (imports only npm packages and local relative files), strict 8-colour palette enforcement in `scripts/templates.config.ts`, TDD-tested pure logic beside code, accessible AA contrast, complete static rendering under `prefers-reduced-motion: reduce` and with JavaScript disabled, and full touch parity at `390px` and `375px`.

## Concept

**Raw operational noise condenses into clarity like weather resolving through an atmospheric halftone grid, so a live dot-matrix cloud field runs beneath the page's framed obsidian windows — shifting dot pitch, wind drift, and density as you scroll, move your pointer, and lock onto each of the six operational channels.**

Brand vocabulary: integrations are **channels**, the nightly cycle is the **overnight watch** (`22:00 → 07:00 UTC`), outputs are **04:00 briefs**, plans are **seat tiers** (`Watch`, `Team`, `Enterprise`), and visual apertures are **halftone windows**.

## Palette

Eight colours, registered in `scripts/templates.config.ts`. All tints, borders, shadows, and translucent fills are derived via `color-mix()` from these exact tokens — never new hex values.

| Role | Token | Hex | Usage |
|---|---|---|---|
| Paper (Alabaster) | `--color-paper` | `#F6F6F5` | Primary page canvas, header bar, quiet negative space |
| Surface (Pure White) | `--color-surface` | `#FFFFFF` | Elevated cards, floating modality tiles, primary light CTA pill on obsidian |
| Ink (Obsidian) | `--color-ink` | `#0A0B0E` | Framed hero and aperture windows, primary headings, dark CTA pill |
| Muted (Cool Slate) | `--color-muted` | `#5B606B` | Secondary copy and captions on alabaster/white (6.4:1 on white, 5.9:1 on paper) |
| Silver (Atmospheric Mist) | `--color-silver` | `#A4AAB8` | Secondary copy on obsidian (8.4:1 on ink), halftone cloud rim midtones |
| Hairline (Rule Grey) | `--color-hairline` | `#DFE1E6` | 1px structural rails, partner bar border, card rules |
| Cloud (Warm Ivory) | `--color-cloud` | `#EFECE0` | Luminous halftone cloud crests, active telemetry highlights on obsidian |
| Atmosphere (Midnight Cobalt) | `--color-atmosphere` | `#2B4168` | Deep halftone cloud shadow undertones, focus rings and active accents on light surfaces (10.2:1 on white, 9.5:1 on paper) |

## Type

Three Google Fonts loaded via `next/font/google` in `src/app/(sonde)/layout.tsx` with distinct CSS variables:

- **Display:** `Wix_Madefor_Display` (`weight: ["400", "500", "600", "700"]`, variable `--font-snd-display`) — serene, architectural neo-grotesque headlines sized fluidly with `clamp()` and tight negative tracking (`-0.03em`).
- **Body:** `Golos_Text` (`weight: ["400", "500", "600"]`, variable `--font-snd-body`) — calm, high-legibility humanist sans for prose, navigation, and controls.
- **Mono:** `Roboto_Mono` (`weight: ["400", "500"]`, variable `--font-snd-mono`, `preload: false`) — tabular timestamps (`04:00 UTC`), halftone dot pitch (`6.0 px`), latency telemetry (`14 ms`), and channel indices (`01..06`).

## Layout

1. **Header (`Header.tsx`):** Sticky alabaster top bar aligning with the `1120px` editorial rail. Left: `Sonde` halftone-aperture mark + wordmark. Center: inline nav links (`Overview`, `Channels`, `Modalities`, `Watch`, `Plans`) with a single sliding alabaster-tinted active indicator pill. Right: specular obsidian pill CTA (`Book a Demo`). Compresses smoothly after `80px` scroll, tucks on fast scroll-down, returns on scroll-up, and reveals an accessible clip-path full-screen drawer on viewports `<= 860px`.
2. **Hero (`#overview`):** Centered `1120px` container framing a rounded (`16px`) deep obsidian window (`#0A0B0E`). Upper half holds the crisp centered display `<h1>` (*"Your sharpest analyst never sleeps."*), muted silver subtitle, and dual centered pill CTAs (`Start Free →` solid white magnetic pill + `Book a Demo` translucent hairline pill). Lower 58% is filled with the live procedural **Halftone Cloudscape** rising from the bottom edge, topped by a discreet tabular telemetry strip (`FIELD 01 · PITCH 6.0 PX · 04:00 UTC`). Directly below the hero frame, aligned to the exact rail width, sits a hairline-bordered (`12px` radius) **Partner Signal Strip** featuring 4 original fictional engineering organizations (`Kestrel`, `Meridian`, `Boreal`, `Caravel`).
3. **Channel Rail (`#channels`):** Generous alabaster whitespace above a centered editorial heading (*"The AI workspace built to help modern teams move faster."* re-voiced in Sonde's terms: *"Six operational channels, distilled before sunrise."*) and subcopy, leading to a crisp `1px` hairline-bordered rounded (`14px`) horizontal rail housing 6 pure white square-rounded (`10px`) channel tiles (`Cloud`, `Code`, `Schema`, `Mail`, `Chat`, `Graph`). Clicking or focusing any tile locks that channel in shared state and lets the visitor inspect its signal immediately.
4. **Cross-Modal Aperture (`#modalities`, The Signature Moment):** Centered headline (*"Better understanding across modalities"*) and concise description directly above a **framed dark halftone cloud aperture band** (`14px` radius) where the live halftone sky breaks through behind the same 6 floating pure-white modality tiles. Scrolling into `#modalities`, clicking any tile, or pressing `1`–`6` / `ArrowLeft` / `ArrowRight` re-tunes the live halftone shader (dot pitch, cloud density, wind vector, cobalt-to-ivory balance) and cross-dissolves the **Noise → Brief Resolution Deck** below the band: raw noisy multi-tool signals on the left condensing across a drawn halftone scanline into a citation-locked `04:00 UTC` brief on the right, with a live HUD toggle for pausing/activating the field.
5. **Overnight Watch (`#watch`):** Interactive `22:00 → 07:00 UTC` timeline with a framed halftone horizon strip whose luminance and cloud height shift from deep cobalt midnight (`22:00`) through dense low cloud (`01:30`) to bright warm ivory dawn (`07:00`), synchronized with a keyboard-accessible time slider, four preset watch stops, and three correlated overnight engineering briefs (staging latency spike, webhook schema drift, stale rollout flag).
6. **Guardrails & Proof (`#guardrails`):** Three `TiltCard` white hairline bento cards (`Zero-Retention Index`, `Citation-Locked Briefs`, `Human-Approved Actions`) with pointer radial spotlight and sibling dimming, paired with three `CountUp` reliability counters (`99.98%`, `14 ms`, `0`) and a pause-on-hover infinite protocol marquee (`GitHub`, `Postgres`, `Kubernetes`, `Linear`, `PagerDuty`, `Slack`, `OpenTelemetry`, `Terraform`).
7. **Seat Plans (`#plans`):** Clean 3-column pricing grid (`Watch`, `Team` highlighted in obsidian `#0A0B0E`, `Enterprise`) with a sliding Monthly / Annual billing pill switch and rolling tabular figures.
8. **Pilot Request (`#demo`):** Closing framed obsidian window (`16px` radius) echoing the hero with a living halftone cloud horizon along its lower edge. Left column displays a live **Channel Brief Summary** carrying whichever channels the visitor explored above; right column holds a client-side validated `PilotForm` with floating labels, invalid-field shake + unfolding error message, loading state morph, and a choreographed SVG stamp-draw local receipt (`SD-XXXXXX`, downloadable `.txt` brief, explicitly noting it is a local preview and was not sent).
9. **Footer (`Footer.tsx`):** Quiet alabaster colophon with hairline top seam, Sonde mark, live field readout, section links, and a masked oversized display wordmark.

## The mechanic

Pure deterministic logic lives in `src/app/(sonde)/sonde/halftone/channels.ts` (unit-tested in `channels.test.ts`) and drives both the WebGL2 halftone fragment shader (`engine.ts`) and the deterministic SSR halftone SVG poster (`HalftoneField.tsx`).

- **Six Channels (`CHANNELS`):** `cloud`, `code`, `schema`, `mail`, `chat`, `graph` — each defines a unique halftone field profile (`dotPitch` `4.8–8.4 px`, `cloudDensity` `0.42–0.74`, `cobaltMix` `0.25–0.78`, `driftSpeed`, `elevation`), concrete noisy input events (3 timestamped signals), a condensed `04:00 UTC` morning brief with exact line/commit citations, and median triage minutes saved.
- **Channel & Watch State (`sondeReducer`):** Pure state machine handling `selectChannel`, `stepChannel` (wrapping `0..5`), `toggleWatchChannel` (multi-select for the pilot summary), `setWatchHour` (clamped `0..1` representing `22:00` to `07:00 UTC`), `setPitchOverride`, and `reset`.
- **Halftone Math (`computeFieldUniforms(channel, scrollProgress, watchProgress)`):** Pure function mapping the active channel profile + scroll focus-pull (`--aperture-p`) + watch phase (`0..1`) into bounded GPU shader uniforms (`pitch`, `density`, `cobaltBalance`, `dawnLift`, `windVelocity`) and matching deterministic SVG dot grid parameters so the static SVG poster and the live WebGL2 shader look visually continuous.
- **Shader Renderer (`engine.ts`):** Raw WebGL2 fragment shader (~4 KB, zero external 3D library overhead) computing 5-octave layered `fBm` cumulus clouds shaped into a natural dark sky valley at the top and billowing ivory-silver-cobalt crests across the lower 60%, quantized onto an orthogonal circular halftone dot screen with subtle 4×4 ordered Bayer stippling along midtone transitions. Fine-pointer hover parts the clouds gently around the cursor (`uPointer`) via damped spring interpolation in a single rAF loop.
- **Lifecycle & Performance:** On fine-pointer desktops, WebGL2 starts lazily after `requestIdleCallback` (or immediately on interaction with the hero/aperture) and only renders while visible (`IntersectionObserver`) and while the tab is foregrounded (`visibilitychange`). DPR is capped at `1.5`. On coarse-pointer touch devices, the crisp interactive SVG halftone poster renders immediately with an optional `"Animate field"` opt-in control. Under `prefers-reduced-motion: reduce`, WebGL2 never mounts (verified in Playwright e2e) and the static SVG halftone poster reflects every channel and watch selection cleanly. `webglcontextlost` cleanly yields to the SVG poster and rebuilds on `webglcontextrestored`.

## Motion

- **Personality:** **Technical / cinematic** — **Expressive** intensity.
- **Two verbs:** **Condense** (halftone dots tightening into crisp focus, display lines rising through clipped masks, noise signals collapsing into a single cited brief) and **Focus-pull** (scroll-scrubbed halftone pitch & density shifts, pointer gently parting cloud mist, subtle depth compression across section handoffs).
- **Signature moment:** Scrolling into `#modalities`, where the dark halftone cloud aperture band opens cleanly behind the 6 floating white modality tiles and re-tunes its dot pitch, wind drift, and cobalt-ivory density as you click, key (`1`–`6` / arrows), or scroll across channels while raw noise condenses into the action brief below.
- **Tokens (`@theme` in `sonde.css`):**
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
  - `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-spring: linear(0, 0.35 8%, 0.82 20%, 1.05 32%, 1.01 48%, 1)`
  - `--dur-instant: 90ms`, `--dur-fast: 180ms`, `--dur-base: 420ms`, `--dur-slow: 820ms`, `--dur-hero: 1150ms`
  - `--reveal-shift: 24px`, `--stagger: 65ms`

### Motion map

| Element | Enter (load or scroll) | Scroll-linked | Hover / focus | Press / state change | Exit / handoff |
|---|---|---|---|---|---|
| Header (`Header.tsx`) | Drops in at `120 ms` with nav links staggered `45 ms` | Compresses height + subtle frosted alabaster backdrop after `80 px`; sliding active pill tracks current section via `--ease-spring` | Nav link underline draws from left; dark CTA pill wipes specular sheen & nudges arrow | Mobile hamburger morphs cleanly to `×`; full-screen menu opens via circle `clip-path` from toggle button with staggered links | Smoothly tucks upward (`translateY(-115%)`) on fast scroll-down; restores on scroll-up |
| Hero Window (`#overview`) | CSS keyframe sequence: framed obsidian container settles (`scale(1.03) -> 1`) `0 ms`; halftone cloud poster fades/condenses `80 ms`; split-line `<h1>` rises through clipped masks `220 ms+`; subtitle `460 ms`; dual pill CTAs `580 ms`; telemetry readout `700 ms`; partner rail draws `780 ms` | Hero inner copy gently lifts and softens (`scale(0.97)`, `opacity 0.65`) via `--hero-p`; halftone cloud horizon parallax-drifts (`±6%`) | Primary white CTA gets `Magnetic` fine-pointer pull + arrow slide-replace; secondary glass pill illuminates hairline border; pointer parts hero halftone clouds gently | CTA pills press to `scale(0.97)` in `--dur-instant` releasing on `--ease-spring` | Partner rail cleanly anchors transition into `#channels` alabaster expanse |
| Channel Rail (`#channels`) | Split-line heading mask-rise; subcopy staggered short rise; hairline rail `clip-path` wipe + 6 tiles cascade (`scale(.95) translateY(18px)`) at `55 ms` stagger | Gentle parallax settle on rail chrome as it enters reading zone | Tile lifts `-4px` with subtle shadow-opacity layer & cobalt hairline border; neighbouring tiles soften to `opacity: 0.68` | Selecting a tile locks active indicator dot with `--ease-spring` pop and updates shared channel state | Hands off smoothly into `#modalities` with drawn vertical hairline connector |
| Cross-Modal Aperture (`#modalities`, Signature) | Heading mask-rise; dark halftone band opens via `clip-path` horizontal/vertical wipe (`inset(0 0 100% 0) -> inset(0)`) while 6 floating white tiles settle in sequence | `--aperture-p` focus-pulls halftone dot pitch (`+2.2 px` sweep) and cloud elevation as visitor scrolls across section | Floating tiles lift `-6px` over the live halftone clouds with cobalt ring; pointer ripples local cloud density | Clicking tile or pressing `1`–`6` / arrows smoothly interpolates shader uniforms and directionally cross-slides the Noise → Brief cards (`translateX(±18px)` based on index delta) with drawn scanline connector | Aperture band settles gently (`scale(0.985)`) as `#watch` enters below |
| Overnight Watch (`#watch`) | Horizon frame wipes in; watch stops stagger along drawn hairline rule | `--watch-p` softly advances ambient horizon luminance on entry | Stop chips tint border and elevate; trace cards illuminate left cobalt rail | Scrubbing time slider or clicking `22:00` / `01:30` / `04:00` / `07:00` smoothly transitions halftone dawn warmth and swaps active trace highlight | Clean hairline seam into `#guardrails` |
| Guardrails & Marquee (`#guardrails`) | Heading mask-rise; 3 `TiltCard` pillars cascade (`scale` + `translateY(26px)`); `CountUp` metrics animate with `tabular-nums`; protocol marquee fades in | Horizontal marquee drifts continuously (36s loop, paused when off-screen) | `TiltCard` applies ±5° perspective tilt + pointer radial spotlight (`--mx`/`--my`) while siblings dim to `opacity: 0.68`; marquee pauses on hover & focus | Keyboard focus illuminates card cobalt outline | Smooth rhythm into `#plans` |
| Seat Plans (`#plans`) | Heading mask-rise; billing toggle settles; 3 plan cards cascade (`65 ms` stagger) | Subtle elevation lock in reading viewport | Cards lift `-5px` with pseudo-element shadow fade; highlighted obsidian tier shimmers subtle specular border | Monthly / Annual pill slides across (`transform` with `--ease-spring`); price figures roll vertically in clipped masks | Yields cleanly into closing `#demo` obsidian frame |
| Pilot Request & Form (`#demo`) | Framed obsidian window clip-wipes; halftone horizon condenses; summary and form inputs stagger in | Live summary reflects channels explored anywhere on page | Floating labels lift on focus; input underline draws left-to-right (`scaleX(0 -> 1)`); channel chips toggle smoothly | Invalid fields shake once (`±6px`, `280 ms`) and errors unfold via `grid-template-rows: 0fr -> 1fr`; submit morphs to spinner then swaps form out for choreographed SVG seal-check receipt | Receipt can download local `.txt` brief or reset smoothly back to idle |
| Footer (`Footer.tsx`) | Hairline top rule draws (`scaleX`); nav columns stagger; oversized wordmark rises through clip mask | Global top progress hairline locks to `1.0` | Footer links draw left-to-right underlines | Back-to-top anchor scrolls smoothly via Lenis / native | Anchors page cleanly |

Ambient life is capped at two simultaneous loops in view (the active halftone cloudscape drift and the guardrails protocol marquee), both pausing automatically when off-screen, when the tab is hidden, and under `prefers-reduced-motion: reduce`.

## Signature details

1. **Atmospheric Halftone Aperture:** The exact same ordered circular halftone dot-matrix cloudscape appears inside the hero window, punctures the alabaster canvas behind the 6 floating white modality tiles in `#modalities`, shifts from midnight to dawn in `#watch`, and anchors the closing `#demo` frame.
2. **Tabular Telemetry Hairlines (`FIELD 01 · PITCH 6.0 PX · 04:00 UTC`):** Discreet `Roboto Mono` metadata strips lock the visual alignment of every obsidian frame and update live as channels or watch hours change.
3. **Noise-to-Brief Scanline & Deterministic Pilot Seal (`SD-XXXXXX`):** Channel noise traces condense across a drawn center rule into cited action briefs, and submitting the pilot form generates a deterministic hex-safe ticket code with an animated circular aperture stamp.

## Do / Don't

- **Do** preserve the airy alabaster negative space (`#F6F6F5`) and strict `1120px` alignment across the hero frame, partner rail, channel rail, modality aperture, and closing pilot frame.
- **Do** keep `12–16px` soft modern radii on structural windows/cards, `10px` radii on modality tiles, and `9999px` full pills on CTAs and active nav chips.
- **Do** gate every hidden pre-reveal state behind `@media (prefers-reduced-motion: no-preference)` and include the `<noscript>` visibility override in `layout.tsx`.
- **Do** write all scroll- and pointer-driven CSS custom properties (`--page-progress`, `--hero-p`, `--aperture-p`, `--watch-p`, `--rx`, `--ry`, `--mx`, `--my`) from passive rAF loops — never React state.
- **Don't** introduce any hex colour outside the 8 registered tokens in `scripts/templates.config.ts`.
- **Don't** animate `width`, `height`, `top`, `left`, or `box-shadow`; animate `transform`, `opacity`, and `clip-path` only.
- **Don't** mount WebGL2 under `prefers-reduced-motion: reduce`, and always dispose shader programs, buffers, observers, and listeners on unmount.

## Files

```
src/app/(sonde)/
  layout.tsx
  sonde/
    page.tsx  sonde.css  DESIGN.md  PROMPT.md  icon.svg  opengraph-image.tsx  assets.tsx  assets.generated.ts
    brand/Logo.tsx  PartnerMarks.tsx  ChannelIcons.tsx
    motion/math.ts  math.test.ts  useReducedMotion.ts  useInView.ts  Reveal.tsx  SplitText.tsx  Magnetic.tsx  TiltCard.tsx  Marquee.tsx  CountUp.tsx  SmoothScroll.tsx  ScrollEngine.tsx
    halftone/channels.ts  channels.test.ts  engine.ts  HalftoneField.tsx  SondeProvider.tsx
    forms/pilot.ts  pilot.test.ts  PilotForm.tsx
    sections/nav.ts  Header.tsx  Hero.tsx  Channels.tsx  Modalities.tsx  OvernightWatch.tsx  Guardrails.tsx  Pricing.tsx  DemoSection.tsx  Footer.tsx
docs/image-prompts/sonde.md
assets/incoming/sonde/.gitkeep
tests/e2e/sonde.spec.ts
```

## Imagery

Zero photographs required: the hero cloudscape, cross-modal aperture band, overnight watch horizon, and closing demo atmosphere are rendered procedurally via our raw WebGL2 ordered halftone shader and deterministic SSR halftone SVG poster. Optional atmospheric still plates are documented in `docs/image-prompts/sonde.md` if photographic prints are ever desired.
