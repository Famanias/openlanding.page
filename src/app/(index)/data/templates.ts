export type TemplateSlug = "rooted" | "echolog" | "aerune" | "kinfield" | "grandstand" | "daymark" | "waypoint" | "lenus" | "savepoint" | "stillwater" | "mercer" | "landingx" | "avel" | "noiseclub" | "warpwander" | "ctrlroom" | "parallel" | "lumen" | "morta" | "orrery" | "keytu" | "koji" | "trace" | "calder" | "vector" | "loophouse" | "wowflutter" | "verane" | "noctiluca" | "iridia" | "bathys" | "aubade" | "satsuma" | "kinetic" | "volume-zero" | "openhouse" | "handoff" | "truecut" | "nomi" | "kazeko" | "alpine-reel" | "rill" | "hiyas" | "mio" | "satoyama" | "tally" | "aftercart" | "fixture" | "chinagraph" | "valence" | "pipkin" | "serein" | "nulo" | "flori" | "understudy" | "nightline" | "cullet" | "amaoto" | "assemblage" | "firstday" | "lowtide" | "loam" | "perigee" | "xibalba" | "synapxe" | "pello" | "halodesk" | "riff" | "inesvale" | "nicopark" | "poppypatch" | "razorline" | "nexus" | "starriot" | "zeno" | "penumbra" | "khora" | "pitchlane" | "strata" | "arcsignal" | "aurel" | "cirro" | "orova" | "vyra" | "auven" | "nema" | "velora" | "tourne" | "kairok" | "patchbay" | "radius" | "glyphwork" | "holloway" | "frameone" | "forum" | "orbitbeyond" | "postmark" | "mesamarket" | "tessera" | "surface08" | "datum" | "afterwalk" | "mizunowa" | "serraform" | "elsewhere" | "tolvar" | "snoot" | "solstice" | "celestial-horizon" | "thelastlight" | "bloom-decay" | "kirigami" | "asagiri" | "dither-city" | "sonde" | "talus" | "corbel" | "albedo" | "coursegrade" | "cinder" | "solway" | "weft" | "tidewell" | "laalamosa";

import { TECHNOLOGY_TAGS } from "./technology-tags";
import {
  CATEGORIES,
  getTemplateCategories,
  toGalleryTemplate,
  type Category,
  type CategoryId,
  type GalleryTemplate,
  type TemplateCategory,
  type TemplateItem,
} from "./categories";

export {
  CATEGORIES,
  getTemplateCategories,
  toGalleryTemplate,
  type Category,
  type CategoryId,
  type GalleryTemplate,
  type TemplateCategory,
  type TemplateItem,
};

export const LENUS_PROMPT = "# LENUS — Reality is just the start\n\nBuild an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS creative-studio hero at `/lenus`. Use `three` and `lucide-react`. All imports must remain inside `src/app/(lenus)/` or npm packages. No external 3D assets or HDR downloads.\n\nMatch this composition: a floating translucent header, tall stacked headline on the left, and a large oblique optical lens on the right. Exact headline: REALITY / IS JUST / THE START. Make REALITY lime, IS JUST and THE white, START. violet. Subtitle: “We build experiences that move brands beyond the expected.” Primary pill action: “STEP INSIDE” with an arrow. Header: original geometric LENUS wordmark, WORK, EXPERTISE, TECHNOLOGY, ABOUT, and GET IN TOUCH.\n\nPalette: #08090D midnight, #10131C cosmos, #161924 glass surface, #F8FAFC white, #9499A6 muted text, #D2F802 lime, #A855F7 violet, #00E599 emerald, #0A0B0E button ink. Typography: Archivo 800 with condensed width axis; Plus Jakarta Sans; JetBrains Mono. Load through next/font using distinct CSS variables.\n\nThe central idea is optical depth: STEP INSIDE separates an explodable lens. Keep a 44/56 desktop copy/stage grid, stack below 960px, and prevent overflow at 390px. CSS radial aperture architecture, sparse stars and restrained violet glow sit behind an alpha-transparent canvas. Keep the complete ring inside its stage and reserve room for the horizontal glass HUD, up to 720px wide and approximately 108px tall on desktop, stacking within the viewport on phones.\n\nPreserve the procedural model in `model/`: 19 named components, including two fluted glass annuli, stepped titanium collars, front emerald convex lens, rear mount and cooling fins, screws, gold contacts, retaining beads and twelve beveled prism shards. The original design plan's 16-part count is stale. Outer radius 2.49. Glass uses MeshPhysicalMaterial, transmission .98, roughness .03, IOR 1.52, dispersion .08. Titanium has metalness .85 and roughness .25. Normal, roughness and emissive data fields are independent. A procedural HalfFloat PMREM studio with lime and violet strips supplies reflections. Do not paint reflections into albedo.\n\nBuild a lifecycle-guarded `LenusSceneController`: orthographic half-height max(2.75,2.75/aspect), yaw −.46 rad, pitch +.14 rad, bounded drag inspection, pointer parallax, part raycasting, reversible explosion and focus-collar rotation. Animate the complete lens on a seamless 24-second cycle: a full turn around its optical axis, gentle bounded pitch/yaw, an oscillating inner collar and counter-orbiting glass shards. Drive every channel with harmonics of one clock, compose parallax separately and hold the clock while dragging. Use real elapsed time for the loop and delta-time damping for user controls. Pause/resume and renderer reconstruction retain the loop phase. Cap DPR at 1.5 and lower buffer scale by 15% to a 75% floor after two seconds below 55 FPS. Rebuild environment resources after context restoration. Dispose every context, texture, geometry, listener and observer on unmount.\n\nThe HUD includes part selection and material information, explosion toggle and slider, focus-collar slider, pause/resume and reset. Keyboard: arrows rotate, E separates, R/Home resets; do not intercept slider keys. Pause ambient rendering offscreen, in hidden tabs, behind dialogs, and manually, while explicit geometry controls still render their requested pose. Replay the current separation and focus values when a new scene initializes. Start desktop rendering at idle; on coarse-pointer or narrow screens, keep the SVG until a tap, Enter or STEP INSIDE activates live 3D. Mount no WebGL under reduced motion, including a runtime preference change. Always server-render a complete procedural SVG preview for no-JS, reduced motion, unavailable graphics and context loss.\n\nNavigation opens accessible native dialogs with Escape/backdrop dismissal, trapped focus and focus restoration. Work, expertise and about explain the fictional studio's practice. Technology explains the interactive optical system. GET IN TOUCH validates a name, email and project description and prepares a downloadable local brief, explicitly stating it has not been sent. Never pretend to deliver a message without a backend.\n\nUse masked headline entrances, staggered copy, responsive button/arrow feedback, smooth interruptible separation and restrained ambient motion. Reduced motion is a complete still composition. Add scoped CSS, favicon, 1200×630 Open Graph image and DESIGN.md. Register in all six gallery locations and capture a real 1600px WebP hero preview. Verify unit tests, production build, isolation/palette/media checks, TypeScript, lint, and browser guarantees for WebGL, controls, dialogs, context recovery, mobile, reduced motion and no-JS.\n";

export const NOISECLUB_PROMPT = `# NOISE CLUB® — The World Is Your Sample Pack

Build a complete, responsive, interaction-rich sound-culture publication and concept landing page for **NOISE CLUB® (NC—001)** featuring the **Teenage Engineering PO-33 K.O! micro-sampler**.

## Brand and central idea

NOISE CLUB is an independent sound-culture collective that treats the whole city as an open recording studio. Its core thesis: **Ordinary noises are unfinished music.** The landing page invites visitors to hear rhythm and melody in normal life—a train door, an espresso cup, footsteps in an underpass, rain on zinc, a dropped coin—and explore how a pocket sampler turns found sounds into beats.

Mood: raw editorial print design meets high-precision signal graphics. Continuous Ink Black canvas \`#111313\` with tactile print grain, Paper Bone \`#F1EEE5\` typography, Signal Acid \`#CBFF49\` accents, and Record Red \`#FF6748\` indicators.

## Visual system and typography

- **Palette:**
  - Ink Black: \`#111313\` (continuous background foundation)
  - Paper Bone: \`#F1EEE5\` (editorial typography and wireframe hairlines)
  - Signal Acid: \`#CBFF49\` (active steps, playhead, peak meters, interactive highlights)
  - Record Red: \`#FF6748\` (recording active states and hardware badges)
- **Typography:**
  - Display: Anton (condensed, high-impact uppercase headlines)
  - Body: Public Sans (clean, rhythmic editorial reading text)
  - Technical / Metadata: IBM Plex Mono (tabular numbers, parameter values, sample rates, slot addresses)
- **Textures:** Restrained radial print grain, 6px halftone strips, and 45-degree chamfered editorial corner cuts.

## Narrative chapters & signature interactions

00. **The Signal:** Campaign title poster with staggered entrance, amplitude fingerprint, and an interactive inline PO-33 hardware illustration with clickable pads.
01. **Hear Everything:** Catalog of 5 authentic field recording specimens (Subway Door Pneumatic, Ceramic Cup & Spoon, Zinc Rain, Concrete Footsteps, Brass Coin Spin) with precalculated deterministic amplitude waveforms.
02. **Capture It:** The recording story showcasing the built-in Knowles electret microphone, line-in sampling, and optional live browser microphone sampling.
03. **Chop It Up:** Four-slice transient dissection per sound specimen with isolated slice auditioning and waveform visualization.
04. **Build a Beat:** The signature interactive 16-step lookahead rhythm sequencer across 4 tracks with real-time audio playback, BPM control, pattern resets, and synchronized playhead telemetry.
05. **Break the Rules:** Hardware effects playground demonstrating Stutter grain repeat, Reverse filtering, and Octave harmonic pitch-shifting.
06. **Take the Noise:** Final hardware showcase with technical specifications, authentic Teenage Engineering disclaimer, and official store destination.

## Audio & motion engineering

- Physical modeling Web Audio synthesis for zero-latency, permissionless SSR previewing.
- Lookahead 16-step sequencer with web audio clock scheduling.
- GSAP + Lenis scroll orchestration with graceful degradation under \`prefers-reduced-motion\`.
`;

export const WARPWANDER_PROMPT = `# WARP & WANDER — Analogue Pocket Experience

Create an original 16-bit-inspired side-scrolling product landing page for **WARP & WANDER** featuring the real **Analogue Pocket** multi-format portable handheld.

## Brand and central idea

An imaginative exploration club for people who love handheld adventures, playful discovery, and the feeling of finding a secret path. Friendly, curious, cinematic, whimsical, slightly mysterious; never corporate or edgy.

**Central idea:** a continuous side-scrolling pixel world that moves with the user's scroll. Original protagonist Pip journeys across 6 narrative acts: Daybreak Portal, Cartridge Forest, Crystal Lake, Clockwork Ridge, Cloud City, and the Sanctuary Gate. Real Analogue Pocket hardware is visualized with sharp, accurate studio renders, contrasting the rich pixel-art adventure world.

Mood: sunlit pixel fantasy, tactile retro nostalgia, adventurous, crisp, authentic.

## Exclusive Color Palette

- Twilight Indigo: \`#23244F\` (Deep horizon / night silhouettes)
- Fern Forest: \`#2F644F\` (Foliage and foreground ground planes)
- Golden Nectar: \`#FFD06A\` (Warm light, important highlights, CTA accents)
- Coral Bloom: \`#FF907A\` (Character accents, collectible effects)
- Daylight Cream: \`#FFF1D3\` (Text fields, page readability, warm sky)
- Lagoon Mist: \`#6DDCC5\` (Rivers, magic particles, cool secondary accents)
- Mulberry Shadow: \`#604A79\` (Distant mountains, detail contrast)

## Page Acts & Features

1. **Act 0 — The Portal / Hero:** Value proposition, Pip intro, portal cut-out reveal with authentic hardware render, and chapter navigator.
2. **Act 1 — The Forest of Cartridges:** Discoverable cartridge artifacts highlighting Game Boy, Game Boy Color, and Game Boy Advance compatibility.
3. **Act 2 — The Crystal Lake:** Interactive 3.5-inch 1600x1440 615 PPI display study with integer-scaling subpixel toggle.
4. **Act 3 — Clockwork Ridge:** Hardware precision inspector featuring D-pad, action buttons, stereo speakers, and FPGA core details.
5. **Act 4 — Cloud City:** Optional playable 2D platformer mini-game to collect 3 Compass Shards, with keyboard, touch controls, and skip options.
6. **Act 5 — The Last Gate:** Sanctuary hardware showcase with Matte Black / Matte White colorway selection and rear cartridge bay view.
`;

export const CTRLROOM_PROMPT = `# CTRL/ROOM — Agent Implementation Prompt

Build a complete, responsive, interactive landing page for **CTRL/ROOM**, an original 2D pixel-desktop operating system and interactive 15-key macro-deck simulator featuring the Elgato Stream Deck MK.2.

## Brand and central idea

CTRL/ROOM is a fictional software studio environment (C/R OS — Build 01.15) introducing the real Elgato Stream Deck MK.2 through playful productivity experiments. Visitors land on a pixelated custom operating-system desktop, open purposeful mini-apps, configure a 15-key virtual control surface, and trigger simulated workflows.

**Central idea:** control, customization, and tactile delight. A working pixel desktop with authentic draggable, keyboard-accessible windows, genuine 15-key matrix configuration, profile switching, real-time run logs, and simulated studio workflows.

Mood: graphic, deliberate, witty, electric, richly interactive. Hard-edged interface colors, high-contrast UI states, pixel iconography, and tactile control surfaces.

## Exclusive palette

- Kernel Navy: \`#111A31\` (desktop depth and high-contrast surfaces)
- Hyper Cobalt: \`#2858FF\` (primary desktop, active window, buttons)
- Monitor Frost: \`#E8F0FF\` (readable panels and text)
- Voltage Yellow: \`#E4FF58\` (active actions, status indicators, CTA)
- Bubble Magenta: \`#FC5FA9\` (secondary accents, playful system cues)
- Registry Slate: \`#61728F\` (metadata, thin separators, inactive text)
- Screen Ice: \`#B6D7F7\` (secondary interface panel surfaces)

## Sections & Apps

1. **Brand Header:** Wordmark with pixel glyph, anchor navigation (Desktop OS, Deck Lab, Action Library, Profiles, Stream Deck MK.2), and verified product link.
2. **Hero:** Campaign hook, quick launch app triggers, and high-fidelity Stream Deck MK.2 hardware showcase anchor.
3. **Desktop OS Stage:** Proprietary launcher rail, draggable freeform window manager with zero-latency pointer batching, keyboard directional nudge popover, and patch cable pulse.
4. **Deck Lab App:** 15-key interactive virtual Stream Deck MK.2 (5 columns x 3 rows) with real-time simulated execution feedback, slot inspection, and customization.
5. **Action Library App:** 25+ categorized drag-and-drop / 1-click assignable shortcut tiles across Stream, Edit, Organize, and Explore.
6. **Profile Switcher App:** Instant matrix swapping between Studio (streaming/recording), Live (broadcasts/cues), and Everyday (deep work/automation) with edit protection.
7. **Device Info App:** Verified Elgato Stream Deck MK.2 hardware facts, exploded architecture diagrams, and detachable stand specs.
8. **Run Log App:** Live timestamped execution feed tracking simulated hardware triggers and system telemetry.
9. **Notes App:** In-memory scratchpad and daily standup logger updated by simulated macros.
10. **About Concept App:** Clear disclosure of fictional software brand and real product attribution.
11. **Quiet Footer:** Independent creative concept attribution, official Elgato product links, and documentation references.
`;

export const PARALLEL_PROMPT = `# PARALLEL — AI Decision Intelligence & System Simulation

Build a complete, responsive, conversion-focused single-page experience for **PARALLEL — AI Decision Intelligence & System Simulation**. The page showcases an interactive 3D urban digital twin where organizations model complex infrastructure systems, simulate disruptions, explore alternative futures, and evaluate coordinated interventions.

## Brand and central idea

Every decision changes a system. PARALLEL replaces static dashboards and speculative forecasts with deterministic, explainable simulations.

**Central idea:** "The future isn't singular. See what happens next." The page centers on an interactive 3D architectural digital twin suspended on an illuminated plinth, demonstrating how a single disruption (a structural bridge closure) cascades into two divergent futures: Baseline uncoordinated decay vs. Coordinated dynamic intervention.

Mood: scientific, architectural, authoritative, cinematic, precise. Dark technical ground \`#101315\` and \`#0B0C0E\` with crisp warm text \`#F6F5F1\`, alert ember accent \`#E85D36\` / \`#FF5522\`, cyber sky \`#38BDF8\`, and intervention emerald \`#2D8A61\`.

## Visual system and identity

- **Palette:**
  - Base grounds: \`#101315\`, \`#0B0C0E\`, \`#12141A\`, \`#171A1C\`
  - Text & paper: \`#F6F5F1\`, \`#F4F1EA\`, \`#EFECE6\`, \`#E8E8E3\`
  - Accent / Primary Action: \`#E85D36\`, \`#FF5522\`
  - Future A (Baseline / Delay): \`#D94E3E\`, \`#E05A47\`
  - Future B (Intervention / Coordinated): \`#2D8A61\`, \`#38BDF8\`
  - Muted metal & rules: \`#24282B\`, \`#2B303A\`, \`#666D70\`, \`#9CA3AF\`
- **Typography:**
  - Display: Outfit for commanding, clean headlines
  - Body: Plus Jakarta Sans for legible technical exposition
  - Mono: IBM Plex Mono for coordinates, timestamps, metrics, and simulation telemetry

## Architecture and interactive modules

1. **Header & Telemetry HUD:** Minimal sticky navigation with PARALLEL wordmark, system status indicator, mode shortcuts, anchor navigation, and primary "Request Simulation" CTA.
2. **Hero Simulation Stage (The 3D Digital Twin):** Full-bleed procedural Three.js architectural model with 6 operational chapters:
   - **01 // Explore:** Orbit the architectural city model, click districts (CBD, South Harbor, North Residential, East Tech, Industrial, Central Park) to inspect baseline loads.
   - **02 // Systems:** Layer visualizer revealing the hidden infrastructure strata: mobility networks, electrical grid, and cold-chain logistics.
   - **03 // Disrupt:** Real-time bridge lockdown severing the primary arterial corridor, initiating dual divergent futures.
   - **04 // Simulate:** Interactive 16-hour timeline scrubber (06:00 to 22:00), dynamic demand tuning (60% to 160%), transit capacity adjustments, and strategy switches (Dynamic Reroute, Signal Coordination, Transit Surge).
   - **05 // Explain:** Step-by-step 5-stage causal pathway detailing ripple effects from initial closure to final medical delivery impacts.
   - **06 // Outcome:** Consolidated scenario scorecard comparing latency, throughput, energy overhead, and economic resilience.
3. **Interactive 2.5D Workflow Twin Canvas:** Synchronized stage demonstrating automated graph re-weighting, dynamic corridor diversion, and real-time impedance optimization.
4. **Side-by-Side Reality Comparison:** Synchronized dual-future view showing Future A (unmitigated gridlock) alongside Future B (orchestrated rerouting) with real-time bias scrubbing.
5. **Causal Reasoning & Explainability Ledger:** Step-through inspection cards detailing why decisions are recommended, with confidence intervals and graph path evidence.
6. **Proof of Impact & Performance Metrics:** Quantitative benchmarks (reduction in congestion spillovers, cross-river flow preservation, delivery time savings).
7. **Simulation Intake Form:** Interactive client-side validated intake module with scenario parameter selection and submission confirmation.
8. **Footer & Technical Specs:** Architecture specifications, platform requirements, model versioning telemetry, and full sitemap links.`;

export const LUMEN_PROMPT = `# LUMEN — The AI Workflow Playbook

Build a complete, responsive, conversion-focused single-page experience for **LUMEN — The AI Workflow Playbook**. The page provides practical frameworks, real-world examples, and reusable prompts for knowledge workers designing automated and AI-assisted workflows.

## Brand and central idea

LUMEN transforms abstract, repetitive knowledge work into tangible, transparent systems. Its voice is pragmatic, encouraging, and clear—rejecting AI hype, false claims, and jargon in favor of concrete steps, review gates, and human oversight.

**Central idea:** complex workflows made luminous and clear through optical glassmorphism. Refractive glass planes, caustics, and layered translucent stages visualize inputs flowing into AI processing and structured outputs.

Mood: luminous, serene, precise, modern, architectural. Clean light canvas \`#F8F9FC\` with pastel refractions (Lavender \`#D8D0F7\`, Ice Blue \`#C9DAFA\`, Peach \`#F6DCCA\`) and crisp deep navy typography \`#1E2432\`.

## Assets and visuals

- Procedural WebGL2 Three.js glass backdrop with custom refraction, Fresnel reflection, and dispersion shaders.
- Six distinct optical presets: Opal Ribbon, Frosted Fold, Liquid Lens, Glass Strata, Refractive Halo, and Caustic Window.
- Dedicated full-screen Glass Studio mode (\`/_glass-studio\` / \`?studio=1\`) with real-time parameter tuning, safe area inspection, aspect ratio framing, code export, and live video capture.
- Vector and PNG playbook assets for the 16-page cover and layered 2.5D interactive excerpt stacks.

## Identity and visual system

- **Palette:** 
  - Primary Base: \`#F8F9FC\`, \`#F0F3FA\`, \`#FFFFFF\`
  - Deep Navy Text & Controls: \`#1E2432\`, \`#252C43\`
  - Muted Slate: \`#657187\`, \`#CBD5E1\`
  - Pastel Glass Tints: \`#D8D0F7\` (Lavender), \`#C9DAFA\` (Ice Blue), \`#F6DCCA\` (Peach)
  - Positive Mint Accent: \`#5BA59A\`
- **Typography:** Plus Jakarta Sans for balanced, human headings and body; JetBrains Mono for technical labels, code, and stage counters.
- **Glass Surfaces:** Multi-layer backdrop blur (\`backdrop-filter: blur(16px)\`), specular edge highlights (\`inset 0 1px 0 rgba(255,255,255,0.9)\`), subtle dual-drop shadows, and soft gradient borders.

## Page sections

1. **Header:** Minimal sticky bar with LUMEN tracking mark, anchor navigation (Workspace, Playbook Preview, How It Works, FAQ, Glass Studio), and primary CTA.
2. **Hero (The Glass AI Workspace):** Value proposition, email capture form with validation and cooldown protection, unboxed metadata badges, optical scene switcher, and interactive 2.5D perspective workspace stage with stepped demonstration.
3. **Trusted By:** Clean monochrome marks of forward-thinking teams using structured workflows.
4. **The Problem:** 4 tangible pain points (email triage, meeting synthesis, unstructured document processing, fragmentation) with interactive impact details.
5. **Benefits:** 3 core pillars (Practical Frameworks, Real Worked Examples, Reusable Prompts) with interactive scenario drilldowns.
6. **Inside the Playbook:** Interactive 3-card 2.5D document stack previewing sample pages with tabbed navigation and 16-page outline modal.
7. **How It Works:** 3-step operational progression (Identify Tasks, Design Workflow with Human Review Gates, Run & Refine).
8. **Practical Credibility:** Framework comparison table and methodology pillars highlighting reliability, security, and human-in-the-loop validation.
9. **FAQ:** Accordion covering formats, prerequisites, privacy, team rollout, and updates.
10. **Final Download CTA:** High-conversion conversion card with secondary email capture.
11. **Footer:** Animate an image-derived 3D glass relief mesh made from the AI-generated artwork, layered over the continuous page atmosphere with drifting light particles and glassy water drops. Particles and drops react to pointer movement; tapping or clicking the artwork releases a brief droplet burst and ripple. The mesh has estimated depth, the original image texture, and scroll-responsive drift; show the transparent image for reduced motion or unavailable WebGL. Include a closing playbook link, section navigation, studio link, and oversized LUMEN wordmark.

## Motion and interaction

- GSAP opening sequence with staggered headline reveals and 2.5D card assemblage.
- Mouse-driven 3D tilt interaction on perspective stages with spring returns.
- Smooth scroll atmosphere controller tracking global scroll progress for subtle background parallax.
- Respects \`prefers-reduced-motion\` with instant reveals, disabled tilt, and flattened fallback compositions.
`;

export const MORTA_PROMPT = `﻿# MORTA — website implementation brief

Build a complete, responsive, polished scroll-driven landing page for **MORTA**, a fictional gothic jewellery house. Use the attached images listed below. This document is the implementation brief; the imagery is supplied separately. Make the result feel like an actual editorial luxury house, not a generic jewellery store or a fantasy game interface.

## Brand and central idea

MORTA creates sculptural sterling-silver rings, pendants and earrings, with small editions and bespoke commissions. Its voice is intimate, precise and ceremonial. It speaks about permanence and craft without invented historical claims or melodramatic lore.

**Central idea:** jewellery is metal shaped around an absence. As the visitor scrolls, separated ornamental contours gather around an empty centre and lock together into the silhouette of a ring. This is the signature mechanic and connects the page's chapters. It should be beautiful, legible, and subordinate to content and commerce.

Mood: gothic, sculptural, stark, intimate, ceremonial. The site is mostly black, punctuated by white typography, rules, ornament and monochrome photographs. The overall impression is high-contrast and graphic, with careful quiet space.

## Assets

Use these attached files by filename. The supplied extension may differ; retain the filename stem and use the actual extension. Place them in an appropriate public assets directory, use responsive image sizing and reserve their dimensions to prevent layout shift.

| File | Purpose |
|---|---|
| \`morta-hero.png\` | Hero image; preserve the dark area for readable text. |
| \`morta-reliquary-ring.png\` | Collection: Reliquary signet ring. |
| \`morta-thorn-pendant.png\` | Collection: Thorn pendant. |
| \`morta-vigil-earrings.png\` | Collection: Vigil drop earrings. |
| \`morta-craft.png\` | Craft section. |
| \`morta-bespoke.png\` | Bespoke commissions. |

Use the provided images rather than substituting stock, inventing remote image URLs or generating new assets. If an attachment is absent, render a clearly labelled, dimensionally stable placeholder and identify the missing filename; do not silently substitute it. The photography and graphic treatment must remain monochrome.

## Identity and visual system

- **Palette:** black \`#000000\` and white \`#FFFFFF\` only. Grayscale may appear through the supplied photographs, transparency and mixes of black and white. No coloured accents, gradients, coloured shadows or tinted photography.
- **Logo:** create an original inline SVG mark: a pointed jewel shape above an M-like set of fine lines, held inside a circular ring. Pair it with a widely tracked MORTA wordmark. Keep the small mark recognisable at favicon size; do not copy existing luxury logos.
- **Typography:** Cormorant Garamond for expressive display headings, DM Sans for readable body and controls, DM Mono for object numbers and small utility labels. Use locally available or framework-supported font loading with sensible fallbacks. Keep body copy comfortable to read; large, high-contrast editorial headings should have intentional line breaks and never obscure images.
- **Geometry:** mostly square corners; fine rules, pointed-arch motifs, concentric ring contours and engraved hatching. Use graphics as an architectural background layer, not a noisy overlay. Avoid gothic clichés such as skulls, blood, occult symbols or unreadable blackletter.
- **Recurring details:** pointed seal, object catalogue numbers, fine engraved rules and ring contours. Use generous negative space, a disciplined grid and subtle variation between section layouts. Keep a clear hierarchy and strong text contrast.

## Page and copy

Use one semantic \`h1\`, logical heading order, landmarks and accessible controls. Copy below is a starting point; refine rhythm without introducing unverified claims, fake testimonials, false scarcity or fabricated provenance. Prices and purchasing flows are optional; do not invent a functional checkout.

1. **The Oath / hero.** An elegant header with the mark, Collection, House, Craft and Commissions anchors and a prominent commission link. Use \`morta-hero\` as a cinematic image with a dark text-safe region. Headline: “Wear what remains.” Supporting copy: “Sculptural silver for the stories we carry.” Primary CTA: “Discover the collection.” Add a restrained object label and a scroll cue.
2. **The House.** Introduce MORTA: “Objects of devotion, made to endure.” Describe sculptural silver, attentive finishing and pieces intended to gather their own history. Pair an oversized editorial statement with the first separated ring contours and fine graphic linework.
3. **The Collection.** Present the three supplied product images as distinct, large editorial product cards, numbered 01–03: Reliquary / signet ring; Thorn / pendant; Vigil / drop earrings. Show product names and concise descriptive copy. Cards can reveal more detail on interaction, but names and essential information must remain visible on touch and keyboard. If purchase links have no destination, use in-page exploration rather than dead links.
4. **The Craft.** Pair \`morta-craft\` with copy about shaping, casting and finishing silver. This section hosts the signature assembly: a pinned or otherwise scroll-linked graphic progressively gathers fragments into a complete ring. The finished image frames a statement such as “Formed slowly. Worn for years.” The graphic is an original SVG/CSS drawing, not a replacement for the real product photography.
5. **Bespoke commissions.** Pair \`morta-bespoke\` with an invitation to create a personal piece. Provide a usable enquiry form with name, email and a short description. Include labels, helpful validation, keyboard access and a clear success state. If no backend is specified, implement a transparent demonstration-only success state and do not claim that an enquiry was sent.
6. **Footer.** Reprise the mark and phrase “Made to outlast the moment.” Include working in-page navigation, a short brand line and contact/enquiry access. Avoid fabricated addresses, social profiles or contact information.

## Motion and interaction

The motion personality is technical/cinematic, expressed through **unfurl** and **lock**. The hero has an intentional load sequence: ornamental lines settle, navigation and mark appear, the headline rises through a mask, then supporting copy and CTA arrive. Reserve space for all elements so the sequence causes no layout shift.

Use scroll to advance the assembly mechanic and provide a discreet progress indicator. Give section handoffs visible continuity through lines, masks or graphic shapes. Vary reveals: masked headline rises, image wipes, drawn rules and staggered content entrances. Keep motion measured; one signature assembly is the main event. Make interactions responsive and interruptible: links and buttons have distinct hover, focus and pressed states; product cards respond on hover and focus without hiding essential information; the form has error and success states. Avoid animations that make reading or navigation difficult.

Use transform, opacity, clip-path and SVG drawing where practical; keep scroll updates smooth and avoid unnecessary layout work. On touch, use natural scrolling and ensure no essential content depends on hover. Respect \`prefers-reduced-motion\`: show all content immediately, replace scroll-linked assembly with a finished static ring, and disable continuous movement. With JavaScript disabled or unavailable, the content, images and navigation remain visible and usable. Never gate the page behind a preloader.

## Implementation and quality

Adapt to the existing project and its framework, conventions and dependencies. Inspect local project instructions before coding. If the project uses Next.js, consult its installed documentation before using framework APIs. Build reusable, focused components for the identity, navigation, sections, ring mechanic and form rather than a single monolith. Use semantic HTML, accessible names and visible keyboard focus. Give product and workshop images concise meaningful alt text; decorative ornaments should be hidden from assistive technology.

Optimize supplied images for responsive delivery; load the hero eagerly and defer below-the-fold imagery. Maintain strong text contrast and test desktop and narrow mobile widths, keyboard navigation, reduced motion and disabled JavaScript. Verify the form's error and demo-success behaviour and inspect the page by scrolling through the ring assembly. Run the project's relevant checks and report any missing assets or limitations. Do not deploy or commit unless explicitly requested.
`;

export const SYNAPXE_PROMPT = `# Prompt: rebuild "Synapxe" (Cyberpunk Techwear Storefront)

Build a complete, production-grade, single-page interactive Cyberpunk Technical Apparel Storefront named **synapxe** (Sub-brand: *Engineered Urban Shell Systems & Modular Techwear*).

### 1. Structure & Sections
- **Sticky Telemetry Header**: brand wordmark, live system clock (UTC/JST), coordinates, dynamic currency switcher (USD/JPY/EUR), and cart counter with weight telemetry.
- **Flagship Hero**: Full-viewport figure with real-time HTML5 Canvas rain/hydrophobic particle physics, four pinned garment reticle hotspots, and optical shader modes (Optical, Thermal, UV-Lumen).
- **Tyvek Care-Label Seam & Sticky Filter Bar**: High-contrast garment care tag with ISO laundry symbols, live drop countdown, category filter tabs, and sorting dropdown.
- **Modular Loadout Archive Grid**: 10 brutalist product cards with quick-size selector matrix, colorway swatches, and spec progress bars.
- **Interactive 3-Layer Fabric Lab**: Three.js 3D exploded-view membrane schematic demonstrating Cordura outer shield, ePTFE core, and tricot wicking matrix.
- **Modular Loadout Builder**: 2-column RPG inventory configurator with 3D hologram wireframe and automatic 15% full-system bundle discount.
- **Biometric Fit Calculator**: Interactive height, mass, and chest expansion sliders calculating recommended size with 1-click sync to all product cards.
- **Hardware Cart Drawer**: Free shipping threshold tracker, terminal promo code input, and cryptographic checkout confirmation modal.
- **Tyvek Specification Footer**: Woven industrial care label with interactive NFC garment authenticity verifier and dispatch newsletter.

### 2. Palette & Typography
- Palette: #00F0FF, #090B0E, #11161D, #18222F, #475569, #94A3B8, #D4FF00, #E2E8F0, #F1F5F9, #F8FAFC, #FF007F, #FF7A00.
- Fonts: Oswald (display), Manrope (body), JetBrains Mono (technical telemetry).`;

export const HALODESK_PROMPT = `# Halo Desk — Organize your work without losing your calm

Build a complete, responsive, interaction-rich desktop productivity application landing page for **Halo Desk**.

## Brand and central idea

Halo Desk is a focused desktop productivity app designed for intentional planning, clear priorities, and beautifully structured days. In contrast to high-stress, noisy productivity tools, Halo Desk grounds the user experience in calm, tactile surfaces, pastel organization palettes, and distraction-free execution.

Mood: Serene, tactile, and thoughtfully engineered. Continuous warm-ivory canvas (\`#F8F5EE\`), soft pastel accent washes (lavender \`#DCD5F6\`, powder blue \`#CFDFEF\`, peach \`#F7D9CB\`, mint \`#D0EFE2\`, butter yellow \`#FFF1AE\`), crisp ink typography (\`#29313E\`), and physical stationery touches.

## Visual system and typography

- **Palette:**
  - Ivory Foundation: \`#F8F5EE\`
  - Cloud Surface: \`#FCFBF7\`
  - Ink Body: \`#29313E\`
  - Muted Text: \`#66717F\`
  - Lavender Accent: \`#DCD5F6\`
  - Powder Blue: \`#CFDFEF\`
  - Peach Tint: \`#F7D9CB\`
  - Mint Green: \`#D0EFE2\`
  - Buttercup Yellow: \`#FFF1AE\`
  - Slate Button: \`#6C798F\` / \`#2A3240\`
- **Typography:**
  - Display & Body: DM Sans (400, 500, 600, 700) for clean editorial reading and interface controls
  - Tabular / Telemetry: JetBrains Mono (400, 500) for timers and metrics
- **Textures:** Atmospheric multi-stop radial wash and faint dotted micro-matrix overlay in the hero region.

## Sections and signature interactions

1. **Navbar:** Refined top navigation bar with custom animated Halo logo icon, navigation anchors, and early-access download actions.
2. **Hero & Desktop in Miniature:** Left column editorial copy with feature selector chips (Tasks, Calendar, Focus Mode, Notes); Right column interactive desktop window simulating the live Halo Desk application with task toggles, quick task creation, weekday calendar navigation, focus timer with progress circle, and realistic sticky notes.
3. **The Calm System:** Interactive card showcase breaking down the 4 pillars of mindful productivity (Spatial Day Structuring, Timebox Alignment, Low-Cognitive Friction, Local-First Privacy).
4. **Workflow Storyboard:** Step-by-step visual progression demonstrating how a peaceful day unfolds from morning planning to afternoon flow and evening reflection.
5. **Feature Lab:** Hands-on sandbox letting visitors test drive the four key application modules (Tasks, Calendar, Focus, Notes) with interactive controls.
6. **Curated Templates:** One-click rhythm presets (Deep Focus Sprint, Balanced Product Flow, Executive Alignment) that instantly reconfigure the hero simulation.
7. **Meaningful Details:** Tactile micro-features including keyboard shortcuts, sensory feedback toggles, and notification shields.
8. **Pricing & Early Access:** Transparent pricing tier comparison with an accessible modal supporting email validation and desktop download.
`;

export const RIFF_PROMPT = `# Prompt: rebuild "Riff" (Music-First Dating)

Build a complete, production-grade, single-page interactive music-first dating application landing page named **Riff** (*Fall for the sound before the selfie. A music-first 18+ dating app that matches people through playlists, genres, favorite artists, and listening chemistry.*).

### 1. Structure & Sections
- **Sticky Editorial Header**: Hand-drawn SVG waveform logo, brand lockup, clean navigation jumps, mobile navigation drawer, and screenprint red "Join Riff" button.
- **Dual-Phone Interactive Hero**: Live profile mockups (Mila, 24 & Julian, 26), 24s rotating 12-inch vinyl disc with side A/B flipping, and switchable shared tracks (Kyoto, Starburster, Chaise Longue) with live conversation starters.
- **Wheat-Pasted Manifesto**: Bold torn-paper headline strips ("THERE'S MORE TO A PERSON THAN A PHOTO"), expandable liner notes accordion, and 3 product principles ("Taste first", "Connection second", "Meet when ready").
- **How It Works (The First Three Tracks)**: Scrubbable audio progress rail with step indicators and an interactive perforated backstage ticket stub.
- **Interactive Taste Matcher**: Client-side Jaccard similarity calculator matching user-selected scenes and habits against 4 partner profiles, with live overlap math and custom icebreakers.
- **Music Chemistry Case Study**: 3-dimensional comparison matrix contrasting favorite records, concert habits, and late-night hours via dual phones and an unfurling torn paper bridge.
- **The Scene Playlist Wall**: Filterable 6-sleeve playlist grid with expandable gatefold sleeve viewer, liner notes, track durations, and copyable conversation starters.
- **Stories & Backstage Pass**: Real connection stories in zine format, and a client-side early-access ticket pass generator.

### 2. Palette & Typography
- Palette: #0B0B0B, #141414, #F4F0E8, #C92533, #741B24, #AAA8A6, #777575.
- Fonts: Bodoni Moda (editorial headlines), Barlow Condensed (gig flyers/tickets), Plus Jakarta Sans (body UI), JetBrains Mono (track telemetry).`;

export const INESVALE_PROMPT = `# Ines Vale — Independent Photographer Portfolio

Build a complete, isolated editorial and fine-art photography portfolio landing page for independent photographer **Ines Vale** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand and Vision

- **Identity:** Fine-art and editorial photography monograph presenting personal projects, coastal studies, intimate portraits, and architectural quietude.
- **Tagline:** "Photographs of fleeting places, quiet emotions, and everything we almost miss."
- **Tone:** Tactile, quiet, luminous, gallery-grade editorial publication.

## Color Palette & Typography

- **Palette:**
  - Ivory ground: \`#F2ECE0\`
  - Elevated paper: \`#F7F4ED\`
  - Ink black: \`#201C19\`
  - Terracotta rust: \`#A65D46\`
  - Slate littoral: \`#6D8795\`
  - Muted captions: \`#79756F\`
  - Hairline rule: \`#BFB7AC\`
- **Typography:**
  - Serif display: Cormorant Garamond for titles and poetic editorial headlines.
  - Sans body: Plus Jakarta Sans for body prose, EXIF metadata, and navigation.

## Sections & Key Features

1. **Header & Navigation:** 3-zone layout with animated viewfinder calibration rule, uppercase wordmark, section anchors, and inquiry shortcut. Includes accessible mobile menu sheet.
2. **Hero Stage (The Beauty Between Moments):** Interactive shutter-wipe carousel with directional curtain transitions, contact sheet quick-selector, camera equipment tags, and keyboard arrow controls.
3. **Selected Stories:** Curated project stories with monograph slide-out drawer reader for deep essays and high-resolution photo plates.
4. **Archival Gallery:** Category-filtered photographic archive (All, Portraits, Places, Architecture, Details) with plate numbers and fullscreen archival lightbox with keyboard navigation.
5. **A Closer Look:** Sticky 3-step editorial process study (Observe, Wait, Remember) exploring light, timing, and memory.
6. **Artist Monograph:** Biographical introduction to Ines Vale, darkroom principles, and studio representation.
7. **Field Notes:** Dispatches and journal observations from field expeditions.
8. **Inquire & Acquisition:** Accessible commission inquiry form with instant client validation and mailto link generation.

## Motion & Accessibility

- Tactile motion using custom cubic bezier curves (\`--ease-editorial\`, \`--ease-shutter\`), aperture entrance reveals, and directional wipes.
- Full support for \`prefers-reduced-motion: reduce\` ensuring all galleries and content remain instantly legible.
- Complete keyboard accessibility with skip-to-content anchor and clear focus indicators.
`;

export const NICOPARK_PROMPT = `# Prompt: rebuild Nico Park — Product Design Portfolio

Build an isolated Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 landing template for an independent industrial and digital product designer named Nico Park.

Brand and central idea:
Nico Park designs physical objects and tactile digital interfaces. The core thesis is "Design Should Feel Good." The landing page is built like a precision machined device: tactile panels with 2px solid outlines, spring physics, an 8-spoke asterisk mark, interactive exploded hardware schematics, and an interactive audio companion demo.

Visual system and typography:
Palette: warm canvas #F8F7F2, ink black #191919, signature cobalt #3049F0, signal coral #FF735D, butter yellow #F7E36B, lavender mist #D5C8FC, muted slate #515151, and outline #222222.
Typography: Anton and Barlow Condensed for impactful condensed headers (font-display), Barlow Condensed for badges and labels (font-condensed), JetBrains Mono for engineering specs (font-mono-tech), and Plus Jakarta Sans for body text.

Sections:
1. Sticky Header with wordmark, spinning 8-spoke asterisk on hover, nav items (Work, Playground, About, Notes), magnetic Connect button, and mobile menu drawer.
2. Hero section featuring "DESIGN SHOULD FEEL GOOD" headline, interactive 3D pointer-tilt stage, mini music player, modular tactile switches, and direct inspection links.
3. Selected Work (01–03) showcasing LOOP audio hardware, FORMA workspace, and KINDRED brand system, with interactive full-screen case study modal.
4. LOOP Anatomy featuring an exploded assembly stage with custom slider control (0 to 100% explode factor) and layer inspector (Cover, Dial, PCB, Buttons, USB-C).
5. LOOP App preview featuring interactive software audio demo with waveform visualizer, playback controls, and track selector.
6. Process section with 4-phase tactile design methodology and sketch artifacts.
7. Playground section with parametric 8-pointed asterisk geometry generator and dial lab.
8. About & Notes section with studio workspace illustration and editorial articles.
9. Contact & Footer section with scope selector, validated inquiry form, mailto generator, and back-to-top navigation.

Mechanic and motion:
Pure tested logic in portfolioData.ts for exploded view coordinate transforms, cyclic navigation, asterisk geometry calculation, and contact form validation. Motion identity is tactile and mechanical with spring easing cubic-bezier(0.16, 1, 0.3, 1) and overshoot ease cubic-bezier(0.34, 1.56, 0.64, 1), accompanied by specular highlight sweeps and full reduced-motion accessibility.
`;

export const POPPYPATCH_PROMPT = `# Prompt: rebuild "Poppy Patch" (an at-home mushroom growing kit brand with cart drawer, countertop grow estimator & field journal)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** commerce and editorial landing page for **Poppy Patch** (\`poppy patch\`, \`"A LITTLE MAGIC, RIGHT AT HOME."\`, \`"GROW SOMETHING WONDERFUL."\`) at \`/poppypatch\` inside \`src/app/(poppypatch)/\`, using **Lucide icons (\`lucide-react\`)** and pure client-side store state. Install \`npm i next react react-dom lucide-react\`. Keep the unit self-contained inside \`src/app/(poppypatch)/\` with clay-cutout raster/SVG assets in \`public/templates/poppypatch/\` and zero external network dependencies.

**Central visual concept:** A warm, tactile papier-collé storefront for beginner-friendly countertop oyster mushroom growing kits. The page combines radial paper-grain canvas overlays (\`.paper-surface\`), hand-sculpted asymmetrical card radii (\`.card-papier\`), beveled clay buttons (\`.btn-clay-coral\`), dashed perforated postage stamps (\`.postage-stamp\`), and hand-drawn SVG botanical doodles (\`SparkleStar\`, \`CoralUnderline\`, \`CurlyArrow\`, \`BotanicalSprig\`, \`HandDrawnMushroomIcon\`) with an interactive shopping bag drawer, kit anatomy pins, a 4-chapter countertop vine guide paired with a live temperature/misting estimator, filterable field journal cards with an article reader modal, and client-side newsletter validation.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Poppy Patch — At-Home Mushroom Growing Kits"\`, description \`"Playful, tactile starter kits for growing edible mushrooms at home. Easy to grow, impossible not to love."\`, viewport \`themeColor: "#F7ECD6"\`, \`colorScheme: "light"\`, \`html\` \`lang="en"\` with \`scroll-smooth\`, \`body\` \`bg-[#F7ECD6] text-[#4D3025] antialiased selection:bg-[#F28B72]/30 selection:text-[#4D3025]\`.
- **Palette (\`poppypatch.css\` \`:root\` & component surfaces):**
  - Canvases & paper surfaces: \`--bg-vanilla: #F7ECD6\`, \`--bg-vanilla-soft: #FAF3E3\`, \`--bg-card-cream: #FBF6EA\`, plus warm studio card tints \`#F9DFD5\` (First Sprout / coral tint), \`#EFE0F0\` (Oyster Party / lilac tint), \`#E3EBC9\` (Kitchen Garden / pistachio tint), \`#FBF4E4\`, \`#F4E8D0\`, \`#F3E6CC\`, \`#F3E5CA\`, \`#F2E3C6\`, \`#F1E4CA\`, \`#F0E2C8\`.
  - Terracotta coral accents & clay bevels: \`--coral-primary: #E58267\`, \`--coral-deep: #D96E52\`, \`--coral-tint: #F7D4C8\`, hover \`#EB8B71\`, clay bevel shadow \`#C4684E\`, button hovers \`#DC7458\` / \`#D97255\`, darkened terracotta navbar CTA shadow, accent text \`#B85338\` / \`#C45B3E\` / \`#8A4D38\`, hero glow \`#F28B72\`.
  - Botanical secondary accents: \`--pistachio: #A8B96C\`, \`--pistachio-tint: #E2EAC7\`, deep leaf text \`#2E3A13\` / \`#2F3B12\` / \`#3A461C\` / \`#3E5216\` (with matching moss shadow on the added-to-bag state); \`--lilac: #E3B6E0\`, \`--lilac-tint: #F3E2F2\`, lilac stamp border \`#DFB3DD\`, card accent \`#C58EC2\`, plum eyebrow \`#6B3F69\`.
  - Inks & validation: \`--cocoa-ink: #4A2E25\`, \`--cocoa-muted: #735449\`, \`--warm-shadow: #C3A58E\`, dark cocoa hovers \`#3A221A\` / \`#382119\` / \`#3B2219\`, modal backdrop \`#2A1812\`, footer box \`#5A3A2E\`, supporting copy \`#5E4137\` / \`#563A32\` / \`#69493E\` / \`#7A5447\`, validation alert \`#B42318\`.
- **Typography (\`layout.tsx\` & \`poppypatch.css\`):** Load \`Fraunces\` (\`--font-fraunces\`), \`Plus_Jakarta_Sans\` (\`--font-jakarta\`), and \`Caveat\` (\`--font-caveat\`) via \`next/font/google\` (\`latin\` subset). Apply \`Fraunces\` with \`font-variation-settings: "SOFT" 80, "WONK" 1\` on \`h1, h2, h3, .font-serif-display\`, \`Plus Jakarta Sans\` on \`body\`, and \`Caveat\` on \`.font-hand\`.
- **Sculpted CSS Primitives (\`poppypatch.css\`):** \`.btn-clay-coral\` uses asymmetric radii \`36px 42px 34px 40px / 32px 36px 30px 38px\` and layered \`0 6px 0 #C4684E\` bottom bevels; \`.card-papier\` uses \`28px 34px 26px 32px / 26px 30px 28px 32px\` morphing on hover; \`.postage-stamp\` uses \`#FAF3E3\` with \`1.5px dashed rgba(86, 58, 50, 0.35)\` borders; \`.paper-surface\` layers three soft radial gradients over \`#F7ECD6\`.

## Layout & Architecture

- **Root App Shell (\`App.tsx\`):** Client component managing \`bagItems: BagItem[]\` (pre-seeded with \`[{ kit: MUSHROOM_KITS[0], quantity: 1 }]\`), \`bagDrawerOpen\`, \`selectedKit\`, and \`activeArticle\`. Computes \`bagSummary\` via \`calculateBagSummary(bagItems)\`, wires \`Escape\` key dismissal across \`KitDetailModal\`, \`ArticleReaderModal\`, and \`ShoppingBagDrawer\`, and wraps \`<main className="flex-1">\` inside \`min-h-screen flex flex-col paper-surface text-[#4A2E25]\` with a \`max-w-[1360px]\` container across sections.
- **Responsive Breakpoints:** Single-column stacking below \`md\`/\`lg\`, \`md:grid-cols-3\` for kits, \`lg:grid-cols-12\` split for hero, stage panel, estimator, studio philosophy, and final CTA, with zero horizontal overflow at \`390x844\`.

## Sections

1. **Sticky Navbar & Mobile Drawer (\`Navbar.tsx\`)** — \`sticky top-0 z-40\` header with \`"poppy patch"\` wordmark + \`/templates/poppypatch/logo-mushroom.png\`, 4 single-line links (\`Our Kits\` \`#our-kits\`, \`How It Grows\` \`#how-it-grows\`, \`The Journal\` \`#the-journal\`, \`Our Story\` \`#our-story\`) with animated coral underline reveal, shopping bag counter button (\`Open shopping bag (N item/items)\`), \`"GET GROWING"\` pill CTA, and \`aria-expanded\` mobile drawer (\`#mobile-nav-drawer\`).
2. **Hero & Kit Anatomy Diorama (\`HeroSection.tsx\`)** — Asymmetric 12-column hero pairing the tilted lavender stamp (\`"A LITTLE MAGIC, RIGHT AT HOME."\`), 3-line \`.animate-headline-1..3\` masked serif headline (\`"GROW"\` / \`"SOMETHING"\` / \`"WONDERFUL."\`) with \`CoralUnderline\` stroke draw, \`"FIND YOUR FIRST KIT"\` clay button, \`"HOW IT WORKS"\` \`Caveat\` link with \`CurlyArrow\`, and 3 highlight bullets (\`Beginner Friendly\`, \`Grows in 10–14 Days (typical)\`, \`Made for Curious Minds\`) against \`/templates/poppypatch/hero-kit-main.png\` with an interactive \`"Peek Inside the Kit Anatomy"\` / \`"Hide Kit Anatomy Notes"\` toggle revealing 3 callout pins (\`Coral Oyster Flush\`, \`Twice-Daily Mist\`, \`Breathable Kraft Box\`).
3. **Purpose Sticker Strip (\`PurposeStrip.tsx\`)** — Bordered \`#FAF3E3/60\` horizontal ribbon of 6 alternating rotated (\`-rotate-1\` / \`rotate-1\`) pill stickers (\`GROWN WITH CURIOSITY\`, \`A LITTLE MAGIC AT HOME\`, \`NO GREEN THUMB REQUIRED\`, \`COUNTERTOP BOTANICAL WONDER\`, \`TYPICAL HARVEST IN 10–14 DAYS\`, \`2 TO 3 FLUSHES PER BLOCK\`) with RAF-throttled scroll parallax (\`Math.min(60, y * 0.04)\`).
4. **Curated Starter Kits Catalog (\`KitsSection.tsx\`)** — Section \`#our-kits\` displaying the 3 \`MUSHROOM_KITS\` (\`First Sprout\` \`$34\` \`#F9DFD5\`, \`Oyster Party\` \`$48\` \`#EFE0F0\`, \`Kitchen Garden\` \`$68\` \`#E3EBC9\`) with postage-stamp tags, product cutouts, difficulty/timing/flush metadata, kitchen & happy-spot notes, transient \`1400ms\` \`"Added to Bag"\` confirmation state, \`"View Details"\` modal trigger (\`View full details for {kit.name}\`), and \`"Free shipping on orders $55+"\` footnote.
5. **How It Grows Vine & Countertop Estimator (\`HowItGrowsSection.tsx\`)** — Section \`#how-it-grows\` combining a 4-tab botanical vine (\`STEP 01 OPEN\`, \`STEP 02 MIST\`, \`STEP 03 WATCH\`, \`STEP 04 HARVEST\` with animated SVG \`strokeDashoffset\` vine progress, stage story panel, and \`Previous Stage\`/\`Next Stage →\` cycling) with the **Interactive Growing Planner**: temperature range slider (\`58\`–\`78°F\`, default \`68°F\`), daily misting segmented toggle (\`1×\`, \`2×\`, \`3× Daily\`), and live readout of \`pinningDays\`, \`harvestWindowDays\`, \`capTextureNote\`, and \`careRecommendation\`.
6. **Studio Philosophy Bento (\`WhyDifferentSection.tsx\`)** — Section \`#our-story\` pairing left editorial copy + \`/templates/poppypatch/stamp-grow-happy.png\` seal with a staggered 2x2 \`WHY_DIFFERENT_ITEMS\` grid (\`01\` \`ZERO LAB JARGON\`, \`02\` \`KITCHEN READY\`, \`03\` \`HONEST YIELDS\`, \`04\` \`EVERYDAY WONDER\`).
7. **Filterable Growing Journal (\`JournalSection.tsx\`)** — Section \`#the-journal\` featuring accessible category filter tabs (\`All Notes\`, \`Getting started\`, \`Care\`, \`Recipes\` with live item counts over 6 \`JOURNAL_ARTICLES\`) and a 3-column grid of field-note cards opening \`ArticleReaderModal\` via \`"Read Field Note →"\`.
8. **Countertop Community Vignettes (\`CommunitySection.tsx\`)** — 2x2 mosaic of 4 \`COMMUNITY_VIGNETTES\` cards (\`Clara & Theo\`, \`Mateo R.\`, \`Sora & Jin\`, \`Hannah L.\`) labeled as fictional studio vignettes, each pairing quote, kit/harvest timeline, and mushroom cutout thumbnail.
9. **Care & Storage FAQ Accordion (\`FaqSection.tsx\`)** — Section \`#faq\` rendering 6 \`FAQ_ITEMS\` (\`faq-timeline\`, \`faq-storage\`, \`faq-light-space\`, \`faq-spores-pets\`, \`faq-cooking\`, \`faq-after-harvest\`) with the first item open by default and independent multi-item expand/collapse toggles (\`aria-expanded\`, \`aria-controls\`, \`role="region"\`).
10. **Final CTA, Newsletter Club & Footer (\`FinalCtaSection.tsx\`, \`Footer.tsx\`, \`Overlays.tsx\`)** — \`#F9DFD5\` final card with \`"LET’S GROW SOMETHING GOOD."\`, \`/templates/poppypatch/cutout-gardener.png\`, and the \`"SUNDAY GROWING NOTES"\` demo signup form (variety selector + email validation with \`role="alert"\` and \`role="status"\` confirmation), followed by the \`#4A2E25\` footer (\`The Patch\`, \`Learn & Cook\`, \`10–14 Day Typical Cycle\` callout, oversized \`poppy patch\` display watermark) and 3 overlay dialogs (\`KitDetailModal\`, \`ArticleReaderModal\`, and right-docked \`ShoppingBagDrawer\` with \`$55\` free-shipping meter, \`+/-\` quantity steppers, \`$7\` shipping estimate, and demo order preview).

## Interactive Mechanics & Logic

- **Pure Store & Estimator Module (\`utils/storeLogic.ts\`):**
  - Constants: \`FREE_SHIPPING_THRESHOLD = 55\`, \`STANDARD_SHIPPING_FEE = 7\`.
  - \`updateBagItems(currentItems, kit, delta)\`: adds new kit when \`delta > 0\`, updates quantity, and removes the item when \`nextQuantity <= 0\`.
  - \`calculateBagSummary(items)\`: returns \`totalItems\`, \`subtotal\`, \`freeShippingThreshold\`, \`amountToFreeShipping\` (\`Math.max(0, 55 - subtotal)\`), \`qualifiesForFreeShipping\` (\`subtotal >= 55\`), \`shippingEstimate\` (\`0\` if empty or \`>= 55\`, else \`7\`), and \`grandTotal\`.
  - \`filterJournalArticles(articles, activeCategory)\`: returns all articles for \`'All'\` or filters by \`'Getting started' | 'Care' | 'Recipes'\`.
  - \`validateNewsletterEmail(rawEmail)\`: trims input, rejects empty strings and strings failing \`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/\`, and returns lowercased \`normalizedEmail\` when valid.
  - \`estimateCountertopConditions(roomTempF, mistsPerDay)\`: classifies \`< 64°F\` (\`Days 7–10\`, \`14–18 days (cooler room pace)\`), \`64–74°F\` (\`Days 5–7\`, \`10–14 days (typical)\`), and \`> 74°F\` (\`Days 4–6\`, \`9–12 days (warmer room pace)\`), and tailors \`capTextureNote\` and \`careRecommendation\` for \`mistsPerDay\` (\`1 | 2 | 3\`).

## Motion & Fallbacks

- **CSS Choreography (\`poppypatch.css\`):** Keyframes \`heroHeadlineRise\`, \`kitBounceSettle\`, \`rootedSproutGrow\`, \`stampPressIn\`, \`gardenerGentleRock\`, and \`strokeDraw\` use \`cubic-bezier(0.16, 1, 0.3, 1)\` for springy clay entrances (\`.animate-headline-1..3\`, \`.animate-kit-arrive\`, \`.animate-sprout-1..3\`, \`.animate-stamp-press\`, \`.animate-stroke-draw\`), while \`.animate-gardener-rock\` loops gently over \`4.5s\`.
- **Reduced Motion & Accessibility:** \`@media (prefers-reduced-motion: reduce)\` forces \`animation-duration: 0.01ms !important\`, \`animation-iteration-count: 1 !important\`, \`transition-duration: 0.01ms !important\`, and \`scroll-behavior: auto !important\`. Modals and the bag drawer use \`role="dialog"\`, \`aria-modal="true"\`, backdrop click dismissal, and global \`Escape\` handling.

## Assets, Structure & Verification

- **Files (\`src/app/(poppypatch)/\`):** \`layout.tsx\`, \`poppypatch/{page.tsx,App.tsx,poppypatch.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`poppypatch/data/poppyPatchData.ts\`, \`poppypatch/utils/{storeLogic,storeLogic.test}.ts\`, and \`poppypatch/components/{CommunitySection,DoodleSvg,FaqSection,FinalCtaSection,Footer,HeroSection,HowItGrowsSection,JournalSection,KitsSection,Navbar,Overlays,PurposeStrip,WhyDifferentSection}.tsx\`.
- **Public Assets (\`public/templates/poppypatch/\`):** \`hero-kit-main.png\`, \`kit-first-sprout.png\`, \`kit-oyster-party.png\`, \`kit-kitchen-garden.png\`, \`logo-mushroom.png\`, \`stamp-grow-happy.png\`, \`cutout-gardener.png\`, \`cutout-coral-oysters.png\`, \`cutout-cream-mushrooms.png\`, \`cutout-lilac-mushrooms.png\`, \`cutout-lower-coral.png\`, \`cutout-side-oysters.png\`, \`icon.svg\`, and \`preview-1600.webp\`.
- **Unit & E2E Tests:** \`src/app/(poppypatch)/poppypatch/utils/storeLogic.test.ts\` tests \`updateBagItems\`, \`calculateBagSummary\` ($55 threshold), \`filterJournalArticles\`, \`validateNewsletterEmail\`, and \`estimateCountertopConditions\`; \`tests/e2e/poppypatch.spec.ts\` checks \`/poppypatch\` render, bag drawer quantity increment & \`Escape\` dismissal, kit modal open/close, countertop temp slider update, newsletter validation, and \`390x844\` mobile overflow (\`scrollWidth <= 390\` with \`reducedMotion: "reduce"\`).
`;

export const RAZORLINE_PROMPT = `# Prompt: rebuild "RAZORLINE" (RL-01 Performance Footwear)

Build a complete, production-grade, single-page interactive performance athletics DTC storefront for **RAZORLINE** featuring the **RL-01 Performance Footwear** series.

### 1. Structure & Sections
- **Sticky Header**: Brand wordmark and angular icon, smooth-scroll anchor navigation (Footwear, Technology, Athletes, Journal), shopping bag drawer counter, and high-contrast slanted CTA.
- **Flagship Hero**: Slanted italic kinetic headline ("BREAK THE LIMIT. ENGINEERED TO OUTRUN EXPECTATIONS."), real-time 3D-feeling model switcher (RL-01 Voltage, RL-01 Cobalt, RL-01 Shadow), architectural telemetry HUD (coordinates, acceleration, energy return rate), and direct inspection modal trigger.
- **Technical Marquee**: Continuous ticker with pacing benchmarks, cadence telemetry, and brand mottos.
- **Footwear Collection Grid**: Interactive product matrix with colorway selection, interactive US shoe size picker (7.5 - 13.0), instant Add to Bag, and Quick View trigger.
- **Exploded Breakaway Architecture**: 3-chamber hollow cavity sole, carbon monofilament matrix mesh, and cantilevered Achilles cradle.
- **Technology Deep-Dive**: Interactive tabbed chapters with coordinate overlays, millimeter metrics, and hotspot inspection markers.
- **Field Testing Athletes**: Test runner reports and session telemetry across Berlin, Tokyo, and Zurich testing sectors.
- **Visual Lookbook**: Multi-frame studio and track photography carousel with technical aspect ratio tags.
- **Launch Reservation & Footer**: Drop notification signup form with email validation and error feedback.
- **Slide-Out Cart Drawer & Quick View Modal**: Interactive shopping bag with quantity controls, subtotal computation, and simulated checkout confirmation.

### 2. Palette & Typography
- Palette: #0B0B0A, #F1F0E9, #D3FF35, #375CFF, #777A7A, #1C1C1A, #262624.
- Fonts: Barlow Condensed (display), Plus Jakarta Sans (body), JetBrains Mono (technical specs).
`;

export const NEXUS_PROMPT = `# nexus — Marketing That Feels Human

Build a complete, responsive, interaction-rich creative agency landing page for **nexus** (\`/nexus\`), an independent marketing and brand studio dedicated to craft, feeling, and genuine human connection.

## Brand and central idea

Modern marketing shouts from generic templates and treats audiences as conversion metrics. **nexus** stands for the opposite: high-contrast organic visual worlds, tactile clay sculptures, hand-drawn botanical illustrations, and editorial serif typography that make brands unforgettable.

Mood: warm tactile paper, earth pigments, editorial depth, handcrafted botanical curiosity. A harmonious balance between grounded craft and crisp agency rigor.

## Visual system and typography

- **Palette:**
  - Ink Deep: \`#221B15\` (Primary typography and grounding accents)
  - Paper Light: \`#FBF8F1\` (Page foundation and crisp card backgrounds)
  - Paper Warm: \`#F5F1E8\` (Canvas and tonal contrast)
  - Terracotta: \`#C85A32\` (Signature primary action and flourish underlines)
  - Olive: \`#777B45\` (Botanical stems and natural contrast)
  - Sage: \`#4C7262\` (Deep foliage and secondary stamps)
  - Peach: \`#F6D6BA\` (Amoeba fields, soft glows, and organic backdrops)
  - Mustard: \`#E5A93C\` (Sun dots and tactile clay seals)
- **Typography:**
  - Display & Body: Newsreader serif (editorial warmth, humanist italic flourishes, confident headlines)
  - System sans-serif for high-contrast UI metadata and tags
- **Textures & Motifs:** Hand-inked botanical sprigs, organic wave paths, 12-point terracotta starburst seals, and unglazed clay sculptures.

## Narrative chapters & signature interactions

01. **Header & Navigation:** Minimal serif navigation with active links, responsive mobile sheet with accessible drawer controls, and direct CTA.
02. **Hero Stage:** Large editorial headline "Marketing that feels human" with animated hand-drawn terracotta flourish underline, tactile 3D clay cluster cutout, illustrated marketer holding a green sprout, animated ink botanical doodles, and circular spinning botanical seals ("Casual Badges" and "Clay-Made Culture").
03. **Philosophy / Manifesto:** "Good ideas grow on people." Unboxed claim-to-proof metrics (+148% Brand Recall Lift, 94% Multi-Year Partnerships, 100% Hand-Crafted Studio Work), plus interactive principle tabs ("GROW WITH CARE" vs "MADE WITH FEELING") updating living studio notes.
04. **Capabilities / Services:** Four core disciplines (Brand Strategy & Positioning, Campaign Creative & Storytelling, Social & Editorial Content, Experiences & Websites) featuring bespoke SVG motifs, tilt hover interactions, and expandable "Inspect craft notes" drawers.
05. **Process / Cultivation Cycle:** Four sequential chapters (Listen, Imagine, Make, Grow) paired with a scroll-driven and clickable growing SVG botanical vine path with milestone indicators and smooth scroll tracking.
06. **Selected Work & Case Study Dialog:** Filterable case study showcase (Solstice Apothecary, Loom & Meadow, Kith & Kin Roasters) across Brand World, Campaigns, and Experiences, complete with an accessible detailed modal reader.
07. **Client Love / Testimonials:** Carousel slider with rotating founder quotes, author roles, and tabular note counters.
08. **Start a Conversation / Seed Brief:** Interactive brief builder allowing clients to select focus areas, enter project details, run live validation, and generate ready-to-send mailto drafts with one-click clipboard copying.
09. **Organic Footer:** Studio wordmark, copyright notices, and direct navigation links.
`;

export const STARRIOT_PROMPT = `# STAR RIOT — Neon Disco & After-Dark Club

Build a complete, responsive, interaction-rich neon disco and after-dark dance club landing page for **STAR RIOT**.

## Brand and central idea

STAR RIOT is a high-voltage fictional nightlife experience where 70s/80s disco fever meets contemporary retro-pop futurism: **Tonight, we go supernova.**

Continuous nearly-black plum canvas with intense neon light sources (Electric Mint, Hot Pink, Acid Lime, Electric Purple), heavy uppercase condensed display typography, colossal five-point star portal illustrations, vector dancers, interactive DJ lineup and equalizer controls, a scroll-controlled 3-stage sound track progression, an under-floor lighting matrix switcher, a sticker photo-wall carousel, and a client-validated guestlist pass generator.

## Key Sections

1. **Header & Navigation:** Split neon star brand mark, navigation links, mobile drawer.
2. **Hero (The Ignition):** Headline "TONIGHT, WE GO SUPERNOVA.", interactive DJ lineup deck, equalizer visualizer with transport controls, tonight set slots, colossal neon starburst portal.
3. **Manifesto:** "ORDINARY NIGHTS? NOT HERE.", spinning cosmic vinyl, animated ticker marquee.
4. **Nights (Pick Your Frequency):** Frequency filter tabs (House, Classic Disco, Soul & Boogie), 3 poster cards with 3D tilt, accessible event details dialog modal.
5. **Sound Stage (The Sound Takes Over):** Scroll-controlled 3-stage progression (Warm Up -> Turn Up -> All Out) with expanding bass wave rings, erupting supernova, and dancer silhouettes.
6. **Space (Inside The Riot):** 4-zone architectural collage with interactive sprung floor lighting matrix switcher.
7. **Movement (Voices From The 3 AM Floor):** Sticker snap carousel with peel note flips and FAQ accordion.
8. **Guestlist Conversion:** Priority floor access form with instant validation, deterministic demo pass code generation (SR-XXXX-YYY), and live RSVP counter.
9. **Footer:** Brand sign-off, quick links, concept disclaimer, back-to-top control.`;

export const PERIGEE_PROMPT = `# Prompt: rebuild "PERIGEE"

Build a single-page, full-screen 3D relativistic scroll experience in React + TypeScript using WebGL / three.js, GSAP ScrollTrigger, and Lenis smooth scroll. It is the landing page for **PERIGEE**, a fictional deep-space gravitational observatory and relativistic telemetry array positioned in bound orbit around a Schwarzschild black hole. Tagline: *"At the edge of curved spacetime."*

## Stack

Next.js 16 App Router (own route group \`(perigee)\` with its own root layout), React 19, TypeScript, Tailwind v4. Three.js WebGL2 renderer (\`three\`), GSAP (\`gsap\`), Lenis (\`lenis\`), and Web Audio API for generative gravitational telemetry audio. Zero added dependencies.

## Structure

- **One fixed full-viewport <canvas>** behind a minimal, austere astrophysics instrument overlay.
- **An invisible tall scroll track (600vh)** drives one master GSAP timeline from scroll progress \`0 → 1\`. All scene state (camera orbital radius \`r\`, inclination \`pitch\`, azimuth \`yaw\`, bank \`roll\`, focal length \`fov\`, disk opacity, Doppler boost, and polar jet emission) is a deterministic function of scroll progress.
- **Minimal Instrument Overlay:**
  - Top-left: small \`"PERIGEE"\` wordmark and live Schwarzschild radial distance readout (\`r = 38.00 Rs | z = 0.014 | γ = 1.01×\`).
  - Bottom-left: chapter marker (\`01 — The Shadow\`) and chapter navigation buttons \`01\` to \`06\`.
  - Top-right: sound toggle (synthesized Web Audio API gravitational sub-bass drone + Geiger-like photon clicks, muted by default).
  - Keyboard: Arrow keys / Space / Shift+Space step cleanly between chapters.

## Six Chapters

1. **THE SHADOW (\`r = 38.0 → 24.0 Rs\`)**: Wide orbital establisher in deep space. The black hole sits slightly off-center with a rolled horizon (\`roll = -0.15\`), bending background starlight around the Einstein ring. Headline \`"PERIGEE"\` and \`"Light does not travel in straight lines."\`
2. **ACCRETION PLANE (\`r = 24.0 → 9.0 Rs\`)**: The camera levels roll and descends above the equatorial plane of the accretion disk (\`pitch → 0.03\`). Keplerian differential rotation shears past the lens. Copy: \`"Matter in terminal orbit. Superheated plasma shearing at forty percent the speed of light."\`
3. **DOPPLER LIMB (\`r = 9.0 → 4.8 Rs\`)**: The camera banks sharply (\`roll → -0.32\`) into the approaching left wing. Relativistic Doppler beaming shifts plasma to blue-white brilliance while the receding wing fades to infrared. Copy: \`"Relativistic beaming. What approaches blinds; what recedes fades into infrared."\`
4. **THE PHOTON SPHERE (\`r = 4.8 → 1.65 Rs\`, Signature Interactive Moment)**: Camera hovers at the razor-thin glowing Photon Ring (\`r = 1.5 Rs\`). The user can drag in space to launch test-photon geodesics into the gravity well—watching them spiral across the horizon, execute a 180° hairpin gravitational slingshot, or deflect into deep space. Copy: \`"The photon sphere. Where gravity traps light in a closed circular mirror."\`
5. **INNERMOST STABLE ORBIT (\`r = 1.65 → 1.18 Rs\`)**: Camera skims above the Event Horizon shadow (\`r = 1.0 Rs\`). Extreme gravitational time dilation. Four crisp architectural callout labels pin around the anatomy of the hole: \`"Event Horizon (1.0 Rs)"\`, \`"Photon Sphere (1.5 Rs)"\`, \`"ISCO Boundary (3.0 Rs)"\`, and \`"Secondary Lensed Image"\`.
6. **POLAR ESCAPE (\`r = 1.18 → 18.0 Rs\` North Polar Ascent)**: Camera arcs over the north pole looking down into the spinning vortex as a collimated Relativistic Polar Jet ignites upward. Displays a \`"Request Observation Window / Telemetry Feed"\` console with client-side validation and animated ephemeris lock.

## Hold-To-Inspect: Singularity Lensing Inspector

In Chapters 1, 3, and 5, holding on the black hole shadow for \`~350ms\` engages Singularity Inspection Mode:
- Vernier ring fills around pointer during hold.
- Horizontal drag orbits azimuth and scrubs Gravitational Lensing Mass (\`uLensingMass\` from 0.3 to 2.8).
- Vertical drag scrubs inclination and strips disk opacity (\`1.0 → 0.15\`) to inspect the naked Photon Ring.
- 3D-projected anatomical labels pin to key relativistic structures.
- Release springs smoothly back to trajectory.

## Palette & Typography

Palette: void \`#000000\`, starlight \`#F6F1EA\`, accretion amber \`#FFB36B\`, Doppler blue \`#E6F0FF\`, Doppler red \`#FF8A3D\`. Display & Body: **Inter Tight**, Editorial: **Cormorant Garamond**, Monospace: **JetBrains Mono**.

## Accessibility & Fallback

Server-rendered static telemetry sheet (\`StaticFallbackPage\`) visible before JavaScript runs. Under \`prefers-reduced-motion: reduce\`, disabled JavaScript, or WebGL initialization failure, the 3D engine never mounts.
`;

export const XIBALBA_PROMPT = `# Prompt: rebuild "XIBALBA" (Night of the Jade Cenote)

Build a single-page site for a nocturnal equinox ceremony and subterranean botanical reserve called **Xibalba**.

### 1. Structure
- One continuous illustrated vertical descent into a collapsed Yucatan limestone sinkhole (cenote) at midnight: five full-bleed 16:9 flat-vector scenes stacked vertically into a single tall cross-section, joined across every boundary by four 16:9 illustrated limestone-and-root seam bands.
- Shard-cut geometric shapes, grainy lithograph texture, glowing rim light, deep obsidian-teal (#040A0E), bioluminescent jade-cyan (#5FF2C8) waterfalls, and warm marigold-copal (#FFA33E) firelight.
- Additive mix-blend-mode: screen canvas waterfalls, molten amber copal streams, bioluminescent spores, morpho spirit physics with cursor repulsion, and cave bat flight cycles.
- Automatic black-key alpha transparency pre-processes seam bands and sprites.

### 2. Palette & Typography
- Palette: #040A0E, #071218, #EEFAF6, #FFA33E, #5FF2C8.
- Fonts: Oswald (display), Inter (body).

### 3. Interactive Mechanics & Access
- Pure math calculations for sprite crops, bat flight trajectories, and cursor repulsion in cenoteMath.ts.
- Additive HTML5 canvas render loops in cenoteEngine.ts.
- Accessible modal dialogs for Equinox Codex, Vertical Descent station map, and Passage Reservation form.
- Full semantic fallback for SSR and prefers-reduced-motion.`;

export const LOAM_PROMPT = `# Prompt: rebuild "LOAM"

Build a landing page for **LOAM**, a fictional biotechnology materials studio that grows custom compostable packaging from living mycelium networks and agricultural hemp hurd ("grown, not made"). It is an experience-grade, full-screen three.js macro world: **a mushroom is only the visible fruiting body of something far larger, so scrolling descends beneath the forest floor to reveal the living network that LOAM turns into protective materials.**

## Stack

Next.js 16 App Router (own route group \`(loam)\` with its own root layout), React 19, TypeScript, Tailwind v4. Three.js WebGL2 renderer (\`three\`), GSAP (\`gsap\`), Lenis (\`lenis\`), and Web Audio API for generative subterranean sound. Zero added dependencies.

## Story (six chapters, two rest points in Chapter 4)

1. **The fruit (hook):** One parasol mushroom (*Macrolepiota procera*) on dark, mossy forest floor in macro framing with drifting spore motes. "What you see is the smallest part." (Inspectable: mushroom).
2. **Under the cap (insight):** Camera tilts up beneath the gills; spores fall past the lens. "A mushroom is only the fruit. The organism lives underground."
3. **Breaking ground (transition):** Ant-farm soil cross-section descent through leaf litter, humus, topsoil with thick tree roots, into subsoil clay.
4. **The network (signature):**
   - **4a (close clump):** Close on a fist-sized mycelium clump binding soil and bark. (Inspectable: clump).
   - **4b (wide network):** Camera pulls back into a vast cavern; over 1,200 foxfire green-gold filaments ignite. Pointer proximity brightens threads; clicking sends traveling light pulses that illuminate neighboring mushrooms.
5. **The material (product):** Subterranean threads converge and resolve into LOAM's molded packaging tray. Studio lighting lifts; supporting product forms slide into view; 3-step lifecycle strip ("Grown in 7 days", "Protects in transit", "Composts back to soil"). (Inspectable: tray with broken corner).
6. **Return (conversion):** Camera ascends back through the soil to the surface; a ring of newly fruited mushrooms surrounds the first. Request a sample kit form with local validation and animated sprouting mushroom success.

## Interaction vocabulary

- **Hold-to-inspect:** ~350ms pointer hold fills a circular progress ring, then unlocks weighted quaternion rotation. Releasing springs smoothly home.
- **Keyboard inspect:** Focusable button in header/footer ("Inspect specimen"); Enter toggles, arrow keys rotate, Escape exits.
- **Time-of-day slider:** Header slider smoothly adjusts sunlight angle, color temperature (warm dusk amber #ff8a3d -> midday daylight #f4f8fb), and background CSS variables.
- **Generative sound:** Off by default; toggle starts Web Audio oscillators producing damp forest air tones and subterranean drone harmonics.
- **Chapter snapping:** Stopping scroll eases to the nearest chapter rest point (including 4a and 4b).

## Palette & type

loam \`#080604\`, spore \`#F0E8D8\`, cap \`#7A5C43\`, foxfire \`#C8E64C\` (the signature accent). Google Fonts: display **EB Garamond**, body **Host Grotesk**, monospace **Sono**.

## Accessibility & fallback

Server-rendered static specimen sheet (\`StaticFallbackPage\`) with all chapter copy in order, product facts, reference photo plates, and sample kit form. With \`prefers-reduced-motion: reduce\`, disabled JavaScript, or WebGL initialization failure, the 3D engine never mounts.
`;

export const LOWTIDE_PROMPT = "# Prompt: rebuild \"LOWTIDE\"\n\nBuild a landing page for **LOWTIDE**, a fictional titanium sleep ring whose app has no feed and no notifications (\"the anti-doom-scroll ring\"). It must not feel like a landing page: it is one full-screen three.js night on a moonlit tidal flat. Sleep is a tide that goes out and comes back about five times a night, so **scrolling is the clock (23:04 → 07:00)** and each low tide uncovers one part of the story.\n\n## Stack\n\nNext.js 16 App Router (own route group + root layout), React 19, TypeScript, Tailwind v4. `npm i three gsap lenis troika-three-text tone`. Use `THREE.WebGLRenderer` (three's `Water`, `GPUComputationRenderer` and troika are WebGL-only).\n\n## Story (one chapter per tide)\n\n1. **23:04, high tide (hook):** \"Let the tide go out.\" — quiet line \"A sleep ring for people who can't put the phone down.\"\n2. **00:40 (problem):** \"The scroll doesn't end. The night does.\" Bioluminescent plankton (GPU particles, ~37k) swarm into sourced figures: **1 in 3** US adults sleep under seven hours (CDC MMWR 2016), **7h** minimum (CDC), **95%** use a screen in the hour before bed (National Sleep Foundation 2011).\n3. **02:15 (how it works):** \"Three pools, read all night.\" Three rock pools: heart rate (rings at 60 bpm), skin temperature (water warms/cools over 8 s), breathing (a rim swells 12×/min).\n4. **03:50 (smart wake):** \"We wake you on the outgoing tide.\" A post-process ink melt bleeds the frame while arriving and resolves at rest.\n5. **05:25 (proof):** three testimonials beside footprint trails pressed in wet sand; after the low tide the water returns and washes each trail away.\n6. **06:40 (signature):** \"The moon, on your hand.\" The moon's reflection in the last pool ripples, bends into a ring outline, and a procedural titanium ring (lathe of a rounded-rectangle profile, `MeshPhysicalMaterial`, `RoomEnvironment`) rises out of the water. Specs and \"$279 · no subscription\" etched in the sand.\n7. **07:00 dawn (conversion):** \"Your night\": bedtime + wake time → a glowing tide line over the water (one dip per 90-min cycle, smart-wake marker), drag/arrow keys to walk it, \"Keep your night\" downloads a PNG; pre-order form (email, ring size 6–13, finish Moonstone / Tidewater / Driftwood) with a tide-wash success \"See you at low tide.\"\n\nProduct facts: grade 5 titanium, 7-day battery, smart-wake window 10–30 min, $279, no subscription.\n\n## Interaction vocabulary (no gates)\n\n- **Lantern cursor:** a screen-space warm pool of light; headlines appear only where it shines (faint ghost elsewhere).\n- **Stillness:** 1.2 s without pointer/scroll movement → calm rises over 2 s; quiet lines surface from below.\n- **Speed-reactive water:** smoothed |scroll velocity| → roughness: distortion, foam, torn text, scattered plankton, harsher sound.\n- **Settle:** 600 ms after input stops, ease to the nearest chapter; new input cancels it.\n- **Moon dial** (bottom right, `role=\"slider\"`): drag to scrub, notches jump to chapters, arrows/Page keys step; Space/arrows on the page step chapters unless a control has focus.\n- **Sound** (off by default): Tone.js — brown-noise surf through a low-pass that follows tide and roughness, grit, a slow swell, a sine pad that slows through the night, a chime when a low tide settles.\n\n## World\n\nShore 360 units long along x, camera walks it with progress; sand ramps up 0.04/unit toward the camera; water level −2.1 (low) → 0.7 (high) from `tideLevel(p)` (half-cosine between anchors). Wet sand stays dark after the water leaves and mirrors the moon in a glittering streak. Low moon (NASA CGI Moon Kit texture), gradient sky dome with hashed stars, three procedural headland ridgelines. Bloom + grain + vignette.\n\n## Palette & type\n\nnight `#0A0D16`, foam `#ECEFF0`, moonlight `#EBD9A6` (only accent), plankton `#8FD3FF`, dusk `#7A8494`, dawn `#F2B28C`. Display Imbue, body Onest, utility Xanh Mono (italic for quiet lines).\n\n## Accessibility & fallback\n\nRender every word server-side as a finished \"tide table\" page (one h1, an h2 per low tide, stats, pools, quotes, specs, a night calculator and the pre-order form). Reduced motion, no JS, no WebGL2 or context loss → that page, no canvas. In experience mode it is visually hidden (controls inside it `inert`) and an `aria-live` region announces each settled chapter.\n\n## Quality bar\n\nPure, tested modules for clock, tide, chapter weights, roughness/calm, night plan, validation, dial geometry and glyph sampling; Playwright for the dial, keyboard, reload restore, settle-cancel, finale download and pre-order, and the reduced-motion tide table. No performance or responsiveness budget.\n";

export const FIRSTDAY_PROMPT = "# Prompt: rebuild \"FIRSTDAY\"\n\nBuild a complete fictional learning-by-doing landing page with Next.js App Router, React, TypeScript, Tailwind v4 and Lenis. Install `next react react-dom lenis`. Route `/firstday` has its own root layout and imports only from its own route group. Reference learnwithzero.com for pale architectural scale, centered display typography and scroll storytelling. Create original branding, illustrations and copy.\n\nThe central idea: experience opens doors, so a miniature campus leads into your first project as you scroll. FIRSTDAY's voice is calm, inviting, specific and optimistic. Headline: “Big futures. Small first steps.” Tagline: “A little experience changes everything.” Create an SVG doorway/sun mark and lowercase firstday. lockup.\n\nPalette: paper #F5F6F2, graphite #242B29, sage #D3E6D5, moss #778F80, chalk #FFFFFF, stone #E9E9E3, periwinkle #CAD4F1, apricot #F1C7A8. Tints use color-mix. Text uses graphite. Use Manrope for display, DM Sans for body and IBM Plex Mono for labels, all self-hosted through next/font/google with distinct CSS variables.\n\nBuild: fixed responsive header; centered two-line hero with masked text, short supporting copy and sage pill CTA; original chalk-white isometric campus artwork with circular forum, studios, trees and map pins; fictional partner wordmarks; six filterable learning-path cards; native project dialog showing an actual sample brief; three-stage sticky workspace explaining try, collaborate, and portfolio; three fictional learner-story cards; four native FAQ disclosures; a local-only signup demo; oversized lowercase footer wordmark.\n\nUse an original architectural SVG rather than downloading the reference's model. Save the SVG and locally rasterize it, then process through the repo image pipeline into 800/1600 AVIF and WebP with a typed manifest. Hero image gets high fetch priority; all images have intrinsic sizes. Project illustrations are inline SVG blocks, rings, bars, nodes, a target and an open book.\n\nMotion personality: tactile and optimistic. Verbs gather and arrive. Signature moment: the campus gently dollies closer, then a first-project brief becomes a sticky workspace and changes through three stages as the visitor scrolls. Use real measured section offsets and one rAF coordinator. Never set React state per scroll frame. A stage button allows direct access; manual selection survives until a scroll stage boundary. Native scrolling on touch. Load Lenis only for fine pointers and no reduced-motion preference. Header compresses with a page-progress line. Reveal vocabulary: headline mask, scale-rise card cascade, clip wipe and drawn rule. Cards lift, artwork scales, CTA fill wipes, arrows move, presses scale to .97, and forms transition through loading and a named local success receipt. Ambient note drift pauses offscreen, in hidden tabs and through an explicit pause button. Easing out cubic-bezier(.22,1,.36,1), expo cubic-bezier(.16,1,.3,1), in-out cubic-bezier(.65,0,.35,1), spring linear(0,.5 15%,1.03 50%,1). Durations 90/180/420/850/1200ms; stagger 70ms.\n\nAt 390px, use a compact native-details nav, two-column role cards, a horizontally scrollable learner-story row, a single-column form and a normal-flow three-stage workspace. Reduced motion shows all scenes with no animation, no Lenis and no hidden reveals. No-JavaScript renders the full story and all role cards. Native links still reach the signup. Use one h1, semantic landmarks, visible focus rings, named controls, escaped user strings and allowlisted project IDs. Signup validates name/email, never sends a request and explicitly explains that no enrollment or email was created. All brands, learner quotes and network names are fictional.\n\nKeep source divided into brand, campus, projects, journey, motion, forms and sections. Add DESIGN.md, favicon, social image, media direction, gallery metadata and preview, unit tests for progress/filtering/validation, and Playwright tests for filters, dialog, scroll stages, signup, mobile, reduced motion and no JavaScript. Verify palette isolation, types, unit tests and browser behavior. Never deploy or commit automatically.\n";

export const ORRERY_PROMPT = "# Prompt: rebuild \"Orrery\" (presentation-style landing page)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional AI company called **Orrery**. It's \"the orchestration layer for teams of AI agents\": it coordinates specialised agents the way a clockwork orrery moves its planets.\n\nThe page must work as a **10-slide keynote**, and look editorial and hand-crafted, never like a component kit or a generic AI site.\n\n**Reference images** (look and feel only; generate your own): https://www.openlanding.page/templates/orrery/title-orbits-1600.webp, …/problem-single-1600.webp, …/usecase-1-1600.webp, …/security-texture-1600.webp. The live template is at https://www.openlanding.page/orrery.\n\n## Brand\n\n- **Palette, four colours only:**\n  - ink `#0E0F13`\n  - bone `#F2EFE8` (the page background)\n  - ultramarine `#2F3BFF` (the single accent)\n  - amber `#FFB000` (rare secondary)\n\n  Make tints with `color-mix()` of these. Never introduce other hues, gradients, glows, purple, robots, brains or circuit imagery.\n- **Type (via `next/font/google`):**\n  - **Instrument Serif** 400 for display and headings. Every headline ends in an *italic turn*, for example \"Many agents, *one clockwork.*\"\n  - **Inter Tight** for body text, 17px / 1.55.\n  - **Geist Mono** 12px uppercase with 0.08em tracking for labels, the counter, buttons and eyebrows.\n- **Logo:** the word \"Orrery.\" in Instrument Serif with the full stop in ultramarine.\n- **Icon:** a dot inside two concentric orbit rings, with one ultramarine satellite at the top right, on a bone rounded square.\n- **Layout:**\n  - Gutter `clamp(20px, 5vw, 80px)`, 12-column grid with 24px gaps.\n  - Each slide opens with a mono eyebrow: a 28px rule, then \"03 — The orrery\".\n  - Buttons are 44px pills: outline, or solid ultramarine.\n\n## Keynote mechanics (desktop ≥ 900px without reduced motion)\n\n- The page doesn't scroll. All slides are absolutely stacked at full viewport size.\n- Each slide gets `data-state` = `past` / `active` / `future`:\n  - **future:** `clip-path: inset(100% 0 0 0)`, on top.\n  - **active:** `inset(0)`.\n  - **past:** `inset(0)` plus `translateY(-7vh)`, underneath.\n  - Transition clip-path and transform over 700ms `cubic-bezier(0.77, 0, 0.175, 1)`, so the next slide wipes up over the previous one.\n- **Input:**\n  - Wheel and touch go through GSAP `Observer` with `wheelSpeed: -1`, `onUp` → next, `onDown` → previous, and a 650ms lock per step.\n  - Keys: ↓ → PageDown Space go forward, ↑ ← PageUp go back, Home/End jump to the ends. **Ignore keys whose target is an input, textarea, select or contenteditable.**\n- **Chrome:**\n  - A fixed slide counter \"03 / 10\" at bottom left (mono pill).\n  - A chapter rail at right: one button per slide, shown as a short rule. The active one has a long rule, and labels reveal on hover.\n  - A fixed top bar with the logo and a \"Book a demo\" button that links to `#cta`.\n  - The bar, counter and rail switch colours with the active slide's tone.\n- **Deep links:** each slide has an id. The hash updates on change and is read on load. Disable transitions until after that first jump.\n- **Mode detection:** start in an \"unknown\" mode, then use `matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)')`. Only attach keynote listeners or flow-mode observers once the mode is known.\n- **Content build:** inside the active slide, children fade and rise 18px, staggered `index × 80ms + 280ms`.\n\n**On phones and with reduced motion:** render the slides as normal stacked full-height sections with ordinary scrolling. The counter follows an IntersectionObserver. Nothing waits on an animation to become visible.\n\n## The 10 slides (bone background unless marked ink)\n\n1. **Title:**\n   - Mono kicker \"The orchestration layer for AI agents\" in ultramarine.\n   - Display h1 \"Many agents, / *one clockwork.*\"\n   - One-sentence lead, buttons \"Book a demo\" (solid) and \"How it works →\".\n   - A brass-orrery photo on the right 5 columns.\n   - Hint text \"Scroll, or press →\".\n2. **Problem:** a portrait photo of a lone brass sphere at left, then the h2 \"One agent *isn't* a team.\" and three numbered failures: \"It loses the thread.\" / \"It does everything at one depth.\" / \"Nobody checks its work.\"\n3. **The orrery (ink):**\n   - h2 \"Specialists on their own orbits, *kept in time.*\" with a 5-row legend: The conductor, Researchers, Builders, Shared memory, The hand-off (in amber).\n   - An SVG diagram in a 600×600 viewBox that builds every 450ms while active:\n     - core\n     - inner orbit with 2 bone agents\n     - outer dashed orbit with 3 agents, one large and ultramarine\n     - thin links from the core to every agent\n     - an amber dot travelling core → inner agent → ultramarine agent (`animateMotion`)\n   - Each legend row lights up as its step appears. Under reduced motion it's fully built.\n4. **How it works:** h2 \"Three steps from brief *to finished work.*\" Then three columns, each with a big ultramarine serif numeral, an h3 and a line of text: Describe the work / Orrery assembles the team / Review, approve, ship.\n5. **Use cases:** h2 \"Where teams put *it to work.*\" Three cards (a 4:3 image, an h3, text): Customer operations / Research and analysis / Software engineering.\n6. **Results:** h2 \"Measured in work *that ships.*\" Three huge serif figures with ultramarine units that count up when the slide is active: 4.2×, 63%, 99.6%. Short labels and a mono footnote.\n7. **Customers:** a large italic serif pull quote over a faint ink-wash circle texture, plus two smaller quotes with names and roles.\n8. **Pricing:** h2 \"Priced by the team, *not the token.*\" Three tiers: Starter $49, Team $390 (ink-filled, amber \"Most teams\" badge) and Enterprise Custom. Each has check-mark features.\n9. **Security (ink):** h2 \"Built for teams that *answer to auditors.*\" A 2×3 grid of claims (SOC 2 Type II, data residency, every hand-off logged, approval gates, no training on your work, SSO and SCIM) and a guilloché-texture image column.\n10. **Book a demo:**\n    - Display \"Put your agents *in orbit.*\" and a lead paragraph.\n    - A form card with Name, Work email and Company. Validate client-side with these errors: \"Add your name\" / \"Enter a work email\" / \"Add your company\".\n    - On success, show \"Thanks — we'll be in touch within one working day.\" **Never send a network request.**\n    - Footer row with the mark, \"© 2026 Orrery Labs\" and links.\n\n## Images\n\nGenerate 8 editorial still-life images. The style: warm bone paper, near-black ink, small ultramarine and amber accents, brass, glass and paper, soft daylight, lots of negative space. No people, screens, robots or text.\n\nKeys: `title-orbits` (16:9), `problem-single` (4:5), `usecase-1..3` (4:3), `quote-texture` (1:1), `security-texture` (16:9), `og-base` (16:9).\n\nUntil an image exists, render a hatched placeholder box labelled with its key, so the layout never breaks.\n\n## Quality bar\n\n- Motion: only `transform`, `opacity` and `clip-path` animate. UI transitions stay under 300ms with `cubic-bezier(0.23, 1, 0.32, 1)`. Hover effects only apply on `(hover: hover) and (pointer: fine)`. Buttons press to `scale(0.97)`.\n- Accessibility: slides have `aria-roledescription=\"slide\"` and labels. Inactive slides are `inert` in keynote mode. The counter is `aria-live`. Focus outlines are ultramarine.\n- No horizontal overflow at 375px. No layout shift from the deck on first paint.\n";

export const KEYTU_PROMPT = "# Prompt: rebuild \"KEYTU\" (showcase landing page)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional technical mountaineering apparel brand called **KEYTU** (tagline \"Alpine equipment · Tested on K2\").\n\nThe page is a **showcase told as an ascent of K2**. A pinned mountain silhouette and an altitude meter climb with the visitor from base camp to the summit, and each camp is a product chapter. It must feel serious, precise and hand-crafted, never like a template store.\n\n**Reference** (look and feel only; generate your own images): the live template at https://www.openlanding.page/keytu, and images such as https://www.openlanding.page/templates/keytu/hero-k2-1600.webp.\n\n## Brand rules\n\n- **Black, dark blue and white only:**\n  - black `#0B0C0E`\n  - dark blue `#0F1E33`\n  - white `#F5F6F7`\n  - plus navy tints for lines and muted text: `#16294A` `#2A3D5E` `#56657F` `#A5AEBD` `#DDE1E7`\n\n  **No accent colour.** Emphasis comes only from inversion (white on navy, or black on white). Square corners, 1px hairlines, no glassy blur.\n- **All photos are tritone-mapped:** per pixel, Rec.709 luma goes to black → `#0F1E33` → white. Do this at build or processing time, not with CSS filters.\n- **Type (via `next/font/google`):**\n  - **Barlow Condensed** 800 uppercase for display and chapter titles (each title ends in a full stop), 600 for product names.\n  - **Barlow** for body text.\n  - **IBM Plex Mono** 12px uppercase with 0.1em tracking for labels, specs and altitudes.\n- **Logo:** three stacked stone ellipses plus \"KEYTU\". **Icon:** white stones on a `#0F1E33` rounded square.\n\n## Structure\n\n1. **Top bar** (fixed, 68px, solid black): logo, section links, outline \"Expedition list\" button.\n2. **Hero** (100svh): K2 photo under a black gradient. Bottom-left: mono kicker, display h1 \"Built above the treeline.\", lead paragraph, buttons \"Begin the ascent\" (solid white) and \"Expedition lookbook\" (outline).\n3. **The ascent:**\n   - **Desktop:** two columns. The left is a `position: sticky` stage (100svh under the bar). The right holds 7 chapters, each at least 100svh.\n   - **Phones:** the stage is a sticky 36svh strip under the bar, with chapters below.\n4. **Footer.**\n\n## The stage\n\n- An SVG of **K2 from Concordia** in a 1000×1000 viewBox with `xMidYMax meet`. Ridges and glacier run past the viewBox with `overflow: visible`. It shows the classic pyramid: a shadowed SW face `#16294A`, a lit E face `#2A3D5E`, a white summit cap and a pale snow shoulder, above a black glacier with faint moraine lines.\n- **The Abruzzi Spur route:** a curve from base camp (lower right) up the SE ridge to the summit. Draw it dashed in `#A5AEBD`, with the climbed part solid white via `stroke-dashoffset`. A white climber dot sits at `getPointAtLength(progress × length)` with a soft pulsing halo. Camp markers fill white when reached.\n- **Desktop altitude meter:** a vertical track whose white fill scales with `(altitude − 5000) / 3611`. Camp labels are positioned by real altitude, and the active one is white.\n- **A big readout** \"7,350 M\" with the camp name, plus coordinates `35.8825° N · 76.5133° E · Karakoram`.\n\n**Progress logic (important):**\n- Camps: Base Camp 5,000 · Camp 1 6,050 · Camp 2 6,700 · Camp 3 7,350 · Camp 4 7,900 · Bottleneck 8,200 · Summit 8,611.\n- Camp *i* is reached exactly when chapter *i*'s top reaches the arrival line. The line sits just under the top bar, plus the sticky strip on phones.\n- `progress = (i + fraction to the next chapter) / 6`. Altitude interpolates linearly between camps.\n- Set `scroll-padding-top` to the same line, so `#c3` lands on exactly \"7,350 M\".\n- Recompute on mount (covers reload mid-page), on scroll and on resize, and refresh after fonts load.\n- Use GSAP ScrollTrigger for updates, and Lenis smooth scroll synced to it. Turn Lenis off under reduced motion.\n\n## Chapters (id → content)\n\n- `base` **5,000 m:** \"The FW26 collection.\" Intro, a base-camp night photo, and a 6-product grid (cards with 1px gap lines, 4:5 image, category, name, weight · colours).\n- `c1` **6,050 m:** \"Start with what touches skin.\" Merino 200 Half-Zip feature panel with a spec list.\n- `c2` **6,700 m:** \"Three layers. One job each.\" A diagram of three bars (01 Base · 02 Mid · 03 Shell) that translate apart as the chapter scrolls. The active bar inverts to white. Plus the Grid Fleece Hoody.\n- `c3` **7,350 m:** \"The outer wall.\" Summit Shell 3L:\n  - **Colourway swap** (black, navy, white) using native radio swatches inside a `role=\"radiogroup\"`, so arrow keys work. The image crossfades in 200ms with a 2px blur during the overlap.\n  - A **gear-label spec sheet**: a white card with a dashed inner stitch outline, code `FW26-SH-01`, and mono rows Weight 412 g / Waterproof 28,000 mm / Breathability 25,000 g/m² / Fabric 3-layer, 40D face.\n  - A **fabric zoom**: a 180px 2.5× loupe for mouse users, tap-to-zoom on touch.\n- `c4` **7,900 m:** \"Nights on the Shoulder.\" 8000 Down Suit (850 FP, −40 °C, 1,980 g) with a spec sheet and fabric zoom.\n- `bottleneck` **8,200 m:** \"Through the Bottleneck.\" Summit Mitt and Alpine Gaiter spec sheets side by side.\n- `summit` **8,611 m:** \"8,611 metres. Nothing above but sky.\"\n  - A **horizontal lookbook**: scroll-snap, mouse drag, prev/next buttons, 3:2 frames. 44px hotspot buttons labelled \"Show {product}\" open a small white card with the name, weight and colours.\n  - An **expedition-list signup**: email plus \"Join the expedition list\". Error \"Enter a valid email\". On success, \"You're on the list.\" **Never send a network request.**\n\n## Images (generate, then tritone)\n\nCool, high-contrast expedition photography in the Karakoram: night and blue hour, clean silhouettes, no logos or text. Keys:\n\n- `hero-k2`, `basecamp`\n- `product-shell-black|navy|white`\n- `product-down`, `product-base`, `product-mid`, `product-hands`\n- `fabric-shell`, `fabric-down`\n- `lookbook-1..4`\n\nUntil an image exists, render a hatched navy placeholder labelled with its key.\n\n## Quality bar\n\n- Only transform, opacity and SVG attributes animate. UI transitions stay under 300ms with `cubic-bezier(0.23, 1, 0.32, 1)`. Hover only on fine pointers. Presses scale to 0.97.\n- With `prefers-reduced-motion`: no smooth scroll, no halo or beacon pulses, the layer diagram fully spread, instant swaps.\n- No horizontal page overflow at 375px (the lookbook scrolls inside its own track). Keyboard focus is a 2px white outline.\n";

export const CAIRN_PROMPT = KEYTU_PROMPT;

export const KOJI_PROMPT = "# Prompt: rebuild \"KŌJI 麹\" (3D-focused landing page)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Three.js (`three/webgpu` + TSL)** for a fictional Japanese restaurant called **KŌJI 麹**. It's a fermentation kitchen with twelve seats at one concrete counter, on the 14th floor of an imagined 1972 Metabolist concrete tower in Ginza. Eleven courses, open 18:00–23:00.\n\n**Everything is flat 1960s–90s Japanese brutalism. Only the food is 3D.** It must feel monumental and hand-made, never like a restaurant template.\n\n**Reference** (look and feel only; generate your own images): the live template at https://www.openlanding.page/koji.\n\n## Brand rules\n\n- **Five colours only:**\n  - sumi `#1A1918`\n  - shadow `#4A4743`\n  - béton `#8E8A83`\n  - washi `#EDEAE4`\n  - shu `#C8331F` (the single accent: seal red)\n\n  Square corners, 3px rules, no gradients and no soft shadows. The one shadow is a hard `10px 10px 0` offset on the reservation card.\n- **Board-marked concrete** in CSS: `repeating-linear-gradient` horizontal formwork lines every 60px plus faint vertical grain, over béton or shadow.\n- **Type (via `next/font/google`):**\n  - **Dela Gothic One** for the wordmark, titles and kanji.\n  - **Zen Kaku Gothic New** for body text.\n  - **DM Mono** uppercase with 0.12em tracking for signage, labels and the menu.\n- **Wordmark:** \"KŌJI\" with the Ō in shu.\n- **Icon and mark:** a **hanko seal**, a shu rounded square with an inner washi border and the kanji 麹 in washi.\n\n## Page\n\n1. **Sticky 72px top bar** (sumi): the hanko plus \"KŌJI 麹\", and on the right a **noren curtain** nav. That's five hanging shadow-grey panels split by slits, each with kanji (厨房 献立 塔 板前 予約), an English label from 900px up, and a 4px shu hem. On hover a panel turns shu and drops 4px.\n2. **Hero** (sumi):\n   - A mono kicker, the giant wordmark (h1), a one-sentence lead and a shu \"Reserve a seat\" button.\n   - The **3D dish** in a square.\n   - A **vertical 麹** column (washi at ~14%) on desktop.\n   - A full-width **shu signage strip** below: `OPEN 18:00–23:00 · 11 COURSES · 12 SEATS · B1–14F · TOWER 1972 · GINZA`.\n3. **Kitchen** (béton slab): \"Fermentation is the kitchen.\" Three pillars, each with giant kanji: 麹 Kōji, 味噌 Miso, 塩 Shio. Two photos.\n4. **Omakase** (sumi): \"Eleven courses. One counter.\" The **food flight** (below), then a menu card with the hanko, \"Autumn menu · ¥38,000\", and 11 courses in 5 groups in mono:\n   - Sakizuke 先付: 01–02\n   - Mukōzuke 向付: 03–04\n   - Yakimono 焼物: 05–06\n   - Nimono 煮物: 07–09\n   - Shokuji 食事: 10–11\n5. **Building** (washi): a tower photo, \"A tower built to be rebuilt.\", the Metabolist idea (a core with plug-in capsules), a facts list.\n6. **Chef** (sumi): \"Ren Ishikawa.\", a pull quote with a 6px shu left rule, photo.\n7. **Reserve** (béton): \"Twelve seats. Two seatings.\" A washi form card with these fields:\n   - date (not in the past)\n   - seating `18:00 / 18:30 / 20:45 / 21:15`\n   - guests 1–4, error \"Parties of 1–4 only\"\n   - name\n   - email\n\n   On success, show \"Your seats are held. A confirmation will follow by email.\" **Never send a network request.**\n8. **Footer** (sumi, shu top rule): the hanko plus wordmark, address, hours, contact.\n\n## 3D dish (hero): procedural, no model files\n\n- `WebGPURenderer` (with `forceWebGL` when `navigator.gpu.requestAdapter()` fails), an alpha canvas, ACES tone mapping at exposure 0.9, soft shadows.\n- **Rice:** an ellipsoid bed with noise lumps, plus ~680 **instanced capsule grains** laid tangent to its surface.\n- **Fish:** a segmented box slab draped over the rice (`y += 0.34 − 0.4u⁴ − 0.1u²` along its length). Its `MeshPhysicalNodeMaterial` in TSL has:\n  - deep red-orange flesh broken by noise;\n  - creamy diagonal **fat marbling** from `sin(x·7.5 + z·5 + noise)`;\n  - an **amber miso glaze** with a **clearcoat**;\n  - caramelised ends.\n- **Plate:** a dark speckled stoneware board.\n- **Light:** a low warm key from the left, a cool rim, a dim hemisphere, and a faint RoomEnvironment for gloss.\n- **Behaviour:**\n  - turns slowly (0.15 rad/s);\n  - **drag to rotate**, with inertia;\n  - pauses off-screen;\n  - lazy-loads near the viewport;\n  - a static poster image shows first, then the canvas fades in.\n- **Fallbacks:** under reduced motion, with no GPU, or after device loss, keep the poster.\n\n## 3D food flight (omakase): scroll-scrubbed video\n\n- Use the [scroll-world](https://github.com/oso95/scroll-world) technique. 9 pre-rendered clips: 5 \"dives\" that push in on each dish on a concrete plinth, and 4 \"connectors\" that pull back and glide to the next plinth. Scroll drives `currentTime`.\n- **Make the clips seamless:** each connector's first frame is the previous dive's actual last frame, and its last frame is the next dive's actual first frame. Use a first-and-last-frame video model (e.g. Veo in Google Flow), extract frames with ffmpeg, and accept a join at PSNR ≥ 30 dB.\n- **Mount the engine mid-page:** put it inside a `position: sticky; top: 72px; height: calc(100vh − 72px); transform: translateZ(0)` box within a track of `(5×1.3 + 4×0.9 + 1) × 100vh`. Feed it a `scrollY` measured from the track's top.\n- **Remove any global** `html, body { overflow-x: hidden }`. It breaks `position: sticky`.\n- **Copy layer:** per course group, show \"先付 · Courses 01, 02\", the course names and the details.\n- **Seams:** a join that can't be made seamless becomes a cut covered by a **concrete slab wipe**, a board-marked panel sweeping across in 450ms.\n- **Until clips exist, or under reduced motion:** show the 5 dish stills as a static sequence with the same copy.\n\n## Images (generate)\n\nThe look is 1970s Fujicolor film: grain, slightly faded, raking light, board-marked concrete, heavy stoneware. No modern food styling, no text. Keys:\n\n- `hero-dish-poster`\n- `flight-sakizuke`, `flight-mukozuke`, `flight-yakimono`, `flight-nimono`, `flight-shokuji`. These are 16:9 with **identical framing**: the dish centred on a concrete plinth against a flat concrete-grey wall.\n- `building-exterior`, `counter`, `chef`, `fermentation`, `stoneware`\n\nUntil an image exists, render a labelled board-marked concrete placeholder.\n\n## Quality bar\n\n- Only the food moves. UI motion is limited to colour and press feedback (`scale(0.97)`) at ≤ 260ms with `cubic-bezier(0.23, 1, 0.32, 1)`.\n- Hover only on fine pointers. Focus rings are 3px shu.\n- No horizontal overflow at 375px. The noren still fits on phones (kanji only).\n";

export const TRACE_PROMPT = `# Prompt: rebuild "TRACE" (spatial-intelligence dark observatory with scroll-reactive Three.js orb)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** landing page for **TRACE** (\`"TRACE — Spatial intelligence for the moving city"\`) at \`/trace\` inside \`src/app/(trace)/\`, powered by a fixed procedural \`three\` WebGL signal orb, multi-depth scroll parallax (\`--trace-parallax\`), and \`IntersectionObserver\` reveals. Keep all styling and logic self-contained inside \`src/app/(trace)/\` with zero external 3D models, bitmap textures, or third-party animation packages.

**Central visual concept:** A dark spatial-intelligence observatory for teams reading what a city is becoming. Behind crisp \`#E7ECE7\` and \`#081115\` editorial spreads, a fixed procedural Three.js wireframe signal orb (\`IcosahedronGeometry\` shells, three concentric torus rings, three orbiting satellites, and a 320-point spherical particle field) rotates with eased scroll progress and subtle pointer parallax, accented solely by acid signal \`#C9F458\` and muted steel \`#849694\`.

## Brand & Tokens

- **Positioning & Metadata (\`src/app/(trace)/layout.tsx\`):** \`title: "TRACE — Spatial intelligence for the moving city"\`, \`description: "TRACE turns city-scale signals into a readable future, with spatial intelligence for teams shaping what comes next."\`, \`icons: { icon: "/templates/trace/icon.svg" }\`.
- **Palette (\`src/app/(trace)/trace/trace.css\` \`@theme\` & Three.js literals):**
  - \`--color-trace-ink: #081115\` (primary observatory ground, \`trace-section-paper\` text, \`trace-section-cta\` primary button & text).
  - \`--color-trace-paper: #E7ECE7\` (primary light ink, \`Shape\` chapter paper ground, inner orb shell, outer rings, particle points, hover solid CTA state).
  - \`--color-trace-accent: #C9F458\` (acid signal accent: \`<em>\` spans, outer orb wireframe, middle torus ring, satellites, primary hero CTA fill, \`Contact\` chapter background, \`:focus-visible\` 2px outline, \`::selection\`, orbital \`<TraceMark />\`).
  - \`--color-trace-muted: #849694\` (secondary steel for \`Shape\` chapter \`<em>\`, numbered method indices, and method arrows).
- **Typography (\`layout.tsx\` & \`trace.css\`):**
  - \`Space_Grotesk\` (\`weight: ["400", "500", "600", "700"]\`, \`subsets: ["latin"]\`, \`variable: "--font-trace-sans"\`, mapped to \`--font-trace-display\`) for display headings and body copy (\`font-weight: 500\`, \`letter-spacing: -0.075em\`, \`line-height: 0.92\`).
  - \`DM_Mono\` (\`weight: ["400", "500"]\`, \`subsets: ["latin"]\`, \`variable: "--font-trace-mono-source"\`, mapped to \`--font-trace-mono\`) for kickers, coordinates, HUD, chapter rail, readouts, and footer.
- **Layout Tokens (\`:root\`):** \`--trace-gutter: clamp(20px, 5vw, 84px)\`, \`--trace-topbar: 76px\` (\`66px\` at \`<=900px\`), \`.trace-wrap\` width \`min(1400px, calc(100% - (var(--trace-gutter) * 2)))\`.

## Layout & Architecture

- **Fixed Scene & Chrome (\`TraceExperience.tsx\`):**
  - \`.trace-scene-shell\` (\`position: fixed\`, \`inset: 0\`, \`z-index: 0\`, \`pointer-events: none\`) contains \`<canvas ref={canvasRef} className="trace-scene" />\`, a radial vignette \`::after\` centered at \`70% 45%\`, and \`.trace-scene-hud\` (\`LIVE FIELD\` | \`03.17.26 / 35°41′N\`).
  - \`.trace-topbar\` (\`z-index: 20\`, blurred \`#081115\` glass bar) renders \`<TraceMark />\` + \`TRACE.\` (\`#top\`), 3 numbered nav links (\`01 Signal\`, \`02 Shape\`, \`03 System\`), and \`"Start a read ↗"\` (\`#contact\`).
  - \`.trace-chapter-rail\` (\`position: fixed; right: 28px; top: 50%\`) links \`01 Signal\` through \`04 Contact\`, expanding its hairline indicator from \`16px\` to \`27px\` in \`#C9F458\` on hover and revealing chapter names (\`<b>\`) at \`>=1050px\`.
- **Responsive Breakpoints (\`trace.css\`):**
  - \`<=900px\`: \`--trace-topbar: 66px\`, hides \`.trace-nav\`, sets \`.trace-scene { opacity: .7 }\`, stacks \`.trace-scene-hud\`, collapses \`.trace-hero-grid\`, \`.trace-split\`, \`.trace-shape-layout\`, and \`.trace-system-layout\` to \`1fr\`, and unsticks \`.trace-shape-heading\`.
  - \`<=540px\`: hides \`.trace-hero-type\` and \`.trace-method-arrow\`, switches \`.trace-readout\` to 1 column with bottom rules, narrows \`.trace-method\` to \`34px 1fr\`, and stacks \`.trace-footer\`.

## Sections

1. **Hero (\`section.trace-hero\`, \`<main id="top">\`)** — \`min-height: 138svh\` grid (\`minmax(0, 1.1fr) minmax(230px, .9fr)\`): \`"Spatial intelligence / Issue 01"\` kicker (\`data-trace-depth="-0.02"\`), \`.trace-hero-copy\` (\`data-trace-depth="-0.06"\`) with \`"/ 00 — orientation"\`, \`<h1>\` \`"Read what the city is becoming."\` (\`becoming.\` in \`#C9F458\`), lead copy, \`"Enter the field ↓"\` solid \`#C9F458\` CTA to \`#signal\`, right \`.trace-hero-note\` (\`"Scroll to change the lens"\`, \`data-trace-depth="-0.12"\`), bottom-left coordinates \`"35°41′22″N / 139°41′30″E"\` (\`data-trace-depth="-0.15"\`), and vertical right stamp \`"SIGNAL / SHAPE / SYSTEM"\` (\`data-trace-depth="-0.03"\`).
2. **Signal (\`section#signal.trace-section-dark\`)** — \`01 — Signal\` dark band (\`rgba(8,17,21,.9)\`): left \`"The invisible becomes legible."\` (\`legible.\` in \`#C9F458\`) paired with right \`.trace-section-body\` showing \`4.8m\` \`.trace-large-number\`, body copy on movement/heat/dwell/drift, and a 3-column \`.trace-readout\` (\`OBSERVED 12,406\`, \`RESOLVED 08.3%\`, \`LATENCY 00:42\`), anchored by an oversized slash \`.trace-band\` (\`data-trace-depth="-0.08"\`).
3. **Shape (\`section#shape.trace-section-paper\`)** — \`02 — Shape\` high-contrast \`#E7ECE7\` paper chapter pairing sticky left \`.trace-shape-heading\` (\`"A map is a choice about attention."\`, \`attention.\` in \`#849694\`) with a ruled \`.trace-method-list\` of three rows (\`01 Find the pulse\`, \`02 Model the friction\`, \`03 Make the next move\`) and rotated background \`.trace-contour\` labels (\`CONTOUR / 240\`, \`180\`, \`120\` at \`data-trace-depth="-0.18"\`).
4. **System (\`section#system.trace-section-system\`)** — \`03 — System\` dark band (\`min-height: 122svh\`) pairing \`"The future is a field."\` + \`"See the field guide ↗"\` outline button (\`#contact\`) with \`.trace-system-stats\` (\`01 Observe / Signals, joined\`, \`02 Simulate / Moves, before they land\`, \`03 Align / People, in sequence\`) and vertical \`"TRACE / FIELD 01"\` \`.trace-system-stamp\` (\`data-trace-depth="-0.22"\`).
5. **Contact & Footer (\`section#contact.trace-section-cta\`)** — \`04 — Contact\` full-signal \`#C9F458\` closing chapter (\`min-height: 86svh\`, \`#081115\` ink): \`"Make the next move visible."\` (underlined \`visible.\`), \`"Bring us the messy version. We’ll bring a clearer field of view."\`, solid ink \`"hello@trace.field ↗"\` mailto button, and \`.trace-footer\` (\`© 2026 TRACE FIELDWORKS\`, \`Tokyo / Rotterdam / Everywhere\`, \`"Back to top ↑"\`).

## Interactive Mechanics & Logic

- **Procedural Three.js Signal Orb (\`TraceExperience.tsx\`):**
  - \`THREE.PerspectiveCamera(32, 1, 0.1, 100)\` at \`(0, 0.15, 6.6)\`; \`WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" })\` with DPR \`Math.min(window.devicePixelRatio, 2)\`, \`SRGBColorSpace\`, and \`ACESFilmicToneMapping\` (\`toneMappingExposure = 1.15\`).
  - \`world\` group (\`rotation.set(0.2, -0.35, 0.08)\`) holds: \`orb\` (\`IcosahedronGeometry(1.55, 3)\` in \`#C9F458\` wireframe \`opacity: 0.52\` + \`IcosahedronGeometry(1.28, 2)\` in \`#E7ECE7\` wireframe \`opacity: 0.16\`); 3 \`TorusGeometry\` rings (\`radius\` \`1.92\`, \`2.24\`, \`2.56\`, tube \`0.018\` / \`0.012\` / \`0.018\`, radial \`8\`, tubular \`160\`, middle ring in \`#C9F458\` \`opacity: 0.58\` and outer/inner in \`#E7ECE7\` \`opacity: 0.18\`); \`satelliteGroup\` with 3 \`IcosahedronGeometry(scale, 1)\` nodes (\`0.105\`, \`0.07\`, \`0.055\`) in \`#C9F458\`; and 320 spherical \`Points\` (\`radius\` \`3.05..4.7\`, \`#E7ECE7\`, \`size: 0.018\`, \`opacity: 0.48\`, \`sizeAttenuation: true\`).
- **Scroll, Pointer & Parallax Loop:** \`requestAnimationFrame\` damps \`scrollPosition\` (\`0.08\` factor, \`1\` under reduced motion) and \`pointerPosition\` (\`0.055\` factor from \`pointermove\`), driving \`world.rotation.y\` (\`-0.35 + pointerPosition.x * 0.12 + progress * 1.9\`), \`world.rotation.x\` (\`0.2 + pointerPosition.y * 0.08 + progress * 0.65\`), \`world.position.y\` (\`(progress - 0.5) * 0.7\`), \`orb.rotation.z\` (\`progress * 1.25\`), \`particles.rotation.y\` (\`progress * -0.9\`), and \`--trace-parallax\` on \`[data-trace-depth]:not(.trace-reveal)\` decorative layers (\`scrollPosition * depth\`) so flow content boxes never shift out of layout. Unmount cleans up \`requestAnimationFrame\`, listeners, \`IntersectionObserver\`, renderer, geometries, and materials.

## Motion & Fallbacks

- **Intersection Reveals (\`trace.css\` & \`TraceExperience.tsx\`):** \`IntersectionObserver\` (\`threshold: 0.18\`) toggles \`.is-visible\` on \`.trace-reveal\` (\`opacity: 0 -> 1\`, \`translateY(30px) -> 0\` over \`700ms\`/\`900ms cubic-bezier(.23,1,.32,1)\`).
- **Reduced Motion (\`prefers-reduced-motion: reduce\`):** Disables smooth scrolling, freezes \`.trace-reveal\` visible (\`opacity: 1\`, \`transform: none\`), clears button/nav/rail transitions, flattens \`.trace-scene-shell::after\` overlay to \`rgba(8,17,21,.48)\`, sets scroll damping to \`1\`, and pauses continuous orb/shell/ring idle increments (\`+ 0\`).

## Assets, Structure & Verification

- **Files (\`src/app/(trace)/\`):** \`layout.tsx\`, \`trace/page.tsx\`, \`trace/TraceExperience.tsx\`, \`trace/trace.css\`, \`trace/icon.svg\`, \`trace/DESIGN.md\`, \`trace/PROMPT.md\`, plus \`public/templates/trace/trace-preview.svg\`.
- **Verification:** Confirm \`npx tsc --noEmit\` and \`npm run build\` succeed; verify \`/trace\` renders the WebGL orb, \`#signal\` \`4.8m\` readout, \`#shape\` paper sticky heading, \`#system\` rows, and \`#contact\` \`#C9F458\` closing band cleanly on desktop and \`<=540px\` mobile without console errors or WebGL leaks on unmount; verify \`prefers-reduced-motion: reduce\` halts continuous rotation and keeps all \`.trace-reveal\` sections visible.
`;

/* __CALDER_PROMPT_START__ */
export const CALDER_PROMPT = "# Prompt: rebuild \"CALDER & ROWE\" (a law-firm landing page that drafts itself like a brief)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a one-page landing site in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional small New York law firm, **Calder & Rowe LLP** (eleven attorneys, founded 1987, business law, disputes, employment, trusts & estates). Tagline: *\"Hard decisions, argued well.\"* The page must look premium and quiet, nothing like a navy-and-white corporate template.\n\n**The central idea: a law firm's product is a well-reasoned argument, so the page is a bound brief being drafted and filed.** A pinned section writes a memorandum word by word as you scroll; the form \"files a matter\" and a gold seal presses onto a docket number. Name everything in the brief's terms: practice areas are *Counts I–IV*, sections are *§ I–VI*, outcomes are *Authorities* written like citations, the address is *Chambers*.\n\n**Reference (look and feel only; build your own):** the live template at https://www.openlanding.page/calder.\n\n## Brand rules\n\n- **Eight colours, nothing else.** Make tints only with `color-mix()` of these:\n  - ink `#070C17` (ground, text on paper, footer)\n  - midnight `#0E1830` (dark slabs)\n  - ivory `#F5F0E4` (paper, text on slabs)\n  - gold `#C9A55A` (the one accent: hairlines, numerals, the seal, italic emphasis on slabs, the CTA)\n  - parchment `#E8DFCB` (paper tint)\n  - slate `#55607A` (muted text on paper)\n  - brass `#7D5F1F` (gold as *text* on paper; gold on ivory is only decorative)\n  - garnet `#9C3A2E` (errors only)\n- **Type (via `next/font/google`, distinct variable names):** **Fraunces** weight 300, roman and italic, for display (`--font-fraunces`; static weight, not the optical-size axis, which would add ~110 KB to the first paint), tracking −0.02em, word-spacing +0.08em, the italic is the voice of emphasis; **Instrument Sans** weight 400 for body and UI (`--font-instrument`); **Cutive Mono** for labels, docket numbers and page counters, uppercase, 0.12em tracking (`--font-cutive`). Use Fraunces for numerals in running text (the mono's 3 reads like a 5). Size fluidly with `clamp()`.\n- **Corners:** rounded. Pills for buttons, inputs, nav and chips; 24–32px for cards, sheets and photos.\n- **Logo:** a C and an R drawn as strokes inside a fine gold ring, with a small gold full stop between them, plus the wordmark \"CALDER & ROWE\" in Fraunces uppercase with wide tracking, the ampersand in gold italic, and \"ATTORNEYS AT LAW\" in small tracked caps. Provide `brand/Logo.tsx` (Mark and lockup), a **Seal** (the mark inside two rings, with \"CALDER & ROWE LLP · ATTORNEYS AT LAW · NEW YORK · EST. 1987 ·\" set on a circle with `textPath`), `icon.svg` and a 1200×630 `opengraph-image.tsx` using `next/og`.\n- **Voice:** composed, exact, plain. Specific numbers (\"eleven attorneys\", \"within one business day\", \"a status note every Friday\"). Never \"game-changing\", never exclamation marks, no stock-photo law clichés (no gavels, scales or handshakes).\n\n## Layout\n\n- Container `min(1240px, 100% − 2 × clamp(20px, 5vw, 72px))`.\n- **Slabs lap over each other:** every section has a rounded top (28–56px) and a negative top margin of the same size, so each slides over the last with the previous colour showing in the corners. Alternate midnight and ivory: hero (midnight), matters (ivory), the argument (midnight), counsel (ivory), authorities (midnight), questions (ivory), file a matter (midnight), footer (ink).\n- **Header** is a floating pill: logo, four links (Matters, The argument, Counsel, Questions), the direct line 212 555 0187 in mono, and a gold \"File a matter\" pill. Below 980px the links live in a full-screen panel that opens as a circle from the toggle.\n- Add a skip link, one `h1`, landmarks, `lang=\"en\"`, and visible focus rings (gold on slabs, brass on paper).\n\n## Sections\n\n1. **Hero** (midnight, min-height 100svh): gold-hairline colonnade line-art behind, eyebrow \"New York — Business law · Disputes · Estates\", h1 \"Hard decisions, *argued well.*\" (two masked lines, the second in gold italic), lead \"Calder & Rowe is a New York law firm of eleven attorneys. When the matter is consequential, you work directly with the partners who argue it.\", a magnetic gold pill \"File a matter\" and a text link \"Read how we argue\". On the right, a tilted ivory **memorandum sheet** (header \"MEMORANDUM OF COUNSEL · No. 87-0412\", \"In the matter of *your decision*\", two numbered clauses with ghost text lines, a gold chip \"Settle before discovery.\", a signature line) over a parchment back sheet, with the turning seal overlapping its corner. A four-up strip: Direct line, Offices (Manhattan · Brooklyn · Westchester), Since 1987, Reply within one business day.\n2. **Matters** (§ I, ivory): \"Four kinds of matter, *argued by partners.*\" and four cards, each a count: I Business formation & contracts, II Commercial disputes, III Employment & executive matters, IV Trusts & estates. Each has a ghost Roman numeral, a summary, three typical matters with gold diamond bullets, and an \"Ask about this\" link that pre-selects the matter in the form.\n3. **The argument** (§ II, midnight): the mechanic below. Four stages: Intake, Analysis, Position, Resolution, mapped to four clauses (Statement of facts, Questions presented, Recommended course, Disposition), each with a gold margin note (\"Your call is answered by a partner.\", \"Usually two or three issues, rarely more.\", \"Fixed-fee quote included.\", \"A status note every Friday.\").\n4. **Counsel** (§ III, ivory): \"The people who *answer the phone.*\", two partner cards (Mara Calder, founding partner, commercial disputes; Daniel Rowe, partner, corporate & estates) with 4:5 portrait slots, a short bio and credential pills, then four count-up facts: 38 years in practice, 11 attorneys in one office, 2 partners on every matter, 1 business day to reply.\n5. **Authorities** (§ IV, midnight): a large client quote (\"Mara gave us a plan we could understand and act on. We felt *represented from the first call.*\") with attribution, three anonymised matters written as citation cards (`No. 21-0388`, Founder buy-out, resolved in eleven weeks…), an advertising disclaimer, and a slow marquee of matter types.\n6. **Questions** (§ V, ivory): five questions in an accordion (first consultation, fees, individuals vs businesses, confidentiality, where we meet) beside a sticky heading.\n7. **File a matter** (§ VI, midnight): \"Bring us the *hard one.*\", the phone, email and Chambers (130 Madison Avenue, 12th Floor, New York, NY 10016), and an ivory form card: name, email, kind of matter (the four counts plus \"Not sure yet\"), message (10–600 characters). Pill inputs with floating labels. Client-side validation only, no network request.\n8. **Footer** (ink): logo, one line, explore links, chambers, an oversized outlined \"Calder & Rowe\" wordmark in gold at 38%, and the line \"Attorney advertising. Prior results do not guarantee a similar outcome.\"\n\n## The mechanic: the brief (pure maths, unit-tested)\n\nRender every clause as a finished document in a server component. A client leaf drives it from scroll with one rAF-throttled listener, writing `--p` on each clause, `transform` directly on the progress rail and `data-*` attributes (no React state), measuring on resize and font load. Never put a scroll value in a custom property on a parent such as `<html>` or the section: every descendant would recalculate styles each frame.\n\n```\nrunwayProgress(scrollY, top, height, vh) = progress(scrollY, top, top + max(height − vh, 1))\nspan = (1 − SEAL_TAIL) / n,  SEAL_TAIL = 0.12,  n = 4\nclauseProgress(p, i, n) = progress(p, i·span, i·span + 0.85·span)\nactiveClause(p, n) = clamp(floor(p / span), 0, n − 1)\nisSealed(p) = p ≥ 1 − 0.7·SEAL_TAIL\npageLabel(active, n) = \"p. {active + 1} of {n}\"\n```\n\n- At `(min-width: 960px) and (min-height: 620px)` with motion allowed, the section is `440vh` and its stage is `position: sticky; height: 100svh`. Use the same media query in CSS and in the driver.\n- Write `--p` (0–1) on each clause. Each word is a span with `--w` (its index) in a clause with `--n` (its word count): `opacity: clamp(.14, calc(var(--p, 1) * var(--n) − var(--w)), 1)`, so words resolve one after another. The margin note fades and slides in over p 0.55–0.97. The step list marks stages `past | active | next`, a gold rail fills with overall progress, the page counter updates, and `data-sealed` flips once the last clause is written, pressing the seal with a spring. Make the press a `transition` on transform and opacity keyed on `data-sealed` (hidden: scale 1.7, rotate −22°, opacity 0; pressed: rotate −8°), so scrubbing back reverses it mid-flight.\n- Defaults make the unscripted page finished: `--p` falls back to 1, the seal is in place, the page counter is hidden. Phones, short windows, reduced motion and no-JS all see a plain, fully written document.\n\n## Motion: soft and luxurious (verbs: settle, dissolve)\n\n- **Tokens in `@theme static`:** `--ease-out cubic-bezier(.22,1,.36,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`, `--ease-spring linear(0,.3 7%,.78 17%,1.05 28%,1.03 40%,.99 56%,1)`, durations 110 / 220 / 420 / 1000 / 1300 / 2000 ms, `--reveal-shift 26px`, `--stagger 70ms`. No raw cubic-beziers or millisecond values in components.\n- **Load sequence in CSS keyframes** (so it plays before hydration, no flash, CLS 0): the colonnade fades up and rises as one layer, the header drops in at 60 ms with links staggered, the headline lines rise through their masks from the first frame (130 ms apart, rising 68%: the h1 is the LCP element, so it never starts hidden), then the copy, CTAs, sheet and strip.\n- **Animate whole elements, not SVG children** (they repaint on the main thread every frame): build the seal as two stacked SVGs so the lettering ring turns as a compositor layer while the mark stays still.\n- **Six reveals, never opacity alone:** `mask` (display lines), `rise` (body), `cascade` (cards, rise + scale), `settle` (sheets and cards), `slide` (eyebrows, rule draws), `wipe` (photos: clip-path on the child, inner scale 1.16 → 1). One shared IntersectionObserver flips `data-in`, then `data-done` so hover transitions lose the stagger delay. Never put a clip-path on an element an observer watches.\n- **Scroll:** hairline progress bar; hero colonnade drifts and the hero scales to .95 and dims as the next slab laps over it; the header compresses after 80px, tucks away going down and returns going up; Lenis smooth scroll on desktop fine pointers only, dynamically imported, anchors glide.\n- **Interaction states everywhere** (rest, hover, focus-visible, pressed, disabled, loading, success), hover only behind `@media (hover: hover) and (pointer: fine)`: buttons roll their label, rise a fill from below, swap an arrow disc and scale to .97 on press, released on the spring; the primary CTA is magnetic (≤ 12px). Count cards tilt ≤ 4°, lift 8px, carry a gold spotlight that follows the pointer, fade in a pseudo-element shadow and dim their neighbours. Nav has one gold underline that slides between links and follows the active section. Accordion opens by animating `grid-template-rows 0fr → 1fr`. Inputs have floating labels and a brass focus ring that fades in; invalid fields shake once and slide their message down; submit rolls to three bouncing dots; on success the form dissolves and the seal presses onto a docket number (`CR-26-0000`, derived from the form so a re-send matches) with the name and email echoed.\n- **Ambient (three at most in view, paused off-screen):** the hero sheet floats (11 s), the seal ring turns (70 s), a gold glow drifts (22 s); a 70 s marquee in authorities pauses on hover and focus.\n- **Reduced motion and no JS:** hidden pre-reveal states exist only under `html[data-cr-motion=\"live\"]` inside `prefers-reduced-motion: no-preference` (an inline script sets the attribute before first paint; a `<noscript>` rule makes `[data-reveal]` visible). With reduced motion nothing is hidden, nothing pins, nothing loops, Lenis never mounts, transform and clip-path changes become instant, opacity and colour still ease over 120 ms, and the page looks finished.\n- Animate `transform`, `opacity` and `clip-path` only. Never `width`, `height`, `top` or `box-shadow`.\n\n## Structure, tests, delivery\n\n- Folders: `brand/`, `content/` (typed firm, partners, facts, authorities, FAQs, clauses), `brief/` (pure maths + driver), `forms/` (validation + form), `motion/` (math, mode, Reveals, SmoothScroll, Magnetic, TiltCard, CountUp, Marquee, ScrollVars), `sections/`, `assets.tsx` with a labelled placeholder `Picture` for the two portraits.\n- Unit tests for the progress maths (runway, clause order, active clause, seal threshold, label), form validation and docket number, content integrity and the motion maths. Playwright tests for the pinned scrub and seal press, reveals, header hide/return, nav, accordion, form validate → loading → success with no network request, the phone menu, reduced motion (no pin, no loops, nothing hidden) and JS-disabled readability.\n- Quality bar: mobile Lighthouse performance ≥ 90, accessibility ≥ 95, best practices 100; AA contrast; no horizontal overflow at 375px; the template imports only npm packages and files inside its own folder.\n";
/* __CALDER_PROMPT_END__ */

export const VECTOR_PROMPT = `# Prompt: rebuild "VECTOR/90" (retro 90s workstation runtime-map landing page with Three.js wireframe)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** landing page for **VECTOR/90** (\`"VECTOR/90 — Runtime maps for systems in motion"\`) at \`/vector\` inside \`src/app/(vector)/\`, using \`three\` for a fixed procedural 3D wireframe scene and zero external 3D models, textures, fonts, or animation libraries.

**Central visual concept:** An early-90s SGI workstation / Tron-inspired CAD observatory for teams mapping live runtime systems. A persistent fixed Three.js \`<canvas>\` behind the page renders a receding cyan/teal floor grid, horizon rays, a flat-shaded icosahedron wrapped in a cyan wireframe shell, twin orbital torus rings, an oscillating octahedron satellite, and a 420-point particle field beneath a subtle CRT scanline overlay (\`vector-scanlines\`). Avoid glassmorphism SaaS blobs, soft rounded cards, or blurred gradient meshes; keep geometry polygonal, borders 1px orthogonal, and typography strictly system monospace + crisp uppercase sans.

## Brand & Tokens

- **Positioning & Metadata (\`src/app/(vector)/layout.tsx\`):** \`title: "VECTOR/90 — Runtime maps for systems in motion"\`, \`description: "A retro-futurist runtime map for teams that need to see every layer of a system."\`, \`icons: { icon: "/templates/vector/icon.svg" }\`, \`<html lang="en"><body className="vector-body">\`.
- **Palette (\`src/app/(vector)/vector/vector.css\` \`@theme\` & Three.js literals):**
  - \`--color-vector-black: #030706\` (primary void ground, scene fog, WebGL clear color, inverse button ink).
  - \`--color-vector-deep: #071713\` (terminal/runtime & access chapter background).
  - \`--color-vector-cyan: #51F6D3\` (primary HUD ink, wireframe shell, grid primary line, hairline rules, secondary button border).
  - \`--color-vector-green: #B8FF57\` (signal-green active states, \`<em>\` headline accents, \`Initialize view\` primary CTA fill, \`:focus-visible\` \`2px\` outline, \`::selection\`, \`DirectionalLight\` fill, inner torus ring, octahedron satellite).
  - Additional Three.js scene literals (\`VectorExperience.tsx\`): \`#123B38\` (\`GridHelper\` secondary division lines) and \`#23534E\` (flat-shaded inner icosahedron \`MeshLambertMaterial\`).
  - \`--color-vector-mute: #51F6D3\` (muted base paired with translucent \`rgba(81,246,211,...)\` opacities).
- **Typography (\`vector.css\`):**
  - \`--font-vector-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\` (body base, terminal trace, nav, coordinates, readouts, footer, \`-webkit-font-smoothing: none\`).
  - \`--font-vector-display: Arial, Helvetica, sans-serif\` (bold \`700\` uppercase display headings with tight \`-0.07em\` tracking and \`0.9\` line-height).
- **Layout Tokens (\`:root\`):** \`--vector-gutter: clamp(20px, 5vw, 84px)\`, \`--vector-topbar: 72px\` (\`64px\` at \`<=850px\`), \`.vector-wrap\` width \`min(1400px, calc(100% - (var(--vector-gutter) * 2)))\`.

## Layout & Architecture

- **Page Chrome (\`VectorExperience.tsx\`):**
  - Fixed \`.vector-background\` (\`z-index: 0\`, \`pointer-events: none\`) housing \`<canvas ref={canvasRef} className="vector-canvas" />\`, \`.vector-scanlines\` (\`repeating-linear-gradient\` \`0deg\` \`1px\`/\`4px\` at \`screen\` blend), radial vignette \`::after\`, and bottom-right \`.vector-hud\` (\`VECTOR/90\` | \`PORT 04 / ONLINE\`).
  - Fixed \`.vector-topbar\` (\`z-index: 30\`, \`72px\` height) with CSS geometric \`<VectorMark />\` + \`VECTOR/90\` wordmark (\`#top\`), 3 numbered nav links (\`01 System\`, \`02 Runtime\`, \`03 Signal\`), and \`"Open console ↗"\` CTA (\`#contact\`).
  - Fixed right \`.vector-rail\` (\`z-index: 15\`) listing all 4 chapters (\`01 System\` through \`04 Contact\`) with hairline indicators expanding from \`17px\` to \`27px\` on hover; text labels (\`<b>\`) reveal at \`>=1050px\`.
- **Responsive Breakpoints (\`vector.css\`):**
  - \`<=850px\`: \`--vector-topbar: 64px\`, hides \`.vector-nav\`, collapses \`.vector-hero-grid\`, \`.vector-split-grid\`, \`.vector-runtime-grid\`, \`.vector-signal-grid\`, and \`.vector-contact-grid\` to \`1fr\`, reduces \`.vector-terminal\` offset shadow from \`9px\` to \`5px\`, and stacks \`.vector-footer\`.
  - \`<=500px\`: constrains headings to \`12ch\` (\`clamp(3.1rem, 14vw, 6rem)\`), pulls \`.vector-rail\` to \`right: 14px\`, and stacks \`.vector-signal-stats\` vertically with horizontal dividers.

## Sections

1. **Hero (\`section.vector-hero\`, \`<main id="top">\`)** — \`min-height: 138svh\` two-column grid (\`minmax(0, 1fr) 240px\`): left \`.vector-hero-copy\` with \`"Runtime intelligence / Build 0.9.4"\`, uppercase \`<h1>\` \`"Make the invisible stack visible."\` (\`visible.\` in \`#B8FF57\`), lead copy, \`"Initialize view ↘"\` (\`.vector-button-primary\` to \`#system\`), and \`"All systems nominal"\` live dot; right \`.vector-readout\` (\`data-vector-depth="-0.05"\`) displaying \`FIELD READOUT\` \`06.42\` (\`latency / ms\`) and \`PACKETS OBSERVED\` \`18,432\` (\`last 60 seconds\`); plus bottom-left \`.vector-coordinates\` (\`X 003.14 / Y 090.00 / Z 001.20\`) and bottom-right \`"SCROLL TO MOVE THROUGH THE MODEL ↓"\`.
2. **System (\`section#system.vector-section-terminal\`)** — \`01 — System\` split grid (\`minmax(0, .75fr) minmax(0, 1.25fr)\`) on \`#030706\` (\`rgba(3,7,6,.84)\`): heading \`"Every service leaves a shape."\` and trace description paired with \`.vector-terminal\` (\`box-shadow: 9px 9px 0 rgba(184,255,87,.18)\`) titled \`vector://runtime/trace\` showing \`$ vector trace --service api-gateway\` (\`edge-router 12ms\`, \`auth-service 08ms\`, \`[warn] cache-layer 61ms\`, \`billing-worker 14ms\`, \`path resolved / 04 hops\`, \`anomaly isolated / cache-layer\`) with \`::first-line\` highlighted in \`#B8FF57\`.
3. **Runtime (\`section#runtime.vector-section-runtime\`)** — \`02 — Runtime\` band on \`#071713\` (\`rgba(7,23,19,.9)\`) pairing an oversized \`02\` \`.vector-big-index\` + \`"MODEL THE MOTION"\` aside with \`"Observe the system while it is still moving."\` and a 1px-ruled 3-column \`.vector-runtime-list\` (\`01 Map / every dependency\`, \`02 Replay / every incident\`, \`03 Resolve / before impact\`).
4. **Signal (\`section#signal.vector-section-signal\`)** — \`03 — Signal\` split band (\`minmax(0, 1fr) minmax(250px, .8fr)\`) featuring \`"The signal is in the edges."\`, \`"Read the protocol ↗"\` button to \`#contact\`, and a 3-column \`.vector-signal-stats\` strip (\`99.98%\` \`requests resolved\`, \`04×\` \`faster incident review\`, \`00°\` \`blind spots\`).
5. **Access & Footer (\`section#contact.vector-contact\`)** — \`04 — Access\` closing band (\`min-height: 80svh\`, \`#071713\`) with \`"Enter the system."\`, \`"hello@vector90.dev ↗"\` mailto CTA, \`.vector-contact-panel\` (\`VECTOR/90\` / \`READY\` / \`private beta / 2026\` + 7-segment \`.vector-progress\` bar with 4th cyan cell \`#51F6D3\`), and \`.vector-footer\` (\`© 1996—2026 VECTOR SYSTEMS\`, \`BUILD 0.9.4 / ALL SIGNALS CLEAR\`, \`"Back to top ↑"\`).

## Interactive Mechanics & Logic

- **Procedural Three.js Scene (\`VectorExperience.tsx\`):**
  - \`THREE.Scene\` with \`Fog(0x030706, 7, 22)\`, \`AmbientLight(0x51f6d3, 0.35)\`, \`DirectionalLight(0xb8ff57, 1.2)\` at \`(3, 5, 4)\`, \`PerspectiveCamera(48, 1, 0.1, 60)\` starting at \`(0, 2.8, 8.5)\` looking at \`(0, 0, -4.2)\`, and \`WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })\` with DPR capped at \`Math.min(window.devicePixelRatio, 2)\` and \`setClearColor(0x030706, 1)\`.
  - \`world\` group (\`position.y = -0.6\`) contains: \`GridHelper(70, 70, 0x51f6d3, 0x123b38)\` at \`(0, -1.75, -10)\` with \`scale.z = 1.8\`; 17 horizon \`Line\` rays (\`i = -8..8\`, alternating \`#51F6D3\` and \`#B8FF57\`, \`opacity: 0.32\`); \`IcosahedronGeometry(1.62, 2)\` flat-shaded \`#23534E\` (\`opacity: 0.28\`) + \`IcosahedronGeometry(1.68, 2)\` cyan wireframe (\`opacity: 0.86\`) at \`(0, 0.55, -4.7)\`; twin \`TorusGeometry(radius, 0.012, 5, 96)\` rings (\`radius: 2.25\` in \`#B8FF57\`, \`2.7\` in \`#51F6D3\`, \`opacity: 0.68\`); \`OctahedronGeometry(0.14, 0)\` satellite at \`(2.35, 1.75, -4.5)\`; and 420 \`Points\` (\`size: 0.018\`, \`#51F6D3\`, \`opacity: 0.56\`).
- **Scroll-Driven Camera & Cleanup:** Scroll listener sets \`targetScroll = window.scrollY\`, damped via \`0.08\` lerp (\`1\` under reduced motion). Normalized \`progress\` drives \`body.rotation.y\` (\`time * 0.18 + progress * 1.5\`), \`body.rotation.x\` (\`0.2 + progress * 0.5\`), \`world.position.y\` (\`-0.6 + progress * 0.85\`), \`camera.position.z\` (\`8.5 - progress * 1.7\`), \`camera.position.y\` (\`2.8 + progress * 0.3\`), and \`--vector-offset\` on \`[data-vector-depth]\`. Unmount cancels \`requestAnimationFrame\`, removes \`resize\`/\`scroll\` listeners, disconnects \`IntersectionObserver\`, and disposes renderer, geometries, and materials.

## Motion & Fallbacks

- **Reveal & Hover Choreography:** \`IntersectionObserver\` (\`threshold: 0.14\`) toggles \`.is-visible\` on \`.vector-reveal\` elements (\`opacity: 0 -> 1\`, \`translateY(25px) -> 0\` over \`650ms\`/\`700ms cubic-bezier(.23,1,.32,1)\`). Buttons and rail lines transition over \`180ms ease\`.
- **Reduced Motion (\`prefers-reduced-motion: reduce\`):** Disables smooth scroll, removes \`.vector-reveal\` and button transitions, sets \`.vector-canvas { opacity: .7 }\`, freezes \`body.rotation.y\` at \`0.22\`, halts torus ring rotation, and fixes satellite \`position.y\` at \`1.75\`.

## Assets, Structure & Verification

- **Files (\`src/app/(vector)/\`):** \`layout.tsx\`, \`vector/page.tsx\`, \`vector/VectorExperience.tsx\`, \`vector/vector.css\`, \`vector/icon.svg\`, \`vector/DESIGN.md\`, \`vector/PROMPT.md\`, plus \`public/templates/vector/vector-preview.svg\`.
- **Verification:** Confirm \`npx tsc --noEmit\` and \`npm run build\` succeed, verify \`VectorExperience.tsx\` disposes all Three.js geometries/materials/renderer on unmount without console errors, check keyboard focus navigation across topbar links, \`.vector-rail\`, and CTAs, and verify \`prefers-reduced-motion: reduce\` freezes orbital motion while preserving full legibility.
`;

export const LOOPHOUSE_PROMPT = `# Prompt: rebuild "LOOPHOUSE" (community tool library & pegboard workshop)

Build a landing page in Next.js (App Router) + React + TypeScript + Tailwind CSS v4 for LOOPHOUSE, a community tool library and shared workshop circulating 420+ calibrated trade-grade tools, heavy equipment kits, and shared workbench bays.

## Brand

- Palette: Cast-Iron '#111618', Birch Paper '#F4EFE6', Safety Cobalt '#1E51EB', Galvanized Steel '#7E8A90', Workshop Pine '#DED7C5'.
- Type: Chivo 700/900 for display, Plus Jakarta Sans 400/500/600 for body, Chivo Mono 400/600 for caliper readouts and serial tags.
- Visual language: Utilitarian workshop craft, Dieter Rams precision, perforated pegboard dot grids, and cutting mat millimeter hairlines.

## Signature Mechanic: The Pegboard Station

The central metaphor: a tool library's heart is its physical pegboard wall where every tool has a measured shadow and a calibrated slot, so the page is an interactive modular Pegboard Tool Wall & Workbench Station. Visitors filter trade disciplines, unlatch tools from magnetic docks, inspect live calibration specs & tolerances, and assemble a project checkout tray in real time.

Sections: Machined Top Bar, Hero with split-line mask headline, The Pegboard Station (Mechanic), Circulation Route (4-station workflow), Curated Project Kits (4 trade packs), Workshop Ledger & Hosts, Requisition Intake Form (client-validated), Colophon & Footer.
`;

export const WOWFLUTTER_PROMPT = "# Prompt: rebuild \"WOWFLUTTER\" (editorial magazine landing page)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional independent record label called **WOWFLUTTER Editions** (tagline \"Every record is an issue\", slogan \"Slightly off-centre, on purpose.\"). It is a four-person label in a former print shop in Leeds. Every record ships with a 32-page saddle-stitched zine, in editions of 500. The name is the tape-speed wobble analog recordings have.\n\nThe page is a **magazine you turn by hand**. On desktop, Issue 07 (\"The Sound of Rooms\") sits open as a two-page spread, and you drag a page corner, flick, or press an arrow key to lift a leaf on a real hinge, with a shadow that follows your pointer. It must feel warm, grainy, tactile and handmade, never like a music-streaming template. No gradients, no glass, no soft rounded UI.\n\n**Reference** (look and feel only; generate your own images): the live template at https://www.openlanding.page/wowflutter.\n\n## Brand rules\n\n- **Tape black and one loud pink, on warm stock. Five colours only:**\n  - tape `#14110F` (ink, text, the black feature page, the desk behind the book)\n  - stock `#EFE6D4` (paper, default page ground, text on black)\n  - riso pink `#FF3D8B` (the one loud colour: fills, overprints, two full pink pages, the tape-counter digits)\n  - worn stock `#DCCFB8` (back pages, muted fills)\n  - faded ink `#5E564D` (muted text, captions, rules)\n\n  **Pink is a fill or an overprint, never small text on paper** (it is only 2.7:1 on stock). It carries ink text (5.6:1) or large type on black. Make tints with `color-mix()` of these colours. Paper grain is an inline SVG noise filter.\n- **Type (via `next/font/google`, distinct variable names):**\n  - **Young Serif** 400 for display: titles, the cover number, the back-cover motto.\n  - **Newsreader** 400 and italic 400 for body (liner notes, interviews). Questions and titles are italic.\n  - **Courier Prime** 400/700 for catalogue numbers, folios, labels and buttons: uppercase, 0.08em tracking.\n- **Mark:** a vinyl record whose spindle hole is deliberately off-centre (the physical cause of \"wow\"), ink disc, three paper-coloured grooves, a pink label. `icon.svg` is the same mark on a stock rounded square.\n- **Wordmark:** \"wowflutter\" in Young Serif with a wobbling baseline (per-letter offsets, big slow swings on \"wow\", quick small ones on \"flutter\") over an off-register pink copy shifted 0.045em right and down.\n- **Plates:** every image sits on stock with a pink block behind it, offset 3.2% right and down (an off-register second pass).\n- **A printed unit `u` is 1% of a page's width** (`1cqi`, each page is an inline-size container). Size everything on a page in `u` (body `max(14.5px, 3.6u)`, mono labels `max(11px, 2.3u)`, h2 `9.5u`) so a page looks identical at any size. On phones floor the unit at 4.4px.\n\n## The magazine\n\n14 pages = 7 leaves = 8 spreads. **Leaf k** has page 2k+1 on its front and 2k+2 on its back. **Spread s** shows the back of leaf s−1 on the left and the front of leaf s on the right (spread 0 is the cover alone, spread 7 the back cover alone). A leaf is \"flat\" if k ≥ s, \"turned\" if k < s.\n\n**One DOM, two layouts**, chosen by a media query `(min-width: 1000px) and (min-height: 640px) and (scripting: enabled)` that you repeat in JS (`matchMedia`):\n\n- **Book layout:** the page does not scroll. A 64px top bar, the book (two pages at 1:1.4 each, as tall as the space allows, max 860px, centred), and a 72px bar with a Prev button, a **tape counter** (three digits 000–999 in pink on black), the folio (\"P. 04–05 / 14\") and a Next button.\n- **Flow layout (phones, short windows, no JS):** the 14 pages are single full-width cards (max 560px) in a normal vertical scroll with a sticky top bar. Nothing is hidden behind an animation.\n\n**Rendering the leaves.** Each leaf is a slot (absolute, full book size, its own `perspective: 3400px`, z-index from state: flat leaves `n−k`, turned leaves `k+1`, the moving leaf 40) holding `.leaf`: absolute on the right half, `transform-origin: 0 50%`, `transform-style: preserve-3d`, `transform: rotateY(calc(var(--turn) * -180deg))`. It has two faces with `backface-visibility: hidden`; the back face is pre-rotated 180°. `--turn` comes from `data-state` (0 flat, 1 turned); while a leaf moves the engine writes `--turn` inline to that slot, and clears it once React has rendered the new resting spread. Shade the leaf with `opacity: calc(sin(var(--turn) * 180deg) * 0.28)`, and cast a shadow onto the page beneath with a gradient whose opacity is `sin(turn·180°) × (1 − turn)` on the right and `× turn` on the left. Gutter shading on every page (left edge on fronts, right edge on backs). Translate the whole stack by `translateX(shift%)` where shift = −25 at the front cover, 0 when open, +25 at the back cover (interpolated as a leaf moves), so a closed cover is centred.\n\n**Turn maths (write these as pure, tested functions):**\n\n- Drag progress = clamp01(base + travel / (pageWidth × 1.1)), travel = startX − x for a forward turn, x − startX for a back turn.\n- On release: velocity ≥ 0.6 px/ms toward finishing → finish; ≤ −0.6 → cancel; otherwise finish if progress ≥ 0.4.\n- Settle each frame: p += (target − p) × (1 − e^(−dt/100ms)), snap within 0.002; run ×2.4 faster for multi-leaf jumps.\n- Tape count = round(position / 7 × 999), position = spread + dir × progress.\n\n**An engine class** (`TurnEngine`) owns the state and talks to the DOM only through injected hooks (`render`, `commit`, `request`, `cancel`, `now`), so it can be tested with a fake clock. API: `jumpTo`, `goTo` (animated, one leaf at a time), `step(±1)` (extends a queue), `grab(dir)` (returns direction and progress; takes over a leaf already in the air), `drag(progress)`, `release(velocity)`, `setReduced`. **Progress is the single source of truth**: a leaf in the air can be grabbed where it is, an opposite key press sends it back, and nothing waits for an animation to finish. Write the tests first (including: queued steps, reversal mid-turn, re-grab in flight, nothing to grab past a cover, instant jumps and reduced motion).\n\n**Input (book layout only):**\n\n- Pointer: press and drag on either page, or on a **page corner** (a 10% hot zone, inside the shifting stack, with a dog-ear that scales in on hover and focus). Pressing a corner without moving turns the whole leaf (use `e.detail === 0` on `click` for keyboard activation so a mouse press doesn't turn twice). Capture the pointer, track speed over the last ~90ms, and set `touch-action: pan-y pinch-zoom`.\n- Keys: ArrowRight/PageDown next, ArrowLeft/PageUp previous, Home/End the covers. **Never handle Space or Enter**, ignore keys when the target is an input, textarea, select or contenteditable (so the radio group keeps its arrows), and ignore modifier combinations.\n- Links of the form `href=\"#pN\"` (contents rows, top bar, \"On WF-007 →\") turn the book instead of scrolling. `#pN` also opens the book at that page on load (jump, no animation). Keep the address on the visible page with `history.replaceState`, never adding history entries, and don't rewrite a hash that already names the current spread.\n- Set `inert` on pages that aren't on the current spread (only in book layout), and keep an `aria-live=\"polite\"` line announcing the spread (\"Pages 4 and 5 of 14: …\").\n- **Reduced motion:** turns are instant, the leaf can't be dragged, transitions are off. **Phones:** the engine never mounts.\n\n## The 14 pages\n\nPages are 1:1.4, each in its own tone. Give every inner page a mono folio at the foot (number on the outer edge, \"wowflutter · Issue 07\" or the section name opposite).\n\n1. **Cover (stock):** mono row \"Issue 07 · Autumn 2026\" / \"WF-007\"; a giant \"07\" in Young Serif with a pink off-register copy behind it; the **only h1**, \"The Sound of Rooms\"; a plate (`cover-portrait`, priority/LCP); the mark and \"32 pages · Edition of 500\".\n2. **Editor's letter (worn):** \"A note on rooms\", two short paragraphs with a pink drop cap, the signature \"Dee Okafor-Lind, editor\", a masthead (Editor, Design, Print, Stitching).\n3. **Contents (stock):** five rows, each a link: page number on a pink square, title, italic note. Stairwell sessions 04, The roster 07, The catalogue 10, The pressing plant 12, Get the next issue 13.\n4. **Feature opener (a black page):** a plate (`feature-stairwell`), label \"Feature · Low Ceilings, WF-007\", the title \"The stairwell sessions\", an italic dek. Give this page an inset hairline so it reads against the black desk.\n5. **Liner notes, part one:** a drop-cap story about finding a closed Victorian baths in March, plus a plate (`feature-baths`).\n6. **Liner notes, part two (a pink page):** the pull quote \"A room is the fifth member of the quartet, and the only one who never misses a rehearsal.\" (Ife Okoro, cello) and spec rows: Room Stairwell B, Eastgate Baths; Reverb RT60 2.8 s; Mics 4, plus 1 on the roof; Takes 11, heating off.\n7. **Roster · Marl Quartet** (string quartet, Leeds), 8. **Ines Haverford** (piano and voice, Glasgow), 9. **Dunmore & Ash** (guitar and harmonium, Whitby): a plate that fills the free space, name, mono meta line, one italic question and a short answer, and a link \"On WF-00X →\" to the catalogue.\n10. **Catalogue, Side A (worn)** and 11. **Side B (stock):** WF-001 to WF-008, each with artist, italic title, year, edition and a status chip (Sold out / In stock / At the plant, the last one pink). Include Marl Quartet, *Low Ceilings* as WF-007 and Penny Lowe Trio, *Night Bus Lullabies* as WF-008 (at the plant). Page 10 ends with a wide plate band (`sleeve-stack`); page 11 with \"WF-008 reaches subscribers first. Get the next issue →\".\n12. **The pressing plant (worn):** \"Where Thursdays go\", a plate (`press-room`), and colophon rows: 500 copies on 180 g black vinyl; 32 pages stitched by hand; half-speed mastering; \"14 of the 32 pages\" on screen.\n13. **Get the next issue (stock):** \"Issue 08 is at the plant.\" An email field and a radio fieldset (\"How should it reach you?\": Side A, the zine in the post; Side B, email only; the chosen one fills pink). Validate in the browser with these errors: \"Enter a valid email\" / \"Pick Side A or Side B\". On success show \"You're on the list.\" with a line about how issue 08 will arrive. **Never send a network request.**\n14. **Back cover (a pink page):** the motto \"Slightly off-centre, on purpose.\", the mark and wordmark, \"Records & zines · Leeds · Est. 2019\", a CSS barcode, and a \"Back to the cover\" link.\n\nThe top bar (tape black, sticky in flow layout) has the logo, links Contents, Feature, Roster, Catalogue, Subscribe (the page anchors above) and a pink \"Get the next issue\" button.\n\n## Images\n\nGenerate 8 black-and-white photocopied-zine photographs: 35 mm flash-on-film, hard on-camera flash, visible grain, lifted blacks, high contrast, real rooms and objects, no colour, no faces looking at the lens, no text. Keys: `cover-portrait` (3:2), `feature-stairwell` (4:3), `feature-baths` (3:2), `artist-marl`, `artist-ines`, `artist-dunmore` (1:1), `sleeve-stack` (16:9, to be cropped to a wide band), `press-room` (3:2). Process each by mapping its Rec.709 luma onto a ramp from `#14110F` to `#EFE6D4` so no photo hue survives; the pink pass behind each image is CSS.\n\nUntil an image exists, render a hatched stock placeholder labelled with its key, so the layout never breaks.\n\n## Quality bar\n\n- Only `transform`, `opacity` and the leaf shade animate. UI transitions stay under 300ms with `cubic-bezier(0.23, 1, 0.32, 1)`. Hover effects only apply on `(hover: hover) and (pointer: fine)`. Buttons press to `scale(0.97)`.\n- Accessibility: one h1; real buttons, links and form controls; visible focus (3px, ink on paper and pink on black); AA contrast; errors tied to inputs with `aria-describedby`; success in a `role=\"status\"`.\n- No horizontal overflow at 375px. Pages never overflow in the book layout at 1280×720 or 1440×900.\n- Test the pure maths (spreads, turn, keys, engine, catalogue, contents, form validation) and write an end-to-end spec for the drag, the keys, deep links, the contents jump, the form and the phone layout.\n";

export const VERANE_PROMPT = "# Prompt: rebuild \"MAISON VÉRANE\" (fragrance house landing page with interactive dry-down & organ)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional haute perfumery house in Grasse called **Maison Vérane** (slogan *\"Composed slowly. Worn for hours.\"*, motto *\"Perfume, as it is meant to unfold.\"*). It is an independent atelier on Rue de l'Oratoire that formulates four perfumes a year in single editions of 400 numbered flacons, macerated in Limousin oak for eighteen months.\n\nThe central metaphor: **A perfume isn't one smell; it changes on skin over twelve hours. So the page is a dry-down:** a pinned time scrubber runs from Hour 0 to Hour 12, and as it moves, top notes dissipate first, then the heart, until only the base resins cling to skin. The architectural flacon's liquid tiers drain to match. The perfumer's organ configurator uses the same clock to test custom formulas.\n\n**Reference** (look and feel): the live template at https://www.openlanding.page/verane.\n\n## Brand rules\n\n- **Six colours only, drawn from natural raw materials:**\n  - oud `#2A1E22` (ink: primary text on Calcaire, dark chapters for the Dry-Down and Appointments)\n  - calcaire `#E3DFD8` (paper: limestone page ground, text on dark chapters)\n  - orris `#655A7E` (the single accent: buttons, live hour readout, selected vial, heart liquid band)\n  - gilt `#B59A6A` (rare secondary: hairlines and italic turns **on Oud only**; never text on Calcaire)\n  - veil `#CFC9C0` (soft tint: cards, rules, organ panels)\n  - ash `#5F5753` (muted text, captions, secondary borders)\n\n  **Gilt is strictly an accent on dark backgrounds**, never body text on paper. All tints must be generated with `color-mix()` of these six hex tokens. Never introduce additional hex colors, neons, or digital gradients.\n- **Type (via `next/font/google`, with distinct variable names):**\n  - **Bodoni Moda** (variable weight + `opsz` axis, normal and italic) for display titles (h1, h2, h3, fragrance titles). Every headline ends in an *italic turn* (\"A fragrance is *twelve hours long.*\").\n  - **Hanken Grotesk** (variable) for clean editorial body text (300 for leads, 400 for reading).\n  - **Spline Sans Mono** (variable, `preload: false`) for lab ledgers, timestamps, batch numbers, eyebrows, and the live hour readout: uppercase, 0.12em tracking.\n- **Mark:** a crystal perfume drop divided into the three evaporation tiers (top, heart, base). In the nav bar, the drop mark dynamically drains as you move through the dry-down clock.\n- **Hero:** full-bleed 16:9 photographic still-life with an asymmetrical layout: crystal flacon on a limestone plinth on the right third, deep shadow on the left 45% overlaid with an Oud scrim to ensure WCAG AA contrast for text. On mobile (≤640px), the image crops around the flacon and sits above the copy.\n- **Buttons:** 48px rectangular pills with square corners, solid Orris or 1px outline. Press state scales to `scale(0.97)`.\n\n## The Dry-Down mechanic\n\n- **Quadratic scroll-to-hour curve (desktop ≥ 900px without reduced motion):**\n  - The Dry-Down section is `340svh` tall with a sticky `100svh` stage.\n  - `progress = clamp(-rect.top / (rect.height - innerHeight), 0, 1)`.\n  - `hour = 12 · progress²`. The first 25% of scroll travel covers the opening 45 minutes, where volatile citrus top notes disperse.\n  - Inverted for the range input: `progress = sqrt(hour / 12)`. Dragging or using keyboard steps sets the hour and scrolls smoothly into place.\n- **Evaporation mathematics (pure, tested functions):**\n  - Every note defines `onset` (peak hour), `fade` (evaporation onset), and `gone` (complete dissipation).\n  - `intensity`: ramps in before `onset` over `min(onset, 0.5)`, holds at 1 until `fade`, linearly decays to 0 at `gone`.\n  - `remaining`: 1 until `fade`, linearly decays to 0 at `gone`.\n  - `tier level`: maximum remaining volume across notes in that tier (0..1), driving the SVG liquid bands of the flacon.\n  - `state`: `emerging` | `present` | `fading` | `gone`. Evaporated notes are struck through with `line-through` and reduced opacity (never removed).\n- **Dominant tier & accessibility:**\n  - `getDominantTier(notes, hour)` determines whether Top, Heart, or Base currently leads the sillage.\n  - The range scrubber has `aria-valuemin=\"0\"`, `aria-valuemax=\"12\"`, `aria-valuenow`, and `aria-valuetext=\"H 03:20, leading Heart notes\"`.\n  - An `aria-live=\"polite\"` region announces only when the dominant tier shifts (\"At 3 hours, the heart notes now lead...\"), avoiding repetitive noise on scroll.\n- **Shared clock architecture:**\n  - A central observable store (`createClockStore`) synchronizes the hour across the sticky header readout, the dynamic nav mark, the main Dry-Down stage, and The Organ composer.\n- **Phones & reduced motion:**\n  - Rendered in flow mode (`data-mode=\"flow\"`, no sticky pinning). The scrubber sits below the flacon and updates the note pyramid in place. Under `prefers-reduced-motion`, all transitions are instant.\n\n## The Organ (bespoke composer)\n\n- Three tiers of 5 botanical distillations each (Top, Heart, Base).\n- Selecting 1 vial per shelf generates:\n  - A bespoke title (e.g. *\"Néroli · Iris · Labdanum\"*);\n  - A unique batch code (`B-0111` through `B-0555`);\n  - Longevity projection (`Lasts past 16 h on skin`);\n  - A live dry-down strip and testing scrubber that uses the shared dry-down engine.\n\n## Sections\n\n1. **Header:** sticky Calcaire bar, dynamic draining mark, nav anchors, live readout \"H 03:20\", appointment CTA.\n2. **Hero:** 16:9 full-bleed photo (`hero-flacon`), Oud shadow scrim, display headline with italic turn.\n3. **The Dry-Down:** pinned laboratory stage (flacon + note pyramid + scrubber + fragrance switcher).\n4. **The Hours:** four annual editions (Nº 1 Première Heure, Nº 2 Iris Calcaire, Nº 3 Fumée Lente, Nº 4 Nuit d'Oratoire) with individual notes, maceration records, and dry-down strips.\n5. **The Organ:** interactive three-tier raw material composer with instant formula derivation.\n6. **The Atelier:** four key numbers (312 raw materials, 18 mo. maceration, 400 flacons, 4 editions), three botanical plates, the Maceration Ledger table, and the Iris fields banner.\n7. **Appointments:** dark Oud chapter with salon protocol details, location info, and client-side validated booking form with accessible success feedback.\n8. **Footer:** brand colophon, anchors, Grasse legal registry.\n\n## Quality bar & tests\n\n- Only `transform` and `opacity` animate. Transitions remain under 250ms using `--ease-drain`.\n- Client-side validation for the appointment form without network calls.\n- Unit tests cover clock maths, quadratic curve inversion, evaporation dynamics, scroll progress, store subscriptions, organ formula derivation, and form validation.\n- E2E spec verifies page load, header draining mark, scrubber interaction, keyboard stepping, organ selection, form submission, 375px mobile responsiveness, and reduced motion.\n";

export const NOCTILUCA_PROMPT = "# Prompt: rebuild \"Noctiluca\" (a landing page that is a 3D space)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4**, with **no other runtime dependencies**, for a fictional \"house of moving light\" called **Noctiluca**: six rooms in a 1912 pumping station on the Tagus in Lisbon, each tuned to a light the sky only makes for minutes.\n\n**The page must not contain a 3D model. The page itself is the 3D space.** The visitor walks down the house's corridor: scrolling moves a camera through rooms, doorways and wall labels, and every wall is a live, moving gradient (think animated mesh gradients with grain).\n\n**Reference** (look and feel only): the live template at https://www.openlanding.page/noctiluca.\n\n## Brand\n\n- **UI palette, six colours only:**\n  - ink `#07060B` (page ground, door walls)\n  - lumen `#F3F0EA` (text, wall-label card stock)\n  - glow `#C9B8FF` (the one accent: solid buttons, focus rings, readouts)\n  - dusk `#8E889B` (muted text)\n  - glass `#16131F` (plaque glass at 88–95 %)\n  - ember `#FFA38F` (form errors only)\n\n  Make tints with `color-mix()`. The rooms' light colours are content, kept in one data file.\n- **Type (via `next/font/google`):**\n  - **Syne** 600/700 for display.\n  - **Schibsted Grotesk** for body.\n  - **Fragment Mono** (not preloaded) for eyebrows, labels and readouts.\n\n  Headings are never italic.\n- **Logo:** an arch-topped doorway outline in lumen, with a lilac pool of light on its floor and one lilac spark inside, plus \"NOCTILUCA\" in Syne 700 uppercase. **Favicon:** the same doorway on an ink rounded square.\n\n## Architecture: one camera, two renderers\n\n- **DOM in CSS 3D:**\n  - A tall scroll track (`7 × 160vh + 100vh`) holds a `position: sticky; height: 100vh; overflow: clip; perspective: P` stage.\n  - Inside it sits a 0×0 `preserve-3d` world at the stage centre, holding eight `section`s.\n  - JS writes only the world's transform: `translateZ(P) rotateX(pitch) rotateY(yaw) translate3d(0, 0, −cameraZ)`.\n- **WebGL2 behind it:** one full-screen fragment shader ray-casts the *same* corridor from the *same* camera, in the same units (CSS px, y down, z toward the viewer):\n  - `dir = normalize(screenXY, −P)`, rotated by `Ry(−yaw)·Rx(−pitch)`;\n  - intersect a box tunnel (walls at ±half-width, ceiling, floor);\n  - pick the room from the hit depth;\n  - shade it.\n- **Geometry** (in a tested `geometry.ts`, mirrored as CSS custom properties):\n  - fov 55° → P = 96.05 vh;\n  - rooms 2.6 P apart;\n  - each plaque P in front of its station, so it reads at exactly 1:1;\n  - each wall label 1.38 P in, on the opposite wall, turned ±24°;\n  - each doorway 1.7 P in;\n  - tunnel half-width `min(36vw, 66vh)`, ceiling −40 vh, floor +33 vh.\n\n  Name the depth variable `--nl-depth`, because `--nl-a…d` are the light stops.\n- **Doorways** are DOM, so they need no shader logic:\n  - a solid ink wall across the tunnel with an opening 0.92 × the half-width wide and 70 % tall;\n  - three 9 vh reveals (left, right and soffit, via `rotateY(±90deg)` and `rotateX(−90deg)`) lit by the next room's colour;\n  - the next room's numeral and name on the lintel.\n\n  An end wall closes the corridor 2.4 P behind the Exit plaque.\n\n## The walk (pure, unit-tested functions)\n\n- **`cameraAt(scroll)`:** per station stride (1.6 × viewport height), the first 30 % is a dwell, and the rest walks to the next station with smootherstep. The render eases toward it with `1 − e^(−9·dt)`. Pointer yaw/pitch is ±0.05 / ±0.035 rad on fine pointers.\n- **`planeOpacity(distance in P)`:** solid from 0.8 to 2.6 P; dissolving between 0.8 and 0.35 P as you walk through; a 0.28 \"ghost\" from 3.4 to 4.6 P (the next room, seen through the door); gone by 6 P.\n- **`revealAfter`:** in the wide rooms the label waits until its plaque has dissolved.\n- **Accessibility:** fade far planes with opacity plus `pointer-events: none`, **never `visibility: hidden`**, so tabbing still reaches them. `focusin` inside a room scrolls to that station. `#nl-*` links, `hashchange` and deep links on load map to station offsets.\n- **Room store:** a tiny external store emits only when the nearest room changes. React reads it with `useSyncExternalStore`; nothing re-renders per frame.\n\n## The light (shader)\n\n- **The core:** a domain-warped fbm \"mesh gradient\" through four stops per room, which flows like poured silk.\n- **Shaped per room:**\n  - **Blue Hour:** a sky ramp plus a warm horizon band low on the wall.\n  - **Aurora:** hanging curtains, green low and violet at the top edge, with vertical rays.\n  - **Noctiluca:** dark water, a swell line, and sparks whose brightness follows pointer speed and distance.\n  - **Alpenglow:** light held at the top of the wall.\n  - **Score:** the visitor's palette.\n  - **Visit:** a dim cone.\n- **Floor and ceiling:**\n  - the floor is dark and reflects the walls toward its edges;\n  - the ceiling is dark, with one cove light down the centre the whole length of the house.\n- **Finish:** exponential fog to ink (it keeps the centre dark, so text always sits on dark), a vignette, and ±0.5/255 dither. Render at half resolution and add an SVG feTurbulence grain overlay in CSS.\n- **Start policy (tested):**\n  - never under reduced motion or without WebGL2;\n  - on `requestIdleCallback` on desktop;\n  - on touch or narrow screens only after a **\"Turn the lights on\"** pill (`aria-pressed`).\n\n  A CSS \"poster\" (radial and linear gradients from the room's four stops, crossfaded per room) shows before and without WebGL. In flow mode the shader draws a flat field of the room in view.\n\n## Modes\n\n- **Corridor:** `(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)`. Set `data-nl-mode` on `<html>` from an inline script before first paint, with `suppressHydrationWarning`.\n- **Flow:** everything else. The same DOM stacked: an arched portal per room painted with its light, a glass plaque and the wall label. Plaques swing in on `animation-timeline: view()` (transform only). Under reduced motion it's fully static.\n\n## The eight stations\n\n1. **Foyer** (`#nl-foyer`):\n   - mono kicker \"Estação Elevatória nº 4 · Lisboa\";\n   - h1 \"A house made of **moving light.**\" (the last two words gradient-clipped);\n   - lead \"Six rooms in a 1912 pumping station on the Tagus, each tuned to a light the sky only makes for minutes…\";\n   - buttons \"Book a timed entry\" (solid) and \"Walk in →\";\n   - facts 6 rooms · 43 m of corridor · ≈ 40 min · Tue–Sun 10:00–20:00;\n   - a \"Scroll to walk in\" hint.\n2. **I · Blue Hour:** \"The twenty minutes after the sun.\" Label: Civil twilight, sun 0° to −6°, ≈ 460 nm, Lisbon June 21:05–21:38.\n3. **II · Aurora:** \"Curtains that answer the solar wind.\" Label: green line 557.7 nm, red line 630.0 nm, trace Tromsø 10 May 2024.\n4. **III · Noctiluca:** \"The sea, lit from inside.\" The only room that reacts to the pointer. Label: Noctiluca scintillans, ≈ 474 nm, 0.1 s flashes.\n5. **IV · Alpenglow:** \"The mountain keeps the sun after you lose it.\" Label: ≈ 610 nm, ≈ 400 km of atmosphere.\n6. **V · The Score Room:** \"Compose the next room.\"\n   - Presets Orchid / Glacier / Moss / Ember (`aria-pressed`).\n   - Range dials Hue 0–359, Drift 0–100, Bloom 0–100.\n   - A four-stop strip and a readout \"528 nm · drift 0.30 · bloom 46%\". Build the stops in OKLCH (L 0.14 / 0.34 / 0.64 / 0.90, hue +0/+18/+38/+70), gamut-clamped. Dominant wavelength comes from hue anchors 30→620, 65→595, 100→575, 145→530, 195→490, 265→465, 300→420; anything outside is \"purple line\".\n   - The dials drive the shader uniforms live.\n7. **VI · Visit:** \"Come in from the street.\"\n   - Hours: Tue–Thu and Sat–Sun 10:00–20:00 (last entry 19:20), Friday to 23:00 (last entry 22:20), closed Monday.\n   - A timed-entry form:\n     - day (not in the past, not Monday);\n     - 20-minute slot radios (late Friday slots from 19:40 are dashed);\n     - a guests stepper 1–8;\n     - email.\n   - €18 a guest, €22 late Fridays; the live total reads \"3 × €18 = €54, paid at the door\".\n   - Errors: \"Pick a day to visit.\" / \"That day has already gone.\" / \"The house is closed on Mondays.\" / \"Choose an entry time.\" / \"Book for 1–8 guests.\" / \"Enter an email for your tickets.\"\n   - Success, as a focused `role=\"status\"`: \"Held: 3 guests on Tue 27 Oct at 12:00, €54 at the door. Tickets go to …\". **No network request.**\n   - A building label on the far wall.\n8. **Exit:** logo with tagline, \"The light keeps moving after you leave.\", footer nav, address, ©.\n\nPlaque sides alternate: left, right, left, right, then the wide rooms on the left.\n\n## Chrome\n\n- **Top bar:** a floating glass pill with the logo, numbered room links (`aria-current=\"location\"`) and a \"Book entry\" button.\n- **Depth rail (right, ≥ 900px):** ticks F · I–VI · E, a glowing marker that moves every frame, and a readout \"III · Noctiluca / 21.6 m\" (7.2 m per room). A separate polite live region announces the room on arrival.\n\n## Images\n\nFive documentary 3:2 field-note photos on the labels: `blue-hour-tagus`, `aurora-tromso`, `noctiluca-shore`, `alpenglow-peaks`, `building-exterior`. Two optional muted 6 s loops use them as posters. Until they exist, render room-tinted labelled placeholders.\n\n## Quality bar\n\n- Only `transform` and `opacity` animate in the DOM. UI transitions run 120–200 ms on `cubic-bezier(0.23, 1, 0.32, 1)`. Presses scale to 0.97; hover only on fine pointers.\n- One h1. Every control is labelled. Focus rings are 2px glow. AA contrast throughout.\n- No horizontal overflow at 375px. Use `overflow-x: clip`, never `hidden`, on html and body.\n- Unit tests cover the geometry, opacity curves, room-at-depth, start policy, score maths, slots and validation. E2e tests cover the walk, deep links, focus walking the camera, the mixer, the form, the phone tap-to-light and reduced motion (no canvas, no corridor).";
/* __NOCTILUCA_PROMPT_END__ */

/* __IRIDIA_PROMPT_START__ */
export const IRIDIA_PROMPT = "# Prompt: rebuild \"IRIDIA\" (3D Prismatic Landing Page with Live Moving Gradients)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + WebGL2** for a fictional kinetic light studio and optical architecture foundry called **IRIDIA** (tagline *\"Spatial chromatology & kinetic gradient physics\"*, motto *\"Light held in tension.\"*). The studio engineers large-scale borosilicate crystal pavilions and kinetic digital light installations across Zurich, Kyoto, and Basel.\n\n**The page must not contain a generic 3D model widget. The landing page itself is a 3D prismatic space.** The entire interface exists within a 3D coordinate system with dynamic depth, camera pitch and yaw, parallax strata, and volumetric interactive gradient fields inspired by fluid optical physics (similar to gradients.sh but built as an original WebGL2 procedural engine).\n\n## Brand Rules\n\n- **Eight colours only:**\n  - obsidian `#0A0B10` (ground / ink)\n  - prism `#F5F3EF` (paper / primary text)\n  - hyperion `#00F0FF` (the primary radiant accent: laser cyan, 480nm)\n  - chroma `#FF3366` (secondary accent: spectral magenta, 650nm)\n  - starlight `#FFE600` (tertiary accent: sodium amber, 589nm)\n  - glass `#141724` (smoked crystal plaque / HUD surface)\n  - specular `#8D93A8` (muted steel hairline, coordinates, telemetry)\n  - flare `#FF4D00` (high thermal / error / warning)\n\n  All intermediate tints are made with `color-mix()` of these eight hexes. Headings are never italic.\n- **Type (via `next/font/google`):**\n  - **Space Grotesk** 500/700 for display and headings.\n  - **Plus Jakarta Sans** 400/500/600 for body text.\n  - **JetBrains Mono** 400/500 for technical coordinates, wavelengths, readouts and code.\n- **Mark & Logo:** An equilateral crystal prism viewed at an angle with internal total reflection lines and a 480nm hyperion refraction spark at the apex.\n\n## Architecture: Dual-Renderer Spatial 3D\n\n1. **DOM in CSS 3D:**\n   - Perspective container (`perspective: 1200px`) holding the sections as faceted 3D planes at calibrated Z-depths and subtle rotation angles.\n   - Mouse movement imparts subtle inertial pitch and yaw to the entire 3D stage.\n2. **WebGL2 Live Gradient Canvas:**\n   - Fixed background shader calculating Navier-Stokes curl noise fluid advection, Cauchy chromatic dispersion ($n(\\lambda) = A + B/\\lambda^2$), mouse velocity ripples, and film grain dither.\n   - Supports 5 spectral presets: Solar Flare, Deep Borealis, Liquid Mercury, Neochrome Velvet, Supernova.\n   - Pauses or settles under `prefers-reduced-motion` with an accessible static fallback.\n\n## Key Sections & Mechanics\n\n1. **Spatial Navigation Bar:** Fixed frosted glass pill with brand mark, coordinates (`47.3769° N · 8.5417° E`), live wavelength ticker, section anchors, and \"Synthesize\" CTA.\n2. **The Prism Pavilion (Hero):**\n   - Eyebrow: `OPTICAL FOUNDRY · ZURICH & KYOTO · ARCHITECTURAL SCALE`\n   - Monumental h1: `The spatial architecture of kinetic light.`\n   - Lead copy, primary \"Synthesize Waveform\" button and \"Explore Chambers\" button.\n   - Live telemetry bar: Refraction $n_D = 1.618$, Dispersion $V_d = 64.2$, Flux $1,240\\text{ lm/m}^2$.\n3. **The Spectral Chambers (Zones):**\n   - Four distinct architectural zones: Phase 01 Refraction, Phase 02 Dispersion, Phase 03 Interference, Phase 04 Luminescence.\n   - Each with optical diagrams, nanometer specifications, and live gradient portal windows.\n4. **Exploded 3D Optics Dissection:**\n   - Interactive 3D layer separation: Substrate ($+120\\text{px}$), Nematic Lattice ($+40\\text{px}$), Diffraction Grating ($-40\\text{px}$), Quantum Dot Film ($-120\\text{px}$).\n5. **The Spectral Synthesizer (Signature Mechanic):**\n   - Live interactive gradient workbench with sliders for Dispersion, Turbulence, Fluid Speed, and Chromatic Spread.\n   - Preset buttons, live SVG spectral distribution curve, and instant CSS/GLSL code generator with copy button.\n6. **Architectural Installations:**\n   - Basel Spiral Refractor (12m dichroic glass fins), Kyoto Spectral Solarium (reflecting pool + micro-lenses), Reykjavik Chromatic Monolith (subarctic geodesic dome).\n7. **Commission Intake Form:**\n   - Client-side validated consultation request (name, email, installation scale, architectural space, target wavelength) with accessible error feedback and instant success confirmation without network calls.\n8. **Colophon Footer:** Technical coordinates, copyright, legal disclaimer, and legal entity registry.\n\n## Quality Bar\n\n- Only `transform` and `opacity` animate.\n- Zero layout shift (CLS = 0). Root `overflow-x: clip`.\n- Under `prefers-reduced-motion`: 3D canvas is static or bypassed; DOM transforms are planar; full content is immediately visible.\n- Folder isolation: zero external project imports outside `src/app/(iridia)/`.\n- Comprehensive unit tests covering optical physics maths, preset calculations, state store, and form validation.\n";
/* __IRIDIA_PROMPT_END__ */
/* __AUBADE_PROMPT_START__ */
export const AUBADE_PROMPT = "# Prompt: rebuild \"AUBADE\" (the overnight sleeper, a window you scroll through)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional overnight sleeper train called **AUBADE** (slogan *\"Leave at dusk. Wake somewhere else.\"*). It runs from Paris-Gare de Lyon at 19:12 to Venezia Santa Lucia at 09:48: 9 carriages, 38 cabins, 1,128 km, Thursdays and Sundays. *Aubade* is a dawn song.\n\n**The central idea: a night train is seen through its window, so the page is the window.** In the signature section, vertical scroll becomes the train moving sideways. Four landscape layers drawn as **flat SVG colour fields** slide past at different rates, and five legs of the night take over the glass in turn: claret dusk over Burgundy, the Jura's fir forest, the Simplon tunnel, Lago Maggiore by moon, and apricot dawn on the lagoon. The mood is hushed, nocturnal, saturated, unhurried and tailored: luxury quiet, built from bold colour fields.\n\n**Reference (look and feel only):** the live template at https://www.openlanding.page/aubade.\n\n## Brand rules\n\n- **Six colours only**, used as large flat fields, never as gradients between fields. Make tints only with `color-mix()` of these:\n  - nuit `#161233` (ink, page ground, the night field)\n  - linen `#F3ECDF` (paper, text on dark, cabin stock, plaques)\n  - claret `#8E1F3A` (the single action colour for CTAs, and the dusk field)\n  - dawn `#F2B37A` (the dawn field; eyebrows, statuses and tunnel lamps on nuit; never text on linen)\n  - sapin `#1F4A3F` (the forest field, the dining-car section)\n  - lac `#3E6FA8` (the lake and lagoon; large type only on it)\n- **Type (via `next/font/google`, with distinct variable names):**\n  - **Gloock** 400 for display (hero `clamp(52px, 7vw, 124px)`, line-height 0.92).\n  - **Albert Sans** 400–600 for body text, 17px / 1.6.\n  - **Red Hat Mono** (variable, not preloaded) for times, km, voiture numbers and the departure board: 12px, uppercase, 0.12em tracking. Don't pass a weight list for this family; Turbopack fails on it.\n- **Corners:** windows, photos and cards are rounded like carriage windows (`clamp(22px, 3vw, 44px)`; cards 18px). Buttons, inputs and plaques are near-square (2–3px).\n- **Logo:** a rounded-square carriage window (`currentColor`) with a sun half-risen on a rail line (`--au-sun`, dawn on nuit and claret on linen), plus a second shorter rail. The wordmark is \"AUBADE\" in Gloock with 0.16em tracking. Provide `brand/Logo.tsx` (Mark plus lockup), `icon.svg` and a 1200×630 `opengraph-image.tsx`.\n- **Voice:** unhurried and timetable-exact. Use times (`19:12`), km (`1,128 km`) and euros (`€1,180`). Never use \"luxury experience\", \"unforgettable\", \"bucket list\" or exclamation marks.\n\n## Page\n\n1. **Header** (fixed): the lockup; nav links in mono (The Line, Berths, Dining car, The Night, Departures) with **one dawn indicator that glides** between links (transform `translateX` + `scaleX`) and follows hover and the active section; and a claret \"Reserve a berth\" button. It compacts after 80px (blurred nuit backdrop), hides on scroll-down and returns on scroll-up. A 1px rail at the bottom fills with page progress, and a small claret train rides it. On phones a toggle (☰ → ×) opens a full-screen claret panel through a `clip-path: circle()` from the toggle. Links stagger in, body scroll is locked, focus is trapped, and Escape closes the panel.\n2. **Hero:** an eyebrow (\"Paris 19:12 → Venezia 09:48 · Thursdays & Sundays\"); the h1 \"Leave at dusk. / Wake somewhere else.\" with two masked lines that overlap the window; a lead; a magnetic claret CTA and a ghost \"See the line\" button; and a big rounded **window showing the dusk scene**, which glides on its own (layer loops of 34–220 s, the sun sinking over 14 s, paused off-screen). A **linen window blind lifts** on load. A \"Next departure\" plaque shows the first departure with berths left. Below are four facts: 1,128 km · 9 · 38 · 14 h 36.\n3. **The Line (the mechanic):** a 560vh track with a sticky 100svh stage holding the window, an enamel plaque (leg n of 5, from → to, title), a clock and km readout, the leg's note, a **timetable rail** (8 stations, dots at their positions, a claret train that slides along, a dawn fill) and controls (prev and next buttons, plus a range input labelled \"Travel the line\").\n   - **Stations** (position · time · km): Paris-Gare de Lyon 0 · 19:12 · 0; Dijon-Ville .20 · 20:51 · 315; Vallorbe .33 · 23:04 · 505; Brig .42 · 01:28 · 715; Domodossola .56 · 01:58 · 757; Stresa .64 · 03:15 · 797; Verona Porta Nuova .78 · 06:22 · 1,003; Venezia Santa Lucia 1 · 09:48 · 1,128.\n   - **Legs:** dusk [0, .20), forest [.20, .42), tunnel [.42, .56), lake [.56, .78), dawn [.78, 1].\n   - **Pure, unit-tested maths:** `progressFromOffsets` (cached offsets, `clamp((scrollY − top) / (height − viewport))`); `legAt` and `legProgress`; `clockAt` (interpolates minutes between stations across midnight and never runs backwards); `kmAt`; `layerShift(p, rate) = (p × rate × 300) mod 50`, applied to 200%-wide layers whose artwork repeats every 50%; `tunnelMouth(p)` → `{enter, exit}` ramps over 0.04 either side of the tunnel; `stepTarget(p, ±1)` for keyboard steps.\n   - **Rendering:** each scene is server-rendered SVG with a sky, a sun or moon (positioned by `--au-leg-t` in container units), and detail, far, mid and near layers (rates 0.2 / 1 / 2.2 / 4.5; the tunnel lamps run at 9). One rAF loop writes `--au-p`, `--au-leg-t`, `--au-s0…s4`, `--au-enter` and `--au-exit` to the stage and sets `data-leg`. React state changes only when the leg changes (for the `aria-live` plaque). The clock and km are written with `textContent`. Scenes cross-fade with opacity.\n   - **Signature moment, the Simplon:** a dark tunnel mouth slides across the glass from the right (`translateX((1 − enter − exit) × 102%)`) and fades once inside, so amber lamps stream past fast. A reading-lamp reflection blooms on the glass (opacity `enter × (1 − exit)`). At Domodossola the dark leaves to the left onto the moonlit lake.\n   - The range input scrolls the page (scroll stays the single source of truth). ←/→ step legs. Space and Enter are never stolen.\n   - **Static mode:** an inline script sets `html[data-au-motion=\"live\"]` only when JS runs and motion is allowed. Otherwise the track is hidden and **five finished windows** with their plaques and notes render instead.\n4. **Berths** (linen field, blinding down over the night): three tilt cards in nuit, sapin and claret. Voiture 3 · Couchette Privée, \"A berth of your own\", 190 × 80 cm, €390, 12 cabins. Voiture 5 · Cabine, \"Two, stacked\", 2 × 190 × 80 cm, €640, 16 cabins. Voiture 7 · Grand Lit, \"The double\", 200 × 140 cm with a private shower, €1,180, 10 cabins. Fares are per cabin, with dinner and breakfast included. Each card has a 4:3 photo, specs, a price and \"Choose this berth\" (which pre-selects the form).\n5. **Dining car** (sapin): the title, a lead, a 3:2 photo (blind wipe plus scroll parallax), count-up stats (2 seatings · 38 covers · 24 mo Comté) and a timed menu (19:40, 20:30, 21:15, 22:40, 07:10, 08:30) whose vertical rule draws in.\n6. **The Night:** three sticky full-height colour cards (claret 21:30 Turndown, nuit 00:00 The quiet hour, dawn 08:15 The bell), each with a huge Gloock time and a 4:5 photo. As the next card covers one, it scales to .94 and dims (`--cover` from one rAF loop).\n7. **Departures** (nuit): month tabs (November 2026, December 2026, January 2027) with a gliding indicator and arrow-key support, and a departure board table (date, departs, arrives, berths, status, Reserve →). Every Thursday and Sunday is listed, with deterministic availability (open, few left, complet). 24 Dec is \"Réveillon dinner on board\" and 31 Dec is complet (\"Arrive for Capodanno\"). Rows slide in the direction of the month change, and every character **split-flaps** in (`rotateX(-90deg)` → 0, staggered).\n8. **Reserve** (linen): a **live ticket** on the left (a claret band with the mark, 19:12 → 09:48, date, berth, Voiture · Cabine, guests, name, and a fare stub) and the form on the right: a departure select grouped by month (complet nights disabled), berth radio cards, a guests segment (two is disabled for the couchette), floating-label name and email fields with a drawn check when valid, and optional notes (280 characters max). Validation is client-side and tested. Invalid fields shake once and their messages slide down. Submit morphs to \"Coupling the carriages\" with a shuttling dot, then the form is replaced by a nuit success panel; the ticket tilts, is **punched twice** and **stamped \"Validé\"** with a spring. No network request.\n9. **Footer** (claret): a gliding marquee of station names (it pauses off-screen, on hover and on focus), the slogan set huge, the lockup with an address, links, timetable footnotes, and \"AUBADE is a fictional rail company\".\n\n## Motion\n\n- **Personality:** soft and luxurious, with one cinematic set piece. The verbs are **glide** and **settle**. Put the tokens in `@theme`: ease-out `cubic-bezier(.22,1,.36,1)`, expo `cubic-bezier(.16,1,.3,1)`, in-out `cubic-bezier(.65,0,.35,1)`, a spring `linear(0, .4 9%, .86 22%, 1.04 33%, 1.01 46%, .995 62%, 1)`, and durations of 90 / 200 / 520 / 950 / 1400 ms with a 90 ms stagger.\n- **Reveals** (one shared IntersectionObserver flips `data-in`): mask (headlines), blind (photos and fields), rise, slide (eyebrows), cascade (cards), draw (rules), count-up, and flap (the board). Hidden states exist only under `html[data-au-motion=\"live\"]`, and there's a `<noscript>` override.\n- **Load:** the header drops in at 150 ms, nav links stagger 50 ms apart, the blind lifts, the headline masks rise at 300 and 420 ms, and the lead, CTAs, plaque and facts follow from 700 ms. Everything uses CSS keyframes with `backwards` fill.\n- **Scroll:** Lenis on desktop fine pointers only. Where `animation-timeline: view()` is supported, the hero window scales and dims on exit, and the linen and sapin fields blind down on entry.\n- **States:** buttons fill from the side and their labels roll, with press at `scale(.97)` and a spring release; cards lift and tilt ±6° with a lamplight spotlight, and their siblings dim; links' underlines draw in and exit to the right. Under reduced motion nothing animates and the page looks finished.\n\n## Quality bar (must hold)\n\n- Animate only `transform`, `opacity` and `clip-path` (plus stroke-dashoffset for the check). CLS is 0, and the root has no horizontal overflow at 375px.\n- One h1, landmarks, real buttons and links, AA contrast, visible focus rings, and `aria-live` used only for leg names.\n- Folder isolation: import only npm packages (`lenis`) and files inside `src/app/(aubade)/`. Register the six-colour palette in `scripts/templates.config.ts`.\n- Structure: `brand/`, `content/` (typed data with tests), `line/` (the mechanic with `journey.ts` and tests), `motion/` (math plus tests, Reveals, Magnetic, TiltCard, Marquee, CountUp, SmoothScroll), `sections/`, `forms/` (booking rules with tests, the form and the ticket), and `assets.tsx` with labelled placeholders for seven in-carriage photos.\n- Playwright covers the window mechanic, the slider and keyboard, reveals, hover, departures, the form, hash links, the phone menu, and reduced motion (the loop never mounts).\n";
/* __AUBADE_PROMPT_END__ */

/* __SATSUMA_PROMPT_START__ */
export const SATSUMA_PROMPT = "# Prompt: rebuild \"Satsuma\" (a short-reel marketplace with a curved video wheel)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional marketplace called **Satsuma**, where small brands hire handpicked makers for short vertical product reels. Slogan: *\"Reels that land, made by hand.\"* A satsuma peels into snackable segments, which is the same idea as a short clip, so packs are sold \"by the segment\" and the logo is a satsuma seen from the top.\n\n**The central idea: the reels sit on the inside of a cylinder, so the hero is a curved video wheel.** Ten tall cards drift right to left, you can fling them with the pointer or a finger, and each card's width, edge heights and lean come from where it sits on the curve. The look is soft, airy, handmade, juicy and confident.\n\n**Reference (look and feel only; build your own):** the live template at https://www.openlanding.page/satsuma.\n\n## Brand rules\n\n- **Six colours only.** Make tints only with `color-mix()` of these:\n  - paper `#FFF6EA` (the page)\n  - ink `#1F1520` (text)\n  - aubergine `#3A1D4A` (the primary action, the dark bands)\n  - satsuma `#FF7A2F` (the one accent: fills, rings, strokes; never small text)\n  - apricot `#FFD9B0` (tints, card ground)\n  - leaf `#2F5D3A` (rare: the logo leaf, scene foliage)\n- **Type (via `next/font/google`, distinct variable names):**\n  - **Bricolage Grotesque** 600/700/800 for display (`--font-bricolage`), tracking −0.035em.\n  - **Inter** 400/500/600 for body and UI (`--font-inter-body`).\n- **Corners:** pills for buttons, 28–32px rounding for cards, 16px for inputs. No hard edges.\n- **Logo:** a satsuma from the top (an orange circle with six faint segment lines, a centre dot, one leaf) plus the wordmark \"satsuma.\" in Bricolage 700 with the full stop in satsuma. Provide `brand/Logo.tsx` (Mark plus lockup), `icon.svg` and a 1200×630 `opengraph-image.tsx`.\n- **Voice:** warm, plain and specific: \"6, 12 or 24 reels\", \"first reels in 5 days\", \"$70 a reel\". Never \"game-changing\", \"supercharge\" or exclamation marks. Fruit puns are allowed once per section.\n\n## The hero is one 1440×1080 frame\n\n`--u = min(100vw / 1440, 100svh / 1080)`, and every element is placed in frame units, so the composition scales as one picture. Use `max()` floors on small text so nothing falls under 12–13px.\n\n- **Top bar:** the logo at (37, 36); nav \"Makers · How it works · Packs · Brief · Contact\" at x = 505 (31u gap, 16.4u); a white \"Log in\" pill 92×40 at (1211, 29) and an aubergine \"Sign up\" pill 97×40 at (1304, 29).\n- **Headline:** centred at top 176, 88u / 92u, Bricolage 700, tracking −0.035em (−0.022em on line 2): \"Reels that land, / made by hand.\"\n- **Subline:** centred at top 394, 20.8u / 32u, muted ink, three lines.\n- **Marks (no hand-writing, no arrows):** a round **seal** at (1196, 292), 150u wide: an apricot disc with \"HANDPICKED MAKERS · PEELED BY HAND ·\" set on a circle (`textPath`, Inter 600, aubergine) that turns once every 30s around a small satsuma mark; a **leaf sprig** at (206, 344), 116u wide: a leaf-green stem that draws itself, three leaves that unfurl in turn, growing out of a satsuma wedge; and a **trust line** centred under the button at top 994: a small satsuma drop and \"Free to brief · a maker replies within 24 h\".\n- **CTA:** an aubergine \"Make a Reel\" pill 172×58 on a satsuma plate (a pill 190×74 at (626, 901)). The pill sits 7u up and to the left of the plate so the plate peeks out below and to the right, and it springs down onto the plate on hover, focus or press. The pill is magnetic on fine pointers.\n- **Wheel:** a full-viewport row behind the copy, cards clipped by the viewport edges.\n\n## The mechanic: the reel wheel (pure maths, unit-tested)\n\nEverything is in `wheel/geometry.ts` (no DOM, no React) and `wheel/momentum.ts`.\n\n- **Profile (desktop):** centre 720, halfW 706, pitch 196, baseW 170, growW 48, baseH 280, growH 92, cy 687, cyLift 12, push 0.083, radius 15.\n- **Position:** cards sit on an even 196u pitch. With `t` the unpushed offset from the centre, the centre is `x = 720 + t·(1 + 0.083·(t/706)²)`, which keeps a ~26u gap even at the rim.\n- **Width:** `w = 170 + 48·d²`, where `d = |x − 720| / 706`.\n- **Edge heights:** each vertical edge is `280 + 92·q^2.6`, where `q` is **that edge's own** normalised distance, so the outer edge is taller than the inner one and the card leans like the inside of a cylinder.\n- **Vertical centre:** `687 − 12·d²`.\n- **A card is a rounded quad:** four corners, each rounded with a quadratic curve (radius 15u, clamped to half an edge), written as `clip-path: path('…')` every frame. No drop shadow. A small frosted round play icon sits at each card's bottom-left.\n- **Looping:** `layoutCards(profile, offset, count, bend)` wraps `t = wrap(i·pitch + offset + period/2, period) − period/2`, so one full period maps every card back onto itself. `cardCount()` returns ten on the 1440 frame and more (always even) on wider screens, so the seam stays off-screen.\n- **`bend` (0–1):** 0 is a flat row of identical 170×280 cards; 1 is the full cylinder. On load, `assembleBend(elapsed)` eases it from 0 to 1 over ~1.7s (450ms delay), so the wheel **assembles from a flat row into its arc**. This is the signature moment.\n- **Drift:** −50 units per second (right → left).\n- **Drag:** the row follows the pointer 1:1. Keep pointer samples for the last ~200ms and compute `flingFrom(samples)` over the last 90ms, clamped to ±4,200 units/s.\n- **Coast:** after release, the fling decays so that 5% of its speed remains after one second (`v·0.05^dt`, frame-rate independent, snapping to 0 under 2 units/s), and the drift carries on underneath.\n- **Cursor:** `grab` and `grabbing`. `touch-action: pan-y` so vertical page scroll still works on phones. Arrow keys nudge (±520 units/s).\n- **One rAF loop** writes every card's `transform`, size and clip-path. It stops completely when the wheel is off-screen. React state holds only the card count.\n- **Phones (≤ 820px):** the same wheel on a 640-unit scale in a 250px band with its own profile (centre 320, pitch 172, base 150×290, cy 205).\n- **First paint without JS:** server-render the cards at rest in desktop geometry through `calc(N * var(--wu))`, so the page is finished before hydration and for no-JS visitors.\n\n## Card media: ONE video for all ten\n\n- All ten cards read from a single 16:9 **5×2 grid** video (tiles of 384×540, edge to edge), so it downloads once. Tile order, row-major: sneaker, skincare splash, latte pour, headphones, plant shop, florist bouquet, pottery wheel, serum splash, latte top-down, headphones on a stand.\n- Inside each clipped card, place a `<video>` (muted, looped, `playsInline`) sized 5 × tile width by 2 × tile height and offset to its tile, where `tileH = max(cardH, cardW / (384/540))` (`tileLayout()` is pure and tested). Resync any video that drifts more than 0.15s from the first, and fade each in when its first frame is ready.\n- **Until clips exist** (`REEL_CLIP` in `wheel/reel-media.ts` is `null`), each card plays a looping scene drawn in SVG, one per tile (a bobbing sneaker, a splashing skincare bottle, a latte pour that draws a heart, a pulsing pair of headphones, swaying plants, a bouquet, a pottery wheel, a serum drop, a swirling top-down latte, a glowing headphone stand). Colour comes only from palette classes; every loop is a transform animation, paused off-screen and under reduced motion.\n- **Reduced motion:** no entrance, no drift, no coast, no video, no scene loops. The wheel is the finished cylinder and can still be dragged.\n\n## The page after the hero\n\n1. **A band** (aubergine, rounded top) that **slides over the pinned hero**: the hero is `position: sticky` and scales to 0.95 and dims as the band covers it (one rAF writes `--sa-out`). It holds a marquee of product categories (Sneakers · Skincare · Coffee · Houseplants · Headphones · Florals · Ceramics · Serums · Candles · Cookware) that pauses on hover, focus and off-screen.\n2. **How it works** (`#how`): headline \"Brief it. Match it. Peel off your reels.\" (the last words highlighted with a satsuma swash). Three apricot cards: 01 Send a brief (60 sec), 02 Meet your maker (24 h), 03 Peel off your reels (5 days). Each figure counts up (final value in a visually hidden span). Hand-drawn connector arrows between the cards draw as they reveal.\n3. **Makers** (`#makers`): six tilt cards in a 3-column grid. Each has a looping scene (or a `Picture` once `maker-<id>` images exist), a \"from $90 / reel\" tag, a name, a craft and a city, a one-line style note, three stats (rating, reels shipped, turnaround) and a \"Brief {first name}\" link that pre-fills the form. Makers: Imani Okafor (sneakers, Lagos), Tove Lindqvist (skincare, Malmö), Mateo Ruiz (coffee, Valencia), Hana Sato (ceramics, Kyoto), Priya Nair (florals, Pune), Jonas Weber (audio gear, Leipzig).\n4. **Packs** (`#packs`): \"Buy reels by the segment.\" Three cards, each with a satsuma cut into as many wedges as it has reels (`segmentWedges()`, pure and tested): Quarter · 6 reels · $480 ($80 a reel, first reels in 5 days); **Half · 12 reels · $840 ($70 a reel, 7 days; the aubergine \"Most picked\" card)**; Whole · 24 reels · $1,440 ($60 a reel, 12 days). The wedges pop in one by one.\n5. **Brief** (`#brief`, aubergine): \"Tell us what to peel.\" with facts (24 h to a match, 9:16 vertical, $0 to brief) beside a paper form card: floating-label Brand name and Work email, a \"What do you sell?\" select, a radio row of the three packs, and an optional note (280 characters). Rules live in `forms/brief.ts` and are unit-tested: brand ≥ 2 characters, a valid email, a listed category and pack, note ≤ 280. Invalid fields shake once and their messages slide down; focus goes to the first error. Submit morphs to bouncing dots, then the form is replaced by a confirmation whose satsuma fills wedge by wedge, with a stable reference like `SA-H3K9`. **Never send a network request.**\n6. **Footer** (ink): the lockup, a line of copy, an email, two link columns and \"A fictional brand for a landing-page template\".\n\n## Motion\n\n- **Personality:** soft and organic, with the verbs **glide** and **settle**, at expressive intensity. Put the tokens in `@theme`: ease-out `cubic-bezier(.22,1,.36,1)`, expo `cubic-bezier(.16,1,.3,1)`, in-out `cubic-bezier(.65,0,.35,1)`, a spring `linear(0, .4 9%, .86 22%, 1.04 33%, 1.01 46%, .995 62%, 1)`, and durations of 90 / 180 / 420 / 850 / 1100 ms with an 80 ms stagger.\n- **Load (CSS keyframes, so it runs before hydration and shifts nothing):** the header items drop in at 150ms (staggered 55ms), each headline line rises out of a blur at 380 and 520ms, the subline follows at 760ms, the wheel rises while it assembles into its arc, the CTA scales in at 1150ms, the sprig stem draws from 1400ms while its leaves unfurl, the seal pops at 1500ms and the trust line fades in at 1600ms.\n- **Reveals** (one shared IntersectionObserver flips `data-in`): mask-rise (headlines), rise (leads), cascade (cards and facts), scale (the form card), draw (eyebrow rules, connectors), count-up, and a clip-path wipe with an inner scale settle (maker media). Hidden states exist only under `html[data-sa-motion=\"live\"]`, and there is a `<noscript>` override. Never observe an element that is itself clipped to nothing; key a wipe off a revealed ancestor.\n- **Scroll:** Lenis on desktop fine pointers only. The header compacts after 80px (blurred paper strip), hides on scroll-down and returns on scroll-up, and fills a hairline rail with page progress. One indicator glides between nav links. The mobile menu opens through a `clip-path: circle()` from the toggle, with staggered links, scroll lock and a focus trap.\n- **States:** buttons fill from the left and their labels roll, press at `scale(.97)` with a spring release, and CTAs are magnetic; maker cards tilt ±6° with a following spotlight, lift 6px and dim their siblings; pack cards lift and dim siblings; links draw their underline; inputs animate their focus ring.\n- **Ambient (at most three at once, paused off-screen):** the wheel's drift, the seal's turn, the marquee, and the scene loops.\n\n## Quality bar (must hold)\n\n- Animate only `transform`, `opacity`, `clip-path` and stroke offsets (a short one-shot blur on entrances is fine). CLS 0, and no horizontal overflow at 375px.\n- One h1, landmarks, real buttons and links, AA contrast (satsuma is a fill, never small text), visible focus rings and a labelled carousel region.\n- Folder isolation: import only npm packages (`lenis`) and files inside `src/app/(satsuma)/`. Register the six-colour palette in `scripts/templates.config.ts`.\n- Structure: `brand/`, `content/` (typed data with tests), `wheel/` (geometry, momentum, the wheel, scenes, media), `motion/` (math plus tests, Reveals, ScrollVars, Magnetic, TiltCard, Marquee, CountUp, SmoothScroll), `sections/`, `forms/` (rules with tests, the form) and `assets.tsx` with labelled placeholders.\n- Playwright covers the cylinder, the drift, drag and coast, keyboard, the hero coordinates, reveals, hover, form pre-fill, validation and success, hash links, the phone menu and band, reduced motion (no drift, no video, everything visible), and no-JS.\n";
/* __SATSUMA_PROMPT_END__ */

/* __BATHYS_PROMPT_START__ */
export const BATHYS_PROMPT = "# Prompt: rebuild \"BATHYS\" (Autonomous Hadal Submersible Showcase with Live Hydrostatic Telemetry)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page and oceanographic telemetry showcase in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional autonomous deep-ocean robotics foundry called **BATHYS** (tagline *\"Autonomous Hadal Exploration Vehicles · Calibrated to 11,000 Metres\"*, slogan *\"Calibrated for the crushing dark.\"*). The foundry manufactures Grade-5 titanium uncrewed submersibles in Brest and Monterey that explore the Mariana, Puerto Rico, and Kermadec trenches.\n\n**The central metaphor: The ocean is stratified into vertical bathymetric depth zones where light vanishes and hydrostatic pressure reaches 1,100 bar, so the page is an instrumented vertical dive to 10,928 metres.** A pinned hydrostatic telemetry stage scrubs depth, pressure in bar ($P = \\nho g h$), solar irradiance extinction, and live procedural active sonar returns as the visitor dives through the Epipelagic, Mesopelagic, Bathypelagic, Abyssopelagic, and Hadopelagic zones.\n\n**Reference:** The live template at https://www.openlanding.page/bathys and the brand board palette below.\n\n## Brand Rules\n\n- **Eight colours only:**\n  - trench obsidian `#03070D` (ink: canvas ground, deepest hadal darkness)\n  - bathypelagic navy `#0A1526` (dark slab: section cards, telemetry panels)\n  - hull titanium `#EDF5FA` (paper: primary typography, crisp vector lines)\n  - siphonophore cyan `#00E5FF` (primary accent: bioluminescence, active acoustic beam)\n  - acoustic amber `#FF9E1B` (secondary accent: sonar alerts, critical hadal threshold)\n  - pressure glass `#122338` (tint: instrument bezels, card borders)\n  - hydrographic slate `#546E8A` (hairlines: bathymetric contour rules, grid ticks)\n  - subsea mist `#8DA8C2` (muted: secondary descriptions, specifications)\n\n  All intermediate tints are made with `color-mix()` of these eight hexes. Headings are never italic.\n- **Type (via `next/font/google`):**\n  - **Chakra Petch** 600/700 for display and technical headings.\n  - **Sora** 300/400/600 for high-density readable body copy.\n  - **Share Tech Mono** 400 for telemetry readouts, coordinates, and naval metadata.\n- **Mark & Logo:** An equatorial titanium pressure hull sphere with flange notches and a directional acoustic bathymetric transducer beam sending out a 45-degree sound pulse.\n\n## Key Sections & Mechanics\n\n1. Fixed Telemetry Header HUD\n2. Hero Section (11,000-metre breach)\n3. The Hadal Descent Stage (0 to 10,928 m)\n4. Procedural Sonar Radar (HTML5 Canvas)\n5. Vehicle Architecture (Exploded Titanium Sphere)\n6. Sensor Suite (Multibeam Sonar, CTD Probe, Raman Laser)\n7. Field Operations Dossiers (Mariana, Puerto Rico, Kermadec)\n8. Charter & Payload Intake Form\n9. Colophon & Hydrographic Registry Footer\n";
/* __BATHYS_PROMPT_END__ */

/* __KINETIC_PROMPT_START__ */
export const KINETIC_PROMPT = "# Prompt: rebuild \"KINETIC\" (autonomous 3D delivery journey megamarket)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Three.js** for a fictional autonomous e-commerce marketplace called **KINETIC** (tagline: *\"Megamarket drops, packed by robots, delivered by hand.\"*).\n\nThe page features an interactive **3D Delivery Journey** inspired by HighwayTMS and a smooth, tactile aesthetic inspired by Satsuma and Fallow: a real-time procedural 3D electric delivery truck (**Unit 104**) travels a 1,400-meter paved highway route from the origin distribution yard in Chicago to a Dallas doorstep delivery. Five pinned presentation chapters synchronize narrative copy, catalog deals, and order telemetry with the moving 3D vehicle, accompanied by a projected 3D pill HUD tag and dynamic SVG bezier connector curve.\n\n**Reference:** The live template at `https://www.openlanding.page/kinetic`.\n\n## Brand rules\n\n- **Seven colours only.** Make tints only with `color-mix()` of these:\n  - cream paper `#FAF7F2` (the page ground, white cards)\n  - velvet ink `#1B1522` (display headlines, body text, dark chapter bands)\n  - satsuma orange `#FF6B2B` (the signature accent: pills, beacons, checkout CTAs)\n  - soft apricot `#FFE6D2` (pill backgrounds, card tints, warm highlights)\n  - mint glow `#00D4B2` (telemetry lasers, active vehicle tag, live sensors)\n  - plum carbon `#2A1E30` (nocturnal 3D sky, contrast chapter bands)\n  - muted slate `#8E8294` (delicate 1px hairlines, secondary specs)\n- **Type (via `next/font/google`, distinct variable names):**\n  - **Bricolage Grotesque** 600/700/800 for display (`--font-bricolage`), tracking −0.035em.\n  - **Inter** 400/500/600 for body and UI (`--font-inter`).\n  - **JetBrains Mono** 500/700 for telemetry, SKU tags, and timestamps (`--font-jetbrains`).\n- **Corners:** pills (`rounded-full`) for buttons and badges, 24–32px squircle rounding for cards, 16px for form inputs. Smooth sheet overlays with `rounded-t-[36px]`.\n- **Logo:** a rounded squircle parcel that folds into a forward-leaning \"K\" chevron with a mint telemetry dot, plus the wordmark \"kinetic.\" with a satsuma dot and pill badge. Provide `brand/Logo.tsx`, `icon.svg` and a 1200×630 `opengraph-image.tsx`.\n\n## The 3D Delivery Journey Engine (`journey/`)\n\n- Decoupled Three.js WebGL world behind the page content with a zero-CLS painted sky fallback.\n- **Road layout (`story.ts`):** 1,400 meters of paved spline ribbon road from `s = -80m` to `s = 1380m`. Landmarks: Origin Yard (`s = 20m`), Sort Gate (`s = 180m`), Bridge Crossing (`s = 650m`), City Corridor (`s = 980m`), and Arrival Dock (`s = 1300m`).\n- **Vehicle rig (`truck.ts`):** Procedural electric delivery truck mesh with aerodynamic cab, high-voltage battery chassis, dual-axle suspension, spinning wheels, steering pivots, illuminated LED headlights, amber warning beacons, and ground shadow.\n- **Story mapping (`storyScroll.ts`):** Maps page scroll progress to discrete chapter beats (`stops`), interpolating camera shots, road elevation, and vehicle velocity.\n- **Live HUD Telemetry Tag (`ParcelTag.tsx`):** Projects the 3D truck position onto screen coordinates every frame and draws an SVG bezier connector line linking highlighted product cards to the vehicle.\n- **Fallback:** Under `prefers-reduced-motion` or when WebGL2 is unsupported, heavy 3D does not mount; chapters flow as crisp stacked stages with static cinematic fallback frames.\n\n## The 5 Pinned Presentation Chapters (`chapters/`)\n\n1. **01 Ingestion (Hero):** Origin DC yard. Headline *\"From One Click to Your Hands in 24 Minutes.\"*, live market ticker, and primary pill CTA *\"DISPATCH ORDER #KX-9042\"*.\n2. **02 Sortation:** Optical induction scanning archway. Interactive item routing demo and live weight verification.\n3. **03 Transit:** Arterial highway bridge at twilight. Live speedometer, battery level, route elevation grade, and countdown telemetry.\n4. **04 Megamarket Deals:** Metropolitan distribution corridor. Flash-drop marketplace cards (Audio, Apparel, Battery) with live SVG connector curves linking items directly to the traveling truck.\n5. **05 Doorstep Arrival:** Destination dock bay. Interactive tamper-seal unboxing demo verifying delivery handoff, plus client-side VIP Express instant dispatch form.\n\n## Quality bar\n\n- Only `transform`, `opacity`, and `clip-path` animate. UI transitions stay under 300ms with custom easing tokens.\n- Fully accessible: semantic headings, real `<button>` controls, visible focus rings, and strict AA/AAA contrast.\n- Zero layout shift (CLS 0) on first paint. Fluid responsiveness from 375px mobile to 1440px desktop.\n";
/* __KINETIC_PROMPT_END__ */


export const VOLUME_ZERO_PROMPT = [
  '# Prompt: rebuild "VOLUME ZERO" (acoustic architecture chamber)',
  '',
  'Build a premium landing page in Next.js 16.4 App Router + React 19 + TypeScript + Tailwind CSS v4 + Three.js for a fictional Rotterdam acoustic-architecture studio called VOLUME ZERO.',
  'The central metaphor is an acoustic journey: sound travels through space, so the page becomes a live chamber. Scrolling moves the camera from source to listener; a range input moves the listener; surface controls rebuild the reflected ray field.',
  '',
  'Use exactly three colours: graphite #171B20, vellum #F1EEE5, signal teal #2B9BAA. Use Oxanium for display, Manrope for body and Azeret Mono for utility labels via next/font/google.',
  '',
  'Sections: fixed reactive header; hero “Rooms that let sound arrive whole.”; pinned WebGPU/WebGL chamber; surface library; rooms in practice; SVG response curve; local commission form; footer field archive.',
  '',
  'The chamber has tested pure functions cameraAt, listenerAt and reflectionPoints. Try WebGPURenderer from three/webgpu with a small TSL pulse, then fall back to WebGLRenderer. The canvas starts on idle for fine pointers and on tap for touch, and never mounts under prefers-reduced-motion. Always render a complete SVG diagram for no-JS and reduced motion.',
  '',
  'Motion is technical/cinematic: scan and focus-pull. Use mask-rise headlines, contour wipes, drawn SVG rules, staggered cards, a pinned scroll scene, a reactive header, button fill wipes, press scale, focus rings and a form success transition. Only transform, opacity, clip-path and SVG stroke offsets animate.',
  '',
  'Keep code isolated inside src/app/(volume-zero)/. Add tests for motion maths, chamber geometry, content and form validation, plus a Playwright spec for surface selection, listener control, anchors, menu, form success, reduced motion and mobile overflow. No photo or video assets are required.',
].join("\n");

export const OPENHOUSE_PROMPT = `# Prompt: rebuild "OPENHOUSE" (front-desk conversion landing page for small businesses)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** conversion landing page for **OPENHOUSE** (\`"OPENHOUSE — Make the next step easy"\`) at \`/openhouse\` inside \`src/app/(openhouse)/\`, using **zero third-party animation, icon, or form libraries**—all stationery geometry, threshold light transitions, \`IntersectionObserver\` reveals, scroll progress, and validation run on native React, CSS tokens, and \`requestAnimationFrame\`.

**Central visual concept:** A small-business landing page designed like a lit front door and front desk on warm paper (\`#F7F2E9\`) and desk linen (\`#EDE5DA\`). There is **no navigation menu, no testimonials, no logo wall, no invented metrics, and no photographs**—only built stationery, sentence-case typography, and one repeated conversion object (\`BookingForm\`): visitors pick one goal (\`Fill my calendar\`, \`Capture enquiries\`, or \`Sell one service\`) and enter only their name and work email, lighting the \`.oh-threshold-light\` edge and terracotta \`.oh-door-status\` indicator until a valid local submit settles the door open (\`"Door is open ↗"\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** \`title: "OPENHOUSE — Make the next step easy"\`, \`description: "A focused conversion page for small businesses that want more good conversations."\`, \`icons: { icon: "/templates/openhouse/icon.svg" }\`, \`<html lang="en" className="overflow-x-clip">\`, \`<body className="openhouse-body overflow-x-clip">\`, plus \`<noscript>\` rule forcing \`[data-oh-reveal]\` visible (\`opacity: 1\`, \`transform: none\`, \`clip-path: none\`).
- **Palette (\`tokens.css\` \`:root\`):**
  - Paper & ink surfaces: \`--color-paper: #F7F2E9\`, \`--color-paper-2: #EEE6D9\`, \`--color-paper-3: #E6DACB\`, \`--color-cotton: #FFF9F0\` (threshold stationery card), \`--color-desk: #EDE5DA\` (hero & process bands), \`--color-board: #344A3E\` (board green Fit section), \`--color-ink: #171414\` (primary ink, closing dark band, footer), \`--color-ink-2: #2A2521\`, \`--color-print: #1D1917\`, \`--color-muted: #6B6359\`, \`--color-rule: #D7CDBF\`, \`--color-rule-2: #C7B9A8\`.
  - Accents & states: \`--color-accent: #D86B4A\` (terracotta threshold light, door status dot on focus/checked, SVG doorframe center stroke), \`--color-accent-2: #A9472E\` (deep terracotta progress bar, section numbers, focus ring \`--color-focus\`, error \`--color-error\`), \`--color-success: #3E7658\`.
- **Typography (\`layout.tsx\` & \`tokens.css\`):** \`DM_Sans\` (\`weight: ["400", "500", "600", "700"]\`, \`subsets: ["latin"]\`, \`--font-openhouse-sans\` mapped to \`--font-display\` and \`--font-body\`) and \`Geist_Mono\` (\`weight: ["400", "500"]\`, \`subsets: ["latin"]\`, \`--font-openhouse-mono\` mapped to \`--font-outlier\`). Keep labels sentence case; avoid tracked uppercase eyebrow text, middle-dot metadata, and nested card-inside-card stacks.
- **Layout, Elevation & Motion Tokens (\`tokens.css\`):** \`--container: 1440px\`, \`--gutter: 64px\` (\`24px\` at \`<=60rem\`, \`16px\` at \`<=40rem\`), \`--section-gap-s: 120px\`, \`--section-gap: 144px\`, \`--section-gap-l: 176px\`, \`--radius-card: 8px\`, \`--radius-input: 6px\`, \`--shadow-stock: 6px 5px 10px -6px rgb(23 20 20 / 30%)\`, \`--shadow-stock-lift: 12px 10px 18px -8px rgb(23 20 20 / 30%)\`, \`--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)\`, \`--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)\`, \`--ease-spring: linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)\`, \`--dur-long: 800ms\`, \`--dur-hero: 1200ms\`, \`--stagger: 70ms\`.

## Layout & Architecture

- **Page Shell (\`page.tsx\`):** \`.oh-site\` renders a keyboard \`.oh-skip\` link to \`#main\`, fixed top \`.oh-progress\` bar (\`border-top: 3px solid var(--color-accent-2)\` scaled by \`--oh-progress\`), sticky blurred \`.oh-header\` (\`72px\` min-height with \`<Logo />\` openhouse arched-door SVG mark and \`"Conversion pages for small teams"\` note—zero \`<nav>\` landmarks), \`<main id="main">\` with 5 sections, \`.oh-footer\` (\`<Logo compact />\` + \`"Openhouse is a page template. The form is ready for your endpoint; nothing is sent yet."\`), \`<Reveals />\`, and \`<ScrollVars />\`.
- **Responsive Breakpoints (\`openhouse.css\`):**
  - \`<=60rem\`: \`--gutter: 24px\`, \`.oh-hero-grid\`, \`.oh-close-grid\`, \`.oh-section-grid\`, and \`.oh-fit-grid\` collapse to \`1fr\`, \`.oh-hero\` drops \`min-height: auto\`.
  - \`<=40rem\`: \`--gutter: 16px\`, \`--header\` \`min-height: 64px\`, \`.oh-goals\`, \`.oh-field-grid\`, \`.oh-fit-list\`, and \`.oh-process-list\` collapse to \`1fr\`, \`.oh-sticky-inner\` stacks full-width with 100% button width, and \`.oh-footer-inner\` aligns left.

## Sections

1. **Hero Banner & Threshold Desk (\`sections/Hero.tsx\`, \`forms/BookingForm.tsx\`)** — Section \`#top\` (\`min-height: calc(100svh - 72px)\`, \`--color-desk\` with radial cotton glow) pairing left \`.oh-hero-copy\` (\`"A focused page for owner-led businesses"\`, \`<h1>\` \`"Turn more first clicks into good conversations."\`, lead \`"A clear offer and one next step that feels easy."\`, ruled note \`"Book a 20-minute call. Leave with page direction."\`) against right \`.oh-threshold#booking\`: cotton \`#FFF9F0\` stationery card with \`.oh-threshold-light\` 2px terracotta edge strip, \`"The front desk"\` + \`.oh-door-status\` (\`"Ready when you are"\` with 7px dot), \`"Open the right invitation."\` heading, and \`<BookingForm />\`, anchored by \`.oh-hero-foot\` (\`One action\`, \`Short form\`, \`Clear handoff\`).
2. **Outcomes Ruled List (\`sections/Outcomes.tsx\`)** — Section \`#outcomes\` on \`--color-paper\` (\`#F7F2E9\`) pairing \`"Make the next step feel obvious."\` with a 3-row \`.oh-outcome-list\` (\`01 One offer\`, \`02 One path\`, \`03 One handoff\`), each row animating via \`data-oh-reveal="draw"\` and indexed stagger (\`--oh-index\`).
3. **Fit Board (\`sections/Fit.tsx\`)** — Section \`#fit\` on \`--color-board\` (\`#344A3E\`) pairing \`"Warm enough to welcome. Clear enough to act."\` (\`data-oh-reveal="mask"\`) and team-fit rules with 3 non-interactive \`.oh-fit-item\` blocks (\`01 Service business\`, \`02 Local shop\`, \`03 Specialist practice\`, \`data-oh-reveal="settle"\`).
4. **Desk Process Strip (\`sections/Process.tsx\`)** — Section \`#process\` on \`--color-desk\` (\`#EDE5DA\`) presenting \`"The welcome, the question, the next step."\` above a 3-column ruled \`.oh-process-list\` (\`01 Welcome\`, \`02 Listen\`, \`03 Invite\`).
5. **Dark Close, Compact Form & Sticky Bar (\`sections/BookingClose.tsx\`)** — Section \`#close\` on \`--color-ink\` (\`#171414\`) pairing \`"Bring the work. We will bring the questions."\` with \`.oh-close-card\` hosting \`<BookingForm compact />\` (using inverted paper primary button), followed by \`.oh-sticky-cta\` (\`"One clear action starts here."\`, \`"Book my 20-minute call ↗"\` anchor to \`#booking\`).

## Interactive Mechanics & Logic

- **Threshold Light & Door Status (\`openhouse.css\`):** \`.oh-threshold-light\` stays at \`transform: scaleY(0.12)\` (\`transform-origin: bottom\`) and \`.oh-door-status i\` stays rule grey (\`#C7B9A8\`) at rest; when \`.oh-threshold:focus-within\` or \`.oh-threshold:has(input:checked)\` matches, \`.oh-threshold-light\` unfurls to \`scaleY(1)\` (\`800ms var(--ease-out-expo)\`) and \`.oh-door-status i\` turns terracotta \`#D86B4A\`.
- **Booking Form Validation (\`forms/booking.ts\` & \`forms/BookingForm.tsx\`):**
  - Radio goals: \`["calendar", "Fill my calendar"]\`, \`["enquiries", "Capture enquiries"]\`, \`["service", "Sell one service"]\`.
  - Inputs: \`name\` (\`"Your name (required)"\`, \`autoComplete="name"\`) and \`email\` (\`"Work email (required)"\`, \`autoComplete="email"\`).
  - \`validateBooking(values)\` returns \`name: "Add your name so the invitation has a person on it."\` if \`!values.name.trim()\`, \`email: "Use an email address we can reply to."\` if \`!/^\\S+@\\S+\\.\\S+$/.test(values.email.trim())\`, and \`goal: "Choose the work you want the page to do."\` if \`!values.goal\`.
  - Any input change clears that field's error and resets \`status\` to \`"idle"\`. Invalid submit sets \`status = "error"\` (\`aria-busy="true"\`, status \`"One detail still needs your attention."\`); valid submit sets \`status = "success"\`, disables the submit button, swaps button text to \`"Door is open"\`, and displays \`"Ready to connect. Nothing was sent; this template is not connected yet."\` in \`aria-live="polite"\`.

## Motion & Fallbacks

- **Staged Hero & Reveals (\`motion/Reveals.tsx\`, \`motion/ScrollVars.tsx\`, \`openhouse.css\`):**
  - Hero elements animate via \`oh-hero-rise\` (\`translateY(24px) -> 0\`) and \`oh-hero-settle\` (\`translateY(30px) rotate(1deg) -> 0\`) with \`0ms\`, \`90ms\`, \`180ms\`, \`260ms\` delays.
  - \`Reveals\` adds \`html.has-js\` and triggers \`data-oh-in="true"\` on \`[data-oh-reveal]\` (\`rise\`, \`mask\`, \`settle\`, \`draw\`) via \`IntersectionObserver\` (\`rootMargin: "0px 0px -12% 0px"\`, \`threshold: 0.12\`) plus a \`1.25 * innerHeight\` near-viewport scroll sweep; \`ScrollVars\` runs one \`requestAnimationFrame\` loop writing \`--oh-progress\`.
- **Reduced Motion & No-JS Fallbacks:** \`@media (prefers-reduced-motion: reduce)\` turns off smooth scroll, flattens \`.oh-progress\` (\`transform: none\`), clears \`[data-oh-reveal]\` and \`[data-oh-hero]\` animations/clip-paths (\`opacity: 1\`, \`transform: none\`), and disables \`.oh-threshold-light\` transitions; \`Reveals\` immediately sets \`data-oh-in="true"\` on all reveal nodes.

## Assets, Structure & Verification

- **Files (\`src/app/(openhouse)/\`):** \`layout.tsx\`, \`openhouse/{page.tsx,tokens.css,base.css,openhouse.css,icon.svg,opengraph-image.tsx,DESIGN.md,PROMPT.md}\`, \`openhouse/brand/Logo.tsx\`, \`openhouse/forms/{booking.ts,booking.test.ts,BookingForm.tsx}\`, \`openhouse/motion/{Reveals.tsx,ScrollVars.tsx}\`, and \`openhouse/sections/{Hero,Outcomes,Fit,Process,BookingClose}.tsx\`, plus \`public/templates/openhouse/preview.svg\`.
- **Unit & E2E Tests:** \`src/app/(openhouse)/openhouse/forms/booking.test.ts\` covers \`validateBooking\` error and valid paths; \`tests/e2e/openhouse.spec.ts\` verifies \`"Turn more first clicks into good conversations."\` \`<h1>\`, zero \`<nav>\` landmarks, checking \`"Fill my calendar"\` turning \`.oh-door-status i\` to \`#D86B4A\` (\`rgb(216, 107, 74)\`), local form submission displaying \`"Door is open"\` and \`"Nothing was sent; this template is not connected yet."\`, and \`390×844\` mobile layout without horizontal overflow.
`;

export const HANDOFF_PROMPT = `# Prompt: rebuild "HANDOFF" (operator-routing conversion page with scroll-driven pipeline & dispatch desk)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** conversion landing page for **HANDOFF** (\`handoff.\`, \`"Good work, routed well."\`) at \`/handoff\` inside \`src/app/(handoff)/\`, using **zero third-party runtime animation or icon libraries**—all dispatch desk geometry, scroll choreography, pointer tilt, and form validation run on native React, CSS tokens, \`IntersectionObserver\`, and \`requestAnimationFrame\`. Install \`npm i next react react-dom\`. Keep the unit self-contained inside \`src/app/(handoff)/\` with zero external media or network requests.

**Central visual concept:** A warm, editorial, Webflow/WordPress-ready conversion system built on a \`16px × 16px\` dotted paper canvas (\`.hf-site\`) that turns an incoming visitor inquiry into a legible five-stage route (\`01 INQUIRY\` → \`02 QUALIFIED\` → \`03 MATCHED\` → \`04 MANAGED\` → \`05 DONE\`). The hero renders a pure CSS/DOM tilted dispatch desk (\`hf-desk\`) with floating status cards (\`NEW REQUEST 09:42\`, \`ROUTE / 02 Qualified\`, \`STATUS / LIVE Managed\`) and a live terminal readout (\`brief.received · routing to operator _\`), leading into a dark-ink scroll-reactive pipeline (\`#pipeline\`) and a local-only fit brief form (\`#close\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"HANDOFF — Good work, routed well."\`, description \`"A conversion landing page for small businesses that need reliable operators."\`, icon \`"/templates/handoff/icon.svg"\`, \`html\` \`lang="en"\` with \`overflow-x-clip\`, \`body\` \`handoff-body overflow-x-clip\`, plus \`<noscript>\` override forcing \`[data-hf-reveal]\` elements visible.
- **Palette (\`tokens.css\` \`:root\`):**
  - Surfaces & inks: \`--hf-paper: #F7F6F1\` (warm dotted paper canvas), \`--hf-paper-2: #EEEDE7\` (service lanes band), \`--hf-ink: #171817\` (primary ink, pipeline & close dark canvas, terminal surface), \`--hf-ink-2: #202320\` (dispatch desk frame/rails), \`--hf-line: #D9D7CF\` (1px hairline borders and grid gaps), \`--hf-muted: #6C6D67\`, \`--hf-white: #FFFFFF\` (main dispatch card).
  - Signal & status accents: \`--hf-orange: #F35B2A\` (signal orange CTAs, eyebrow labels, progress bar, route line, active markers, ticket badges, form focus outlines), \`--hf-blue: #9BC9D8\` (\`ROUTE / 02 Qualified\` card), \`--hf-green: #9CB99C\` (\`STATUS / LIVE Managed\` card).
- **Typography (\`layout.tsx\` & \`tokens.css\`):** Load \`DM_Serif_Display\` (\`weight: "400"\`, \`--font-handoff-display\`), \`Geist\` (\`--font-handoff-body\`), and \`Geist_Mono\` (\`--font-handoff-mono\`) via \`next/font/google\` (\`latin\` subset). Map \`--hf-display\`, \`--hf-body\`, and \`--hf-mono\` in \`:root\`. Italic \`<em>\` phrases inside display headings render upright (\`font-style: normal\`) in \`--hf-orange\`.
- **Layout & Motion Tokens (\`tokens.css\`):** \`--hf-container: 1320px\`, \`--hf-gutter: clamp(20px,4vw,64px)\` (\`16px\` below \`640px\`), \`--hf-ease: cubic-bezier(.16,1,.3,1)\`, \`--hf-ease-route: cubic-bezier(.77,0,.175,1)\`, \`--hf-dur-fast: 180ms\`, \`--hf-dur-slow: 800ms\`, \`--hf-dur-hero: 1200ms\`, \`--hf-stagger: 70ms\`, \`--hf-radius: 6px\`, \`--hf-pill: 999px\`.

## Layout & Architecture

- **Page Shell (\`page.tsx\`):** Renders \`.hf-site\` with a keyboard skip link (\`.hf-skip\` to \`#main\`), fixed top scroll progress bar (\`.hf-progress\` scaled via \`--hf-progress\`), sticky blurred \`.hf-header\` (\`76px\` min-height, \`Logo\`, 3 nav links \`#pipeline\` \`How it works\`, \`#lanes\` \`Services\`, \`#fit\` \`Fit check\`, \`"Book a call"\` link, and \`"Get matched ↗"\` orange pill button), \`<main id="main">\` containing all 7 modular sections, \`.hf-footer\` (\`Logo compact\`, disclaimer, \`© 2026 HANDOFF BUREAU\`), and global motion helpers (\`<Reveals />\`, \`<ScrollVars />\`, \`<PointerMotion />\`).
- **Responsive Breakpoints (\`handoff.css\`):** Below \`900px\`, \`.hf-nav\` hides and \`.hf-hero-grid\`, \`.hf-pipeline-grid\`, \`.hf-fit-grid\`, and \`.hf-close-grid\` collapse to \`1fr\`. Below \`640px\`, \`.hf-gap-cards\`, \`.hf-proof-grid\`, and \`.hf-lane-grid\` collapse to \`1fr\`, hero CTAs stack full-width, \`.hf-hero-art\` scales to \`0.9\`, and \`.hf-ticket\` flows statically beneath the active pipeline stage instead of right-docking.

## Sections

1. **Hero & CSS Dispatch Desk (\`sections/Hero.tsx\`)** — Section \`#top\` (\`min-height: calc(100svh - 76px)\`) pairing left-column \`"Managed growth ops for small teams ↗"\`, \`DM Serif Display\` \`<h1>\` \`"Stop chasing every lead. Start with the right work."\`, lead copy, \`"Get matched ↗"\` (\`.hf-button--dark\`) + \`"See the route ↓"\` (\`.hf-button--ghost\`) CTAs, and microproof (\`Replies in 2 business days · No retainers · Built for lean teams\`) against \`.hf-hero-art\`: a \`-5deg\` tilted CSS dispatch desk (\`THE DISPATCH DESK 01 / 04\`) containing \`.hf-desk-rail--one/--two\`, orange \`INBOX 03\` tray, three overlapping route cards (\`NEW REQUEST 09:42\`, \`ROUTE / 02 Qualified\`, \`STATUS / LIVE Managed\`), curved orange \`.hf-route-line\` with 3 pulsing \`.hf-route-dot\` nodes, floating editorial annotations, bottom \`.hf-terminal\` (\`brief.received · routing to operator _\`), and \`.hf-hero-foot\` builder cues (\`WEBFLOW READY\`, \`CMS-LIKE BLOCKS\`, \`NO LOCK-IN\`).
2. **The Gap Diagnosis (\`sections/Gap.tsx\`)** — Section \`#gap\` (\`"01 / THE GAP"\`, \`"Good leads do not disappear. They get stuck."\`) with centered editorial intro and a 3-column hairline-separated \`.hf-gap-cards\` grid (\`01 Too many maybes\`, \`02 No owner on the route\`, \`03 Good work, badly timed\`), each sporting a bottom orange hover bar.
3. **Scroll-Driven Pipeline Route (\`sections/Pipeline.tsx\`)** — Section \`#pipeline\` on \`--hf-ink\` dotted canvas (\`"02 / THE ROUTE"\`, \`"Every brief deserves a clear lane."\`) with sticky/left intro housing the \`.hf-pipeline-status\` live indicator (\`LIVE ROUTING 01 / 05\`..\`05 / 05\`) and right-column vertical track \`.hf-pipeline-stage\` featuring 5 stages (\`01 INQUIRY\`, \`02 QUALIFIED\`, \`03 MATCHED\`, \`04 MANAGED\`, \`05 DONE\`), \`--hf-route-progress\` fill rail, \`.is-active\` / \`.is-past\` stage states, and a contextual \`.hf-ticket\` (\`HANDOFF TICKET\`, stage title, \`status: moving →\`) rendered on the active stage.
4. **Proof of Process & Marquee (\`sections/Proof.tsx\`)** — Section \`#proof\` (\`"03 / PROOF OF PROCESS"\`, \`"Capacity is a design decision."\`) displaying a 3-column \`.hf-proof-grid\` (\`2.4×\` more follow-ups kept warm, \`48h\` to a clear fit signal, \`01\` operator on the thread) followed by an \`aria-hidden="true"\` \`.hf-proof-marquee\` ticker (\`ROUTE WELL · KEEP MOVING · ROUTE WELL · KEEP MOVING ·\`).
5. **Service Lanes (\`sections/Lanes.tsx\`)** — Section \`#lanes\` on \`--hf-paper-2\` (\`"04 / SERVICE LANES"\`, \`"Take on the work that fits."\`) presenting 3 staggered CMS-like \`.hf-lane-card\` blocks (\`01 SALES OPS\`, \`02 WEB + CONTENT\`, \`03 ADMIN + OPS\`) with \`OPEN LANE ↗\` labels and hover tilt/lift.
6. **Fit Check List (\`sections/Fit.tsx\`)** — Section \`#fit\` (\`"05 / FIT CHECK"\`, \`"Good work needs a good handoff."\`) pairing left narrative + \`"Run the fit check ↗"\` underlined link to \`#close\` with a 3-row hairline \`.hf-fit-list\` (\`01 YOU HAVE A REAL OFFER\`, \`02 YOU KNOW YOUR CAPACITY\`, \`03 YOU WANT THE THREAD OWNED\`).
7. **Dark Close & Local Fit Brief (\`sections/Close.tsx\`, \`forms/IntakeForm.tsx\`)** — Section \`#close\` on \`--hf-ink\` dotted canvas (\`"06 / START THE HANDOFF"\`, \`"Tell us what you can take on."\`, \`01 / No pitch deck\`, \`02 / No retainer required\`, \`03 / One clear reply\`) paired with \`.hf-close-card\` hosting \`<IntakeForm compact />\` (\`What should we route?\` radio lanes, \`Name\`, \`Work email\`, \`"Send the brief ↗"\`, and local \`"Brief received."\` confirmation with \`"Back to the top ↗"\` link).

## Interactive Mechanics & Logic

- **Scroll Pipeline Observer (\`Pipeline.tsx\`):** Observes \`[data-stage]\` elements with \`IntersectionObserver\` (\`rootMargin: "-40% 0px -40% 0px"\`, \`threshold: 0\`) to update \`active\` (\`0\`–\`4\`), driving the live counter \`"0" + (active + 1) + " / 05"\`, \`.is-active\`/\`.is-past\` classes, ticket placement, and \`--hf-route-progress\` (\`(active / 4) * 100%\`).
- **Local Intake Validation (\`forms/intake.ts\` & \`forms/IntakeForm.tsx\`):**
  - \`IntakeValues\`: \`{ name: string; email: string; goal: string }\`.
  - Service lanes (\`goals\`): \`["sales", "Follow-up + sales ops"]\`, \`["content", "Web + content"]\`, \`["admin", "Admin + delivery"]\`.
  - \`validateIntake(values)\` returns \`IntakeErrors\` (\`name: "Add your name."\` if \`!values.name.trim()\`, \`email: "Enter a work email."\` if \`!/^\\S+@\\S+\\.\\S+$/.test(values.email.trim())\`, \`goal: "Choose a service lane."\` if \`!values.goal\`).
  - Form \`data-status\` transitions \`"idle" | "error" | "success"\` cleanly in React state; \`status === "error"\` triggers \`.hf-form[data-status="error"]\` nudge (\`hf-nudge\`) and displays \`"One detail still needs your attention."\` in \`aria-live="polite"\`; \`status === "success"\` renders \`.hf-success\` (\`"Brief received."\`) without any network request.

## Motion & Fallbacks

- **Global Motion Primitives (\`motion/ScrollVars.tsx\`, \`motion/Reveals.tsx\`, \`motion/PointerMotion.tsx\`, \`handoff.css\`):**
  - \`ScrollVars\` updates \`--hf-progress\` on \`:root\` via \`requestAnimationFrame\` on scroll and resize.
  - \`Reveals\` adds \`html.has-js\` and marks \`[data-hf-reveal]\` (\`rise\`, \`mask\`, \`settle\`, \`draw\`) with \`data-hf-in="true"\` via \`IntersectionObserver\` (\`rootMargin: "0px 0px -12% 0px"\`, \`threshold: 0.12\`), or immediately marks all nodes visible under \`prefers-reduced-motion: reduce\`.
  - \`PointerMotion\` attaches only when \`(hover: hover) and (pointer: fine)\` matches, writing \`--hf-px\`/\`--hf-py\` (\`±8px\`/\`±6px\` on \`.hf-hero-art\`), \`--hf-mx\`/\`--hf-my\` (\`±2.5px\`/\`±2px\` on \`.hf-button\`), and \`--hf-tilt-x\`/\`--hf-tilt-y\` (\`±1.5deg\`/\`±2deg\` on \`.hf-lane-card\`, \`.hf-gap-cards article\`, \`.hf-proof-grid article\`).
  - CSS keyframes (\`hf-marquee\`, \`hf-desk-breathe\`, \`hf-dot-pulse\`, \`hf-cursor\`, \`hf-marker-pop\`, \`hf-label-scan\`, \`hf-ticket-in\`, \`hf-live\`, \`hf-nudge\`, \`hf-success-in\`, \`hf-success-pop\`, \`hf-mask\`, \`hf-error-in\`) and \`@media (prefers-reduced-motion: reduce)\` disable all loops, transforms, clip masks, and transitions while keeping every reveal visible.

## Assets, Structure & Verification

- **Files (\`src/app/(handoff)/\`):** \`layout.tsx\`, \`handoff/{page.tsx,tokens.css,base.css,handoff.css,icon.svg,opengraph-image.tsx}\`, \`handoff/brand/Logo.tsx\`, \`handoff/forms/{intake.ts,intake.test.ts,IntakeForm.tsx}\`, \`handoff/motion/{PointerMotion.tsx,Reveals.tsx,ScrollVars.tsx}\`, and \`handoff/sections/{Hero,Gap,Pipeline,Proof,Lanes,Fit,Close}.tsx\`.
- **Public Assets (\`public/templates/handoff/\`):** \`icon.svg\` and \`preview.svg\` (all page illustrations are pure CSS/SVG DOM geometry).
- **Unit & E2E Tests:** \`src/app/(handoff)/handoff/forms/intake.test.ts\` tests \`validateIntake\` error cases and valid submission; \`tests/e2e/handoff.spec.ts\` verifies \`/handoff\` hero render, clicking \`"Get matched"\`, selecting \`"Follow-up + sales ops"\`, submitting valid brief to see \`"Brief received."\`, and \`[data-hf-reveal]\` visibility under \`reducedMotion: "reduce"\`.
`;

export const TRUECUT_PROMPT = `# Prompt: rebuild "TRUECUT Works" (image-led field engineering conversion page)

Build a Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 landing page for a fictional field engineering and commissioning crew. The single action is Book a site visit. Keep the header quiet with a wordmark, operating signal, and one booking CTA; do not add a full navigation menu.

The central idea is a field log: engineering starts with a site walk, so a survey line advances through a full-bleed hero reel, capability proof cards, a pinned process reel, project frames, a working-method section, and a stamped local booking form. Measure real section offsets in one requestAnimationFrame loop and write --tc-progress, --tc-progress-pct, and data-tc-chapter to the root.

Use asphalt #172026, chalk #F5F0E5, signal lime #E8F146, galvanized #B4C3C1, oxide teal #4B6A72, and rare rust #C96B45. Use Archivo Black, Manrope, and IBM Plex Mono via next/font/google. Motion is technical/cinematic: scan and lock. Use a staged hero load, mask-rise headlines, clip-path media wipes, drawn rules, staggered cards, a pinned media handoff, hover lift and pointer spotlight, button fill wipes, press scale, invalid shake, loading, and a stamped success replacement.

Media keys: hero-site-walk, capability-testing, capability-controls, capability-retrofit, capability-design, project-switchyard, project-control-room, project-panel-detail, safety-hands, handoff-drawing, credential-grid, hero-site-reel.mp4, process-proof.mp4. Render labelled placeholders until files arrive. Keep all content visible with JavaScript disabled and prefers-reduced-motion: reduce. Test survey-line maths, motion maths, appointment validation, service selection, form success, reduced motion, and 390px overflow.`;

export const NOMI_PROMPT = `# Prompt: rebuild NOMI (light plastic mobile workspace landing page)

Build a light-mode Next.js 16 landing page for fictional NOMI, a calm mobile workspace for independent tutoring studios. The one action is requesting a private walkthrough. Use warm paper with a fibre grain, tinted translucent plastic surfaces (pale tint, white glint along the top edge, tinted shadow below), green-black ink and one green signal, in OKLCH. Fonts: Schibsted Grotesk for display, Instrument Sans for text, DM Mono for times only. The signature mechanic is a pinned phone: a numbered rail of Inbox, Schedule, Progress and Payments sits beside it, and scrolling (or choosing a moment) draws a connector line to the phone, fades its plastic shell to that moment's tint and swaps its screen. The hero is a stack of four plastic cards that rise into place; below come three rows of promises, a perforated $39 plan ticket, a form on a sunken tray with a live paper tag, and a giant wordmark footer. Motion uses only transform, opacity and clip-path: masked headline rises, staggered rows with drawn rules, a header that hides on scroll-down, press states and a drawn-check form success. No external media, reduced-motion and no-script fallbacks, a form that posts nowhere and says so.`;

export const RILL_PROMPT = "# Prompt: rebuild \"RILL\" (image-led watershed landing page)\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional field-hydrology studio called **RILL**. RILL helps dryland farms hold water in the soil through contour planning, low-pressure irrigation, and living-soil practices.\n\nThe central metaphor is **a farm is a watershed, so the page follows one drop from ridge to root zone**. Use generated documentary stills and short clips as the main visual attention. On desktop, the `Read the land` chapter is a `360svh` section with a `100svh` sticky stage. Scroll moves through ridge, swale, storage and root-zone media plates. A real 0–80 mm range input changes the shared rain value, the water-budget readout, the chapter rail and the animated contour drop. At 42 mm the runoff line breaks over the ridge footage, crosses the contour and settles into the root zone.\n\n## Brand\n\n- Slogan: **Make every drop take the long way.**\n- Positioning: **Field hydrology for farms that keep water in the ground.**\n- Voice: measured, observant, grounded, specific, hopeful. Avoid greenwashed, extractive, hyped, frictionless or disposable language.\n- Palette: basalt `#14231E`, limestone `#F0E9DB`, iron oxide `#B85C43`, riverstone `#5B8174`, lichen `#87956C`, silt `#C9B79E`. Use `color-mix()` for tints; do not add hex colours.\n- Type through `next/font/google`: Cormorant Garamond 500/600 normal and italic for display, Fira Sans 400/500/600 for body, Fira Mono 400/500 for coordinates and readouts.\n- Logo: three contour lines make a rivulet and a small oxide drop; provide `brand/Logo.tsx`, `icon.svg`, and a 1200×630 `opengraph-image.tsx`.\n- Corners: 6px media frames, 8px cards and full pill buttons. Vary alignment across sections: centred hero/budget moments, left field records, right-anchored ecosystem detail.\n\n## Sections\n\n1. Fixed header with RILL mark, chapter links, live rainfall and a sliding active indicator.\n2. Hero storm film with a full-bleed generated ridge image/clip, headline “Read the land. Keep the rain.” and `Book a field walk` CTA.\n3. Read the land sticky watershed stage with generated ridge, swale, storage and root-zone plates, contour SVG, drop marker and range input.\n4. Water budget with live runoff, storage and root-zone values. Status is `dry` below 18 mm, `holding` from 18–41 mm, and `ready` at 42 mm or above.\n5. Field systems cards for contour swale, shade row and low-pressure drip; cards lift, tilt and spotlight on fine pointers.\n6. Field notes rail with three specific records: Cienega Fields 14 acres / 42 mm / 31 days, Marrow Creek 28 acres / 36 mm / 24 days, Las Lomas 42 acres / 51 mm / 38 days.\n7. Seasonal ledger with twelve month buttons and directional detail changes.\n8. Field-walk form with name, farm, email, acreage and goal. Validate locally, show field errors, morph through loading, then replace the form with a success panel. Never send a network request.\n9. Ecosystem footer diagram with soil, roots, mycelium, crop and a water line, field coordinates and the line “Keep water in the ground.”\n\n## Pure logic\n\nCreate and test `motion/math.ts`, `watershed/water.ts`, `watershed/store.ts`, and `forms/validation.ts` before their UI components.\n\n- `progressFromOffsets(rectTop, rectHeight, viewportHeight)` clamps a sticky section to 0–1.\n- `rainfallAt(progress)` maps 0–1 to 0–80 mm; `progressAtRainfall(mm)` is its inverse.\n- `waterBudget(mm)` uses `runoff = clamp(0, 100, max(0, mm - 26) * 1.2)`, `storage = clamp(0, 100, mm * .92 - runoff * .24)`, `rootZone = clamp(0, 100, storage * .74)`.\n- `watershedPhase(progress)` returns ridge / swale / storage / root-zone at 0.2, 0.5 and 0.78.\n- `contourPoint(progress)` returns a deterministic SVG point.\n- The external store exposes `getSnapshot`, `subscribe` and `setRain` and de-duplicates unchanged values.\n\n## Motion and accessibility\n\nMotion identity is organic / analog with the verbs **trace** and **settle**. Use easing `cubic-bezier(0.22, 1, 0.36, 1)` for arrivals, `cubic-bezier(0.65, 0, 0.35, 1)` for handoffs, and the spring `linear(0, 0.16 12%, 0.76 28%, 1.06 50%, 0.98 74%, 1)`. Durations are 90ms, 180ms, 480ms, 920ms and 1200ms; stagger is 80ms. Use mask-rise text, clip-path media wipes, drawn rules, staggered cards, count-up values and a single bounded scroll progress loop. Animate only transform, opacity, clip-path and SVG stroke offsets.\n\nProvide one `h1`, logical headings, landmarks, named controls, visible focus rings, `aria-live` only for phase changes, and final values that remain in text. Under reduced motion, disable pinning, smooth scrolling, video playback and ambient loops while keeping every image, value and form state visible. With JavaScript disabled, show the same story in normal flow. On touch, do not rely on hover.\n\n## Media\n\nUse the platform-neutral prompts in `docs/image-prompts/rill.md`. Raw files go in `assets/incoming/rill/` and `assets/incoming/rill/clips/`. Required still keys are `hero-ridge`, `land-aerial`, `swale-close`, `root-zone-macro`, `systems-swale`, `systems-shade`, `systems-drip`, `field-note-01`, `field-note-02`, `field-note-03`, `season-ledger`, and `ecosystem-footer`. Required clips are `storm-threshold` and `root-zone-pulse`. Until files arrive, render labelled placeholders with fixed aspect ratios.\n\n## Verification\n\nAdd unit tests for all pure maths, the external store and validation. Add `tests/e2e/rill.spec.ts` for the route, scroll phase, 42 mm threshold, range keyboard behavior, form errors/success, placeholders, ecosystem footer, phone flow and reduced motion. Register `rill` in all six gallery registration points, run `npm run check`, `npm test`, `npx tsc --noEmit`, and `npx playwright test`.\n\n";

export const HIYAS_PROMPT = "# Prompt: rebuild \"HIYAS\" (high-altitude expedition route planner)\n\nBuild a landing page in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional mountaineering company called **HIYAS**. It plans and guides expeditions for climbers attempting one of the fourteen 8,000 m peaks, with route intelligence, Sherpa partnership, and a clear return plan.\n\nThe central metaphor is **an expedition is a chain of camps, so the page is a live route planner**. Choose a peak, change acclimatization days, choose a support mode, and redraw the route profile. Camp markers settle into the line and the locked plan carries into the local inquiry form.\n\n## Brand\n\n- Slogan: **Plan the line. Earn the summit.**\n- Positioning: **Guided eight-thousand-metre expeditions, planned with precision.**\n- Voice: clear, quiet, serious, human, prepared. Avoid reckless, heroic, guaranteed, tourist, or loud language.\n- Palette: black `#05070A`, dark blue `#0B2A4A`, white `#FFFFFF`. Do not add other hex colours; compose opacity and tints with `color-mix()`.\n- Type through `next/font/google`: Oswald 500/600/700 for display, Outfit 400/500/600 for body, Roboto Mono 400/500 for route data.\n- Geometry: sharp zero-radius panels, rules and controls. No rounded dashboard cards.\n- Footer: full-bleed mountain scene, sparse link columns and a giant HIYAS wordmark anchored into the image.\n\n## Sections\n\n1. Header: HIYAS mark, Plan, The fourteen, Support, Inquiry, selected route readout and one action.\n2. Hero: split editorial field with documentary expedition image, “Plan the line. Earn the summit.” and the first route line.\n3. Planner: peak selector for all fourteen mountains, SVG route profile, camp markers, 14–70 day range input, support mode select, and lock-plan action.\n4. The fourteen: dense index with real peak elevations, regions, route character and links back to the planner.\n5. Expedition architecture: Prepare, Approach, Acclimatize, Summit window, Return.\n6. Sherpa partnership: local leadership, route discipline and planned return, with image-led media slot.\n7. Logistics board: permits, weather, communications, oxygen, base systems and contingency.\n8. Field notes: route reports with documentary image placeholders.\n9. Inquiry: name, email, peak, days, support and note. Validate locally; success explicitly says no network request was sent.\n10. Footer: mountain image slot, columns, giant wordmark, coordinates and return-plan line.\n\n## Planner logic\n\nWrite tests first for `planner/logic.ts` and `forms/validation.ts`.\n\n- Peaks: Everest 8849 m, K2 8611 m, Kangchenjunga 8586 m, Lhotse 8516 m, Makalu 8485 m, Cho Oyu 8188 m, Dhaulagiri 8167 m, Manaslu 8163 m, Nanga Parbat 8126 m, Annapurna I 8091 m, Gasherbrum I 8080 m, Broad Peak 8051 m, Gasherbrum II 8035 m, Shishapangma 8027 m.\n- Days are visitor-selected planning inputs clamped to 14–70; the default is 21.\n- Support modes are Route only, Sherpa guided, and Private expedition.\n- Route segments are approach, acclimatize, summit, return.\n- Camp stops are Base camp, Camp 1, Camp 2, and Summit; the SVG profile is deterministic and capped at the selected elevation.\n\n## Motion and accessibility\n\nMotion identity is **technical / cinematic, showpiece**, with the verbs **plot** and **lock**. The signature moment is the route line drawing from base camp to summit while camp markers snap into place and the support plan resolves.\n\nUse Oswald display masks, SVG route stroke offsets, directional readout transitions, sharp rule draws, and one bounded page progress loop. Animate only transform, opacity, clip-path and SVG stroke offsets. Under reduced motion, remove route scrubs, parallax, tilt and ambient loops while keeping all content and final values visible. With JavaScript disabled, show the peak index and complete inquiry form in normal flow. Every control must have visible focus, pressed, disabled, loading and success states.\n\n## Media\n\nUse `docs/image-prompts/hiyas.md`. User-generated stills and clips go in `assets/incoming/hiyas/` and `assets/incoming/hiyas/clips/`. Required still keys are `hero-route`, `planner-profile`, `peak-everest`, `peak-k2`, `support-rope`, `camp-night`, `field-note-01`, `field-note-02`, `field-note-03`, and `footer-mountain`. Required clips are `route-dawn` and `camp-wind`. Until assets arrive, render labelled placeholders with fixed aspect ratios.\n\n## Verification\n\nAdd unit tests for planner logic, motion maths and inquiry validation. Add `tests/e2e/hiyas.spec.ts` covering planner selection, day range, support mode, locking, inquiry validation/success, footer scene, phone layout, reduced motion and no-JS. Register `hiyas` at all six gallery registration points, run `npm run check`, `npm test`, `npx tsc --noEmit`, and `npx playwright test`.\n\n";

export const KAZEKO_PROMPT = "# Prompt: rebuild \"Studio Kazeko\"\n\nBuild an isolated `/kazeko` landing page in Next.js 16 App Router, React 19, TypeScript and Tailwind CSS v4 for a fictional independent Japanese-inspired animation studio. Its motto is \"A little wonder. A world of feeling.\" The central idea: every film begins with a pencil mark, so scrolling turns an original countryside sketch into a coloured, moving scene.\n\n## Brand\nPalette: paper #F8F5E9, ink #243C35, meadow #64856A, leaf #C7D6A7, sky #D6E7EB, butter #EED998, clay #B96C51, muted ink #596C63. Use color-mix for tints. Display: Shippori Mincho 400, body: DM Sans 400/500, labels: IBM Plex Mono 400. Load via next/font/google; preload false for Japanese fonts. Original inline SVG bird-and-breeze mark, small STUDIO over the literary kazeko. wordmark. Mood: gentle, nostalgic, airy, painterly, curious. Soft 6px artwork corners, pill actions, editorial layouts, abundant negative space.\n\n## Sections\n1. Sticky cream header: logo, Our films / Our craft / The studio, and Let's make something. Phone menu is a native modal dialog with focus containment, Escape close and scroll locking.\n2. Full-width pale-blue sky hero: small independent-animation eyebrow, centred large serif two-line headline, \"We draw the little things. And the worlds they become.\", Step into our stories CTA. Bottom 72% is an original panoramic SVG landscape: layered rolling hills, little clay-roofed house, pale sun, paths, field hatching, wildflowers, clouds and paper bird. Paper silhouette overlaps the lower edge; three small captions finish the scene.\n3. Selected films in an asymmetric two-column grid: large portrait The Last Light, smaller wide Where the River Goes and A Pocketful of Spring. Each has an original illustrated placeholder, year, type, Japanese subtitle and accessible details dialog. Clearly describe these as fictional film concepts; do not pretend there is playable film footage.\n4. First, a line. Then, a little life. A 190vh sticky process scene has geometrically matching pencil and colour SVG layers. Progress = clamp((scrollY-start)/(sectionHeight-viewportHeight),0,1). Colour layer clip-path inset right = (1-progress)*100%. A labelled native range, Pencil / Colour / Life buttons and Resume scroll control support mouse/keyboard/touch. Explicit manual control persists until Resume. Phone and reduced-motion layouts unpin the stage.\n5. A small studio. A very open window. Portrait illustration of a countryside drawing desk and a thoughtful essay about noticing ordinary details; services are original shorts, brand animation, music videos and imagined worlds.\n6. Dark-green contact section: Something on your mind? Client-only form with name, email and idea. Validate trimmed required values, bounded lengths and sensible email format. Explain errors with aria-invalid and describedby. Focus first invalid field. Loading state becomes an accessible success panel, focused on arrival, with a folded bird and a downloadable text brief. Explicitly state nothing was sent or stored. Escape user text through React; never interpolate it into HTML.\n7. Cream footer with logo, motto, back-to-top link and fictional-studio disclosure. Global accessible pause/resume control for ambient movement.\n\n## Motion\nPersonality organic/analog; verbs drift and unfurl. One signature scene transforms pencil into colour. CSS-first load sequence: sky settles, header drops at 150ms, headline line masks at 250/350ms, body and CTA rise at 550/650ms. Use mask, rise, wipe, scale and drawn-line scroll reveals. Shared IntersectionObserver reveals once. Ambient clouds, grass and paper bird are at most three groups and pause offscreen, when hidden, and under user pause/reduced motion. Pure tested progress math; requestAnimationFrame throttled passive scroll listeners; no per-frame React state. Lenis is dynamically loaded only for fine desktop pointers without reduced motion. All observers/listeners/RAF/engines are cleaned up.\n\nTokens: strong ease-out cubic-bezier(.23,1,.32,1), expo cubic-bezier(.16,1,.3,1), handoff cubic-bezier(.77,0,.175,1), gentle spring; durations 90/180/420/800/1200ms; 24px shift, 70ms stagger. Hero stays visible without hydration. Reveal hiding only activates after JS setup; all content is visible without JS and under reduced motion. Gate hover transforms to fine pointers. Cards lift and illustrations zoom; buttons wipe and press to .97; fine-pointer CTAs have <=8px magnetism. Preserve visible keyboard rings and reserve all art boxes.\n\n## Assets, structure and verification\nKeep brand, sections, motion, process, forms and illustration modules inside the route group. page.tsx and content sections are server components; interactive leaves are client components. Include favicon, 1200×630 OG image, DESIGN.md, tested mechanic/validation, and e2e tests. Picture chooses generated 800/1600w AVIF/WebP via a manifest and otherwise shows labelled SVG concept art. Artwork is user-generated from docs/image-prompts/kazeko.md; raw assets go in assets/incoming/kazeko/. The hero and process scene remain original SVG for exact animation alignment. No API calls, stock assets or generation spend.\n\nRegister the palette, gallery metadata/prompt/preview, source-bundle dependencies (lenis only), image allowlist and shared e2e path. Test desktop and 390px touch, scroll controls, range keyboard operation, dialog focus and Escape, local form errors/success/download, navigation, reduced motion, no JS, overflow and page errors. Screenshot at 1440×900 and 390×844 plus 25/50/75% scroll. Check isolation, palette, unit tests, types and browser tests. Do not commit or deploy.\n";

export const ALPINE_REEL_PROMPT = `# Prompt: rebuild "Alpine Reel" (horizontal eight-thousander reel with fast-forward intro, parallax & door-tilt dossier)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** horizontal film-reel landing page for **Alpine Reel** (\`"Alpine Reel"\`, \`"Fourteen peaks. One moving frame."\`) at \`/alpine-reel\` inside \`src/app/(alpine-reel)/\`, using **zero third-party runtime animation or icon libraries**—the 5-copy continuous loop track, \`power3.out\` fast-forward sweep, SVG motion blur, vertical scanlines, 1.2× image parallax, 104px magnetic cursor, and 3D door-tilt peak dossier run on native TypeScript math (\`mechanic/deck.ts\`, \`motion/math.ts\`), \`requestAnimationFrame\`, and CSS variables. Install \`npm i next react react-dom\`. Keep the unit self-contained inside \`src/app/(alpine-reel)/\` with local 16:9 WebP/AVIF stills in \`public/templates/alpine-reel/\` and zero external network dependencies.

**Central visual concept:** The fourteen 8,000-metre summits are rendered as a continuous lateral cinema reel. On load (when motion is allowed), the track starts on \`K2\` in the middle loop copy, sweeps 13 slides across one full loop via a \`3000ms\` \`power3.out\` fast-forward driven by horizontal SVG blur (\`#arl-motion-blur\`) and vertical scanlines (\`.arl-scanlines\`), folds seamlessly back to the middle copy's \`Mount Everest\`, and reveals the frame copy as it settles. Clicking \`"Explore ↗"\` swings the active frame open \`rotateY(15deg)\` on its left hinge (\`0% 50%\`) while a scroll-isolated field dossier slides in from the right.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Alpine Reel — Fourteen peaks. One moving frame."\`, description \`"A cinematic horizontal reel through the fourteen eight-thousanders."\`, icon \`"/templates/alpine-reel/icon.svg"\`, \`html\` \`lang="en"\`, \`body\` \`.arl-body\`.
- **Palette (\`alpine-reel.css\` \`:root\` — strict 4-color palette + \`color-mix\` derivatives):**
  - \`--arl-abyss: #040B16\` (full-bleed ground, dark vignette gradients, backdrop, and dossier shadow base)
  - \`--arl-navy: #08162A\` (slide inner frame surface, image \`mix-blend-mode: color\` tint at \`62%\`, dossier gradient top, and Explore button fill)
  - \`--arl-ice: #6EA8D2\` (second line of split \`<h2>\` peak titles, cursor edge chevrons, active star \`✦\` markers, Explorer arrow, and live readout numbers/elevation)
  - \`--arl-snow: #FFFFFF\` (primary display/body ink, active pip, and hairline borders via \`--arl-ink-soft\` \`78%\`, \`--arl-ink-muted\` \`56%\`, \`--arl-ink-faint\` \`24%\`, \`--arl-line\` \`15%\`)
- **Typography (\`layout.tsx\` & \`alpine-reel.css\`):** Load \`Playfair_Display\` (\`weight: ["400", "500", "600", "700"]\`, \`--font-playfair\` → \`--font-arl-display\`), \`Geist\` (\`--font-geist-sans\` → \`--font-arl-body\`), and \`Geist_Mono\` (\`--font-geist-mono\` → \`--font-arl-mono\`, \`--font-outlier\`) via \`next/font/google\` with \`display: "swap"\`. Display headlines scale \`clamp(3.25rem, 9.2dvh, 9rem)\` on desktop (\`clamp(2rem, 6.4dvh, 3.7rem)\` below \`800px\`).
- **Layout & Motion Tokens (\`alpine-reel.css\`):** \`--arl-pad-y: 7.5dvh\` (\`2dvh\` below \`800px\`), \`--arl-ease-out: cubic-bezier(0.16, 1, 0.3, 1)\`, \`--arl-ease-door: cubic-bezier(0.22, 1, 0.36, 1)\`, \`--arl-ease-settle: cubic-bezier(0.65, 0, 0.35, 1)\`, \`--arl-dur-fast: 180ms\`, \`--arl-dur-base: 420ms\`, \`--arl-dur-door: 700ms\`, \`--arl-dur-reveal: 900ms\`, \`--arl-scan-opacity: 0\`, \`--arl-initial-transform: translate3d(calc(10vw - 29 * 85vw), 0, 0)\` (shifting to \`calc(7vw - 29 * 90vw)\` below \`800px\`).

## Layout & Architecture

- **Cinema Stage (\`sections/CinemaReel.tsx\`):** Full-viewport \`100dvh\` \`<main className="arl-reel">\` with \`overflow: clip\`, \`touch-action: none\`, hidden \`<h1>\`, inline \`<svg className="arl-defs">\` hosting \`#arl-motion-blur\` (\`feGaussianBlur\`), \`.arl-scanlines\` overlay, \`.arl-header\` (\`Logo\` + \`"14 peaks / 8,000m+"\` + \`"Drag or scroll to move"\`), \`.arl-stage\` wrapping \`.arl-track\`, edge vignette masks (\`.arl-mask--left/--right\`), custom \`104px\` \`.arl-cursor\`, 14-pip \`.arl-indicator\`, bottom-right \`.arl-readout\`, and \`<DetailsPanel />\` (\`aside.arl-details\` + \`.arl-backdrop\`).
- **5-Copy Continuous Loop:** Renders \`LOOP_COPIES = 5\` copies (\`copy = 0..4\`) of the \`14\` \`PEAKS\` (\`70\` slide slots total). Only \`copy === 2\`, \`copy === 1\` (\`index >= 11\`), and \`copy === 3\` (\`index < 3\`) mount full image + \`PeakContent\` (\`EDGE_SLIDES = 3\`); non-middle copies carry \`aria-hidden="true"\` and \`inert\`. Desktop slides measure \`80vw\` wide with \`5vw\` margin (\`PITCH_VW = 85\`, \`10vw\` left pad); below \`800px\`, slides switch to \`86vw\` with \`4vw\` margin (\`90vw\` pitch, \`7vw\` left pad) and hide \`.arl-cursor\`, \`.arl-badge\`, \`.arl-slide__awards\`, and \`.arl-readout\`.

## Sections

1. **Floating Cinema Header & Edge Masks (\`CinemaReel.tsx\`)** — Top overlay bar (\`padding: 3.2dvh 5dvh\`) with the SVG mountain-ring \`Mark\` + italic/roman \`Alpine Reel\` lockup and right-hand \`"14 peaks / 8,000m+"\` / \`"Drag or scroll to move"\` status, flanked by \`10vw\` \`.arl-mask--left\` / \`.arl-mask--right\` abyss fade zones and a \`104px\` circular \`.arl-cursor\` that reads \`"Scroll"\` in the center and switches to ice-blue \`‹\` / \`›\` chevrons inside the outer \`10%\` edge zones.
2. **Continuous 14-Peak Horizontal Reel (\`SlideFrame\`, \`PeakContent\`, \`slides/data.ts\`)** — Renders all 14 eight-thousanders (\`Mount Everest\`, \`K2\`, \`Kangchenjunga\`, \`Lhotse\`, \`Makalu\`, \`Cho Oyu\`, \`Dhaulagiri I\`, \`Manaslu\`, \`Nanga Parbat\`, \`Annapurna I\`, \`Gasherbrum I\`, \`Broad Peak\`, \`Gasherbrum II\`, \`Shishapangma\`) inside \`120vw\` grayscale/navy-tinted parallax image frames (\`.arl-slide__image\` shifted \`-20vw\`, \`scale(1.03)\`). Each frame displays topline (\`year\`, split \`eyebrow\`, \`8,000 metres\` pill), \`titleLines\` two-line \`<h2>\`, \`First ascent\` + \`Elevation\` row, 3 \`AwardRow\` items with 5-star \`✦\` ratings, and the \`"Explore ↗"\` trigger.
3. **14-Pip Contact-Sheet Indicator & Live Readout (\`Indicator\`, \`.arl-readout\`)** — Bottom-center \`01\`–\`14\` contact-sheet bar of clickable circular pips (\`Go to {peak.name}\`, \`aria-pressed\`) that swells the active pip (\`scale(1)\` snow) and fades out while the dossier is open (\`data-hidden="true"\`), paired with the bottom-right \`aria-live="polite"\` \`.arl-readout\` showing active index, peak name, and elevation.
4. **Door-Tilt Peak Dossier (\`DetailsPanel\`)** — Clicking \`"Explore ↗"\` sets \`data-open="true"\` on the active \`copy === 2\` slide (hinging \`.arl-slide__inner\` \`rotateY(15deg)\` under \`perspective: 2000px\`), sets \`document.body.dataset.arlModal = "open"\`, blurs the backdrop (\`.arl-backdrop\`), hides the custom cursor, and slides in \`<aside className="arl-details">\` (\`width: min(640px, 52%)\`, \`80vw\` on mobile) with its own vertical scroll container (\`.arl-details__scroll\`), full peak still, eyebrow, title, ascent metadata, editorial description, 6-stat grid (\`Success %\`, \`Survival %\`, \`Elevation\`, \`Prominence\`, \`Coordinates\`, \`Season\`) + \`Country\`, accolades list, and \`90°\`-rotating close button (\`Escape\`, \`X\`, or backdrop click).

## Interactive Mechanics & Logic

- **Pure Reel Math (\`mechanic/deck.ts\` & \`motion/math.ts\`):**
  - Constants: \`LOOP_COPIES = 5\`, \`SLIDE_WIDTH_VW = 80\`, \`SLIDE_GAP_VW = 5\`, \`PITCH_VW = 85\`, \`AUTO_START_INDEX = 1\` (\`K2\`), \`AUTO_END_INDEX = 0\` (\`Mount Everest\`), \`DRAG_THRESHOLD = 0.14\`.
  - \`wrapIndex(index, total)\`: \`((index % total) + total) % total\` for negative-safe looping across 14 peaks.
  - \`targetX(leftPadPx, pitchPx, index)\`: \`leftPadPx - index * pitchPx\`.
  - \`springStep(current, target, factor = 0.11)\`: \`current + (target - current) * factor\` per RAF frame when not dragging or in intro.
  - \`parallaxOffset(deltaX, ratio = 1.2)\`: \`-deltaX / ratio\`, applied to \`--arl-parallax\` on \`.arl-slide__image\` so images travel slower than frames.
  - \`indexForDrag(deltaX, viewportWidth, current, total, threshold = 0.14)\`: advances ±1 only when \`Math.abs(deltaX) >= viewportWidth * threshold\`.
  - \`indexForWheel(current, delta, pitchPx, total)\`: maps positive/negative wheel delta to ±1 wrapped index.
  - \`contentProgress(deltaX, slideWidthPx)\`: \`smoothstep(1 - Math.abs(deltaX) / (slideWidthPx * 0.55))\`, driving \`--arl-content-opacity\`, \`--arl-content-x\` (\`(1 - progress) * 56px\`), and \`--arl-content-blur\` (\`(1 - progress) * 12px\`).
- **3-Second Fast-Forward & Input Isolation (\`CinemaReel.tsx\`):**
  - Intro runs \`3000ms\` from \`INITIAL_SLOT\` (\`29\`, \`K2\` in copy \`2\`) to \`SWEEP_END_SLOT\` (\`42\`, \`Everest\` in copy \`3\`) with \`eased = 1 - Math.pow(1 - t, 3)\` and velocity \`speed = Math.pow(1 - t, 2)\` driving \`stdDeviation="\${speed * 18} 0"\` and \`--arl-scan-opacity\`, then folds back to \`COPY_OFFSET\` (\`28\`, \`Everest\` in copy \`2\`).
  - \`navigate(direction)\` pre-wraps early near copy boundaries and schedules \`normalizeSlot\` after \`760ms\`; wheel/pointer/arrow handlers yield completely when \`.arl-details\` is open so dossier vertical scroll never moves the reel.

## Motion & Fallbacks

- **Reduced Motion & No-JS (\`alpine-reel.css\`, \`CinemaReel.tsx\`, \`useReducedMotion.ts\`):** \`@media (prefers-reduced-motion: reduce)\` and \`data-reduced="true"\` skip the 3-second entrance (landing directly on \`COPY_OFFSET\` Everest), disable \`#arl-motion-blur\`, \`.arl-scanlines\`, \`.arl-cursor\`, image parallax, and \`rotateY(15deg)\` door tilt, set \`transition-duration: 1ms\`, and keep slide content at \`opacity: 1\`. Before JS hydration (\`data-enhanced\`/\`data-js\` unset) or with \`<noscript>\`, all \`.arl-slide__content\` stays visible at \`opacity: 1\`.

## Assets, Structure & Verification

- **Files (\`src/app/(alpine-reel)/\`):** \`layout.tsx\`, \`alpine-reel/{page.tsx,alpine-reel.css,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`alpine-reel/sections/CinemaReel.tsx\`, \`alpine-reel/slides/data.ts\`, \`alpine-reel/mechanic/{deck.ts,deck.test.ts}\`, and \`alpine-reel/motion/{math.ts,math.test.ts,Reveal.tsx,useInView.ts,useReducedMotion.ts}\`.
- **Public Assets (\`public/templates/alpine-reel/\`):** 14 peak image sets (\`<peak-id>-800.avif/.webp\` and \`<peak-id>-1600.avif/.webp\`, with lazy images warmed to \`eager\` on window \`load\`), \`icon.svg\`, and \`preview-1600.svg\`.
- **Unit & E2E Tests:** \`mechanic/deck.test.ts\` and \`motion/math.test.ts\` verify \`wrapIndex\`, \`targetX\`, \`springStep\`, \`parallaxOffset\`, \`indexForDrag\`, \`indexForWheel\`, \`contentProgress\`, \`clamp\`, \`lerp\`, and \`stagger\`; \`tests/e2e/alpine-reel.spec.ts\` checks landing on \`Mount Everest\`, \`Explore\` \`matrix3d\` door tilt + \`Escape\` close, visible cursor & isolated dossier scrolling, \`ArrowRight\`/\`ArrowLeft\` full 14-peak loop traversal with loaded images, \`390x844\` mobile layout, and \`reducedMotion: "reduce"\`.
`;

export const SATOYAMA_PROMPT = "# Prompt: rebuild \"Satoyama Biyori\" — a slower kind of day\n\nBuild an original illustrated rural-Japan presentation in Next.js 16 App Router, React 19 and TypeScript. Brand: 里山日和 / Satoyama Biyori. It is a six-page picture book, with persistent chapter navigation, page dots, a counter, and previous/next arrows. It is a cultural introduction, not a tourism booking site.\n\nThe central idea: a quiet day is a picture book, so navigation turns pages through rural landscapes, daily rituals, small adventures and the seasons.\n\nUse three pastel families: cream #F6F3E8, sage #ADC3A1 and dusty rose #D7AAA0, plus dark forest ink #2F4438 for readable text. Three scene-only accents serve the painted skies and autumn: pastel sky blue #9CC4D6, warm sun #F1D9A2 and ember #C8714F. Derive every other landscape and UI tone with color-mix. Fonts through next/font/google: Shippori Mincho 400 for display and all Japanese text, DM Sans for English navigation/body. Disable CJK preloading. Use real scoped CSS custom properties for fonts and motion tokens, so webpack and Turbopack render identically without a Tailwind processing dependency.\n\nThe six chapters: Welcome; The landscape; A slower rhythm; Little adventures; The seasons; Until next time. Hero title: “A little closer to nature. A little closer to yourself.” Use oversized literary typography over an open sky, a dark leaf-motif action button, a vertical Japanese poem, and an immersive summer meadow below. Surround the scene with a cream folio frame. Header has an original mountain mark and Japanese lockup, all six chapter links and “Take the slow way.” Bottom has bilingual page labels, six dots, and arrow controls.\n\nAll artwork MUST be fully coded original SVG, never generated imagery, stock imagery or video. Paint it as 2D anime backgrounds in the spirit of Hayao Miyazaki's hand-painted scenery: gradient skies, towering cumulus with lavender undersides, layered hazy ridges, clumped leafy canopies lit from the upper left, wind-leaning grass and warm lit windows. Every slide has its own scenery, never a reused picture: Welcome is a summer meadow with a great tree on a hill; The landscape is terraced paddies mirroring the sky under misty cedar ridges; A slower rhythm is an afternoon village beside a stone canal with laundry out; Little adventures is a pale bamboo grove with sunbeams; Until next time is a dusk with the sun sinking behind ridges, paddies holding gold light, paper lanterns and fireflies. The seasons are four separate compositions, not recolours: cherry blossom over flooded paddies, summer rows of rice beneath great clouds and sunflowers, autumn paddies with rice drying on racks and a red maple, and a snowbound village with a glowing window. Share primitives (cumulus, ridge, painted tree, farmhouse, blades of grass) between scenes. Animate restrained groups: drifting clouds, mist, chimney smoke, swaying grass and bamboo, birds, falling petals, leaves or snow, fireflies. Provide a pause button, stop animation in hidden tabs and inactive pages, and stop all animation under reduced motion. Use soft gradients rather than outlines and no external assets. Do not copy existing film scenes or characters.\n\nThe landscape chapter explains satoyama as the meeting place of village and mountain. Daily rhythm is a three-entry illustrated journal, with morning, afternoon and evening. Adventures has five illustrated activity postcards: rice fields, tea, cycling, gardening and river walks. Build a looping carousel with three cards on desktop, one on mobile, next/previous controls, a live counter, swipe gestures and keyboard support. Seasons has four accessible tabs that crossfade between four different seasonal scenes and change the caption. The final chapter has a rose dusk, reflective copy and a restart button.\n\nKeep navigation logic pure and tested: clamp book edges, resolve valid hashes and wrap activity indices. Update hash on navigation; support browser back and forward and direct links. Arrow keys/Home/End navigate the book outside buttons, links and inputs. Preserve native Space and Enter. Inactive hydrated pages are inert. Without JavaScript show the complete book in normal flow. Use visible focus rings, meaningful SVG descriptions, no horizontal overflow at 375px and large touch controls.\n\nMotion verbs: drift and turn. Use a layered directional page transition, masked heading entrances, short body rises, picture hover lift and button fill wipes. Tokens: 90/180/420/800/1200ms, ease-out cubic-bezier(.23,1,.32,1), turn cubic-bezier(.77,0,.175,1). Animate only transform and opacity continuously. Organise into brand, illustrations, chapters, deck and motion folders. Keep template imports isolated. Register the route at all six gallery points, capture a real browser preview, add e2e coverage, and run repository checks, unit tests and TypeScript. Do not deploy or commit.\n";

export const PIPKIN_PROMPT = "# Prompt: rebuild \"Pipkin\" (a pastel jam-shop landing page that follows one jar from order to doorstep)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a complete, isolated landing template in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** for a fictional two-person jam shop called **Pipkin**. It is the kind of small shop that runs on an e-commerce platform: a shelf, a box builder, shipping you can follow. Install one extra package: `npm i lenis`. There are **no photographs**: every picture is hand-drawn SVG in the page's palette.\n\nThe page's one idea: **every small shop has a trip between \"order placed\" and \"on the doorstep\", so the page follows one jar along that trip.** It must feel alive and premium on every interaction (load, scroll, hover, press, focus, forms), never like a component kit.\n\n## Brand\n\n- **Voice:** warm, specific, a little cheeky. Real numbers: 36 jars a batch, 2 cooks, 72 hours stove to door, 31 countries, $9 a jar, free shipping from 6 jars. Tagline: \"Cooked Tuesday. At your door Friday.\"\n- **Palette: eight colours, nothing else.** Pastels with one dark ink. Make tints with `color-mix()` of these only; no gradients, no extra hues, no textures, no halftone, no brutalist or utilitarian styling.\n  - cream `#FFF8EC` (paper, jar glass, inputs)\n  - plum `#3B2A47` (ink: all text and every outline)\n  - blush `#FFD6E2` (tint, shelf ground)\n  - bubblegum `#FF9DBB` (the single action colour: primary buttons, the headline highlight pill)\n  - butter `#FFEBA6` (lids, box, batch ground)\n  - mint `#CBEBDA` (leaf, success, list ground)\n  - sky `#CDE5F8` (order scene, box builder ground)\n  - lilac `#E3D8F6` (plum jam, notes ground)\n- **Type (all `next/font/google`, distinct CSS variable names):** **Bagel Fat One** 400 for display and prices; **Nunito** (variable, weights 600–800) for body at 17px/1.6; **Sometype Mono** 11–13px uppercase with 0.1em tracking for eyebrows, step lines, tags and SVG labels. Sizes with `clamp()`: h1 2.9–6.4rem, h2 2.1–4rem.\n- **Shape:** everything is a pill or heavily rounded (999px for controls, 28–56px for cards and slabs). Every shape has a 2.5–3px plum outline.\n- **Logo:** a squat jar mark (bubblegum body, butter lid, cream label, plum line) beside the word \"Pipkin\" in Bagel Fat One. Provide `icon.svg` and a 1200×630 `opengraph-image.tsx` (palette only).\n- **Headlines** are split into word masks; one word or phrase per heading sits on a bubblegum highlight pill (an inline-block with a `::before` that wipes in).\n\n## Structure (a folder, not one file)\n\nEverything lives in `src/app/(pipkin)/` and imports only npm packages and its own files (no `@/` aliases). `layout.tsx` (fonts, metadata, `<noscript>` override), `pipkin/page.tsx` (server component inside an `OrderProvider`), `pipkin.css` + `trip.css` + `shop.css`, `brand/` (Logo, Jar, Marks), `data/shop.ts`, `box/` (logic, context), `trip/` (progress, TripStage, Traveler, scenes), `sections/`, `forms/`, `motion/`. Client components are leaves only. Target 40 files, about 3,000 lines.\n\n## The sections\n\n1. **Header:** fixed pill bar; compresses with a blurred background after 80px, hides on scroll-down and returns on scroll-up; a nav indicator that slides between links and follows the active section; a cart pill showing the jar count; a Magnetic \"Order\" button; below 960px a round toggle that morphs to ✕ and opens a full-screen butter menu with a circle clip-path wipe, staggered links, scroll lock, focus trap and Esc to close.\n2. **Hero:** grid with copy left and art right. An \"Order #0412 placed · Mon 9:41\" pill, the h1 \"Cooked [[Tuesday.]] At your door Friday.\", a lede, two CTAs (\"Build a box\", \"Follow a jar\"), three facts. Art: a sky circle with three jars (lilac \"No. 05\", bubblegum \"No. 01\", butter \"No. 02\"), three chips (\"Made Tuesday\", \"Real fruit, no pectin\", \"Batch No. 17\") and sparkles. Four soft pastel blobs drift behind.\n3. **Flavour band:** a rotated bubblegum strip with a looping marquee of six flavour pills.\n4. **The Trip (the signature mechanic):** below.\n5. **The Shelf:** six flavour cards (Strawberry & Basil, Meyer Lemon Marmalade, Pear & Vanilla Bean, Blueberry & Thyme, Plum & Lavender, Peach & Chamomile) with filter chips (All six / Fruity / Floral / Tangy), $9 each, an \"Add to box\" button.\n6. **Build a Box:** size toggle (3 / 6 / 12 jars), a yellow box of slots that fill with jars, a stepper per flavour, a live total (1 jar $9; $1 off from 3, $4 off from 6, $12 off at 12; shipping $6 under 6 jars, free from 6), \"Place order\", loading, then a success ticket. The shelf buttons and the header counter share the same box state.\n7. **Batch Day:** four count-up stats (36 jars, 2 cooks, 72 h, 1,208 notes) and a Mon–Fri week strip joined by a drawn dashed line.\n8. **Doorstep Notes:** two rows of customer-note cards drifting in opposite directions, pausing on hover.\n9. **Questions:** five-item accordion (height via `grid-template-rows`), one open at a time.\n10. **The Friday List:** a signup form (first name, email, a \"which jar do you lean towards?\" pill radio group). No network: validate on the client, shake invalid fields, show a loading button, then a circle wipe to a success card.\n11. **Footer:** plum slab, link columns, a giant \"pipkin\" wordmark that rises through a mask.\n\nSections are rounded slabs (56px top radius) that overlap the one above by 56px, each on its own pastel ground (cream, blush, sky, butter, lilac, cream, mint, then plum). Content scales to 0.96 and fades as the next slab slides over (`animation-timeline: view()` under `@supports`).\n\n## The mechanic: The Trip\n\nA tall section (`520vh`) with a `position: sticky` full-height pin. Inside, a rounded stage shows **five illustrated SVG scenes side by side** (a 500%-wide strip translated by `calc(var(--s) * -20%)`). **One jar rides the route** through them:\n\n1. **Order placed:** a phone on the counter with a notification, a ringing bell, a receipt ticket; the jar is a dashed ghost outline. Sky.\n2. **Cooking:** a lilac stockpot of bubbling jam, a stirring spoon, steam, a ladle pouring a stream; the jar fills with jam as you scroll. Butter.\n3. **Packed:** tape, tissue, stickers, a pencil and a hanging \"Handle with jam\" tag; the jar gets its lid and sits in an open box, the box lid beside it. Mint.\n4. **Out for delivery:** a pink pickup with a flat bed carrying the closed box, a scrolling road, houses and trees; wheels spin with scroll. Lilac.\n5. **Delivered:** a front door, windows, a mat and a plant; the box lid lifts off and lands beside it, the jar pops up and settles, sparkles twinkle, a \"Delivered · 11:20\" banner appears. Blush.\n\nLogic (pure functions with tests): `sectionProgress(scrollY, top, height, vh)` → 0..1; `dwell(p, stops)` eases each segment with a double smoothstep so the page lingers on each stop; `nearestStop`. **One rAF-throttled scroll listener** writes `--s` (0..4) and `--p` (0..1) on the stage; React state changes only when the stop changes. Each scene gets `--d = s - i` and focus `--f`; three parallax layers shift by `d * -90px`, `d * -36px`, `d * 64px`; jam level is `clamp(0, (s - 0.7) / 0.6, 1)`. The jar/box is an SVG overlay with the same viewBox and crop as the scenes, with a CSS state machine on `data-stop` and spring transitions; a squash-and-settle replays on every stop by alternating two identical keyframe names by stop parity. Add a tracker pill (\"Your jar · Cooking\"), a route bar with a riding mini jar, a rail of five numbered buttons (jump via a custom event handled by the smooth scroller), an `aria-live` caption, and `#trip-3` deep links.\n\n**Fallback:** with `prefers-reduced-motion: reduce` or no JavaScript the trip renders as five stacked cards, each with its own scene, a static jar and its caption, all visible.\n\n## Motion (organic / analog, expressive)\n\nVerbs: **settle** and **wobble**, with **unfurl** for lids and reveals. Signature moment: the last stop (lid lifts, jar pops and settles, banner, tracker flips).\n\nTokens in `@theme static`: `--ease-out cubic-bezier(.23,1,.32,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.77,0,.175,1)`, `--ease-spring linear(0,.35 8%,.82 20%,1.06 30%,1.02 42%,.99 58%,1)`; durations 90/180/420/800/1200ms; reveal shift 28px; stagger 70ms. No raw cubic-beziers or ms values in components.\n\n- **Load choreography (CSS keyframes, before hydration):** background settles at 0ms, logo and nav drop at 150ms (items staggered 50ms), headline words rise through masks from 300ms, highlight wipes at ~950ms, lede, CTAs and facts follow, jars drop and settle on springs from 650ms, chips and sparkles pop, ambient loops start after ~1.4s.\n- **Reveal vocabulary (at least six, opacity is never alone):** mask-rise words, highlight wipe, slide-in eyebrows, rise, scale-settle, springy pop with a tiny rotation, line draw, clip-path unfurl (ticket), circle wipe (list success, menu), count-up with the final value in a visually hidden span.\n- **Scroll:** Lenis smooth scroll (fine pointers only, off under reduced motion), a page progress hairline, the pinned trip, section slab handoffs, one hero parallax via `animation-timeline: view()`.\n- **Every interactive element has rest, hover (fine pointers only), focus-visible, pressed (`scale(.96)`, released on a spring), disabled, and loading/success where relevant.** Buttons wipe a fill from the left and nudge their arrow; primary CTAs are Magnetic; cards tilt up to ±6° with a pointer-following glow and dim their neighbours; steppers shrink on press; the size toggle's thumb slides on a spring; inputs have floating labels and an animated ring; invalid fields shake once.\n- **Ambient (max three loops in view, paused off-screen):** hero blobs drift, hero jars breathe, the order dot pings; in the trip only the active scene loops and only while visible; marquees pause on hover and focus.\n- **Craft rules:** animate only `transform`, `opacity` and `clip-path`; scroll and pointer values go to CSS custom properties from one rAF loop, never React state; hidden pre-reveal states exist only under `prefers-reduced-motion: no-preference`, with a `<noscript>` override; under reduced motion everything is visible and finished-looking with no parallax, loops or smooth scroll; on touch, magnetic and tilt are off and nothing depends on hover.\n\n## Quality bar\n\nOne `h1`, logical headings, landmarks, `lang=\"en\"`, real buttons and links with names, visible focus rings, AA contrast (plum on every pastel), `aria-live` only for meaningful changes (the stop caption, the box notice). Images: none. Mobile Lighthouse targets: performance ≥ 90, accessibility ≥ 95, best practices 100; CLS 0; no horizontal overflow at 375px.\n\nAdd unit tests for the mechanic (trip progress), the motion maths, the box reducer and totals, the shop data and form validation; add Playwright tests for the trip's stops and deep link, the box builder, the Friday list, keyboard handling, reduced motion and the phone viewport.\n";

export const MIO_PROMPT = "# Prompt: rebuild Mio Hazuki — a digital artist's little worlds\n\nBuild an isolated, complete Next.js 16 App Router + React + TypeScript + Tailwind v4 landing template for a fictional digital illustrator, Mio Hazuki, at /mio. The purpose is personal commissions. Runtime dependency: lenis, dynamically loaded on fine-pointer desktop only.\n\n## World and concept\nEvery commission begins with a small wish, so the hero's paper lantern lifts from the artist's seaside studio as the visitor scrolls toward the commission invitation. Use original Japanese animation inspired 2D scenery, everyday magic, quiet intimacy and nostalgic atmosphere. No 3D, model files, stock photography, generated hero images, copied characters, or existing studio branding. All images, including portfolio samples, are original inline SVG. The user explicitly requested coded scenery and waived brand-board approval.\n\n## Identity\nMotto: Little worlds, made just for you. Voice: sincere, observant, gentle, specific. Fonts through next/font/google: Kaisei Decol 400/500 display (preload false), Karla body, Inconsolata for price/year data. Distinct variable names. Eight colors only: ink #232C49, paper #F5EFE4, hydrangea #A8B1D1, sea #526D89, apricot #EDAD83, coral #BC6268, plum #654C65, cloud #D8CAD9. Use color-mix and SVG gradients for tints. Readable ink-on-paper and paper-on-ink text. Original lantern-and-wave SVG logo, favicon and next/og share card.\n\n## Composition\nThe full-bleed, viewport-height hero is a rich twilight harbor with a small tiled-roof studio on the right-hand cliff, illuminated windows, layered mountains, distant waterfront houses, a sailboat, grasses and little flowers. A cloudbank and moon fill the sky. Left-set serif headline: A little wonder, made just for you. Intro: Hi, I'm Mio. I draw quiet adventures, curious souls, and places that feel a little like home. Primary CTA goes to commissions; secondary goes to work. Slim navigation, availability note, pause control and shoreline page transition. Mobile explicitly repositions the SVG below the headline so the studio remains visible.\n\nPortfolio: four independent SVG compositions and a staggered editorial grid, filter buttons, and native detail dialogs with Escape and focus restoration. Works: Where the light stays (coastal home), The cloud keeper (original traveler with a cloud jar and a white fox), One last delivery (bicycle outside a lit night shop), An afternoon, forever (cat beside an open-window artist's desk). Label these as original sample works for a fictional portfolio.\n\nAbout: illustrated artist at her desk, a personal note about everyday wonder, and a signature. Pricing: A familiar face, character portrait from $120, 1–2 weeks; A little moment, character and setting from $280, 2–3 weeks; A world of your own, full scene from $560, 3–5 weeks. Clearly list scope, revisions, digital delivery, personal use, commercial quote, and 50% deposit/balance. These are sample prices, not real claims. Selecting a scope preselects it in the form.\n\nFour-stage process: daydream, agreed quote and sketch, revisions and color, final delivery. Dark invitation: Your daydream. My paintbrush. Form: name, email, package, idea. Validate name/email, allowlisted package and story length. Show errors with focus on the first invalid input, then loading and a lantern success state. It is a clearly labeled local demo: no network request or storage, no assertion of a sent message. Let the visitor copy/read the prepared brief and start another. Finish with four native FAQ disclosures and a footer: logo, tagline and availability note, Explore and Commissions link columns that jump to real sections, a bottom row with copyright, back to the harbor and a start-a-brief link, then a full-width original SVG scene that fades up out of the paper — a lantern-lit seaside village on a headland, a red-and-white lighthouse, a sailboat, round blossoming trees and grass with coral flowers, with a paper lantern floating above the village. It uses only the eight palette colors, drifts clouds, bobs the lantern and sways the foreground in three ambient groups that pause offscreen and under reduced motion.\n\n## Motion and quality\nOrganic / analog, verbs sway and unfurl. Masked hero lines, staggered nav/copy/actions, three restrained ambient groups, small 2D layer offsets, one scroll-driven lantern ascent. Lantern progress is clamp(scrollY / heroHeight,0,1), x=-45p, y=-170p, rotation=-4+9p. A page progress hairline. Use shared cubic-bezier(.23,1,.32,1), cubic-bezier(.16,1,.3,1), cubic-bezier(.77,0,.175,1), spring and 90/180/420/800/1200ms tokens. Reveal vocabulary: rise, mask, wipe, scale and draw. Hover lifts artwork, scales media and translates arrows; press feedback scale .97. No CSS 3D, tilt, autoplay audio or hover-only information. Stop ambient work offscreen and in hidden tabs; provide a scene pause button. Reduced motion disables position movement and Lenis. Without JS all content and art stay visible. Real semantic controls, strong contrast, visible focus, usable 390px touch layout and no horizontal overflow.\n\nSplit into brand, art, harbor, sections, works, forms and motion folders. Test pure progress/lantern math and validation, plus browser navigation, filters, dialog, scope preselection, local success, mobile menu, reduced motion and no-JS. Register palette, gallery prompt and screenshot preview, copy bundle, image-processing allowlist, metadata expectations and shared e2e path. Include DESIGN.md and optional replacement-art directions. All delivered art is complete; no media waiting on the user. Do not deploy or commit.\n";

export const TALLY_PROMPT = `# Prompt: rebuild "TALLY" (service-counter landing page for small Shopify businesses)

Paste everything below the line into your AI coding agent.

---

Build an isolated \`/tally\` landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** for a fictional service-commerce app and storefront kit called **TALLY** (tagline *"Sell your hours like your goods."*). It turns standard Shopify product checkouts into booked appointments, repair intakes, partial deposits, and perforated bench-tracked claim tickets for small Shopify businesses (tailors, bicycle mechanics, ceramic studios, and watchmakers).

**The central idea: a service on Shopify isn't a box you ship—it's a two-part claim ticket that travels from the front counter to the workbench and back—so the page centers on a live perforated Service Ticket & Counter Ledger that stamps, advances through four bench stages as you scroll or configure a service, and tears along its perforation into a Merchant Bench Tag and a Customer Claim Stub.**

## Brand rules

- **Five colours only (pastel shop counter palette):**
  - Buttercream Paper \`#FAF4E8\` (page ground, ticket stock, light text on ink slabs)
  - Pistachio Mint \`#C8E6D0\` (pastel sage-mint: ready badges, live sync pills, mint counter slabs)
  - Apricot Blush \`#F7C8B6\` (pastel peach-coral: counter stamps, primary CTA buttons, deposit tags)
  - Periwinkle Lilac \`#CFD6F6\` (pastel lavender-blue: calendar slot slabs, workbench stage cards)
  - Plum Charcoal Ink \`#231F2B\` (deep muted ink: all primary text, 1px ledger rules, dark contrast slabs)

  Derive all tints and muted rules with \`color-mix()\` of these five hex values. Never introduce other hex colours. Keep text anchored in \`#231F2B\` on pastel surfaces (10:1–14.8:1 contrast) or \`#FAF4E8\` on \`#231F2B\` slabs.
- **Type (via \`next/font/google\` with distinct variable names):**
  - **Besley** (\`--font-besley\`, weights 500/600/700, roman and italic) for display headings and ticket titles. Italic carries conversational emphasis (*"like your goods."*).
  - **Public Sans** (\`--font-public-sans\`, weights 400/500/600) for body and UI controls.
  - **Overpass Mono** (\`--font-overpass-mono\`, weights 400/600) uppercase with \`0.08em\` tracking and \`tabular-nums\` for serials (\`TLY-26-1050\`), SKU codes, and deposit splits.
- **Geometry & Artwork:** 6–8px ticket rounding, 1.5–2px solid \`#231F2B\` borders, dashed perforation seams, and 100% original inline SVG illustrations (\`brand/Illustrations.tsx\` and \`brand/Logo.tsx\`)—no external stock photos required.

## Sections

1. **Counter Top Bar (\`Header.tsx\`):** Sticky bar with the perforated Tally ticket mark, 5-item desktop nav with a sliding pastel mint pill indicator, live queue badge (\`04 ON BENCH\`), accessible motion pause/resume toggle, *"Issue a Ticket"* CTA, and a native \`<dialog>\` mobile drawer with Escape close and focus restoration.
2. **The Shop Counter (\`Hero.tsx\`):** Split editorial hero with masked headline *"Sell your hours / like your goods."*, merchant archetype quick-switcher, magnetic primary CTA, and an interactive **Front Counter Mat** featuring a clickable SVG brass counter bell (\`CounterBellSvg\`) that rings and stamps a two-part hero claim stub, followed by a 4-column ink ledger strip.
3. **The Perforated Ticket Runway (\`CounterStage.tsx\` — Signature Mechanic):**
   - Pinned scroll-and-click stage tracking a service order across four stops: \`01 Booked at Checkout\`, \`02 Checked In at Counter\`, \`03 On the Workbench\`, \`04 Ready for Pickup\`.
   - Visitors switch between 4 small-shop archetypes (*Hem & Haw Atelier*, *Spoke & Pawl Cycleworks*, *Kiln & Glaze Studio*, *Movement & Crown*), select booking slots, toggle checkout deposit % (\`25%\`, \`50%\`, \`100%\`), toggle labor add-ons, and click **"Stamp & Tear Claim Stub"** to press the rotary counter stamp and detach the right-hand **Customer Claim Stub** along its perforation seam (\`translate3d(14px, 8px, 0) rotate(3.2deg)\`).
   - Clicking *"Use This Counter Setup →"* carries the selected archetype and deposit % into the onboarding form.
4. **Four Ways to Sell Time (\`ServiceModes.tsx\`):** 2×2 bento comparing *1-on-1 Fittings & Consultations*, *Drop-Off & Mail-In Repairs*, *Bespoke Product Add-Ons*, and *Small-Group Bench Classes*. Each card toggles live between **Online Cart Line** and **Shopify POS Bench** views.
5. **The Merchant Bench (\`MerchantStories.tsx\`):** Pauseable service-category ticker band, followed by three illustrated small-business dossiers with \`CountUp\` metrics and an inspectable **Receipt Stub \`<dialog>\` modal** (\`#TLY-26-1050\`, \`#TLY-26-2150\`, \`#TLY-26-3325\`).
6. **Rate & Deposit Recovery Ledger (\`RevenueCalculator.tsx\`):** Interactive range sliders (weekly bookings, average ticket value, checkout deposit %) that compute monthly recovered no-show revenue and highlight the recommended flat-rate plan (*Counter $19/mo*, *Workshop $49/mo*, *Guild $99/mo*).
7. **Counter Questions (\`FaqSection.tsx\`):** Sticky header + 5-question accordion animating height via \`grid-template-rows: 0fr → 1fr\`.
8. **Open Your Counter (\`IntakeSection.tsx\` & \`CounterForm.tsx\`):** Client-validated onboarding form (store name, email, archetype, plan, service workflow note). Invalid fields shake once and focus the first invalid control. Valid submission never sends a network request; it stamps and detaches a personalized **Merchant Trial Pass (\`TLY-26-XXXX\`)** with one-click clipboard copy.
9. **Footer (\`Footer.tsx\`):** Full-width original SVG neighborhood street scene (\`FooterShopfrontScene\`) with a gently swaying hanging shop sign, section links, and motion pause control.

`;

export const AFTERCART_PROMPT = `# Prompt: rebuild AFTERCART — Shopify care after launch

Build an isolated Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 landing template for a fictional Shopify care partner called AFTERCART. The audience is small, owner-led Shopify shops. The one conversion goal is booking a care call through a local-only demo form; never send a network request.

The central idea is that a shop is a living system, so the page is a pastel store health console whose signals rebalance as a visitor explores the care tracks. Use a warm paper canvas, rounded 6–10px geometry, merchant-tool and packaging-label cues, and a layered dot-grid background. Palette: ink #4C4668, paper #FFF7F3, lilac #DCCFF4, mint #BFE7D3, peach #FFCCB8, butter #F5E8A7, sky #BFD8F0. Use Manrope for display, Inter Tight for body, and JetBrains Mono for utility labels through next/font/google.

Sections: sticky header; hero with the promise “Keep your shop ready.” and a console preview; interactive Store Health section; four care tracks (Conversion, Merchandising, Speed, Retention); a visible work log; three-step care rhythm; local booking form; FAQ and footer. The console has four accessible buttons. Selecting a track updates a tested pure state model, score ring, signal bars, status copy, active ticket, and aria-live readout. Unknown ids are ignored. The static page still contains all copy and the form without JavaScript.

Motion identity: expressive technical/cinematic, verbs scan and reveal. Use a staggered hero load, mask-rise headings, drawn rules, clip-safe panel wipes, card lifts, button fill wipes and a single rAF scroll progress line. The signature moment is the console rebalancing after a track selection. Use transform, opacity and clip-path for movement, visible focus rings, press scale .97, and reduced-motion/no-JS fallbacks with every element readable. Test the console math, form validation, motion helpers, reduced motion, keyboard controls, mobile layout and local success. Keep all files isolated under src/app/(aftercart), register the slug at all gallery points, and use the original SVG/CSS interface art without photos or video.

`;

export const FIXTURE_PROMPT = "# Prompt: rebuild \"FIXTURE\" (a Shopify studio whose storefront fits itself out as you scroll)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** for a fictional five-person Shopify studio in Rotterdam called **FIXTURE**. It sets up, builds and tunes Shopify stores for small, independent merchants at flat prices per stage. Slogan: **\"Your shop, fitted out properly.\"** The only action is **Book a walk-through** (a free, 30-minute video call).\n\nMention Shopify only as the platform. No Shopify logo, green or trade dress; the footer says the studio is not affiliated with Shopify Inc.\n\n## The central idea\n\nA physical shop is fitted out before it opens, so **the page builds a working storefront as you scroll**: an empty shell, then fixtures, wiring and signage, and finally the hanging sign flips from CLOSED to OPEN and the first orders arrive. The hero and the fit-out are one pinned scene, so the storefront you meet at the top is the one that gets built.\n\n## Brand\n\n- **Palette (7 colours, nothing else; tints via `color-mix()`):** ink `#121316` (text, dark slabs), paper `#F3F2EE` (page), white `#FFFFFF` (store canvas, cards), crimson `#CF1F35` (the one accent: primary buttons, active markers, SKU codes), graphite `#5E6168` (muted text), hairline `#D9D7D0` (rules, grid), till green `#1E7A4C` (the OPEN sign and order slips only).\n- **Type (`next/font/google`, distinct variable names):** Familjen Grotesk 500/600/700 for display (tracking −0.04em, line-height 0.92), Rethink Sans 400/500/600 for body, Martian Mono 400/500 (`preload: false`) for 10.5 px uppercase labels, SKUs and readouts.\n- **Geometry:** a 12-column Swiss grid (max 1360 px) whose column lines are drawn as hairlines behind the whole page. 4 px radius on buttons, inputs and chips; 8 px on cards and the storefront window.\n- **Logo:** an F built from a wall bracket and two shelves, with one crimson square \"product\" on the lower shelf, on an ink rounded square. Lockup = mark + FIXTURE in Familjen Grotesk 700. Also `icon.svg` and a 1200×630 `opengraph-image.tsx` (palette only).\n- **Voice:** short, exact, numbers instead of adjectives (\"5 days\", \"€1,800 flat\", \"4.1 s → 1.2 s\").\n\n## Sections\n\n1. **Header:** logo, nav (Fit-out, Price list, Work, Care plans, FAQ) with one crimson indicator that slides between links, a live studio-hours chip (\"Open · closes 18:00\", computed for Europe/Amsterdam, Mon–Fri 09–18), and the crimson CTA. Becomes translucent after 24 px, hides on scroll-down, returns on scroll-up; a crimson progress hairline along its bottom. Below 1080 px: a toggle that opens a full-screen menu with a clip-path circle, focus trap and Escape.\n2. **Scene (hero + fit-out, `#fit-out`):** left column holds the hero (eyebrow, h1 \"Your shop, / fitted out / properly.\" split into masked lines, lead, two CTAs, three facts: 64 shops fitted, 4 wks door to door, €1,800 setup) stacked in the same grid cell as the **fit-out sheet** (five rows: 01 Shell · Store setup · Week 1; 02 Fixtures · Theme build · Weeks 2–3; 03 Wiring · App wiring · Week 3; 04 Signage · Speed + conversion · Week 4; 05 Open · Launch + care · Launch day; each with one line and four check chips). Right column: the **storefront** of the demo merchant Fennel & Clay (stoneware, Utrecht), drawn in DOM and inline SVG: browser bar with URL, \"Payments live\" chip, shipping bar, store nav with cart count, dark banner with coded vases and a headline, four product tiles (Tide mug €34, Low bowl €42, Dune vase €78, Pour jug €56), four app chips around the window (Reviews, Subscribe & save, Bookings, Email flows) with SVG connector paths, three order slips (`No. 1042 · Tide mug ×2 · €68.00 · Utrecht`…), and a hanging CLOSED/OPEN sign. Under it a readout: load time, conversion, orders, fitted count.\n3. **Price list (`#prices`):** six services as shelf tags hanging from two drawn shelf rails: FX-01 Store setup €1,800 flat; FX-02 Theme build from €6,500; FX-03 App wiring €450 per app; FX-04 Speed audit €750 flat; FX-05 Conversion pass €1,200 flat; FX-06 Care plan €240 / month. Each tag has a punched hole and string, its stage, a lead time and an **Add to brief** toggle that preselects that need in the booking form (custom events both ways).\n4. **Work (`#work`):** a full-width ink slab. Vertical tabs for three merchants (Fennel & Clay, Ritual Roast, Spokesmith) with arrow/Home/End keys; the panel shows what was fitted, a quote, a Before/After segmented toggle and three metrics that count between values with comparison bars.\n5. **Schedule (`#schedule`):** a five-column Gantt (Week 1–4, Launch) whose bars draw in, plus a crimson \"Today\" marker that sweeps the weeks with the section's scroll progress.\n6. **Care plans (`#plans`):** Counter €240, Shopfloor €420 (featured, ink card, \"Most fitted\"), Flagship €780 per month, with a Monthly/Annual toggle (annual = two months free: €200 / €350 / €650) and a rolling price.\n7. **FAQ (`#faq`):** sticky heading; six questions in a one-open-at-a-time accordion (grid-rows animation).\n8. **Book (`#book`):** three steps, and a form: name, email, store address (https:// prefix appears on focus), \"What needs fitting?\" chips (Setup, Theme, Apps, Speed + conversion, Care plan), budget radio chips, optional note. Client validation with specific messages, a one-shot shake and focus on the first invalid field; submit shows \"Checking the shelves\" for 900 ms, then the form wipes into a **fit-out slip** with a deterministic reference (`FX-1234-AB`), store host, chosen stages with prices, budget, rows printing one by one and a crimson BOOKED stamp. No network request.\n9. **Footer (ink):** a marquee of the stage names, four columns (studio, hours with the live chip, links, small print), a giant FIXTURE wordmark with the mark.\n\n## The mechanic\n\n- `fitout/scene.ts` (pure, unit-tested): `INTRO = 0.1`, `STAGE_SPAN = 0.16`; `stageIndexAt(p)` → 0…5; `stageLocal(p, i)`; `readoutAt(p)` → load 4.1 → 1.2 s across stages 2–4, conversion 0.9 → 2.8% and orders 0 → 38 during stage 5, checks = completed stages; `scrollTargetFor(i, top, height, vh)` for sheet clicks.\n- One client leaf, `SceneController`, measures the section's real offsets, computes progress with `progressFromOffsets` in one rAF per scroll, and writes `--fx-p`, `--fx-local`, `--fx-exit`, `--fx-load`, `data-stage`, `data-reached=\"1 2 3\"` and the readout text nodes. React state changes only on a stage change (for an `aria-live` \"Stage 3 of 5: Wiring\").\n- **Fitted is the default CSS.** Every storefront part carries `data-fit=\"n\"`; dashed placeholder twins carry `data-slot=\"n\"`. The unfitted states, the 600svh height, the sticky 100svh stage and the −50svh overlap of the next section exist only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled) and (min-height: 560px)`, keyed on `.fx-scene:not([data-reached~=\"n\"])`. The server renders `data-stage=\"0\"` so the first paint is the empty shell; with no JS or reduced motion you get the finished, open shop and an expanded sheet.\n- Below 1024 px in portrait, the copy stacks above a storefront sized by the remaining height; the sheet compacts to one line per row.\n\n## Motion\n\n- **Personality:** precise / clockwork. Verbs: **snap** (fast, stops dead, no overshoot) and **lock** (a check or hairline confirms). Wipes support.\n- **Tokens in `@theme`:** `--ease-out cubic-bezier(.23,1,.32,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.77,0,.175,1)`, `--ease-snap cubic-bezier(.5,0,0,1)`, `--ease-spring` (press release only); durations 90/180/380/600/1000 ms; `--reveal-shift: 24px`; `--stagger: 60ms`.\n- **Signature moment:** stage 5. The sign flips (rotateY 180°, expo-out, 600 ms) and swings, the cart badge pops, order slips snap in 420 ms apart, the conversion readout counts up.\n- **Load (CSS keyframes before hydration):** grid lines draw, logo and nav drop (50 ms stagger), h1 lines mask-rise, lead/CTAs/facts rise, the storefront window wipes open and its dashed slots fade in, the status dot starts breathing.\n- **Reveals (hidden state only under `no-preference`; `<noscript>` override):** rise, slide, scale cascade, **hang** (tags drop from −28 px / −3° and lock), **draw** (shelf rails, Gantt bars), **wipe** (clip the child, not the observed element), mask-rise headlines. The Work slab opens from a framed card to full bleed with `animation-timeline: view()`.\n- **Interaction states:** buttons wipe a fill in and roll their label, press to 0.97 with spring release, magnetic primary CTAs; tags lift and swing −1.2° from the hole with a pointer spotlight while siblings dim (no pointer tilt on cards that hold buttons); plan cards lift with a spotlight; toggles slide a thumb; tabs slide an indicator and the panel enters from the delta's direction; FAQ plus rotates to ×; inputs float labels and draw a crimson underline. Hover effects only on `(hover: hover) and (pointer: fine)`.\n- **Ambient (max three):** status-dot ring, the newest order's dot breathing (only while the scene is on screen), the footer marquee (pauses on hover/focus and off-screen).\n- Reduced motion: no smooth scroll, no pinning, no parallax, everything visible and finished.\n\n## Quality bar\n\nFolder isolation (only npm packages and files inside `src/app/(fixture)/`), `lenis` dynamically imported on fine pointers only. Unit tests for the scene maths, motion maths, studio hours, plan pricing and form validation; a Playwright spec for the fit-out, sheet jumps, reveals, the brief and booking flow, tabs, toggles, reduced motion, no-JS and a 390 px phone. Mobile Lighthouse: performance ≥ 90, accessibility ≥ 95, best practices 100. No horizontal overflow at 375 px. Never write `#` followed by digits in copy (use \"No. 1042\").\n";

export const CHINAGRAPH_PROMPT = "# Prompt: rebuild \"CHINAGRAPH\" (an image-led fashion label edited on a contact sheet)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** for a fictional London fashion label called **CHINAGRAPH**: tailoring and outerwear cut from deadstock cloth, shot each season on one roll of medium-format film, at night, with direct flash. Current release: **Collection 07, \"Concrete Flash\", AW26**. Slogan: **\"Marked for keeps.\"** The label is named after the grease pencil editors use to mark selects on a contact sheet.\n\nThe page is **image-led**: 28 AI-generated stills carry it. Build on labelled placeholders first; the images drop in by filename later.\n\n## The central idea\n\nA campaign is edited on a contact sheet, **so the page is a contact sheet you edit as you scroll**. A loupe sweeps one roll of 12 square frames, a hand-drawn grease-pencil loop closes around each of six selects, and frame 02 enlarges from its square to full screen in a white strobe flash, handing off seamlessly to the first of six full-screen looks.\n\n## Brand\n\n- **Palette (three colours; tints via `color-mix()`):** film black `#0C0C0B` (ground), flash white `#F4F3EF` (text, the sheet paper, the shop section, the strobe), chinagraph yellow `#F3C318` (grease-pencil marks, the loupe, the active indicator, form errors only). Photographs carry all other colour.\n- **Type (`next/font/google`, distinct variable names):** Big Shoulders 800/900 uppercase for display (line-height 0.84), Public Sans 400/500/600 for body, Overpass Mono 400/500 (`preload: false`) for frame numbers, prices and film-edge print.\n- **Geometry:** 2 px radius on buttons/inputs, 4 px on cards and the sheet. A fixed, stepped film-grain layer over everything (an SVG `feTurbulence` tile, opacity 0.06).\n- **Logo:** a square film frame with a yellow grease-pencil loop drawn round it + \"CHINAGRAPH\" in Big Shoulders 800. Also `icon.svg` and a 1200×630 `opengraph-image.tsx` (black, the wordmark, a 3×4 sheet with yellow loops on the selects).\n\n## Images (`docs/image-prompts/<slug>.md`, `content/media.ts`)\n\n- `roll-01…roll-12` (1:1): the roll. Selects are frames **2, 4, 5, 7, 10, 12**; they become the looks, so subjects sit in the centre two thirds.\n- `detail-01…06` (4:5) close crops, `cloth-01…04` (4:5) fabric macros, `flat-01…06` (4:5) flat lays on concrete.\n- One shared style preamble (night, 6×6 film, harsh direct flash, hard shadow, brutalist concrete, grain, no text/logos) and one model description in every people prompt; generate `roll-02` first and use it as the style + character reference.\n- A `Picture` component fills its positioned parent (`object-fit: cover`) and, until a still is processed, renders a flash-lit film-frame placeholder (an elliptical radial \"flash\" positioned per key, a soft silhouette, and a mono label \"roll-02 · awaiting print\"). Empty `alt` = decorative duplicate → `aria-hidden` placeholder.\n\n## Sections\n\n1. **Header:** logo, a live **frame counter** (\"Frame 04 / 12\"), nav (Sheet, Looks, Cloth, Shop, Request) with one yellow indicator that slides, and a **Bag** button with a count that pops and a popover (lines, remove, subtotal, \"checkout off in this template\"). Hides on scroll-down, inverts to light over the shop, yellow progress hairline. Below 1080 px a full-screen menu opening with a clip-path circle.\n2. **Sheet (`#sheet`, the hero):** left: eyebrow, h1 \"Marked / for keeps.\", lead, CTAs (See the six looks, Shop the collection), counter cue. Right: the contact sheet: flash-white paper, a header row (\"Chinagraph 120 · Roll 07 · 12 exp · pushed +1\"), three black film strips of four square frames with mono edge print above and below, frame numbers, and a yellow `GreaseLoop` SVG (pathLength 1, tilted per frame) round each select. A loupe ring with crosshair ticks.\n3. **Looks (`#looks`):** six full-bleed looks (Box Coat £640 navy melton, Work Jacket £420 black waxed cotton, Pleat Trouser £290 charcoal flannel, Rollneck £260 bone boiled wool, DB Suit £980 rain-grey gabardine, Car Coat £1,120 oxblood leather offcuts), each with a mini 12-square rail circling its frame, \"Look 02 · Frame 04 / 12\", a giant name, cloth / origin / price, a note, a \"Shop the …\" button and a close-crop detail card.\n4. **Cloth (`#cloth`):** \"Cut from what was left.\", a counter to **1,140 m** of deadstock, a horizontal snap strip of four macros (Melton, Huddersfield 1968, 420 m; Waxed cotton, Dundee 1994, 260 m; Flannel, Biella 2011, 300 m; Gabardine, Lancashire 1979, 160 m) with drag on fine pointers and arrow buttons.\n5. **Shop (`#shop`, flash-white):** six product cards: flat lay that wipes to the on-model roll frame (hover on fine pointers, or an \"On model\" toggle everywhere), native radio size chips with sold-out sizes disabled and struck, an add button that goes \"Pick a size\" → \"Add to bag · £640\" → \"Adding\" → \"In the bag ✓\". One in-memory bag store (`useSyncExternalStore` + a tested reducer).\n6. **Request (`#request`):** \"Get the sheet in the post.\" A form (name, email, street, city, country select, \"who is it for\" chips) with local validation, a one-shot shake and focus on the first error; submit → \"Exposing\" → a print slip (\"It's on the drying line.\", run number `No. 0412` from a stable hash, rows printing in, a yellow loop drawn round KEEP). No network request.\n7. **Footer:** a film-edge marquee, stockists (London studio, Antwerp, Copenhagen, Tokyo), links, small print (\"fictional label, AI-generated photographs\"), a giant wordmark.\n\n## The mechanic\n\n- `sheet/roll.ts` (pure, tested): `SWEEP 0.04–0.68` → `frameAt`, continuous `loupeAt`, `markAt(p, n)` (a select's loop draws while the loupe is over it); `ENLARGE 0.74–0.96` → `enlargeAt` (cubic in-out); `flashAt` peaks at 0.96 and is **0 at p = 1** (pinned progress clamps there); `counterAt`; `flipToSquare(cell, stage)` maps a stage-covering square (side = longer stage edge, centred) onto the frame's cell, and `lerpFlip` animates it to identity, so the enlargement is transform-only.\n- `SheetController` (client leaf) measures cell centres and the first select's cell (again after the load animation settles), runs one rAF per scroll, and writes `--cg-enlarge`, `--cg-flash`, `--lx/--ly`, per-loop `--mark`, `--ex/--ey/--es`, `data-under` on the frame under the loupe and the `[data-frame-counter]` text.\n- `looks/stack.ts` (pure, tested): `lookArrivals(scrollY, top, vh, n, lead)` and `lookFlash(arrive)` (0 at arrival 1). The looks container has `margin-top: -100svh` and sits **under** the sheet (z-index), so when the sheet's pinned stage releases, Look 01, the same square crop of `roll-02` at identity, is already behind it; Look 01 holds for one viewport (`lead = 1`, `margin-bottom: 100svh`), then each sticky look slides over the last. `LookStack` writes `--arrive`, `--leave`, `--flash`, `--detail` per look.\n- **Finished is the default CSS.** Marked loops, a hidden enlarger and fully arrived looks need no JS. The 440svh sheet, sticky stages, undrawn loops, the loupe and the enlarger exist only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled) and (min-height: 560px)` (same string as `LIVE_QUERY`). Below 1024 px portrait the copy stacks above a bottom-anchored sheet sized by the remaining height.\n\n## Motion\n\n- **Personality:** technical / cinematic. Verbs: **focus-pull** (scale 1.1 + ≤10 px one-shot blur → sharp) and **flash** (a white strobe that peaks and decays).\n- **Tokens:** `--ease-out cubic-bezier(.22,1,.36,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`, `--ease-strobe cubic-bezier(.1,.9,.2,1)`, `--ease-spring` (press release); durations 90/200/500/900/1400 ms; `--reveal-shift: 32px`; `--stagger: 70ms`.\n- **Load:** a strobe fires and decays, header items drop, h1 lines mask-rise, lead/CTAs rise, the sheet paper wipes up and the strips slide in from alternating sides, the grain starts.\n- **Signature moment:** frame 02 enlarging to full screen as the strobe peaks.\n- **Reveals:** mask-rise headings, rise, slide, scale cascades, focus-pull (on the child), wipe (on the child: never clip the element an IntersectionObserver watches). The shop opens from a framed print to full bleed with `animation-timeline: view()`.\n- **States:** buttons wipe a fill up and roll their label, press 0.97; frames lift; detail cards lift; cloth images scale; product cards wipe to on-model; chips invert; the bag pops; invalid fields shake; the slip develops and KEEP is looped. No pointer tilt on cards with buttons. Hover only on fine pointers.\n- **Ambient (≤ 3):** grain drift, the counter dot, the edge-print marquee (pauses on hover/focus/off-screen). Reduced motion: none of it, everything finished.\n\n## Quality bar\n\nFolder isolation (only npm packages + files inside `src/app/(chinagraph)/`), `lenis` dynamically imported on fine pointers. Unit tests for the roll, the stack, the bag, validation, content/media keys and motion maths; Playwright for the sweep and loops, the enlargement and stacking, the bag, reveals, the request flow, reduced motion, no-JS and a 390 px phone. Mobile Lighthouse ≥ 90 / 95 / 100, CLS 0, no horizontal overflow. Never write `#` followed by digits in copy.\n";

export const VALENCE_PROMPT = `# Prompt: rebuild "VALENCE" (3D pastel Lead Generation & Capture showcase)

Build an isolated landing page in Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Three.js at /valence for a fictional B2B Funnel Intelligence & Research Studio called Valence.

The page teaches and executes all three classic top- and mid-funnel lead generation & capture formats in one unified experience:
1. Splash Page: Intermediary gatekeeping & launch announcement threshold (regional/industry cohort selection + single "Enter the 2026 Briefing" button).
2. Squeeze Page: Minimalist single-field email capture (one bold headline, two sentences of copy, and a single pill email input field) trading an address for the 14-Page Executive Digest and waitlist pass.
3. Lead Capture (Lead Gen) Page: Comprehensive B2B multi-field qualification suite (Full Name, Work Email, Company, Company Size, Role) paired with verified enterprise social proof, benefit bullets, and a live interactive preview of the gated asset (68-Page Funnel Architecture Monograph & Custom Benchmark Audit).

## Brand & Mechanic
- Central idea: Lead capture is a progressive trade of contact depth for asset depth, so the page centers on a smooth 3D pastel Capsule Dossier whose three nested rings physically unseal as you step from Splash (#E8E0F8) to Squeeze (#D9F2E6) to Lead Capture (#FCE2D5).
- Palette: Cloud Porcelain #FBF9F5, Plum Ink #1E1B2E, Lavender Mist #E8E0F8, Pistachio Mint #D9F2E6, Peach Sorbet #FCE2D5, Periwinkle Iris #5B46E8, Muted Mauve #645D7A, Coral Rose #D9385A.
- Type: Urbanist (display), Plus Jakarta Sans (body), JetBrains Mono (utility).
- Geometry: Smooth pastel aesthetic with 9999px pill controls and 24px–36px rounded squircle containers.
`;

export const SEREIN_PROMPT = `# Prompt: rebuild "SEREIN Bureau" (vertical weather landing page)

Build an isolated landing page in Next.js 16 App Router, React 19, TypeScript and Tailwind CSS v4 for a fictional atmospheric desk called SEREIN Bureau. The tagline is "Small weather, closely observed." SEREIN publishes precise, human weather reports for ordinary places.

The page is a continuous paper landing page from header to footer. It contains Today?s Outlook, The Bureau Note, Instruments, The Forecast, Field Notes, Dispatch Index, Subscribe and a footer. The signature interaction lives inside the forecast section: three forecast windows switch in place while a pressure line redraws from first light to last light. The page itself always scrolls normally; it is not a slideshow or deck.

Use four colours only: ink #24343A, paper #F6F0E5, seafoam #A8D6CC and lavender #C7BCE6. Derive tints with color-mix(). Use Lora for display, Public Sans for body and IBM Plex Mono for station labels.

The header has the SR-07 mark, section links and a Join the dispatch CTA. The hero headline is ?Small weather, closely observed.? Use original SVG isobars, clouds, wind roses, barometer geometry and a paper texture. The bureau section explains the observation practice. Instruments show pressure, wind direction and cloud ceiling. The forecast section has accessible tabs for First light, High front and Last light; each tab updates copy, readings and a coded SVG trace. Field notes contain three observations. Dispatch rows point to the signup section. The signup form validates Add your name and Enter a valid email, then shows a stamped DISPATCHED success state without a network request.

Motion is organic/analog with verbs unfurl and settle. Use masked headline rises, clip-path SVG wipes, drawn rules, staggered cards, restrained cloud drift and tab underline motion. Animate transform, opacity and clip-path only. Use 90/180/420/800/1200ms tokens, visible focus rings, keyboard-safe controls, no hover-only information and a complete no-JS state. Reduced motion keeps the document flow and makes tab changes instant.

Keep code isolated under src/app/(serein)/serein/, include DESIGN.md, docs/image-prompts/serein.md, pure logic tests for forecast/form/motion math, the six gallery registration points, and a Playwright spec covering anchors, forecast tabs, form success, phone flow and reduced motion.
`;
export const NULO_PROMPT = "# Prompt: rebuild \"NULO\" (interactive optical-lab landing page)\n\nBuild an isolated Next.js 16 App Router + React 19 + TypeScript + Tailwind v4 template at `/nulo` for a fictional optical lab called NULO. The central idea is: an optical lab is a calibration bench, so the page becomes a focus dial. Drag the lens ring or use keyboard controls to switch among Screen, Street, and Night; the active frame and readout settle to the selected marker. Keep the page tactile, clinical-future, pastel, precise, and curious, with subtle 6–12px rounding and a frosted diagnostic-paper canvas.\n\nUse only these colours: paper `#F5F8F4`, ink `#14232B`, lilac `#B8B3FF`, peach `#FFB49D`, mint `#9ADBD1`. Derive tints with `color-mix()`. Use DM Mono for display, Plus Jakarta Sans for body, and Space Mono for utility labels through `next/font/google`. The original lens-and-crosshair mark is the logo, favicon, and OG image. Do not use photos or video: all visuals are inline SVG, CSS and procedural geometry.\n\nSections: status header; hero calibration bench; a mode band; calibration explanation with signal readout; three-frame index (Arc 01, Fold 02, Halo 03); layered material cutaway; three-step fitting protocol; client-only request-a-fitting form; footer. The form validates name, email, an allowlisted day mode and frame, caps the optional note at 240 characters, never sends a network request, and morphs to a stable `NU-XXXX` calibration stamp on success.\n\nMotion is organic/analog with verbs tune and settle. Use masked headings, drawn rules, clip wipes, cascades, a draggable focus ring, scroll progress, a compacting header, restrained ambient halo/ticker, and complete hover/focus/press/loading/success states. Animate transform, opacity, clip-path and SVG strokes; never hide content under reduced motion or no JavaScript. Keep pointer/scroll values out of React state where possible, use one requestAnimationFrame loop, pause ambient work offscreen, and test the pure calibration math and form validation. Register the palette, process-image allowlist, copy metadata, gallery entry, e2e path, and preview asset. Do not deploy or commit.\n";

export const ASSEMBLAGE_PROMPT = `# Prompt: rebuild "Assemblage" (mixed media material study landing page)

Build a Next.js 16 App Router landing page for a fictional creative studio called Assemblage. The one action is requesting a material study for an independent brand. The page should feel assembled from paper, acetate, ink, tape and found marks: flat colour fields, layered cards, registration marks and a restrained editorial grid. Never use background gradients or stock imagery.

Use the palette #F6F0E8 #1E1D1B #E2D8C9 #D95F3F #1D6C63 #E7C65A #8F4E70 with Manrope and Geist Mono. Sections are a floating header, collage hero, outcome benefits, two line tagline reveal, three step process, interactive material layer index, proof cards, FAQ, local request form and footer. The signature interaction is the material index: clicking Paper, Ink, Image or Signal raises that layer in a stacked collage and updates its explanation. Use IntersectionObserver reveals, complete hover, focus, pressed and form success states, and keep all content visible for reduced motion and no JavaScript. Validate name, work email and company locally without a network request. Keep the copy unit inside src/app/(assemblage)/ and register the palette and gallery metadata.`;

export const FLORI_PROMPT = "# Prompt: rebuild \"Flori\" — a little flower club\n\nBuild an isolated Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 landing page at `/flori` for a fictional seasonal flower subscription. Install `npm i next react react-dom lenis`. Read the installed Next documentation before implementing APIs. Keep the complete copy unit inside `src/app/(flori)/`.\n\nThe idea: flowers gather stem by stem, so the page lets you compose a bouquet that follows you into signup. Satsuma is a quality reference for playful depth and craftsmanship. Invent the botanical art, geometry and identity from scratch. The mood is airy, playful, tender, sculptural, sunlit. No brutalism, utilitarian styling, halftones, grain, dotted textures, stock imagery, gradients, heavy borders or black.\n\nPalette: cream #FFF9F0 page, fern #344C40 text and actions, blush #F1C6CF, lilac #D8D1EC, pistachio #D9E6C8, butter #F5DF9B, apricot #EDB997, sage #91AAA0. Derive tints with color-mix. Use fern text on pastel backgrounds. Fonts through next/font/google: Lora 500 normal/italic for expressive display, Outfit 400/500/600 for body and labels, Caveat 500 for handwritten notes. Distinct font variables. A six-petal flower beside a lowercase literary `flori` wordmark is the logo; include the SVG favicon and a branded 1200×630 OG image.\n\nHero: quiet sticky navigation; centered eyebrow; two-line headline \"A little bloom. / A brighter day.\" with the second line italic; two lines of supporting copy; five fanned botanical postcards on pastel backgrounds with different vase silhouettes and original vector cosmos, poppies, daisies and bells. Use rotation ±14 degrees and a shallow arc; center card highest. Handwritten marginal note and a green circular flower seal flank the hero on desktop. A dark fern pill \"Find your flowers ↗\" sits below the fan. Include the price line \"From £24 a bunch · A little joy, on repeat\". Keep the complete hero visible on a 1440×900 laptop. On phones crop the fan gracefully to about three postcards without horizontal page overflow.\n\nSections: scalloped pistachio promise band; weekly gathering with three large illustrated cards (Daydream, Sunbeam, Wild Thing); lilac bouquet composer; asymmetric illustrated club story with heading \"Not for a birthday. Not for an apology. Just for living.\"; pistachio subscription plans; local-only signup; blush oversized typographic footer.\n\nMake the hero postcards a moving carousel: drift continuously at 24px/s and recompute each card's arc height and rotation from its horizontal position. Wrap ten slots outside the viewport, with the second set reusing the original botanical SVG groups via `<use>`, aria-hidden and excluded from keyboard tab order. Pause on hover, focus, hidden tabs, offscreen, and local/global pause controls. Add previous/next buttons, keyboard arrows on the carousel region, and horizontal pointer dragging with restrained release momentum. Focused original cards move into view immediately. With reduced motion, stop autoplay and momentum while keeping manual controls instant. Without JavaScript, retain the original five-card fan. Put tested wrapping and arc geometry in `bouquet/carousel.ts`, with the client controller in `bouquet/PostcardCarousel.tsx`; keep per-frame values out of React state.\n\nComposer: native radio controls for Daydream (pink/lilac), Sunbeam (apricot/butter), Wild Thing (cream/lilac). Sizes little £24, lovely £34, abundant £48. Seven original SVG stem groups gather from their scattered positions as the section enters the viewport; changing the feeling updates the petals and vase. A measured, clamped scroll progress is calculated by a tested pure function. Only CSS custom properties are written in the requestAnimationFrame scroll loop. The CTA preserves feeling and size in `?feeling=sunbeam&size=lovely#join`; collection cards deep-link to the composer. Parse and allowlist query values; defaults are daydream/little. Intercept enhanced hash anchors to scroll to the real section, preserving keyboard, history and modified clicks.\n\nSignup: first name and email, prefilled flower feeling and size. Validate names up to 80 characters, email up to 254 characters, allowlisted choices. Show associated error text, aria-invalid, focus the first invalid field, and animate one gentle shake. Submit visibly prepares then replaces the form with a flower confirmation containing the name and selected bunch. No network request, storage, order placement, or payment. Make its demo status clear. Reset returns to the form and focuses the name field. No-JS shows complete art and an email contact fallback.\n\nMotion identity: gather and unfurl. Build motion tokens first: ease-out cubic-bezier(.22,1,.36,1), expo-out cubic-bezier(.16,1,.3,1), in-out cubic-bezier(.65,0,.35,1), spring linear(0,.5 15%,1.03 50%,1); duration 90/180/420/850/1200ms; stagger 75ms; shift 26px. Choreograph header, masked headline lines, lead, postcard fan, CTA and notes on load. At least four reveals: masks, card cascades, media wipes and drawn rules. Buttons fill-wipe, arrows slide, cards lift, native radios show visible focus. Responsive native dialog navigation with Escape, focus containment and return, and scroll lock. Compact header and progress rail. Dynamically import Lenis only for fine pointers without reduced motion; use native touch scrolling. Ambient movement is limited to leaf sway and a flower turn, paused offscreen, in hidden tabs, and by the footer pause control. No spatial motion, hidden content, ambient loops, or Lenis under reduced motion. No-JS and reduced-motion versions look finished.\n\nUse server page and section components with client leaves for interactions. Split into brand, content, bouquet, motion, forms and sections folders. Include DESIGN.md with a full motion map, this rebuild prompt, media directions and an optional responsive Picture helper. All production artwork is code-drawn SVG and complete without external media. Test the scroll math, query handling, validation, bouquet controls, form flow, keyboard navigation, mobile menu, no-JS, reduced-motion and 390px overflow. Register palette, image-processing allowlist, copy metadata, gallery entry with actual screenshot, gallery tests and shared e2e paths. Run repository guards, all unit tests, TypeScript, Playwright and mobile Lighthouse. Do not deploy or commit.\n";
export const CULLET_PROMPT = "# Prompt: rebuild \"Cullet\" (a real-time material studio whose hero is a slab of cut glass)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/cullet` for a fictional company called **Cullet** (Cullet Lab): a browser studio for authoring real-time glass materials (dispersion, transmission, refraction, roughness, a thin film) and exporting them as plain glTF with the KHR material extensions, USDZ, or a typed three.js module. Slogan: *\"Designed in glass.\"* Plans: Sketch $0, Studio $24 a seat ($19 billed yearly), Foundry custom. Install `npm i next react react-dom three lenis`. Read the installed Next docs before using any API. Keep the whole copy unit inside `src/app/(cullet)/`, importing only npm packages and files from that folder.\n\n**The central idea: glass is cut, not drawn, so the page is a slab of frosted quartz cleaved along its cut lines.** The hero is a slab of eleven extruded glass shards carrying the page's text; scrolling cleaves it apart to reveal the next chapter; \"Read paper\" shatters it into a technical note and \"Back\" reassembles it; further down, one piece of glass becomes a live sampler.\n\nMood: clinical, high-key, optical, quiet, precise. Number the chapters like a lab notebook (Chapter 01 … 07). Specific numbers only: 1.6 ms per material at 1080p, 60 fps with dispersion on a three-year-old phone, 0 baked maps, 41,200 materials cut.\n\n## Brand\n\n- **Palette (eight colours; tints only via `color-mix()`, registered in `scripts/templates.config.ts`):** ink `#0F1117` (text, the CTA pill, the Open slab), paper `#F4F5F8` (page), white `#FFFFFF` (the glass, cards), slate `#525866` (muted text), mist `#9AA1B2` (hairlines; muted text on ink only), haze `#DCE8FF` (cool fill light, tints), cobalt `#2563EB` (the one accent: links, focus, selection, chapter labels), emerald `#10B981` (rare: CTA hover, success, live dots). One palette-exempt file, `sampler/spectrum.ts`, holds six wavelength stops (650–420 nm) used only where a ray has split.\n- **Type (`next/font/google`, distinct variables):** Inter 400/500/600 (`--font-fc-inter`) for body and the hero print; Inter Tight 500/600 (`--font-fc-tight`) for display, tracking −0.03 to −0.05em; Geist Mono 400/500 (`--font-fc-mono`, `preload: false`) for chapter labels, codes and readouts.\n- **Logo:** an ink tile (rx 5.4 in a 24 viewBox) with one cut shard traced in paper, `M5.3 6.7 13.4 4.3 19.7 12.5 10.6 19.7Z`, beside \"Cullet\" in Inter Tight 600. Ship `brand/Logo.tsx`, `icon.svg` (with one cobalt edge) and a 1200×630 `opengraph-image.tsx` drawing the cut slab behind \"Designed / in glass.\".\n- **Corners:** rounded. Shards 20·s, cards 20–24px, buttons 8–10px, the hero CTA 6px.\n- **Signature details:** text printed on the glass and cut by the gaps (yet still selectable); a numbered chapter rail with a sliding glass pill; live readouts (frame time, Abbe number, the glTF line that flashes as you turn a dial); catalogue codes CU-152…; the slab's l1→J1 cut line recurring as the materials sheet's top edge and as a cobalt cut through the footer wordmark; `KHR_materials_dispersion` as a recurring caption.\n\n## The hero: a cut slab of quartz (port this exactly)\n\nPure, tested geometry in `cut/`:\n\n- **The cut** in region units (x right, y down). Edge points `t1 (.27,0) t2 (.68,0) r1 (1,.48) b1 (.44,1) l1 (0,.36) l2 (0,.78)` and junctions `J1 (.34,.28) J2 (.62,.24) J3 (.81,.41) J4 (.26,.57) J5 (.51,.61) J6 (.72,.69)`, each with periods `px, py` (11.9–18.2 s) and a phase. Each point drifts `sin(2πt/px + φ)·0.017` in x and `cos(2πt/py + 1.3φ)·0.017` in y (edge points move only along their edge), and moves away from the pointer within 0.48 by `(1 − d/0.48)²·0.028`. Eight shards: `[TL,t1,J1,l1] [t1,t2,J2,J1] [t2,TR,r1,J3,J2] [l1,J1,J4,l2] [J1,J2,J5,J4] [J2,J3,J6,J5] [l2,J4,J5,b1,BL] [b1,J5,J6,J3,r1,BR]`, which tile the panel at any time. The nav is three shards split by two slanted cuts (landscape 0.25→0.29 and 0.79→0.75 across its height; portrait 0.30→0.33 and 0.78→0.74), swaying ±0.007.\n- **Glass metrics:** `s = slabW / 1730`; inset every polygon by half of a `14·s` gap (mitre offset); round corners with quadratic tangents of radius `20·s`, capped at 42% of an edge; extrude `14·s` with a `3·s` bevel.\n- **Layout:** the slab is inset `8.5svh 5.5vw` (16px on phones) inside a sticky 100svh stage of a 230svh section. Nav band `max(48px, 10.8% of slab height)`, gap `max(8px, 14·s)`, the panel below. Panel text sized with container units: eyebrow \"REAL-TIME MATERIAL STUDIO\" (tracked 0.2em), headline \"Designed / in glass.\" `clamp(38px, min(7.8cqw, 20cqh), 220px)` weight 600, −0.045em, line-height 0.97; sub copy \"Author dispersion, transmission, and refraction in the browser. / Live previews, real materials.\"; an ink \"Open studio\" pill and \"Read paper →\"; a hairline registration ring; footer \"© Cullet Lab\" and \"KHR_materials_dispersion\". Nav: mark + \"Cullet\" | \"Studio · Materials · Pricing\" | \"Sign in\".\n- **WebGL (three.js `WebGLRenderer`, `MeshPhysicalMaterial`):** white glass with emissive `0xf0f4fa` at 0.35, roughness 0.22, clearcoat 1 at 0.08, IOR 1.52, iridescence 0.65 (IOR 1.35, 280–680 nm), env 1.15, under a `RoomEnvironment` PMREM (0.85) and a high-key rig (ambient 1.35, hemisphere white/haze 1.15, key 2.2 from upper left, cool fill 1.35 from below right, rim 1.1). A haze-coloured shadow plane sits behind each shard. Camera FOV 30 placed so 1 world unit = 1 CSS px. The page group tilts toward the pointer (rotateY `x·3.5° − 1.2°`, rotateX `y·2.75° + 0.8°`, τ 0.3 s). The shard under the pointer lifts 50·s (nav 32·s) and tips up to ±0.24 rad on a spring (k 170, c 19), and its iridescence rises to 1 and env to 2. `onBeforeCompile` adds a cobalt and rose blush that follows the pointer (`exp(−1.6·(d/max(120, 300s))²)`). Rebuild the drifting geometry at ~45 fps.\n- **Printed text, real DOM:** the DOM is the layout and a canvas is the ink. `print.ts` draws every `[data-print]` element (`text` / `box` / `mark` / `ring`) at its offset in its own computed font, letter-spacing and `--print` / `--print-bg` / `--print-line` variables (hover and focus restyle those, and the print redraws once per frame). Each shard's cap uses UVs mapped to the whole region. The DOM stays on top, transparent, mapped onto the tilted glass with a homography: solve the 8-DOF projective map from the plane's rectangle to its four projected corners and apply it as `matrix3d()` with `transform-origin: 0 0`. Text stays selectable and every link focusable.\n- **Poster first:** draw the same cut as eleven HTML-positioned SVGs (frosted gradient, white rim, two drop-shadows), server-rendered for a laptop and a phone guess and then refit to the real box. WebGL takes over on idle with a fine pointer; on touch screens only after a \"Light the glass\" tap; never under reduced motion. The handover is a short lift-and-land, not a fly-in.\n- **Cleave (scroll):** `cleave = range(pinProgress, 0.04, 0.82)`; per shard `easeInCubic(range(c, 0.035i, 0.035i + 0.62))`; each flies `520·s·f` along its outward direction (from the slab centre) and `(460–800)·s·f` toward the camera, tumbling; the poster does the same in CSS from `--cleave`. Behind the glass, \"Chapter 01 / Real-time glass, in five terms.\" fades up. The slab ignores pointers while cleaving.\n- **Shatter (Read paper):** ease-in-cubic over 0.72 s, 30 ms stagger, with gravity `640·s·f²`; at 280 ms a dialog opens: \"Technical note 07 · Dispersion in a single forward pass.\" with three paragraphs, three figures and a link to the terms, beside a skewed quartz sliver behind \"← Back\" that wobbles and tips toward the pointer. Back or Escape reassembles (back-ease, 0.12 s wait) and returns focus to Read paper. The slab is `inert` and the scroll locked while it is open. Without JS, Read paper is a link to `#terms`.\n\n## Page\n\n1. **Header** (fixed glass bar): lockup, Terms · Studio · Materials · Pricing with a cobalt indicator that slides (transform only) to the current section, \"Open studio\". It arrives once the slab has cleaved, tucks away on scroll-down and returns on scroll-up, and has a page-progress hairline. On phones: a menu sheet that opens with a clip-path circle from the toggle, staggers its links, traps focus, closes on Escape and gives focus back.\n2. **Terms** (`#terms`, Chapter 01, held for 5 × 78svh on ≥960px): a rail of five numbered terms (Iridescence, Index of refraction, Dispersion, Transmission, Roughness) with a sliding glass pill; one glass figure at a time with an SVG ray diagram (thin film, Snell, prism with a spectral fan, a frosted slab scattering, micro-shards with narrow and wide cones), a readout chip, `01 / 05`, the term and its definition. Each step wipes the figure in on a diagonal and draws its rays in order. The rail jumps to a step. Elsewhere it is five stacked cards.\n3. **Studio** (`#sampler`, Chapter 02, \"Turn the dials. Watch the light.\"): a white sheet that slides over the held terms. A 4:3 stage (WebGL near the viewport on desktop, on tap on touch) with a 10-face lathe gem in transmissive `MeshPhysicalMaterial` in front of a striped studio card, turning slowly and dragged with inertia, with a HUD (\"Live · WebGL\" and the measured frame time). Six preset chips; five range dials (IOR 1–2.4, dispersion 0–1, roughness 0–1, thickness 0.1–4 cm, iridescence 0–1); the Abbe number; and a glTF readout (`KHR_materials_ior/_dispersion/_transmission/_volume/_iridescence`) whose changed line flashes, with \"Copy JSON\". Before WebGL, an SVG poster answers every dial: the fan bends `34°·(ior−1)`, spreads `46°·d·(ior−1)`, blurs with roughness, and a film tint follows iridescence.\n4. **Workflow** (`#workflow`, Chapter 03, \"Cut. Preview. Ship.\"): three steps joined by a drawn cobalt line, each with a working surface: a layer stack, three renderer tiles with ms readouts, and a code snippet.\n5. **Materials** (`#materials`, Chapter 04, \"Six cuts to start from.\"): a white sheet whose top edge is a cut line that levels out as it enters. Six cards (Crown silica CU-152, Dense flint CU-172, Frosted quartz CU-154, Borosilicate CU-147, Sapphire CU-177, Opal film CU-145) with palette-only CSS glass swatches, IOR / Abbe / roughness, a use line, and \"Open in studio\", which loads the preset into the sampler and travels there.\n6. **Proof** (`#proof`, Chapter 05, \"Glass that fits in a frame.\"): four count-up stats with drawn rules, a marquee of renderers that read the export, three studio notes.\n7. **Pricing** (`#pricing`, Chapter 06, \"Pay for the seat, not the render.\"): a monthly/yearly radio switch with a sliding pill; three cuts; prices roll in on change.\n8. **Open** (`#open`, Chapter 07, ink): \"Your first glass is ten minutes away.\" with a seat form: work email, a role chip group, team size. Rules in `forms/request.ts` (tested). Invalid fields shake once, messages slide down, and focus goes to the first error. Submit shows \"Cutting your seat…\", then the form cleaves away and a glass shard settles with an emerald tick: \"Your seat is cut.\" with a stable seat number and a starter material. No network request.\n9. **Footer:** lockup, index, a giant wordmark with a cobalt cut through it, \"© 2026 Cullet Lab · a fictional brand for a landing-page template\", \"Back to the slab ↑\".\n\n## Motion\n\n- **Identity:** precise and physical. Verbs: **cleave** and **settle**. Signature moment: the scroll-scrubbed cleave of the hero slab.\n- **Tokens in `@theme`:** out `cubic-bezier(0.22, 1, 0.36, 1)`, out-expo `cubic-bezier(0.16, 1, 0.3, 1)`, in-out `cubic-bezier(0.77, 0, 0.175, 1)`, in `cubic-bezier(0.55, 0, 0.9, 0.35)` (the shatter only), back `cubic-bezier(0.34, 1.45, 0.64, 1)`, spring `linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)`; durations 90 / 180 / 300 (hover fills, label rolls, toggles) / 420 / 800 / 1200 ms; shift 28px; stagger 70ms.\n- **Load (CSS keyframes, before hydration):** backdrop settles from 1.08, poster settles from an 8px blur, nav items drop at 150ms + 50ms, headline rises through masks, copy and CTAs follow.\n- **Reveals (one IntersectionObserver flips `data-in`):** mask-rise titles, slide labels, rise copy, scale-rise card cascades, diagonal clip-path cleave wipes (clip the child, observe the parent), drawn lines and rays, count-ups.\n- **States:** buttons fill-wipe and roll their label (`content: attr(data-text) / \"\"`), press to .97 with a spring release; cards lift with a pointer spotlight, a swatch sheen and dimmed siblings; links draw their underline; the header indicator, rail pill and pricing pill slide.\n- **One scroll owner** (`motion/ScrollDirector.tsx`) writes `--cleave`, the terms' `--p` and active step, the materials' `--enter`, page progress and the header state from a single rAF. Lenis (lerp 0.1) runs on fine pointers with motion allowed and answers `fc:goto` and `fc:lock`.\n- **Reduced motion and no JS:** hidden states live inside `(prefers-reduced-motion: no-preference) and (scripting: enabled)`; neither WebGL engine mounts; nothing is held; a `<noscript>` reveal override.\n\n## Quality bar\n\n- Animate only transforms, opacity and clip-path (plus the one-shot load blur). CLS 0. No horizontal overflow at 375px.\n- One h1, landmarks, real buttons and links, AA contrast, visible focus rings (they survive on the transparent DOM over the glass), a labelled paper dialog with a focus trap.\n- Structure: `brand/`, `cut/` (geometry, pattern, homography + tests), `hero/` (poster, engine, print, controller), `terms/`, `sampler/` (params + tests, engine, poster), `sections/`, `forms/` (rules + tests), `content/` (typed data + tests), `motion/` (math, progress + tests, primitives, the director).\n- Playwright covers the WebGL takeover and the homography transform, the scroll cleave, the paper (focus, inert, Escape, Back), the held terms and rail, the dials and the glTF readout, presets and \"Open in studio\", pricing, the form (errors, focus, success, no request), reveals and hover, reduced motion (no WebGL, nothing hidden), and the phone (tap to light, menu, no overflow).\n";

export const UNDERSTUDY_PROMPT = "# Prompt: rebuild \"Understudy\" (a rehearsal studio for first jobs, with a scroll that pushes you through the stage)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/understudy` for a fictional company called **Understudy**: a rehearsal studio for first jobs. You play a real role (a *part*) at one of eighteen simulated companies, with a *cast* (team), a *director* (manager) and real briefs, and leave with a *reel* (portfolio) that the 3,400 companies *casting* from the studio can open. Opening night (the first week) is free, then $89 a month. Slogan: *\"Your first job, rehearsed.\"* Install `npm i next react react-dom lenis`. Read the installed Next docs before using any API. Keep the whole copy unit inside `src/app/(understudy)/`, importing only npm packages and files from that folder.\n\n**Reference (look, pacing and motion vocabulary; build your own brand):** learnwithzero.com: one held hero that zooms into the logo mark until its black fills the screen, a figure that rises digit by digit over two rows of logos bent through a wide lens, a row of tall cards (here an endless drifting ring), a held line a colour wave runs through, a scroll-drawn thread, a matching stage with an odometer, a signed offer letter between two words, a living world at the foot, a glass dock as the only navigation. Every name, mark, illustration, line of copy and company here is invented.\n\n**The central idea: a stage you push into, so the page scrolls you through a proscenium into the dark house and then runs like a show.** The logo mark is a proscenium arch, and the same arch is the dark house's `clip-path` in the hero.\n\nMood: quiet, cinematic, precise, warm, confident. Use the theatre vocabulary everywhere, plainly: parts, cast, director, notes, reel, callbacks, opening night, call time, call sheet. Specific numbers only: 10 hours a week, 5–8 weeks, 62% callbacks, $89.\n\n## Brand\n\n- **Palette (eight colours; tints only via `color-mix()`, registered in `scripts/templates.config.ts`):** house `#F4F4F1` (page), white `#FFFFFF` (windows, glass), ink `#0D0D10` (text, the dark house, the arch), night `#1A1A1F` (cards, curtains), graphite `#66666E` (muted text), cue `#5B3CF0` (the one accent on light: the wave, numbers, focus, errors), cue light `#AE9CFF` (the accent on dark), tape `#FFC547` (rare: spike tape, the ghost light, the highlighter; never text).\n- **Type (`next/font/google`, distinct variables):** Google Sans Flex with the `ROND` axis (`--font-us-flex`, `font-variation-settings: \"ROND\" 70`) for display (light 340–400, tracking −0.04 to −0.05em) and body; Google Sans Code (`--font-us-code`, `preload: false`) for 11–12px uppercase labels; Literata italic (`--font-us-literata`, `preload: false`) for the director's notes and serif wordmarks.\n- **Logo:** a rounded-top arch with the curtain parted at its foot, `M6 46V22C6 12.06 14.06 4 24 4s18 8.06 18 18v24H28.6L24 30.5 19.4 46H6Z` in a 48 viewBox, plus the lowercase wordmark \"understudy\" (weight 520, −0.045em). Ship `brand/Logo.tsx` (Mark + lockup), `icon.svg` and a 1200×630 `opengraph-image.tsx`.\n- **Signature details:** the arch is the door; a purple light slit where the curtains part; spike-tape X/T/L floor marks; the ghost light; a cue dot (a small face in a cue ring) that pops at the end of each held line; a live \"Rehearsing now 1,284\" readout; a call sheet with a stable `US-XXXX` reference and a \"Cast\" stamp.\n- **Art:** no photography is required. Draw the studio from above in SVG (`brand/StageFloor.tsx`: stage with apron and wings, three blocks of seat rows as dashed arcs around a centre, aisles, spike marks, the ghost light), pale in the hero and lit in the finale. Part cards show a line-drawn prop (chart, braces, cursor, nib, megaphone, gear, flask, compass, bubble, stack) standing in a spotlight that follows the pointer. Eighteen invented companies are wordmarks made of a glyph and one of six type treatments (bold, light, caps, mono, serif, round). `Picture` swaps in optional `part-<id>` photos.\n\n## Page\n\n1. **Top bar** (fixed): lockup left, live readout right. Ink flips to house over dark scenes.\n2. **Hero** (`#top`, held for 340svh, sticky stage): the pale floor under a mist; eyebrow \"The rehearsal studio for first jobs\"; the headline \"Your first job, / rehearsed.\" plus a cue dot; the arch under it (width `clamp(76px, 7.2vw, 112px)`, height ×1.1667, centred at `50% + clamp(84px, 12svh, 130px)`), its curtain breathing, rings of cue leaving its foot, and a \"Scroll to enter\" nudge. Inside the same stage, the **dark house** is a full-screen ink layer whose `clip-path` is the arch: curtains (night with fold stripes), a light slit, then \"3,400+ / companies casting from our studio.\" over two rows of companies.\n3. **Parts** (`#parts`, ink, one screen): \"We cast you in the parts companies are hiring for.\" with chips (Popular, Product, Engineering, Data, Design, Growth, Operations; a pill glides between them as a `clip-path`, and ←/→ move it) and an **endless ring** of ten tall cards that drifts right to left (−36 px/s) in a gentle arc and loops with no seam: `loopX(i, n, slot, offset) = wrap(i·slot + offset + slot, n·slot) − slot`; short filtered sets repeat (`repsFor`) with the repeats hidden from readers; each card lifts and turns as it comes round the edges (`y = 34·d²`, `rotate = 5°·d`, `scale = 1 − 0.05·d²`, radius never under 560px). The page scroll pulls the ring along (0.32 px per px); drag it 1:1 and fling it (eased back with a frame-rate-independent `coast`); hover glides it to a stop; pause, keyboard focus or an open card brake it hard; previous / next (and ←/→ on the region) glide one card; a focused card glides fully into view; a drag never opens a card. One rAF loop writes the transforms and sleeps when still or off screen. Under reduced motion (and without JS) it's a plain row that scrolls natively. Each card shows: tag (Hot / Rising / New), \"{weeks}-week run · {company}\", title, tools, and a \"Brief →\" key. The card turns over (rotateY, inert faces) to the brief, three things you ship, and \"Rehearse this part\", which opens Start with that part chosen. Parts: AI Engineer (Quillo), Product Analyst (Parcelpost), Product Manager (fernway), Product Designer (Brightloop), Growth Marketer (sundry), Data Scientist (Tidewell), Frontend Engineer (LUMEN GAMES), Content Designer (Halcyon Bank), Operations Analyst (Saltbox), Customer Success Lead (Ledgerly).\n4. **Rehearsal** (`#rehearsal`): a dark bowl (the parts' black ends in an ellipse) that flattens with the scroll; the held line \"Learn the part by playing it.\" (sticky, behind a house fade); four scenes strung on one thread: a lead-in path from the line to a rail on the left, a node beside each scene. Scenes: \"Join a company that runs like a *real one.*\" (a lot of eight company buildings and a brief card: \"31% of carts stall at the address step. Find out why.\"), \"Run lines with your *cast.*\" (a team chat whose messages arrive one by one and a standup checklist), \"Get notes from your *director.*\" (a readout with highlighted findings, three margin notes in Literata, \"Approved\"), \"Walk out with a *reel.*\" (Maya Ortiz, Product Analyst · Level 7, −18% drop-off, 4 fixes, 9 notes counting up). Each window has a three-light bar and a mono title.\n5. **Casting** (`#casting`, held for 280svh): \"You rehearse. We *cast.*\", the reel in the middle of a 1200×600 stage, ten companies placed five each side; for each, a curve draws from the reel and then the company pops in; a \"Callbacks\" odometer rolls 00 → 10; a halo rings the reel when all ten are in.\n6. **Contract** (`#pricing`, held for 250svh): \"Built to get you [contract] *cast.*\": a cue wave runs through the letters, a small two-sheet contract scales out of the gap, a signature draws on it, a cue seal stamps; then \"Opening night is free. Then $89 a month.\", the CTA \"Book your first call time\" (magnetic) and \"Ask a question first\", and three facts (10 h a week · 5–8 weeks to a reel · 62% got a callback).\n7. **Finale** (the footer, held for 200svh): the floor pale, then the lit floor revealed by a `clip-path: circle()` growing from the ghost light; \"House lights up. *Take the stage.*\"; a glass ring whose text \"START · TAKE THE STAGE ·\" turns on a `textPath` around an ink core with the mark: the whole ring is the Start key. Legal links and \"a fictional brand for a landing-page template\".\n8. **Dock** (fixed, bottom centre, glass that turns dark over dark scenes): Start (ink, cue on dark, sheen on hover, a halo pulse), menu (two bars morph to ×), \"?\" (Ask). A hairline across it fills with page progress. Any `[data-us-start]`, `[data-us-ask]` or `[data-us-go]` elsewhere opens the matching sheet or scrolls. Sheets open out of the dock with a `clip-path`, hold the page still (Lenis stops), trap focus, close on Escape or the scrim, and give focus back.\n   - **Menu:** five scenes, a pill that slides to the current one.\n   - **Start:** floating-label name, email and part select. Rules in `forms/audition.ts` (tested): name 1–60, a valid email, a listed part. Invalid fields shake once, their messages slide down, focus goes to the first error. Submit rolls the label out to bouncing dots for 950ms, then the form clips away and a call sheet slides up: \"You're on the call sheet, {first name}.\", ref, part, company, first call (the next weekday at 09:00), a \"Cast\" stamp; \"Book another part\" resets. No network request.\n   - **Ask:** the FAQ is a question you type. `ask/answer.ts` (tested) scores keyword hits (plural-tolerant) across eight answers (price, experience, hours, real companies, getting hired, cast, director, reel) with a polite fallback; a typing beat of 750ms; suggestion chips.\n\n## The mechanic: one scene clock\n\nPure, tested maths in `stage/` and `motion/math.ts`:\n\n- `pinProgress(y, top, height, vh) = clamp((y − top) / (height − vh))`, `flowProgress(y, top, height, vh, line)`, and `toneAt(boxes, y, vh, probe)` (a scene may turn dark part-way via `data-dark-from`; the hero does at 0.42).\n- `archInset(t, vw, vh, rest)`: insets that leave exactly the resting arch at `t = 0` and nothing at `t = 1`, eased by `t³` (the camera accelerates into the opening); top radius `w / 2 → 0`. `t = range(p, 0.04, 0.52)`.\n- `lensPlace(x, half, bend)`: `y = −46·d²·bend`, `rotate = −9°·d·bend`, `scale = 1 − 0.16·d²·bend`, `d = x / half` clamped to ±1.4 (the rows bow like the inside of a cylinder). `rowLayout(count, slot, offset)` wraps a looping row; rows drift 26 px/s in opposite directions.\n- `callbacksAt(p, n)` and `digitsOf(n, width)` for the casting slice and the odometer.\n\n`stage/ScrollDirector.tsx` (the only scroll owner) measures scenes on resize and, in one rAF, writes `--p` on every `[data-scene]`; it writes only the arch `clip-path`, the lens transforms (in a rAF loop that runs only while the house is open and on screen), the callbacks' `data-on` and the odometer digits itself. Everything else is CSS reading `--p` through `clamp()`. **The wave:** letters carry `--i`, the line carries `--n`; `w = wp·(n + 10) − 5`, `d = w − i`, `hot = clamp(0, 1 − max(d, −d) / 3.5, 1)`, `lit = clamp(0, d / 2.5, 1)`, colour = `color-mix(in oklab, cue hot%, color-mix(ink lit%, dim))`. A sticky line can't be measured, so a measuring strip feeds its progress to it (`data-feeds` → `--fed`).\n\n## Motion\n\n- **Identity:** technical / cinematic. The verbs are **push in** and **cue**. The signature moment is the push through the proscenium.\n- **Tokens in `@theme`:** ease-out `cubic-bezier(0.2, 0.715, 0.205, 0.99)`, expo `cubic-bezier(0.16, 1, 0.3, 1)`, in-out `cubic-bezier(0.625, 0.05, 0, 1)`, spring `linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)`, pop `cubic-bezier(0.3, 1.45, 0.45, 1)`; durations 90 / 180 / 420 / 800 / 1200ms; shift 28px; stagger 70ms.\n- **Load (CSS keyframes, before hydration, using `translate`/`scale` so scroll transforms never collide):** floor settles from 1.06 at 0ms, logo drops at 150ms, eyebrow slides at 200ms, headline lines rise through masks at 260 and 380ms, dock rises at 420ms, the arch rises at 640ms, the cue dot pops at 1s, rings start at 1.1s, the curtain breathes from 1.6s, the nudge appears at 1.9s.\n- **Reveals (one shared IntersectionObserver flips `data-in`; observe the unclipped parent of masks and wipes):** mask-rise for titles, rise for body, slide for labels, pop-scale for nodes, clip-path wipe with an inner 1.08 → 1 settle for windows, stroke-draw for props and the thread, count-up for stats. Each window then plays its scene (buildings pop, the brief slides in, messages arrive, ticks draw, the highlighter wipes, notes slide in, the stamp lands).\n- **States:** buttons fill-wipe from the cursor side and roll their label (the duplicate label is `content: attr(data-text) / \"\"` so screen readers hear it once), press to .97 with a spring release; cards lift 8px with a pointer spotlight and dim their siblings; windows lift and glow; links draw their underline; inputs tighten their focus ring; the ring scales and its core turns cue.\n- **Ambient (paused off screen and in hidden tabs):** the curtain's breath and the rings, the lens rows, the live readout, the dock halo, the lot pin, the turning ring.\n- **Smooth scroll:** Lenis (`lerp 0.105`) on fine pointers with motion allowed, dynamically imported; it also answers `us:goto` and `us:lock`.\n- **Reduced motion and no JS:** every held, hidden or clipped state lives inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)`, so the default CSS is the finished page: the headline with the mark, the dark house as a normal section with straight rows, parts scrolling natively with snap, every line lit, the contract signed, the finale lit. Add a `<noscript>` reveal override, and give Start links an email fallback.\n\n## Quality bar\n\n- Animate only `transform`, `translate`, `scale`, `opacity`, `clip-path` and stroke offsets. CLS 0. No horizontal overflow at 375px. Base resets wrapped in `:where()` so component classes always win.\n- One h1, landmarks, real buttons and links, AA contrast, visible focus rings, dialog titles as labelled paragraphs (not headings), live regions only for the form status and the Ask log.\n- Structure: `brand/`, `content/` (typed data + tests), `stage/` (maths + tests, the director), `motion/` (math + tests, Reveal, WaveLine, SmoothScroll, Magnetic, CountUp, LiveCount), `parts/` (ring maths + tests, the ring hook, the cards), `rehearsal/`, `sections/`, `dock/`, `forms/` (rules + tests), `ask/` (matcher + tests), `assets.tsx`.\n- Playwright covers the push-in (clip-path opens, chrome turns dark, rows drift), the ring (drift, seamless loop under repeated flings, hover stop, pause, next, no click after a drag), refilled short sets, chip filtering and arrow keys, the card flip and the prefilled Start, validation, focus, success with no request, reset and focus return, Ask, the menu, reveals and the thread, callbacks and the odometer, the contract's seal, hover and press, reduced motion (static, nothing hidden), no-JS, and the phone dock and menu.\n";

export const NIGHTLINE_PROMPT = `# Prompt: rebuild "NIGHTLINE" (European sleeper-train page with raw WebGL2 rain window, pointer fog-wiping & station rail)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** editorial sleeper-train booking landing page for **NIGHTLINE** (\`"sleeper trains for the long way through"\`, \`"Take the long way."\`) at \`/nightline\` inside \`src/app/(nightline)/\`, using **zero external WebGL/3D or animation libraries**—the moving rain-covered train window is a **raw WebGL2 GLSL \`#version 300 es\` full-screen fragment shader** (\`RainWindow.tsx\`, \`shaders.ts\`, \`wipes.ts\`), while native scroll drives the four-chapter journey rail and local booking validation runs purely client-side. Install \`npm i next react react-dom\`. Keep the unit self-contained inside \`src/app/(nightline)/\` with responsive AVIF/WebP imagery in \`public/templates/nightline/\` and zero external network dependencies.

**Central visual concept:** The entire page acts as a rain-condensated European sleeper-train window at night. Behind the accessible DOM (\`z-0\`, \`.nli-webgl\`), a raw WebGL2 shader renders a deep-blue atmospheric sky transitioning into warm dawn (\`smoothstep(.68, .94, progress)\`), three parallax layers of defocused blue/amber city lamps and building silhouettes driven by scroll velocity (\`travel\` + \`progress\`), two refractive falling rain-droplet layers with lit lower-left rims, and an interactive 32-segment pointer ring-buffer (\`wipes[32]\` / \`ends[32]\`) that lets the visitor's cursor wipe condensation clear before fog slowly returns (\`exp(-age * .38)\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"NIGHTLINE — sleeper trains for the long way through"\`, description \`"A European sleeper-train booking experience that turns every journey into a moving night window."\`, viewport \`themeColor: "#081423"\`, \`colorScheme: "dark"\`, \`html\` \`lang="en"\` with \`suppressHydrationWarning\`, inline \`NL_MOTION_SCRIPT\` setting \`document.documentElement.dataset.nlMotion = 'live'\` only when \`(prefers-reduced-motion: no-preference)\` matches, plus \`<noscript>\` forcing \`[data-reveal]\` visible and \`.nli-webgl\` hidden.
- **Palette (\`nightline.css\` \`@theme\` — strict 6-color palette):**
  - \`--color-nl-ink: #081423\` (deep midnight ground, header/hero/midnight/booking/footer base, and text on light paper/amber bands)
  - \`--color-nl-deep: #0D2238\` (elevated carriage panels, journey rail band, border section, booking form card, couchette/berth contrast text)
  - \`--color-nl-paper: #F4E8C1\` (warm cream primary ink on dark sections and full background of \`#cabins\` band)
  - \`--color-nl-amber: #F4B65E\` (station rail active signal, primary pill buttons, focus outlines, italicized display highlights, and full background of the Dawn band)
  - \`--color-nl-mist: #A7B4C7\` (quiet narrative copy, metadata, hairline rules via \`color-mix\`)
  - \`--color-nl-rose: #C97972\` (form \`aria-invalid="true"\` borders, validation messages, and sleeper cabin window accent)
- **Typography (\`layout.tsx\` & \`nightline.css\`):** Load \`Instrument_Serif\` (\`weight: "400"\`, \`--font-instrument-serif\` → \`--font-nl-display\`), \`DM_Sans\` (\`--font-dm-sans\` → \`--font-nl-body\`), and \`IBM_Plex_Mono\` (\`weight: ["400", "500"]\`, \`preload: false\`, \`--font-ibm-plex-mono\` → \`--font-nl-mono\`) via \`next/font/google\`.
- **Timing & Easing Tokens (\`nightline.css\` \`@theme\`):** \`--ease-nl-out: cubic-bezier(0.16, 1, 0.3, 1)\`, \`--ease-nl-in-out: cubic-bezier(0.77, 0, 0.175, 1)\`, \`--ease-nl-spring: linear(0, 0.35 8%, 0.82 20%, 1.06 30%, 1.02 42%, 0.99 58%, 1)\`, \`--dur-nl-instant: 90ms\`, \`--dur-nl-fast: 180ms\`, \`--dur-nl-base: 420ms\`, \`--dur-nl-slow: 800ms\`, \`--dur-nl-hero: 1200ms\`, \`--nli-stagger: 70ms\`.

## Layout & Architecture

- **Page Shell (\`page.tsx\`):** Wraps \`<RainWindow />\`, fixed blurred \`<Header />\`, \`<main>\` (\`Hero\`, \`Journey\`, \`Cabins\`, \`Midnight\`, \`Border\`, \`Dawn\`, \`Booking\`), \`<Footer />\`, \`<Reveals />\`, and \`<SmoothScroll />\` inside \`.nli-page\` (\`overflow: clip\`), layering \`.nli-webgl\` at \`z-0\`, radial vignette \`::before\` at \`z-1\`, and \`<main>\`/\`<footer>\` at \`z-2\`.
- **Responsive Breakpoints (\`nightline.css\`):** Below \`800px\`, \`.nli-header nav\` hides, \`.nli-line\`, \`.nli-section-head\`, \`.nli-midnight\`, \`.nli-border\`, \`.nli-dawn\`, \`.nli-book\`, and \`.nli-cabin-grid\` collapse to single-column flow, \`.nli-line__rail\` turns into a horizontal scrollable station strip, and \`.nli-station\` switches to \`36px 1fr auto\`.

## Sections

1. **Fixed Timetable Header (\`sections/Header.tsx\`)** — \`fixed inset-0 auto\` bar (\`backdrop-filter: blur(16px)\`) housing the \`Logo\` mark, 3 navigation links (\`The line\` \`#line\`, \`Cabins\` \`#cabins\`, \`The night\` \`#night\`), and \`<Magnetic>\` pill CTA \`"Plan a night ↗"\` (\`#book\`).
2. **Hero Departure Window (\`sections/Hero.tsx\`)** — Section \`#top\` (\`min-height: 100svh\`) over \`<Picture assetKey="window-hero" />\` backdrop (\`nli-hero__backdrop\`), displaying \`"01 / DEPARTURE · PARIS GARE DE L’EST"\`, \`SplitText\` display headline \`"Take the long way."\`, lead copy, \`<Magnetic>\` \`"Find your night ↗"\` CTA + \`"Follow the window ↓"\` link, corner stamp (\`EUROPE · 2026\`), and \`"Scroll to travel ↓"\` hint.
3. **Scroll-Synced Journey & Station Rail (\`sections/Journey.tsx\`)** — Section \`#line\` on \`--color-nl-deep\` (\`88%\`) with a sticky left \`.nli-line__rail\` linking \`#station-0\`..\`#station-3\` (\`01 Departure\`, \`02 Midnight\`, \`03 Border crossing\`, \`04 Dawn\`), intro \`"02 / THE LINE"\` / \`"One window. Four kinds of dark."\` + \`station-lights\` \`<Picture>\`, and 4 timetable station rows (\`19:42 · Paris → Vienna\`, \`00:18 · Somewhere in the Alps\`, \`03:26 · Passau → Linz\`, \`06:51 · Vienna\`) where the active row receives \`.is-current\`.
4. **Cabins & Tilt Compartments (\`sections/Cabins.tsx\`)** — Section \`#cabins\` on \`--color-nl-paper\` (\`"03 / FIND YOUR BERTH"\`, \`"Sleep how you travel."\`) rendering 3 \`<TiltCard>\` cards from \`CABINS\` (\`C-04\` \`The couchette\` \`from €59\` \`amber\`, \`B-12\` \`The berth\` \`from €119\` \`blue\`, \`S-01\` \`The sleeper\` \`from €189\` \`rose\`), each featuring an animated diagonal rain streak window (\`.nli-cabin__window::after\`) over \`<Picture>\` and a \`"Choose this berth ↗"\` link to \`#book\`.
5. **Midnight Dining Car Service (\`sections/Midnight.tsx\`)** — Section \`#night\` on \`--color-nl-ink\` (\`"04 / MIDNIGHT SERVICE"\`, \`"The hours between cities."\`) with \`.nli-midnight__texture\` diagonal beam overlay, drawn \`.nli-specs\` (\`01:18 Last pour\`, \`04 Countries crossed\`, \`0 Notifications\`), \`midnight-service\` \`<Picture>\`, and quote \`"A room that moves without taking you with it."\`.
6. **Border Crossing Route Map (\`sections/Border.tsx\`)** — Section \`.nli-border\` on \`--color-nl-deep\` pairing a rotated \`-18deg\` concentric-ring CSS \`.nli-border__map\` (3 glowing \`.nli-border__dot\` markers along a dashed amber line) with \`"05 / THE BORDER"\`, \`"One night, four countries."\`, and cascaded station chain \`PAR → STR → MUC → VIE\`.
7. **Dawn Arrival Statistics (\`sections/Dawn.tsx\`)** — Section \`.nli-dawn\` on \`--color-nl-amber\` (\`"06 / ARRIVAL"\`, \`"Wake on the right side."\`) pairing \`dawn-platform\` \`<Picture>\` with 3 \`<CountUp>\` metrics (\`11\` cities from Paris before breakfast, \`38k\` tonnes of CO₂ saved each season, \`4.8/5\` average window-seat rating).
8. **The Night Desk Booking & Footer (\`sections/Booking.tsx\`, \`forms/BookingForm.tsx\`, \`sections/Footer.tsx\`)** — Section \`#book\` pairing \`footer-night\` \`<Picture>\` with \`<BookingForm />\` (\`Name\`, \`Work email\`, \`Departure city\`, \`"Show me the line ↗"\` → \`520ms\` \`"Coupling…"\` → \`"Your night is already moving."\` success replacement), followed by \`.nli-footer\` with \`© 2026 Nightline Rail Co.\`, continuous \`PARIS · STRASBOURG · MUNICH · VIENNA · PRAGUE ·\` marquee, and \`"Back to departure ↑"\` / \`"Contact the desk"\` links.

## Interactive Mechanics & Logic

- **Raw WebGL2 Shader & Pointer Wipes (\`journey/RainWindow.tsx\`, \`journey/shaders.ts\`, \`journey/wipes.ts\`):**
  - Vertex/fragment shaders (\`#version 300 es\`) run on a full-screen \`TRIANGLE_STRIP\` quad at \`dpr = Math.min(devicePixelRatio, 1.5)\`.
  - Smooth scroll easing in \`frame\`: \`eased += (progressRef.current - eased) * (1 - Math.exp(-dt * 5))\` and \`travel += dt * 0.35 + Math.abs(progressRef.current - eased) * 60\` pass \`uResolution\`, \`uTime\`, \`uTravel\`, \`uProgress\`, \`uWipes[0]\`, and \`uEnds[0]\` every frame.
  - \`createWipes()\` allocates \`Float32Array(MAX_WIPES * 4)\` (\`starts\`, \`MAX_WIPES = 32\`) and \`Float32Array(MAX_WIPES * 2)\` (\`ends\`). \`pushWipe(wipes, from, to, time)\` skips segments shorter than \`MIN_LENGTH = 0.004\` and writes \`[from.x, from.y, time, 1]\` + \`[to.x, to.y]\` into the circular buffer.
  - Touch-first guard: on \`(pointer: coarse)\`, WebGL waits for a single \`pointerdown\` tap before initializing; if compilation/linking fails, \`canvas.dataset.fallback = "true"\` preserves the DOM over \`#081423\`.
- **Journey & Motion Pure Math (\`journey/journey.ts\`, \`motion/math.ts\`):**
  - \`STATIONS = ["Departure", "Midnight", "Border crossing", "Dawn"]\`. \`stationAt(progress)\` clamps progress via \`clamp01\` and returns \`{ index, local }\`. \`windowOffset(progress, depth)\` computes parallax \`{ x, y }\`.
  - \`validateBooking(input)\` (\`forms/booking.ts\`) checks non-empty \`name.trim()\`, email regex \`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/\`, and non-empty \`city.trim()\` with error strings \`"Add your name"\`, \`"Enter a work email"\`, and \`"Choose a departure city"\`.

## Motion & Fallbacks

- **Scroll Reveals & Pointer Choreography (\`motion/*\`, \`nightline.css\`):** \`Reveals\` observes \`.nli-reveal-trigger\` (\`threshold: 0.16\`, \`rootMargin: "0px 0px -8%"\`) when \`dataset.nlMotion === "live"\`. \`Reveal\` supports \`rise\`, \`mask\`, \`clip\`, \`draw\`, \`label\`, \`cascade\`, and \`count\` variants. \`Magnetic\` shifts CTAs by \`0.08×\` cursor offset and \`TiltCard\` rotates cabins \`±2deg\` only on \`(hover: hover) and (pointer: fine)\`.
- **Reduced Motion & No-JS:** When \`(prefers-reduced-motion: reduce)\` matches, \`RainWindow\` never calls \`getContext("webgl2")\`, \`SmoothScroll\` skips smooth scrolling, \`.nli-webgl\` is \`display: none\`, \`.nli-footer__marquee\` and \`.nli-cabin__window::after\` animations stop, and all \`[data-reveal]\` elements stay visible immediately.

## Assets, Structure & Verification

- **Files (\`src/app/(nightline)/\`):** \`layout.tsx\`, \`nightline/{page.tsx,nightline.css,assets.tsx,assets.generated.ts,assets.test.tsx,icon.svg,opengraph-image.tsx}\`, \`nightline/brand/Logo.tsx\`, \`nightline/content/{cabins,stations}.ts\`, \`nightline/forms/{booking,booking.test,BookingForm}.ts*\`, \`nightline/journey/{RainWindow.tsx,shaders.ts,wipes.ts,wipes.test.ts,journey.ts,journey.test.ts}\`, \`nightline/motion/{CountUp,Magnetic,Reveal,Reveals,SmoothScroll,SplitText,TiltCard}.tsx\` + \`{math,math.test,mode,useScrollProgress}.ts\`, and \`nightline/sections/{Booking,Border,Cabins,Dawn,Footer,Header,Hero,Journey,Midnight}.tsx\`.
- **Public Assets (\`public/templates/nightline/\`):** \`800\`/\`1600\` \`.avif\` & \`.webp\` pairs for \`window-hero\`, \`station-lights\`, \`cabin-couchette\`, \`cabin-berth\`, \`cabin-sleeper\`, \`midnight-service\`, \`dawn-platform\`, \`footer-night\`, \`og-base\`, plus \`preview.svg\`.
- **Unit & E2E Tests:** Unit suites (\`assets.test.tsx\`, \`booking.test.ts\`, \`journey.test.ts\`, \`wipes.test.ts\`, \`math.test.ts\`) test asset keys, \`validateBooking\`, \`stationAt\`/\`windowOffset\`, \`pushWipe\` ring buffer, and math helpers; \`tests/e2e/nightline.spec.ts\` verifies \`/nightline\` booking validation & success, WebGL2 shader compilation + pixel diff after mouse wipe (\`data-fallback\` null), zero \`getContext("webgl2")\` calls under \`reducedMotion: "reduce"\`, and full content visibility in reduced motion.
`;

export const AMAOTO_PROMPT = "# Prompt: rebuild AMAOTO (wagasa atelier landing page)\n\nBuild an isolated Next.js 16 App Router + React 19 + TypeScript landing page at /amaoto for fictional wagasa atelier AMAOTO. Use WebGLRenderer and the procedural createWagasaModel factory to show a 40-rib umbrella that opens from pleats to a taut washi dome as the visitor scrolls. Sections: Hero, Structure, Light, Canopy, Making and Commission. Palette: #1A1613, #F4ECDD, #F2B8C6, #D9748F, #C8412B, #B8923A, #2B3A55. Fonts: Shippori Mincho, Zen Kaku Gothic New and DM Mono. Keep the canvas behind content, expose pure setOpen and setExplode, support clickable parts, live sun-angle and canopy controls, reduced motion, a poster fallback and client-only form validation.";

export const PELLO_PROMPT = "# Prompt: rebuild \"Pello\" — money for the life you want\n\nBuild a complete isolated Next.js 16 / React / TypeScript / Tailwind v4 template at /pello. Install next react react-dom @phosphor-icons/react. Use server sections and client leaves. All assets must be local responsive AVIF/WebP. The supplied references inform only visual quality: invent the layout independently.\n\n# Pello — money for the life you want\n\n## Requirements\nAn isolated Next.js 16 App Router / React / TypeScript gallery template at /pello. Original imagery via the built-in image generator. The approved brand board lives in .openlanding-page/pello/board/index.html. Install: npm i next react react-dom @phosphor-icons/react.\nThe user explicitly requires an original layout: references inform only photography quality, spaciousness and polish. Never reuse the supplied left-copy/right-phone hero, trust logo strip, two-card feature grid, side accordion/phone section, portrait/quote split, or rounded download banner.\n\n## Concept\nMoney becomes meaningful when it has somewhere to go, so visitors allocate a sample balance among everyday spending, a rainy day and a weekend away. The total is conserved in integer cents. Every primary action leads to the planner or carries the selected plan into the local signup.\n\n## Palette\nIvory #FFF9F1 is the page; blush #F2E7E4 is the quiet panel; plum ink #321C2D is text; aubergine #653453 is the action color; guava #EF9A9A is the goal marker; matcha #DCE5BA is the planner field; leaf #45624A signals confirmation; mauve #70616F is secondary text. Derive all tints with color-mix(). Mauve on blush is 4.78:1; ivory on aubergine is 9.25:1. Pastels always use plum text.\n\n## Type\nManrope 400/500/600/700 for display, body and interface, Geist Mono 400 for monetary values only; both via next/font/google with distinct --font-pel-manrope / --font-pel-mono variables. Display 48–104px, section titles 36–72px, body 16–18px, small labels 12px. Fixed line breaks and reserved image dimensions prevent layout shift.\n\n## Layout\n1. Quiet navigation with original P mark, in-page links, plan action and a native mobile dialog.\n2. Centered, two-line oversized statement and concise lead, followed by an edge-to-edge panoramic train photograph with one attached balance receipt.\n3. Full-width matcha allocation studio, with an open introduction above the plan controls and a wide account panel whose three destinations are visible together.\n4. An editorial three-image journal: everyday, rainy day and weekend, with staggered image heights and open captions.\n5. A full-width dark plum product theater: centered heading, one large generated phone, a diagonal goal receipt and three plain product facts. No card grid or accordion beside the phone.\n6. One large centered customer quote; compact text-only selectors change the quote, not a large portrait.\n7. FAQ accordion with an understated introductory line.\n8. Integrated closing invitation, local signup, oversized wordmark and functional legal dialogs. No separate download banner.\n\n## Balance mechanic\nallocator/model.ts owns a $2,400.00 balance (240000 cents), allowlisted plan IDs, preset rainy-day percentages, bounded goal contributions, exact conservation and query-safe signup links. The default balanced plan is $1,200 everyday / $720 rainy day / $480 weekend. A native range changes the weekend contribution, leaving the rainy-day allocation fixed; everyday receives the exact remainder. Presets are a native radio group. Plain output values remain accessible. The selected plan and goal are carried in the signup URL. Unknown query values fall back to the balanced plan.\n\n## Motion\nIdentity: soft, confident. Verbs: flow and settle.\nTokens: ease-out cubic-bezier(.22,1,.36,1); ease-in-out cubic-bezier(.65,0,.35,1); spring linear(0,.5 15%,1.03 50%,1); press 100ms, feedback 200ms, state 280ms, reveal 800ms, hero 1100ms; stagger 65ms; reveal shift 24px.\nSignature moment: choosing a plan sends the guava transfer dot from the balance into the goal track as the three monetary values settle together.\nNative scroll with CSS smooth anchors; one rAF-throttled controller measures cached section offsets and writes scroll variables only to the actual affected nodes. No continuous React scroll updates. No new animation dependency.\n\n| Element | Enter | Scroll-linked | Hover / focus | Press / state change | Exit / handoff |\n|---|---|---|---|---|---|\n| Header / menu | logo settles, links stagger | compact data-scrolled after 48px; progress rail | sliding active link indicator, visible focus | menu icon morph; native dialog focus containment and Escape | anchored navigation closes dialog |\n| Hero | two line masks, lead and CTA stagger, image wipe | image shifts at most 28px; receipt settles | CTA fill wipe, arrow moves | scale .97 | panorama hands off to matcha field |\n| Reveal | rise, mask, wipe, scale or rule draw | observer marks in once | child owns focus | no input blocking | unobserve after entry |\n| Buttons | follow parent hierarchy | native anchors | fill wipe and restrained magnetic pull on fine pointers | .97 press, reversible release | retain actual anchor action |\n| Allocation intro | mask and label slide | normal flow; account connector draws with scroll | in-page focus | demo controls always available | next section overlaps stage edge |\n| Plan controls | small scale cascade | stage path draws with section progress | native focus and selected indicator | direct radio/range updates with bounded values | selection persists to signup |\n| Balance outputs | draw tracks, values settle | path progress controlled by section | accessible text equivalent | animated output and transfer dot; interruption retargets | goal receipt becomes journal cue |\n| Journal | alternating image wipes and caption rises | image parallax capped at 18px on desktop | images scale slightly; links underline | choose story updates planner query | open spacing yields to plum theater |\n| Product theater | phone clip wipe and facts cascade | small phone rise in one shared scroll controller | CTA arrow and receipt lift | direct jump to signup | flat dark field carries into quote |\n| Customer stories | large quote mask and rule draw | normal flow, no pinning | selector underline and focus | interruptible short crossfade and meaningful live region | stable reserved quote height |\n| FAQ | rule draw and grouped rise | normal document flow | focused summary indicator | details expansion; plus rotates | keeps question focus and anchor access |\n| Signup | centered copy mask and form rise | normal flow | floating label / focus border | validation shake, preparing state, confirmation receipt | reset restores email focus |\n| Footer / legal | wordmark rise and rule draw | normal flow | drawn links | native dialog with close / Escape | restored trigger focus |\n\nReduced motion: all final content visible, immediate planner values, no parallax, no magnetic pull, no decorative loops. No JavaScript: full content and balanced example visible; signup has a clear local-demo note, menu and legal links retain accessible fallbacks. Hover never carries essential information. Ambient receipt float is paused by visibility observer, hidden document and a user pause toggle.\n\n## Signature details\nThe guava goal dot, receipt notches, generous number spacing, small section indexes, and softly arched photographic crops recur without copying any reference composition.\n\n## Do / Don't\nUse original photography and truthful demo labels. Keep the original section ordering. Do not claim real customers, banking licenses, returns, app-store availability, or actual payment processing. All forms are local demonstrations and send no requests. Do not add stock company logos or nonfunctional app-store badges.\n\n## Files\nbrand/Logo.tsx, sections/*, allocator/model.ts and tests, allocator/BalanceStudio.tsx, motion/math.ts and tests, motion/Runtime.tsx, motion/Reveal.tsx, motion/Button.tsx, forms/validation.ts and tests, forms/Signup.tsx, content/data.ts, assets.tsx and generated manifest, layout.tsx, pello.css, icon.svg, opengraph-image.tsx, DESIGN.md and PROMPT.md.\n\n## Imagery\nFive original production images: life-panorama, hero-phone-plum, everyday-market, rainy-morning, weekend-cove. Prompts and usage are documented in docs/image-prompts/pello.md. Raw files in assets/incoming/pello; responsive 800/1600 AVIF and WebP in public/templates/pello. Only the panorama is eager / high priority.\n\n\n## Verification and motion audit\nThe focused improve-animations audit found two runtime defects: SSR-safe reduced motion initialization prematurely completed reveals, and a CSS duration serialized as seconds was interpreted as milliseconds. Both were fixed with regressions. Transfers now belong to committed plan changes, retarget when interrupted and cancel on unmount or reduced motion. Range changes use CSS track transitions and currency-aware aria-valuetext rather than multiple live-region announcements. Navigation uses one sliding indicator; pointer writes use requestAnimationFrame.\n";

export const AVEL_PROMPT = "# Prompt: rebuild “Avel” — more room for good thinking\n\nCreate an isolated, responsive landing page for Avel, a fictional AI company with several models. Use a wide, original coastal hero photograph with soft pastel brown sky, quiet limestone cliffs and deep pine water. Layer a polished AI product window into the hero, following the editorial feel of the supplied reference without copying a real product. Use a companion coastal photograph across the closing signup and footer, with light and dark treatments that keep text readable. Make “Get started” the primary CTA.\n\nUse pastel clay #CDB3A3, ivory #F8F5EF, deep pine #243A32, white #FFFFFF, sand #E8DDD2 and muted pine #5A6A60. Pair Newsreader serif headlines with Manrope sans-serif body and DM Mono utility labels. The original Avel mark is a small four-point star and wordmark.\n\nCompose the page from a landscape hero and product preview, a fictional logo belt, four benefits, a selectable model family, three steps, a company-logo orbit with a fictional testimonial, FAQ, demo signup and footer. The models are Avel Core for everyday tasks, Avel Reason for deeper questions and Avel Spark for creative work. Selection must update the model description and example response. The orbit must continuously rotate counterclockwise, with each logo staying upright; pause it offscreen and under reduced motion. Keep the company names and testimonial explicitly fictional.\n\nUse calm, warm motion: drift and settle. Animate entrances with subtle position and scale, include button and focus feedback, pause loops offscreen, show all content when JavaScript is unavailable and honor reduced motion. Use semantic controls, accessible labels, keyboard support, responsive images and a local-only signup demonstration that sends or stores nothing. Do not use WebGL, Three.js, canvas or 3D. Include metadata, a favicon, accessible contrast, and desktop and mobile layouts.\n\nThe hero and closing image sources and exact generation prompts are documented in docs/image-prompts/avel.md. Use the processed local responsive image assets. Do not deploy or commit unless asked.\n";

export const LANDINGX_PROMPT = "# Rebuild Landing X — a creative skill for landing pages\n\nBuild a complete responsive landing page for Landing X, the public-facing name of the create-landing-template agent skill. The site should showcase a diverse collection of real landing-page templates as its main attraction. Use impeccable.style only as inspiration for its restrained editorial typography, precise interface details, and motion; do not reproduce its layout, artwork, words, or before-and-after component.\n\n## Identity\n\nUse #F1F0E8 chalk as the primary canvas, #FAF9F3 warm white for the project index, #222622 ink for type and the approach section, #B53E2B vermilion for actions and emphasis, with #E4E6DD fog and #899385 sage for supporting surfaces. Derive tints from these colors. Use Barlow Condensed for display, Manrope for body, and IBM Plex Mono for labels. Create an original crossed-X mark.\n\n## Composition\n\nBegin with a full-width typographic masthead and a small strip of three project previews, then move directly into a substantial project index and 16:9 gallery. Give the work enough space to be the focus. Show Avel, Pello, Satsuma, Firstday, Rill, and Hiyas as six projects, using the supplied 16:9 project screenshots. Include accessible category filters and links to the existing local examples. Follow with a concise explanation of the skill, a three-step brief-to-build sequence, a copyable starter brief, and a footer. Avoid the reference website's side-by-side hero and demo layout.\n\n## Interaction and quality\n\nUse the gallery filter and staggered project sheets as the signature interaction. Use subtle state changes, visible focus, restrained motion, and a scroll-progress indicator. All content must be visible without JavaScript and under reduced motion. The copy button should report success or failure honestly, while the brief remains selectable. Do not claim a fake install command or collect user data. Include metadata, a favicon, a standalone HTML version, responsive layouts, and meaningful browser tests.\n\n## Screenshots\n\nUse the six supplied project screenshots. Their filenames and processing instructions are in docs/image-prompts/landingx.md. Keep a labeled placeholder fallback for missing assets.\n";

export const MERCER_PROMPT = `# Prompt: rebuild "Jules Mercer" (creative developer portfolio with procedural Three.js torus knot, blueprint HUD & continuation studies)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** creative developer portfolio for **Jules Mercer** (\`"Jules Mercer // Creative Developer Portfolio"\`) at \`/mercer\` inside \`src/app/(mercer)/\`. Use \`three\` (plus \`three/addons/controls/OrbitControls.js\`) and \`lucide-react\` with **zero external 3D \`.glb\`/\`.gltf\` models, bitmap textures, or third-party animation libraries**; every spatial surface, shader, fallback SVG, and Canvas 2D continuation study is procedurally generated in code.

**Central visual concept:** A dark blueprint drafting stage (\`#0A0D10\`) where code becomes a spatial material. A left-aligned Geist display hero (\`"I BUILD / WHAT YOU / IMAGINE."\`) pairs with a procedural \`(2,3)\` torus knot rendered in custom GLSL shaders (\`#00E5FF\` cyan to \`#CCFF00\` lime), floating blueprint coordinates (\`660\`, \`230\`, \`8060\`…), edge rulers, crosshairs, a clickable \`applet.ts\` terminal, live FPS telemetry, native accessible dialogs, and a full portfolio continuation (\`MercerContinuation\`) housing three interactive Canvas 2D generative studies (\`MONOCHROME\`, \`SHIFT SYSTEM\`, \`FORM STUDY\`), magnetic contact CTA, and footer.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\` & \`page.tsx\`):** \`viewport\` sets \`themeColor: "#0A0D10"\`, \`colorScheme: "dark"\`; \`metadata\` sets \`title: "Jules Mercer // Creative Developer Portfolio"\`, \`description: "Independent creative developer crafting interactive 3D WebGL experiences. Design-minded development where code becomes creativity."\`, \`<html lang="en">\` with \`Geist\` (\`--font-jm-geist\`) and \`Geist_Mono\` (\`--font-jm-geist-mono\`) via \`next/font/google\`.
- **Hero Palette (\`mercer.css\` \`@theme\` & \`DESIGN.md\`):**
  - \`--color-jm-ink: #0A0D10\` (blueprint canvas & WebGL clear color), \`--color-jm-paper: #E8ECEF\` (primary typography & \`--jm-muted\`/\`--jm-line\` \`color-mix\` base), \`--color-jm-lime: #CCFF00\` (and \`#D2FF00\`, \`JM.\` mark, \`IMAGINE.\` line, primary CTA fill, \`:focus-visible\` 2px outline, \`::selection\`, availability dot, torus knot lime gradient), \`--color-jm-cyan: #00E5FF\` (torus knot cyan gradient, canvas focus ring, orbital lines), secondary blue \`#1E88E5\`.
- **Continuation Palette (\`continuation/continuation.css\`):**
  - \`--jm-bg: #090D10\`, \`--jm-panel: #0C1114\`, \`--jm-panel2: #101619\`, \`--jm-lime: #D5FF37\`, \`--jm-blue: #6F85FF\`, \`--jm-text: #F0F1EB\`, \`--jm-sub: #A9B0AD\`, \`--jm-muted: #6E777A\`, plus canvas grounds \`#07090B\` (\`drawMono\`), \`#090D18\` (\`drawShift\`), \`#0A0D15\` (\`drawForm\`), \`#090F12\` (\`drawLab\`), and \`#8298FF\` (\`drawForm\` nodes).
- **Motion Tokens (\`mercer.css\`):** \`--ease-jm-out: cubic-bezier(0.22, 1, 0.36, 1)\`, \`--duration-jm-fast: 300ms\`, \`--duration-jm-base: 500ms\`, \`--duration-jm-enter: 800ms\`.

## Layout & Architecture

- **Route Composition (\`page.tsx\`):** Renders \`<MercerApp />\` followed by \`<MercerContinuation />\` (beginning at \`02 / SELECTED WORK\`, intentionally omitting \`#jm-about\` so there is one \`<main>\` and no duplicate about section).
- **Hero & Stage Grid (\`MercerApp.tsx\`, \`mercer.css\`):** \`.jm-header\` (\`72px\` min-height) with \`JM.\` lockup, 4 nav items (\`index\`, \`projects\`, \`playground\`, \`about\`), live availability pill (\`AVAILABLE FOR SELECT PROJECTS\`), \`"LET’S TALK ↗"\` (\`mailto:hello@julesmercer.studio\`), and \`<details className="jm-mobile-menu">\` drawer; \`.jm-hero\` (\`grid-template-columns: 49% 51%\`, \`min-height: max(640px, calc(100svh - 184px))\`) with \`.jm-grid\` 6-column blueprint lines, edge tick rulers, 8 coordinate numbers, and 2 crosshairs; bottom \`<ProjectTicker />\`; and shared modal \`<dialog id="jm-detail-dialog">\` with \`Tab\`/\`Shift+Tab\` focus trap, backdrop click close, and native \`Escape\` handling.
- **Continuation Scoping (\`continuation/\`):** Static authored markup (\`CONTINUATION_MARKUP\`) mounted in \`<section id="jm-continuation">\` with \`jmc-\` prefixed CSS classes to prevent style collisions with hero \`.jm-\` rules, wired by \`mountContinuation(root)\` with full \`AbortController\`, observer, timer, and \`requestAnimationFrame\` cleanup.

## Sections

1. **Blueprint Header & Hero (\`MercerHeader.tsx\`, \`MercerHeroCopy.tsx\`)** — Sticky-free header (\`JM.\` + \`JULES MERCER // CREATIVE DEVELOPER\`) and left-column hero featuring \`"INDEPENDENT CREATIVE DEVELOPER / PORTFOLIO 2026"\`, three-line masked headline (\`"I BUILD / WHAT YOU / IMAGINE."\`), intro paragraph, \`"EXPLORE PROJECTS ↗"\` primary \`#CCFF00\` button, and \`"ABOUT ME"\` secondary button.
2. **Interactive (2,3) Torus Knot Stage & HUD (\`MercerTorusKnotCanvas.tsx\`, \`HudCards.tsx\`, \`TorusKnotFallback.tsx\`)** — Right-hand \`.jm-stage\` (\`#experiment\`, overlapping left by \`-10%\`, \`110%\` width, \`min-height: 580px\`) hosting the focusable WebGL \`role="group"\` (\`aria-label="Interactive torus knot"\`), \`<TorusKnotFallback />\` SVG, two crosshair reticles, \`<FpsBadge />\` (\`"{fps} FPS"\` or \`"— FPS"\`), clickable \`<TerminalCodeCard />\` (\`applet.ts\` with \`"OPEN NOTES ↗"\` opening the experiment dialog), \`<ExperimentStatusCard />\` (\`INTERACTIVE EXPERIMENT / 001\` — \`SYSTEM ONLINE // STAT: ACTIVE\`, \`SYSTEM PAUSED // STAT: IDLE\`, or \`STATIC PREVIEW // STAT: IDLE\`), and playback/reset control bar (\`DRAG TO ROTATE / SHIFT+DRAG TO MOVE\`, \`Reset view\`, \`Play/Pause animation\`).
3. **Project Ticker & Native Accessible Dialogs (\`ProjectTicker.tsx\`, \`ExperimentDetails.tsx\`, \`MercerApp.tsx\`)** — Horizontal bottom strip (\`#projects\`) with 3 procedural SVG waveform preview cards (\`01 / MONOCHROME\`, \`02 / SHIFT SYSTEM\`, \`03 / FORM STUDY\`) and \`"SCROLL TO EXPLORE ↓"\`. The shared \`<dialog id="jm-detail-dialog">\` renders four modes: \`projects\` selector list, individual project detail with \`<ProjectPreview />\`, \`about\` bio (\`"Design in mind. Code at heart."\`), and \`experiment\` two-column study (\`"A knot of possibilities."\`, \`<TorusKnotFallback />\`, \`FORM / SURFACE / INTERACTION\` specs, \`applet.ts\` sketch, \`"RETURN TO EXPERIMENT ↗"\`).
4. **Selected Work Canvas Studies (\`#jm-work\` in \`continuationMarkup.ts\` & \`continuationRuntime.js\`)** — Section \`02 / SELECTED WORK\` with sticky/linked \`#jm-page-progress\` bar, jump nav (\`01\`, \`02\`, \`03\`), and three expandable study articles (\`#jm-project-one\` \`Monochrome.\`, \`#jm-project-two\` \`Shift system.\`, \`#jm-project-three\` \`Form study.\`), each pairing \`"Explore this study +"\` inline accordion (\`.jmc-case-details\`, never a modal) with an interactive, cursor-reactive Canvas 2D artwork (\`#jm-art-mono\`, \`#jm-art-shift\`, \`#jm-art-form\`) and per-canvas \`Ⅱ PAUSE\` / \`▶ RESUME\` toggle.
5. **Collaborate CTA & Portfolio Footer (\`#jm-contact\`, \`#jm-footer\`)** — Section \`03 / NEXT UP\` (\`"Have an idea? Let's build it ↗"\`) featuring pointer-reactive \`--jm-ctax\`/\`--jm-ctay\` glow, magnetic \`[data-magnet]\` \`"START A CONVERSATION ↗"\` mailto link, \`"COPY EMAIL ↗"\` button copying \`jules@example.com\` with \`"✓ COPIED"\` feedback, and \`04 / FOOTER NAV\` (\`JM.\` signature, navigation back to \`#index\` / \`#jm-work\` / \`#jm-project-two\` / \`#jm-contact\`, and \`"Top of continuation ↑"\`).

## Interactive Mechanics & Logic

- **Parametric Torus Knot Topology (\`model/torusKnotMath.ts\`):**
  - \`calculateTorusKnotPoint(t, p = 2, q = 3, radius = 2, heightScale = 0.8)\` computes \`r = radius * (1 + 0.18 * cos(3t))\`, \`x = r cos(2t)\`, \`y = r sin(2t)\`, \`z = -heightScale * sin(3t)\` to keep a clear central aperture.
  - \`buildGeodesicRibbonGeometry(samples, segments, width, thickness)\` enforces bounds (\`samples\` in \`12..200\`, \`segments\` in \`3..24\`), uses closed \`computeFrenetFrames(samples, true)\` parallel-transport frames, alternates diagonal triangulation (\`(ring + column) % 2 === 0\`), blends \`#00E5FF\` to \`#CCFF00\` vertex colors, and welds shading normals along both UV seams.
- **Custom Shaders & Particle Budget (\`scene/materials.ts\` & \`scene/MercerSceneController.ts\`):**
  - Translucent inner membrane (\`200 × 24\`, \`width: 0.48\`, \`thickness: 0.15\`) uses Fresnel edge weighting; dual wireframe lattice meshes (\`84 × 8\`, \`0.485 × 0.155\`, \`wireframeLineWidth\` \`3.6\` glow at \`0.09\` opacity + \`0.7\` crisp pass at \`0.52\` opacity) use \`fwidth(vBarycentric)\` and \`smoothstep\` for antialiased edges without \`gl.lineWidth\`. Both use \`AdditiveBlending\`, \`DoubleSide\`, \`depthWrite: false\`, \`forceSinglePass: true\`.
  - Four longitudinal \`Line\` filaments trace columns \`[0, 6, 12, 18]\`; \`1,200\` total points split into \`1,080\` deterministic Fibonacci-sphere undulating shell points (\`createParticleShellGeometry(1080, 3.2)\`) plus \`120\` ribbon junction points, framed by two elliptical cyan orbit lines (\`opacity: 0.14\`).
- **Camera Fit, OrbitControls, Adaptive DPR & Lifecycle (\`MercerSceneController.ts\`, \`MercerTorusKnotCanvas.tsx\`):**
  - \`fitCameraDistance(width, height)\` computes \`3.6 / sin(min(halfFov, atan(tan(halfFov) * aspect)))\` (\`FOV = 36°\`), preserving chosen orbit angle and pan target on \`ResizeObserver\` / \`resize\`.
  - \`OrbitControls\` disables zoom (\`enableZoom = false\`), clamps polar tilt (\`0.2π..0.8π\`, \`36°–144°\`) and pan target radius (\`maxTargetRadius = 0.45\`), sets \`touchAction = "pan-y pinch-zoom"\` so horizontal touch drags orbit while vertical swipes scroll the page, and binds Arrow keys (\`rotateView\`), \`Shift+Arrow\` (\`panView\`), and \`R\`/\`Home\` (\`resetView\`).
  - DPR caps at \`1.5 * resolutionScale\`; two consecutive seconds below \`55 FPS\` step \`resolutionScale\` down by \`0.85\` (floor \`0.75\`). Rendering suspends via \`IntersectionObserver\`, \`document.visibilitychange\`, user pause button, or open dialog (\`suspended={detail !== null}\`), handles \`webglcontextlost\` / \`webglcontextrestored\`, and disposes controls, listeners, geometries, materials, and \`forceContextLoss()\` on unmount.

## Motion & Fallbacks

- **Hover & Scroll Choreography:** Pointer parallax (\`setPointer\`) damps via \`1 - Math.exp(-4 * delta)\` (\`±0.14\` / \`±0.2\` rad rotation, \`±0.12\` / \`±0.09\` screen-plane translation) and suspends during drag. Continuation uses \`.jmc-reveal\` -> \`.jmc-in\` (\`IntersectionObserver\`, \`threshold: 0.10\`), \`--jm-progress\` border draw per study, and magnetic CTA translation (\`±13px\` / \`±9px\`).
- **Reduced Motion, WebGL Unavailable & No-JS Fallbacks:** Under \`prefers-reduced-motion: reduce\`, blocked WebGL (\`"unavailable"\`), or context loss (\`"lost"\`), \`<TorusKnotFallback />\` displays a static 640×640 SVG projection of the exact \`(2,3)\` parametric centerline, 12 rails, 60-ring lattice, and 140 orbital dots; \`layout.tsx\` \`<noscript>\` ensures \`.jm-knot-fallback\` and \`.jmc-reveal\` stay visible with \`opacity: 1\`.

## Assets, Structure & Verification

- **Files (\`src/app/(mercer)/\`):** \`layout.tsx\`, \`mercer/{page.tsx,MercerApp.tsx,mercer.css,icon.svg,DESIGN.md,PROMPT.md}\`, \`mercer/model/torusKnotMath.ts\`, \`mercer/scene/{materials.ts,MercerSceneController.ts}\`, \`mercer/components/{MercerHeader,MercerHeroCopy,MercerTorusKnotCanvas,HudCards,ProjectTicker,ExperimentDetails,TorusKnotFallback}.tsx\`, and \`mercer/continuation/{MercerContinuation.tsx,continuationMarkup.ts,continuationRuntime.js,continuation.css,README.md}\`.
- **Unit & E2E Tests:** 10 unit test suites (\`MercerApp.test.tsx\`, \`ExperimentDetails.test.tsx\`, \`HudCards.test.tsx\`, \`MercerHeroCopy.test.tsx\`, \`MercerTorusKnotCanvas.test.tsx\`, \`TorusKnotFallback.test.tsx\`, \`MercerContinuation.test.tsx\`, \`torusKnotMath.test.ts\`, \`materials.test.ts\`, \`MercerSceneController.test.ts\`) and 3 Playwright specs (\`tests/e2e/mercer.spec.ts\`, \`tests/e2e/mercer-orbit.spec.ts\`, \`tests/e2e/mercer-continuation.spec.ts\`) covering shader rendering, cyan/lime pixel output, OrbitControls drag/Shift+drag/touch/keyboard/reset, context loss/restore, reduced-motion disposal, dialogs, continuation canvases, clipboard copy, and no-JS visibility.
`;

export const STILLWATER_PROMPT = `# Prompt: rebuild "Stillwater" (self-contained standalone coastal sanctuary HTML template)

Paste everything below the line into your AI coding agent.

---

Build a complete, responsive, self-contained single-file HTML landing page (\`public/downloads/stillwater.html\`) for **Stillwater**, a fictional collection of private coastal sanctuaries (\`"Stillwater | Another pace of living"\`), served in Next.js App Router at \`/stillwater\` via \`src/app/(stillwater)/stillwater/route.ts\`. Keep **zero external runtime dependencies, zero network font/image requests, and zero server-side booking calls** so \`public/downloads/stillwater.html\` opens identically directly from disk and in the browser.

**Central visual concept:** An unhurried editorial hospitality page where the coast sets the pace. A full-bleed dusk photograph of a limestone cliffside villa and infinity pool pairs with an oversized uppercase ivory serif headline (\`"Another / pace of / living."\`), quiet edge-aligned navigation, a compact hero booking strip, alternating warm oyster/paper/stone/forest-slate bands, a native \`<dialog>\` retreat inspector, selectable villa and coastal journal switchers, and a strictly local inquiry preview—all in one standalone HTML document.

## Brand & Tokens

- **Document & Metadata (\`public/downloads/stillwater.html\`):** \`<html lang="en">\` with MIT license header comment, \`<meta name="generator" content="openlanding.page">\`, \`<meta name="theme-color" content="#1D2A28">\`, \`<meta name="description" content="Stillwater is a fictional collection of private coastal sanctuaries, made for a slower way of being.">\`, and \`<title>Stillwater | Another pace of living</title>\`.
- **Palette (\`:root\` tokens):**
  - Surfaces: \`--oyster: #EEE9E0\` (intro philosophy and pull-quote statement), \`--paper: #F4F0E8\` (default body, retreats, journal, inquiry, dialog), \`--stone: #DED7CA\` (experiences band and \`.image-frame\` placeholder ground), \`--forest: #253733\` (\`.feature\` villa showcase band and primary button fill), \`--forest-deep: #182521\` (hero ground, mobile menu, closing CTA ground, footer, select options).
  - Inks & accents: \`--ink: #34332E\` (primary dark ink), \`--white: #FAF8F1\` (ivory hero/dark-band foreground), \`--muted: #5C625A\` (captions, metadata, inactive journal controls, scrollbar thumb), \`--sage: #AEBDAF\` (selection highlight and footer colophon ink), \`--sand: #C8AF98\` (sandstone accent), \`--error: #9D4438\` (invalid field underline), \`--focus: #D2A16F\` (2px \`:focus-visible\` outline with 4px offset and caret color).
  - Translucent rules & overlays: \`--rule: rgba(52,51,46,.65)\`, \`--light-rule: rgba(250,248,241,.65)\`, \`--overlay: rgba(9,16,15,.74)\`, \`--overlay-soft: rgba(9,16,15,.08)\`, \`--overlay-mid: rgba(9,16,15,.39)\`.
- **Embedded Typography (\`@font-face\`):** Embed WOFF2 data URIs directly in \`<style>\` for \`Stillwater Serif\` (\`font-weight: 400 500\`, \`font-display: swap\`, fallback \`Georgia,serif\`, mapped to \`--font-display\`, corresponding to Cormorant Garamond) and \`Stillwater Sans\` (\`font-weight: 400 500\`, \`font-display: swap\`, fallback \`Arial,sans-serif\`, mapped to \`--font-body\`, corresponding to Inter). Body defaults to \`16px\` / \`line-height: 1.55\`.
- **Layout & Motion Tokens (\`:root\`):** \`--container: 1320px\`, \`--gutter: clamp(24px,5vw,72px)\` (\`24px\` at \`<=700px\`, \`18px\` at \`<=360px\`), \`--gap: clamp(24px,4vw,64px)\` (\`24px\` at \`<=700px\`), \`--ease: cubic-bezier(.22,1,.36,1)\`.

## Layout & Architecture

- **Next.js Route Wrapper (\`src/app/(stillwater)/stillwater/route.ts\`):** Export \`GET()\` reading \`public/downloads/stillwater.html\` synchronously via \`readFileSync\`, injecting \`<script src="/olp-template-bar.js" defer data-olp-chrome></script>\` immediately before the last \`</body>\` (or appending if absent) for the live gallery route only without ever modifying the canonical download file on disk, and returning \`new Response(live, { headers: { "Content-Type": "text/html; charset=utf-8" } })\`.
- **Progressive No-JS Support:** \`<head>\` runs \`<script>document.documentElement.classList.add('has-js');</script>\` before paint. Interactive buttons (\`menu-toggle\`, \`booking-submit\`, \`[data-retreat]\`, \`[data-feature]\`, \`[data-story]\`, inquiry submit) ship with \`disabled\` in HTML and are enabled by the inline script; \`<noscript>\` renders \`.no-script-nav\` (\`"Explore retreats"\`) in the header and an explanatory \`<p class="form-status">\` inside \`#inquiry-form\`.
- **Responsive Breakpoints:**
  - \`<=1000px\`: header switches to \`1fr auto auto\`, hides \`.header-nav\`, shows \`.has-js .menu-toggle\` / \`.no-script-nav\`; \`.feature-grid\` tightens to \`minmax(0,1fr) minmax(0,.65fr)\`.
  - \`<=700px\`: \`<picture>\` swaps to the portrait-cropped hero \`<source media="(max-width: 700px)">\`, \`.hero\` sets \`min-height: 800px\` with \`object-position: right center\`, hides \`.header-reserve\`, \`.collection-mark\`, and \`.scroll-cue\`, turns \`.booking-strip\` into a 2-column grid with full-span \`.booking-submit\`, and collapses all multi-column grids (\`.intro-grid\`, \`.retreat-grid\`, \`.feature-grid\`, \`.experience-grid\`, \`.journal-grid\`, \`.inquiry-grid\`, \`.footer-grid\`, \`.dialog-grid\`) to \`1fr\`.
  - \`<=360px\`: \`--gutter: 18px\` and \`#inquiry-form\` collapses to a single column.

## Sections

1. **Hero & Quick Booking Strip (\`section.hero#top\`)** — Full-viewport (\`100svh\`, \`min-height: 720px\`, \`max-height: 1200px\`) cliffside villa \`<picture>\` with directional \`.hero-shade\`, sticky-free \`.site-header\` (\`STILLWATER\` wordmark, 4 nav links \`#retreats\`, \`#experiences\`, \`#philosophy\`, \`#journal\`, \`"Reserve your stay"\` button, mobile drawer \`#mobile-menu\`), kicker \`"Private coastal sanctuaries"\`, 3-line masked display \`<h1>\` (\`"Another / pace of / living."\`), serif lead copy, \`"Explore our retreats ↗"\` + \`"The Stillwater philosophy"\` actions, vertical \`.collection-mark\` (\`"01 / Coastal collection"\`), bottom \`.booking-strip\` (\`#quick-booking\` with \`#quick-destination\`, \`#quick-arrival\`, \`#quick-departure\`, \`#quick-guests\`, \`"Find your stay"\` pill button, \`#booking-message\`), and pill \`.scroll-cue\` (\`↓\`).
2. **Philosophy (\`section.section.intro#philosophy\`)** — Warm oyster (\`#EEE9E0\`) two-column asymmetric grid pairing \`"The Stillwater philosophy"\` / \`"Space to feel everything by doing less."\` on the left with body copy, \`"Discover the Stillwater way ↗"\` link, sunlit lounge photograph (\`1122×1402\`, \`loading="lazy"\`), and uppercase caption (\`"Room to breathe"\` / \`"At the water’s edge"\`).
3. **Our Sanctuaries (\`section.section.retreats#retreats\`)** — Paper (\`#F4F0E8\`) band with heading \`"A place to be elsewhere."\` and a 3-column \`.retreat-grid\` of fictional coastal houses (\`Casa Mare\` \`"Cliffside sanctuary · 2 to 4 guests"\`, \`Casa Oliva\` \`"Olive grove house · 2 to 6 guests"\`, \`Casa Sera\` \`"Secluded hideaway · 2 to 4 guests"\`), each with a \`4/5\` zoom-on-hover \`.image-frame\` and \`"Explore retreat ↗"\` button (\`data-retreat="mare|oliva|sera"\`).
4. **Selectable Villa Gallery (\`section.section.feature#the-house\`)** — Deep slate forest (\`#253733\`) band (\`"A closer look"\` / \`"A house in conversation with the coast."\`) featuring \`#feature-image\` on the left and \`.feature-side\` on the right with three ruled tab buttons (\`data-feature="privacy|architecture|nature"\`, numbered \`01\`–\`03\`, \`aria-pressed\`) updating \`#feature-image\`, \`#feature-title\`, and \`#feature-copy\` inside an \`aria-live="polite"\` region.
5. **The Art of Slowing Down (\`section.section.experiences#experiences\`)** — Warm stone (\`#DED7CA\`) split grid pairing a ruled 4-row \`.experience-list\` (\`01 Walk the coastline\`, \`02 Dine in, linger longer\`, \`03 Take to the water\`, \`04 Return to yourself\`) with a \`4/5\` coastal linen bedroom photograph.
6. **Coastal Journal (\`section.section.journal#journal\`)** — Paper (\`#F4F0E8\`) split layout with \`#journal-image\`, \`"Notes from the coast"\` eyebrow, \`#journal-title\`, \`#journal-copy\`, \`"Begin your own story ↗"\` anchor to \`#inquiry\`, and numbered story selector controls (\`data-story="0|1|2"\` labeled \`01\`, \`02\`, \`03\`) swapping the photograph and story text.
7. **Editorial Statement (\`section.statement\`)** — Centered oyster (\`#EEE9E0\`) typographic interlude (\`"Leave room for the unplanned. / That’s where the days become yours."\`, \`<small>"A slower way of being"</small>\`).
8. **Local Inquiry Preview (\`section.section.inquiry#inquiry\`)** — Paper (\`#F4F0E8\`) split layout (\`"Your time away"\` / \`"Let the quiet begin."\`) explicitly noting no availability check or network send occurs, paired with \`#inquiry-form\` (\`#destination\`, \`#arrival\`, \`#departure\`, \`#guests\`, \`#name\`, \`#email\`, \`#message\`, \`"Preview your inquiry ↗"\`, \`aria-live="polite"\` \`#form-status\`, and hidden \`#inquiry-preview\` card).
9. **Closing Coastline & Quiet Footer (\`section.final-cta\` & \`footer.footer\` & \`dialog#retreat-dialog\`)** — Full-bleed sunset coastline CTA (\`"Return to what matters."\`, \`"Explore the sanctuaries ↗"\`), deep-forest (\`#182521\`) footer (\`STILLWATER\`, \`"Somewhere between the sea and stillness."\`, 6 links, fictional-concept colophon), optional \`[data-olp-credit]\` attribution line, and native modal \`<dialog id="retreat-dialog">\` displaying the selected sanctuary image, metadata, and \`"Plan an inquiry ↗"\` button (\`#dialog-inquire\`).

## Interactive Mechanics & Logic

- **Mobile Menu (\`#mobile-menu\`):** \`.menu-toggle\` toggles \`hidden\`, \`aria-expanded\`, and \`aria-label\` (\`"Open menu"\` / \`"Close menu"\`). Clicking any link closes the drawer; pressing \`Escape\` closes it and returns focus to \`.menu-toggle\`.
- **Quick Booking Transfer (\`#quick-booking\`):** Validates that if either \`#quick-arrival\` or \`#quick-departure\` is filled, both must be set with \`departure > arrival\` (otherwise writes \`"Choose an arrival and a later departure."\` to \`#booking-message\`). On valid submit, copies values into \`#destination\` (defaulting to \`"Help me choose"\`), \`#arrival\`, \`#departure\`, and \`#guests\`, scrolls to \`#inquiry\`, and focuses \`#destination\` (\`preventScroll: true\`).
- **Sanctuary Dialog (\`#retreat-dialog\`):** Clicking \`[data-retreat]\` stores \`lastTrigger\`, populates \`#dialog-title\`, \`#dialog-type\`, \`#dialog-guests\`, \`#dialog-description\`, and \`#dialog-image\` from the \`retreats\` map, and calls \`dialog.showModal()\`. Native \`Escape\` or \`.dialog-close\` closes the modal and \`close\` restores focus to \`lastTrigger\`; \`#dialog-inquire\` clears \`lastTrigger\`, closes the dialog, sets \`#destination\` to \`selectedRetreat\`, scrolls to \`#inquiry\`, and focuses \`#destination\`.
- **Feature & Journal Switchers:** \`[data-feature]\` (\`privacy\`, \`architecture\`, \`nature\` — e.g. \`"Made to belong."\`) and \`[data-story]\` (\`0\`, \`1\`, \`2\` — e.g. \`"The beauty of an unhurried morning."\`) toggle \`aria-pressed\` and swap image \`src\`/\`alt\` from existing embedded DOM images (\`#image-terrace\`, \`#image-lounge\`, \`#image-bedroom\`, and cached initial coast image) without network fetches.
- **Local Inquiry Validation (\`#inquiry-form\`):** Clears \`#inquiry-preview\` (\`hidden = true\`) and \`aria-invalid\` attributes on submit, checks \`[required]\` fields (\`checkValidity()\`, displaying \`"Enter a valid email address."\` or \`"Complete the required fields to preview your inquiry."\`), checks non-empty trimmed \`#name\` (\`"Enter your name to preview your inquiry."\`), checks \`#departure > #arrival\` (\`"Departure must be after arrival."\`), then formats dates with \`Intl.DateTimeFormat('en', { day:'numeric', month:'long', year:'numeric' })\`, reveals \`#inquiry-preview\` (which states \`"Nothing has been sent. This demonstration is not connected to a booking service."\`), and sets \`#form-status\` to \`"Preview ready. No inquiry has been sent."\`.

## Motion & Fallbacks

- **CSS Choreography (\`@media (prefers-reduced-motion:no-preference)\`):** Hero background executes \`hero-settle\` (\`scale(1.045)\` to \`1\` over \`2.4s var(--ease)\`); hero \`<h1>\` \`.line-mask span\` lines execute \`line-arrive\` (\`translateY(105%)\` to \`0\` over \`1.1s var(--ease)\` with \`0ms\`, \`100ms\`, \`200ms\` stagger); \`.section.is-in\` triggers \`photo-settle\` (\`scale(1.015)\` + \`opacity:.85\` to \`1\` over \`1.25s var(--ease)\`) via \`IntersectionObserver\` (\`threshold: .18\`, unobserving after trigger).
- **Reduced Motion & No-JS Fallbacks:** \`@media (prefers-reduced-motion:reduce)\` disables smooth scrolling and forces \`animation-duration: .01ms\`, \`transition-duration: .01ms\`, and \`animation-iteration-count: 1\`, while JS skips \`IntersectionObserver\` and uses \`behavior: 'auto'\` for programmatic \`scrollIntoView\`.

## Assets, Structure & Verification

- **Files:** \`public/downloads/stillwater.html\` (canonical self-contained standalone HTML embedding 2 WOFF2 fonts and 6 WebP photographs as base64 data URIs), \`src/app/(stillwater)/stillwater/route.ts\`, \`src/app/(stillwater)/stillwater/DESIGN.md\`, \`src/app/(stillwater)/stillwater/PROMPT.md\`, and \`public/templates/stillwater/preview-1600.webp\`.
- **E2E Verification (\`tests/e2e/stillwater.spec.ts\`):** Verifies gallery search, prompt copy, and byte-identical \`stillwater.html\` download; \`/stillwater\` response matching \`withTemplateBar(...)\`; \`#retreat-dialog\` open, \`Escape\` close, and \`#dialog-inquire\` transfer to \`#destination\` with focus; \`#inquiry-form\` date-order and blank-name errors plus local preview with zero non-GET requests; \`390×844\` mobile drawer, feature/journal switchers, no horizontal overflow, and suppressed \`.hero-image\` animation duration under \`reducedMotion: "reduce"\`; and \`.no-script-nav\` + \`<noscript>\` inquiry notice with JavaScript disabled.
`;

export const ZENO_PROMPT = `# Prompt: rebuild "ZENO." (an independent creative practice landing page & studio archive)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** creative studio showcase at \`/zeno\` inside \`src/app/(zeno)/\`, using **GSAP (\`gsap\` + \`gsap/ScrollTrigger\`)**. Install \`npm i next react react-dom gsap\`. Keep the entire unit self-contained inside \`src/app/(zeno)/\` with cutout photography and orbital graphics in \`public/templates/zeno/\` and zero network form submissions.

**Central visual concept:** A dark editorial manifesto for **ZENO.** (\`INDEPENDENT CREATIVE PRACTICE / 2026\`) rendered on deep charcoal-obsidian (\`#111117\`) with archival print grain (\`body::before\`), warm ivory ink (\`#F2F0EB\`), Electric Violet (\`#A58AFF\`) italic accents and signal lines, and Signal Cobalt (\`#5367F9\`) looping SVG ribbons. A continuous unbroken \`#A58AFF\` SVG signal path threads vertically through all four full-width stages (\`#home\` -> \`#expertise\` -> \`#work\` -> \`#contact\`), paired with 4 interactive modal dialogs (\`StudioDialog\`, \`ApproachDialog\`, \`ProjectDetailDialog\`, \`ContactDialog\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"ZENO. — Independent Creative Practice"\`, description \`"ZENO is an independent creative practice building identities, campaigns, and digital experiences for brands ready to challenge convention."\`, viewport \`themeColor: "#111117"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, \`body\` \`bg-[#111117] text-[#F2F0EB] antialiased selection:bg-[#A58AFF]/30 selection:text-[#F2F0EB] overflow-x-hidden\`.
- **Palette (\`zeno.css\` & \`projects.ts\`):**
  - \`--bg: #111117\` (primary charcoal-obsidian canvas)
  - \`--bg-soft: #17171E\` (soft dark surface) and \`#14141C\` (modal dialog surface)
  - \`--ivory: #F2F0EB\` (primary editorial ink & primary pill button fill)
  - \`--violet: #A58AFF\` (eyebrows, italic accents, focus outline, continuous signal spine)
  - \`--cobalt: #5367F9\` (center intersection node, CTA ring mid-stop \`#485EF8\`/\`#5367F9\`/\`#6577FF\`, ribbon \`#4A60F8\`/\`#5B6EFB\`/\`#9D86FF\`)
  - \`--lilac: #D8CFF2\` (artifact tags & discipline metadata) and \`--muted: #96939F\` (secondary copy)
  - Case study swatches: Auren House (\`#E6DEC8\` Travertine, \`#6E5A4F\` Warm Umber, \`#F3EFE6\` Parchment, \`#181715\` Obsidian Ink); Morrow Field (\`#3B52F6\` Signal Cobalt, \`#F2F0EB\` Stark Ivory, \`#121216\` Carbon Black, \`#B8B6C2\` Silver Halide).
- **Typography (\`layout.tsx\` & \`zeno.css\`):** Load \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`), \`Bodoni_Moda\` (\`--font-bodoni-moda\`), \`DM_Sans\` (\`--font-dm-sans\`), and \`Playfair_Display\` (\`--font-playfair-display\`) via \`next/font/google\` (\`subsets: ["latin"]\`). Map \`--font-display\` to \`'Cormorant Garamond', 'Bodoni Moda', Georgia, serif\` (\`.font-editorial\`, \`.zeno-display-hero\` \`clamp(3.3rem, 7.1vw, 8.2rem)\`, \`.zeno-display-section\` \`clamp(3.1rem, 6.6vw, 7.6rem)\`, \`.zeno-display-work\` \`clamp(2.85rem, 6.0vw, 6.9rem)\`, \`.zeno-accent-italic\` in \`#A58AFF\`) and \`--font-sans\` to \`'DM Sans'\` (\`.font-grotesk\`).
- **Layout Tokens (\`zeno.css\`):** \`--section-pad-x: clamp(22px, 3vw, 58px)\`, \`--header-h: clamp(68px, 7vw, 104px)\`, \`--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)\`, \`.perspective-stage\` (\`perspective: 1200px\`), \`.cutout-shadow-hero\`, \`.cutout-shadow-card\`, \`.cutout-shadow-card-active\`, \`.cutout-shadow-world\`, and \`.writing-vertical\`.

## Layout & Architecture

- **Root Shell (\`ZenoApp.tsx\`):** Coordinates \`studioOpen\`, \`approachOpen\`, \`contactOpen\`, and \`selectedProject\` modal states across \`<SiteHeader />\`, \`<main id="main-content" className="relative w-full max-w-[1920px] mx-auto overflow-x-hidden">\` (\`<HeroSection />\`, \`<ExpertiseSection />\`, \`<WorkSection />\`, \`<ContactSection />\`), and the four dialogs (\`StudioDialog\`, \`ApproachDialog\`, \`ProjectDetailDialog\`, \`ContactDialog\`).
- **Continuous Signal Spine:** A \`1920\`-unit SVG coordinate frame links \`HeroSection\` (exiting bottom at \`x=978\`), \`ExpertiseSection\` (\`x=978\` curving to \`x=1322\` through the diagram and returning to \`x=978\`), \`WorkSection\` (\`x=978\` curving to \`x=1322\` at bottom), and \`ContactSection\` (entering at \`x=1322\` and arcing around the CTA ring).

## Sections

1. **Sticky Editorial Header & Mobile Drawer (\`SiteHeader.tsx\`, \`Wordmark.tsx\`, \`ParadoxMark.tsx\`, \`MobileMenu.tsx\`)** — Sticky header transitioning past \`36px\` scroll (\`bg-[#111117]/92 backdrop-blur-md\`) with an extending \`1px\` bottom keyline. Displays \`Wordmark\` (\`ZENO.\` + \`ParadoxMark\` interrupted circle & diagonal slash SVG), bullet-separated \`navItems\` (\`Work\`, \`Expertise\`, \`Studio\` opening \`StudioDialog\`, \`Contact\`), a \`"START A PROJECT ↗"\` pill button opening \`ContactDialog\`, and a mobile \`"MENU +"\` button opening \`MobileMenu\`.
2. **Editorial Collage Hero (\`HeroSection.tsx\`)** — Section \`#home\` (\`lg:aspect-[1920/980]\`) with eyebrow \`"INDEPENDENT CREATIVE PRACTICE / 2026"\`, clipped 3-line display heading \`"WE MAKE / THE EXPECTED / IRRELEVANT."\` (\`EXPECTED\` in \`.zeno-accent-italic\`), lead copy, \`"EXPLORE OUR WORK"\` (\`#work\`) + \`"GET TO KNOW US"\` (\`StudioDialog\`) CTAs, and right-column cutout collage (\`/templates/zeno/hero-collage.webp\`) driven by scroll parallax (\`yPercent: -5\`) and fine-pointer 3D tilt (\`gsap.quickTo\` for \`x\`, \`y\`, \`rotation\`, \`rotationX\`, \`rotationY\`).
3. **Interactive Expertise Anatomy (\`ExpertiseSection.tsx\`)** — Section \`#expertise\` (\`lg:aspect-[1920/1143]\`, \`01 / WHAT WE DO\`, \`"GOOD IDEAS AREN'T ACCIDENTS."\`) pairs a left editorial column—featuring \`"OUR APPROACH"\` button (\`ApproachDialog\`) and a live inspected-discipline readout—with a 7-column \`"THE ANATOMY OF AN IDEA"\` coordinate box. Inside, a scroll-scrubbed cobalt ribbon and lilac S-bridge connect 4 interactive nodes (\`01 — STRATEGY\`, \`02 — IDENTITY\`, \`03 — CAMPAIGNS\`, \`04 — DIGITAL\` with transparent cutout WebPs \`strategy-print.webp\`, \`identity-print.webp\`, \`campaign-print.webp\`, \`digital-print.webp\`) framed by vertical \`"SERVICES"\`, \`"S 26° 18'"\`, and \`"STUDIO ARCHIVE"\` labels.
4. **Selected Work Archive (\`WorkSection.tsx\`)** — Section \`#work\` (\`02 / SELECTED WORK\`, \`"WORK THAT CHANGES PERSPECTIVE."\`) overlays a scroll-scrubbed cobalt/violet gradient ribbon (\`#workCobaltGrad\`) behind an asymmetric 12-column showcase of two fictional archive worlds (\`01 — AUREN HOUSE\` with \`/templates/zeno/auren-world.webp\` on 7 cols, and \`02 — MORROW FIELD\` with \`/templates/zeno/morrow-world.webp\` on 5 cols). Clicking either collage, title, or \`"EXPLORE PROJECT ↗"\` opens \`ProjectDetailDialog\`.
5. **Next Chapter CTA & Studio Footer (\`ContactSection.tsx\`)** — Section \`#contact\` (\`03 / THE NEXT CHAPTER\`, \`"LET'S MAKE SOMETHING MATTER."\`) centers \`/templates/zeno/cta-ring.webp\` inside an archive coordinate frame (\`STUDIO ARCHIVE / 2026\`, \`111 11:30\`, \`250 X0135\`, \`258 X0238\`), pairs a magnetic-hover \`"START A CONVERSATION ↗"\` pill (\`ContactDialog\`) with \`"EXPLORE OUR WORK"\` (\`#work\`), and finishes with a 3-zone footer (large \`Wordmark\`, nav links, \`hello@zeno.studio\` click-to-copy email, and sample \`INSTAGRAM\` / \`BEHANCE\` / \`LINKEDIN\` notice toggles).
6. **Interactive Modal Suite (\`StudioDialog.tsx\`, \`ApproachDialog.tsx\`, \`ProjectDetailDialog.tsx\`, \`ContactDialog.tsx\`)** — Accessible \`role="dialog" aria-modal="true"\` overlays locking body scroll, focusing the close button, and closing on \`Escape\` or backdrop click. \`StudioDialog\` presents the 2026 manifesto, 3 studio principles, and 4 disciplines; \`ApproachDialog\` maps the 4-stage \`DISCOVER -> DEFINE -> DESIGN -> DELIVER\` workflow; \`ProjectDetailDialog\` shows \`THE BRIEF\`, \`CREATIVE DIRECTION\`, numbered \`DELIVERABLES\`, palette swatches, and sibling-project switcher; \`ContactDialog\` validates inputs locally (\`validateContactForm\`) and generates a copyable brief (\`formatProjectBrief\`) plus \`mailto:\` URI (\`buildMailtoHref\`).

## Interactive Mechanics & Logic

- **Pure Validation & Brief Builder (\`utils/contactValidation.ts\`):** Exports \`PROJECT_TYPES\` and validates \`name\` (\`>= 2\` chars), \`email\` (\`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/\`), \`projectType\`, and \`message\` (\`>= 12\` chars) with field-keyed \`ContactValidationErrors\` (\`aria-invalid\` + \`aria-describedby\`), formatting structured briefs via \`formatProjectBrief\` and \`buildMailtoHref\` with zero backend transmission.
- **Data Modules (\`data/siteConfig.ts\`, \`data/services.ts\`, \`data/projects.ts\`):** Typed registries for navigation, manifesto principles, 4-step approach methodology, 4 discipline nodes, and 2 case studies.

## Motion & Fallbacks

- **GSAP Choreography (\`HeroSection.tsx\`, \`ExpertiseSection.tsx\`, \`WorkSection.tsx\`, \`ContactSection.tsx\`):** Scoped inside \`gsap.context(..., sectionRef)\` with \`ScrollTrigger\` line-mask reveals, 4-vector node entrances, SVG \`strokeDashoffset\` ribbon scrubbing, and fine-pointer \`gsap.quickTo\` parallax/magnetic CTA hover.
- **Reduced Motion (\`hooks/useReducedMotion.ts\` & \`zeno.css\`):** Subscribes to \`(prefers-reduced-motion: reduce)\` to skip all GSAP timelines, \`ScrollTrigger\` scrubs, and pointer listeners while setting \`html { scroll-behavior: auto; }\`, keeping all sections and SVG paths immediately visible.

## Assets, Structure & Verification

- **Files (\`src/app/(zeno)/\`):** \`layout.tsx\`, \`zeno/{page.tsx,ZenoApp.tsx,zeno.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`zeno/components/{ApproachDialog,ContactDialog,ContactSection,ExpertiseSection,HeroSection,MobileMenu,ParadoxMark,ProjectDetailDialog,SiteHeader,StudioDialog,Wordmark}.tsx\`, \`zeno/data/{projects,services,siteConfig}.ts\`, \`zeno/hooks/useReducedMotion.ts\`, \`zeno/utils/{contactValidation.ts,contactValidation.test.ts}\`, and assets under \`public/templates/zeno/\` (\`hero-collage.webp\`, \`strategy-print.webp\`, \`identity-print.webp\`, \`campaign-print.webp\`, \`digital-print.webp\`, \`auren-world.webp\`, \`morrow-world.webp\`, \`cta-ring.webp\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`src/app/(zeno)/zeno/utils/contactValidation.test.ts\` tests empty/invalid/valid \`validateContactForm\`, \`formatProjectBrief\`, \`buildMailtoHref\`, \`servicesData\` (4 disciplines), and \`projectsData\` (2 case studies); \`tests/e2e/zeno.spec.ts\` checks \`/zeno\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const PENUMBRA_PROMPT = `# Prompt: rebuild "PENUMBRA" (an independent architectural lighting design practice showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** architectural lighting studio landing page at \`/penumbra\` inside \`src/app/(penumbra)/\`, using **GSAP (\`gsap\` + \`gsap/ScrollTrigger\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom gsap lucide-react\`. Keep the entire unit self-contained inside \`src/app/(penumbra)/\` with twilight/illuminated architectural imagery in \`public/templates/penumbra/\` and zero network submissions.

**Central visual concept:** A nocturnal architectural monograph ("Architecture, after dark") on midnight graphite (\`#111318\`) and slate (\`#1C2027\`) stages, accented with warm architectural amber (\`#D7A779\`), specular highlight (\`#E9BB86\`), and blue-hour steel (\`#7E91A8\`). Two identically registered architectural plates—\`architecture-base.webp\` (blue hour) and \`architecture-illuminated.webp\` (warm illuminated interior)—enable a smooth radial CSS spotlight reveal in the hero, focal-cropped luminaire comparisons across three case studies, a three-phase material study, and a real-time photometric Light Lab (\`Intensity\`, \`Temperature\`, \`Direction\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"PENUMBRA — Architectural Lighting Practice"\`, description \`"Architecture, after dark. An independent architectural lighting design practice shaping how spaces are seen, felt, and remembered through light."\`, viewport \`themeColor: "#111318"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, \`body\` \`bg-[#111318] text-[#F2EBE2] antialiased selection:bg-[#D7A779]/30 selection:text-[#F2EBE2]\`.
- **Palette (\`penumbra.css\`):**
  - \`--ink: #111318\` (midnight graphite stage & primary background)
  - \`--slate: #1C2027\` (secondary surface for cards, Light Lab console, and inquiry drawer)
  - \`--slate-raised: #232832\` (raised surface step)
  - \`--ivory: #F2EBE2\` (primary warm-ivory editorial ink & primary hero CTA fill)
  - \`--amber: #D7A779\` (section indices, accents, active buttons, diagram strokes)
  - \`--amber-bright: #E9BB86\` (italic hero accent, Kelvin readouts, slider thumbs, focus outlines)
  - \`--steel: #7E91A8\` (blue-hour twilight accent & cool 4200K tint)
  - \`--stone: #A6A29F\` (secondary neutral body & metadata ink)
- **Typography (\`layout.tsx\` & \`penumbra.css\`):** Load \`Instrument_Serif\` (\`weight: "400"\`, \`style: ["normal", "italic"]\`, \`--font-instrument-serif\`), \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`), \`Manrope\` (\`--font-manrope\`), and \`JetBrains_Mono\` (\`--font-jetbrains-mono\`) via \`next/font/google\`. Map \`--font-serif\` (\`.font-display\`), \`--font-sans\` (\`.font-sans-editorial\`), and \`--font-mono\` (\`.font-mono-tech\` with \`tabular-nums\`).
- **Spotlight Mask Tokens (\`penumbra.css\`):** \`.hero-image-stage\` locks \`.shared-stage-image\` to \`object-cover object-[54%_center]\` (\`58%\` on \`<768px\`), \`.illuminated-layer\` applies a radial CSS \`mask-image\` (\`--spot-x: 52%\`, \`--spot-y: 56%\`, \`--spot-r: 260px\`) with \`#000\` core (\`0%\`–\`38%\`) feathering to \`transparent 100%\` (removed by \`.is-full-reveal\`), and \`.ambient-scatter-layer\` adds synchronized warm scattering.

## Layout & Architecture

- **Root Shell (\`PenumbraApp.tsx\`):** Coordinates \`reducedMotion\` (\`useReducedMotion\`), \`spotlightMode: SpotlightMode\` (\`'intro' | 'pointer' | 'scroll' | 'complete' | 'toggle'\`), \`illuminationVisible: boolean\`, \`isMobileNavOpen: boolean\`, \`activeProject: ConceptProject | null\`, \`lightLab: LightLabState\` (\`DEFAULT_LIGHT_LAB_STATE\`: \`intensity: 78\`, \`temperature: 'warm'\`, \`direction: -18\`), and \`contactTopic?: string\`. Renders \`<Header />\`, \`<MobileNav />\`, \`<main>\` (\`<Hero />\`, \`<SelectedProjects />\`, \`<Practice />\`, \`<LightLab />\`, \`<Process />\`), and \`<ContactFooter />\` inside \`max-w-[1440px]\` containers.

## Sections

1. **Fixed Header & Mobile Drawer (\`Header.tsx\`, \`MobileNav.tsx\`)** — Fixed \`72px\` header transitioning past \`32px\` scroll (\`bg-[#111318]/92 backdrop-blur-md\`). Displays \`"PENUMBRA"\` wordmark (\`#home\`), 5 desktop links (\`Projects\` -> \`#projects\`, \`Practice\` -> \`#practice\`, \`Approach\` -> \`#process\`, \`Light Lab\` -> \`#light-lab\`, \`Journal\` -> \`#journal\`), \`"Start a project"\` CTA (\`#contact\`), and a mobile toggle opening \`#mobile-navigation-drawer\`.
2. **Spotlight Reveal Hero (\`Hero.tsx\`, \`SpotlightReveal.tsx\`, \`useSpotlight.ts\`)** — Full-viewport (\`h-[100dvh] min-h-[640px]\`) interactive stage \`#home\`. Layers \`HERO_BASE\` (\`/templates/penumbra/architecture-base.webp\`) underneath \`HERO_REVEAL\` (\`/templates/penumbra/architecture-illuminated.webp\`) masked by \`useSpotlight\`. Top studio line \`"Independent lighting practice · Est. 2026"\`, \`"Architecture, after dark"\` (\`after dark\` in italic \`#E9BB86\`), \`"Explore work"\` / \`"Our approach"\` CTAs, and bottom bar with \`"Move to reveal lighting"\`, mobile \`"Touch sweep"\` toggle, and \`"Reveal lighting"\` / \`"Restore blue hour"\` button (\`onToggleIllumination\`). Desktop (\`>= 1024px\`) pins the hero for \`+=55%\` scroll (\`ScrollTrigger\`) while expanding the spotlight radius to full reveal and drifting editorial copy upward (\`-36px\`).
3. **Selected Projects & Architectural Diagrams (\`SelectedProjects.tsx\`, \`projectData.ts\`)** — Section \`#projects\` (\`01 / Projects\`, \`"Light changes everything"\`) presents 3 alternating 12-column studies (\`CONCEPT_PROJECTS\`: \`01 Solace Pavilion\` Cultural Pavilion \`2650K Linear Cove\` \`14:1 Graze Ratio\`, \`02 Nocturne House\` Private Residence \`2400K Warm Dimming\` \`8:1 Threshold Balance\`, \`03 Meridian Walk\` Public Waterfront \`2200K Shielded Amber\` \`5:1 Horizon Comfort\`). Each features focal-cropped base/lit plates with an independent illumination toggle, custom \`ArchitecturalDiagram\` SVG (\`cantilever-graze\`, \`interior-reflection\`, \`pathway-bollard\`), and an \`"Inspect study"\` button opening an accessible \`role="dialog"\` modal (\`Escape\` closes & restores focus) with side-by-side Blue hour / lit comparisons, deliverables, and \`"Discuss this typology"\` pre-filling the inquiry form.
4. **Practice Principles & Studio Journal (\`Practice.tsx\`)** — Section \`#practice\` (\`02 / Practice\`, \`"Light is never just light"\`) pairs 3 interactive principles (\`PRACTICE_PRINCIPLES\`: \`01 / Observe\`, \`02 / Sculpt\`, \`03 / Reveal\`) in the left 7 columns with a live 5-column \`"Material study · Concrete formwork"\` viewport that crossfades focal crops and reveal opacity across \`Phase I · Blue Hour\` (\`4200K\`), \`Phase II · Graze & Relief\` (\`2650K\`), and \`Phase III · Warm Core\` (\`2400K\`). Below sits \`#journal\` (\`Studio journal · Note 01\`, \`"In Praise of the Unlit Surface"\`).
5. **Interactive Light Lab (\`LightLab.tsx\`)** — Section \`#light-lab\` (\`03 / Light lab\`, \`"See what light can do"\`) pairs an 8-column \`aspect-video\` photometric preview (\`data-testid="light-lab-stage"\`) with a 4-column control console. Users adjust **Intensity** (\`0%\`–\`100%\` range \`.penumbra-slider\`), **Temperature** (\`Cool\` \`4200K\`, \`Neutral\` \`3200K\`, \`Warm\` \`2700K\`), and **Direction** (\`-60°\` to \`+60°\` slider + \`-42°\` / \`0°\` / \`+42°\` presets), updating the directional linear mask, CSS color filter, tint overlay, vertical beam vector marker, and live \`lx\` / \`fc\` readout, plus \`"Reset scene"\`.
6. **Four-Phase Commissioning Process (\`Process.tsx\`)** — Section \`#process\` (\`04 / Approach\`, \`"From first shadow to final glow"\`) renders a horizontal \`#D7A779\` scroll-scrubbed progress bar above a 4-column ordered list (\`PROCESS_STAGES\`: \`01 Listen\`, \`02 Explore\`, \`03 Compose\`, \`04 Commission\`), each clickable (\`Active\`/\`View\`) and displaying \`deliverable\` and \`luxTarget\`.
7. **Commission Footer & Inquiry Composer (\`ContactFooter.tsx\`)** — Footer \`#contact\` (\`05 / Commission\`, \`"Let's shape the night"\`) provides \`"Start a conversation"\` toggle (\`aria-controls="inquiry-composer-panel"\`), direct \`hello@penumbra.example\` link with \`"Copy address"\` clipboard state, and an accessible \`Project brief\` composer validated locally via \`validateContactInquiry\` that generates an explicit \`mailto:\` link via \`buildContactMailtoUri\` without external submissions.

## Interactive Mechanics & Logic

- **Pure Photometric & Validation Module (\`lib/motion.ts\`):** Implements \`stepSpotlightInertia\` (time-step-independent exponential smoothing \`1 - exp(-speed * dt)\`), \`computeRelativePointerPosition\`, \`computeMaxCornerRadius\` (\`ceil(hypot(dx, dy) * 2.4)\`), \`getResponsiveSpotlightRadius\` (\`155px\` \`<640\`, \`205px\` \`<1024\`, \`260px\` desktop), \`resolveSpotlightRadius\` (arbitrating \`toggle\`/\`complete\`, \`scroll\`, \`intro\`, and \`pointer\`), \`buildRadialMaskGradient\`, \`computeLightLabVisuals\` (\`revealOpacity\`, \`cctValue\`, \`filterCss\`, \`tintOverlayColor\`, \`directionalMaskCss\`, \`beamSweepXPercent\`, and \`footcandleEstimate\` at \`145 * intensity / 100\` lx and \`0.0929\` fc/lx), \`validateContactInquiry\` (\`name >= 2\`, email regex, \`message >= 12\`), and \`buildContactMailtoUri\`.
- **Spotlight Hook (\`hooks/useSpotlight.ts\`):** Drives a \`requestAnimationFrame\` loop writing \`--spot-x\`, \`--spot-y\`, and \`--spot-r\` (plus inline \`maskImage\`/\`-webkit-mask-image\`) directly on DOM refs for 60fps cursor tracking without React re-renders.

## Motion & Fallbacks

- **Reduced Motion (\`hooks/useReducedMotion.ts\` & \`penumbra.css\`):** When \`(prefers-reduced-motion: reduce)\` matches, \`Hero\` skips entrance timelines and \`ScrollTrigger\` pinning/scrubbing, \`Process\` illuminates all 4 stages with \`scaleX(1)\`, and \`penumbra.css\` disables transitions and smooth scrolling.
- **Responsive Touch Support:** Fine pointers sweep the spotlight smoothly on hover; touch devices gain an explicit \`"Touch sweep"\` toggle and \`"Reveal lighting"\` full-plate override.

## Assets, Structure & Verification

- **Files (\`src/app/(penumbra)/\`):** \`layout.tsx\`, \`penumbra/{page.tsx,PenumbraApp.tsx,penumbra.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`penumbra/components/{ContactFooter,Header,Hero,LightLab,MobileNav,Practice,Process,SectionHeading,SelectedProjects,SpotlightReveal}.tsx\`, \`penumbra/hooks/{useReducedMotion,useSpotlight}.ts\`, \`penumbra/lib/{motion,motion.test,projectData}.ts\`, and imagery under \`public/templates/penumbra/\` (\`architecture-base.webp\`, \`architecture-illuminated.webp\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`src/app/(penumbra)/penumbra/lib/motion.test.ts\` covers \`stepSpotlightInertia\`, \`computeRelativePointerPosition\`, \`computeMaxCornerRadius\`, \`resolveSpotlightRadius\`, \`computeLightLabVisuals\`, \`validateContactInquiry\`, and \`buildContactMailtoUri\`; \`tests/e2e/penumbra.spec.ts\` checks \`/penumbra\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const KHORA_PROMPT = "# Prompt: rebuild \"Khora\" (subterranean thermal baths & biospheric architecture carved from volcanic basalt)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/khora` for a fictional architectural sanctuary and geothermal bath complex called **KHORA**: subterranean thermal pools, mineral steam chambers, and biospheric retreats carved directly into volcanic basalt in the Reykjanes rift valley of Iceland. Slogan: *\"Sanctuary carved from the earth's heat.\"* / *\"The architecture of deep time.\"* Install `npm i next react react-dom lenis three @types/three`. Read the installed Next docs before using any API. Keep the whole copy unit inside `src/app/(khora)/`, importing only npm packages and files from that folder.\n\n**Reference (look, pacing, and motion vocabulary; build your own brand):** clearwater.london and learnwithzero.com: one held hero that pushes through a geometric geological aperture into subterranean basalt darkness, kinetic 3D typography that un-skews and de-blurs as fonts settle, an endless drifting horizontal ring of monolithic chamber cards with inertia compression, a pinned 280svh multi-step thermal descent with exploding isometric basalt geometry, an interactive 3D WebGL thermal mist canvas with 3D-to-2D projected raycast hot-spots, and a floating glass dock navigation bar. Every name, dimension, mineral profile, architectural blueprint, and copy line here is original.\n\n**The central idea: a vertical geological descent.** As the visitor scrolls, they descend through the volcanic strata: from the cold mossy surface (0m) through the porous basalt mist chambers (−14m), the mineral silica baths (−38m), down to the magma bedrock vaults (−84m). The page header and dock track real-time depth, water temperature, and mineral salinity.\n\nMood: monolithic, volcanic, serene, tactile, elemental, quiet luxury. Use geological and architectural vocabulary plainly: basalt, caldera, silica, geothermal baseline, bedrock, thermal strata, mist veil, aperture, monolith, fissure. Specific numbers only: 38.4°C baseline, −42m subterranean depth, pH 7.8 mineral spring, 450-year geothermal cycle, 14 suites, 840 hPa chamber pressure.\n\n---\n\n## Brand & Visual System\n\n- **Palette (eight colours; tints only via `color-mix()`, registered in `scripts/templates.config.ts`):** \n  - `moss` `#E8EAE3` (surface sky, pale lichen page background)\n  - `paper` `#F7F8F5` (cards, floating tags, glass highlights)\n  - `basalt` `#0F1012` (subterranean darkness, carved rock, primary ink)\n  - `obsidian` `#17181C` (monolith cards, deep pool containers)\n  - `ash` `#63666E` (technical readouts, secondary annotations)\n  - `magma` `#E25822` (geothermal heat indicator, active temperature accents, cursor fire)\n  - `silica` `#7FA4A6` (mineral water wash, cold plunge highlight, pool waterline)\n  - `steam` `#D2D9D9` (atmospheric mist, raycast button text, borders).\n- **Typography (`next/font/google`, distinct CSS variables):** \n  - Editorial Serif (`--font-kh-serif`, Cormorant Garamond or Ryhmes Display equivalent, weight 300/400) for contemplative headlines, Latin mineral names, and philosophical statements;\n  - Monolithic Sans (`--font-kh-sans`, Neue Montreal or Inter, weight 400/500, letter-spacing −0.035em) for titles, chamber names, and navigation;\n  - Technical Mono (`--font-kh-mono`, JetBrains Mono or Google Sans Code, 11–12px uppercase) for depth odometers, Celsius readouts, chamber coordinates, and architectural elevations.\n- **Logo:** A monolithic basalt prism cleaved by a diagonal geothermal fissure, SVG in a 48 viewBox (`M12 4L36 4L42 22L24 44L6 22Z` with an intersecting fissure path `M24 4L22 24L26 44`), accompanied by the tracked uppercase wordmark \"KHORA\" (weight 450, tracking 0.24em). Ship `brand/Logo.tsx`, `icon.svg`, and `opengraph-image.tsx`.\n- **Signature Details:** \n  - Dynamic Subterranean Depth Odometer (measures scroll progress mapped to `0m` down to `−84m`);\n  - Geothermal Status readout (`Reykjanes Rift · 63°52′N 22°26′W · 38.4°C`);\n  - Volcanic steam particulate canvas with cursor-reactive raymarching;\n  - Pinned isometric basalt blocks that deconstruct and scatter on scroll exit;\n  - Magnetic pill buttons with tactile label drag;\n  - Custom fluid cursor with scroll orientation arrow.\n\n---\n\n## Page Architecture & Sections\n\n### 1. Top Bar (Fixed)\n- Brand mark & lockup on left; live geothermal readout right: `DEPTH: -00M` · `38.4°C` · `CALDERA QUIET`.\n- Seamless color inversion: flips from `basalt` ink to `paper` when the subterranean stratum opens.\n- Right CTA: Magnetic button \"Request Bathing Sanctuary\" with arrow icon.\n\n### 2. Hero (`#surface`, held for 320svh, sticky surface floor)\n- Background: Pale moss-tinted atmosphere with faint volcanic dust noise (`canvas.gl`).\n- Eyebrow: `[ REYKJANES VOLCANIC RIFT · ICELAND ]` in mono tracking 0.2em.\n- Headline: 4 asymmetric rows staggered horizontally:\n  - Line 1: `Carved from`\n  - Line 2: `the earth's heat`\n  - Line 3: `into stone`\n  - Line 4: `and silence`\n- Headline reveal: Words enter with 3D perspective kinetic tilt:\n  `transformOrigin: \"50% 50%\", yPercent: 100 -> 0, skewY: -5deg -> 0deg, rotateY: 10deg -> 0deg, scale: 1.15 -> 1.0, filter: blur(8px) -> blur(0px), opacity: 0 -> 1` over 1.89s with `Expo.easeInOut`.\n- Subtitle: Lines split and revealed from bottom masks (`translateY(115%) -> 0%`).\n- Center Fissure Aperture: A geometric basalt crevasse in the center of the hero stage. As the user scrubs through 100svh to 240svh, the dark subterranean house clips outward via `clip-path: polygon(...)` from a narrow 2rem slit to cover 100% of the viewport, plunging the page from surface pale to basalt black.\n\n### 3. The Thermal Chambers (`#chambers`, basalt black, 100svh)\n- Header: *\"Five thermal sanctuaries carved along the geothermal fissure.\"*\n- Filter chips: `All Chambers`, `Porous Basalt`, `Silica Lagoon`, `Magma Vault`, `Cold Rift`. Active pill glides underneath with a smooth elastic spring.\n- **Endless Monolithic Drifting Ring:**\n  - 8 tall architectural monolith cards drifting continuously right to left (−32 px/s).\n  - Mathematical loop: `loopX(i, n, slot, offset) = wrap(i * slot + offset + slot, n * slot) - slot`.\n  - Perspective arc: each card lifts and turns toward the user: `y = 32 * d^2`, `rotateY = 6deg * d`, `scale = 1 - 0.04 * d^2`.\n  - Native scroll pulling: page scroll scrubs the ring forward (+0.35px per scroll px).\n  - Physics: 1:1 mouse drag with inertia fling and momentum card squashing (`scaleY: 0.95`, image counter-scale `scale: 1.05`).\n  - Hovering a card glides ring to a soft halt and sets its opacity to `1.0` while dimming sibling cards to `0.25`.\n  - Cards:\n    1. *The Obsidian Basin* (−18m · 39.2°C · Raw Black Glass)\n    2. *Silica Steam Cavern* (−26m · 41.5°C · High Mineral Density)\n    3. *The Basalt Labyrinth* (−34m · 37.8°C · Acoustic Isolation)\n    4. *Magma Rift Bath* (−52m · 43.0°C · Geothermal Bedrock)\n    5. *Glacial Plunge Vault* (−12m · 9.4°C · Ice Fissure Runoff)\n  - Card 3D tilt: cursor movement on each card calculates `rotateX`, `rotateY` with lerp smoothing factor `0.12`.\n\n### 4. The Descent: Three Depths of Heat (`#strata`, pinned for 280svh)\n- Pinned stage: `#strataSticky` pins to top of screen for 280svh.\n- Character-by-character scroll progress text reveal: *\"Human bodies immersed in mineral waters filtered through four hundred years of volcanic rock.\"* Characters fade from muted slate (`#63666E`) to bright steam white (`#FFFFFF`) driven directly by normalized scroll progress.\n- Three synchronized depth layers:\n  - **Phase 1 (0%–33%):** Porous Basalt Layer (−14m). Card 1 and depth readout fade in; thermal mist shader intensifies.\n  - **Phase 2 (33%–66%):** Mineral Silica Springs (−38m). Card 2 fades in; Card 1 dims to 0.2; water tone shifts to mineral cyan.\n  - **Phase 3 (66%–100%):** Magma Bedrock Vault (−84m). Card 3 fades in; Card 2 dims to 0.2; magma glow accents emerge.\n- **Deconstruction Exit:** As `#architecture` approaches, the pinned chamber container clips with `clip-path: inset(0% 6rem 50rem round 0 0 2rem 2rem)`, and 8 floating isometric basalt cubes (`.cube._1` through `.cube._8`) explode outward to calculated margin offsets.\n\n### 5. Architectural 3D Projection Canvas (`#architecture`, 120svh)\n- Dedicated Three.js WebGL canvas synchronized with page scroll and camera projection.\n- **Geothermal Mist Shader:** Raymarched signed distance field (SDF) procedural fog with mouse boolean blending (cursor pushes mist away).\n- **Subterranean Model:** Three.js GLTF architectural massing of the subterranean chambers.\n- **3D-to-2D Projected Hotspots:**\n  - 4 invisible 3D locator boxes in the scene (`chambers A, B, C, D`) projected via `loc.getWorldPosition(v).project(camera)` to set exact CSS translations `style=\"transform: translateX(...) translateY(...)\"` on HTML magnetic buttons.\n  - Three.js Raycaster detects mouse hovering over 3D hot-spots and highlights the matching DOM button with `.gl-raycast-active`.\n\n### 6. Geothermal Timeline (`#chronology`, 100svh)\n- Draggable timeline: *450-Year Rainwater Filtration Cycle*.\n- GSAP `Draggable` with inertia physics.\n- Custom Drag Cursor: circular `#dragCursor` follows mouse with smooth lerp (`0.17` ease), scales to `0.8` on mousedown, and reveals an SVG drag arrow with an inner label.\n- Scale inertia: cards compress horizontally in real time based on fling velocity.\n\n### 7. Private Bathing Residency & Inquiry (`#inquiry`, 120svh)\n- Background shifts to deep volcanic night (`#0F1012`).\n- Kinetic headline: *\"Enter the deep earth.\"*\n- Interactive Inquiry Call Sheet:\n  - Sanctuary suite selection (Obsidian Suite, Caldera Residence, Magma Vault).\n  - Real-time in-memory validation (full name, email, guest count 1–4, target lunar season).\n  - Shakes once on error; on valid submit, rolls into bouncing dots for 800ms, then slides up a signed architectural voucher with a unique reservation hash (`KH-XXXX-IS`) and a stamped wax seal. Zero network calls.\n\n### 8. Floating Glass Dock (Fixed, Bottom Center)\n- Minimalist glass pill with blurred backdrop (`backdrop-blur-md`).\n- Contains:\n  - Live Depth indicator (`-42m`);\n  - Chamber quick-jump drawer toggle;\n  - Private Inquiry button.\n- A 1px hairline across the top of the dock fills horizontally from 0% to 100% in exact synchronization with page scroll progress.\n\n---\n\n## Technical Motion & Physics Contract\n\n- **Scroll Engine:**\n  ```typescript\n  // Lenis instance bound to GSAP ticker — zero frame desync\n  const lenis = new Lenis({\n    orientation: 'vertical',\n    gestureOrientation: 'vertical',\n    syncTouch: true,\n    autoRaf: false\n  });\n  gsap.ticker.add((time) => {\n    lenis.raf(time * 1000);\n  });\n  ```\n- **Motion Easings (`CustomEase`):**\n  - `khoraSmooth`: `\"0.33, 0, 0, 1\"` (standard editorial deceleration)\n  - `khoraBounce`: `\"0.10, 0.69, 0.39, 1.03\"` (elastic navigation indicator pill)\n  - `khoraAperture`: `\"0.65, 0, 0, 1\"` (deep subterranean crevasse zoom)\n- **Magnetic Buttons:**\n  - Every `[data-magnetic]` element calculates distance vector `(dx, dy)` to cursor.\n  - Clamps displacement to a 12px radius; button moves to `(h, c)` while inner label dampens at `0.4 * h, 0.4 * c` with `scale: 0.96`.\n- **GPU Rules:**\n  - Animate strictly `transform`, `opacity`, `clip-path`, and SVG stroke offsets. Zero layout thrashing (`top`, `left`, `margin` inside scroll loops are strictly prohibited).\n  - Target 60fps on desktop, Cumulative Layout Shift (CLS) 0.\n- **Accessibility & Reduced Motion:**\n  - `@media (prefers-reduced-motion: reduce)` disables all WebGL mouse tracking, smooth scrolling, and aperture wipes. The page renders as an elegant, clean editorial layout with native scrolling and instant card visibility.\n  - Full keyboard accessibility: Esc dismisses modals, visible high-contrast focus rings, and full screen-reader label compliance.\n\n---\n\n## Deliverables & Directory Structure\n\nPlace all code cleanly inside `src/app/(khora)/khora/`:\n- `page.tsx`: The primary route and composition.\n- `layout.tsx`: Isolated layout with metadata and fonts.\n- `brand/`: `Logo.tsx`, `BasaltFloor.tsx`, `Symbols.tsx`.\n- `stage/`: `ScrollController.tsx`, `DepthOdometer.tsx`, `ApertureZoom.tsx`.\n- `chambers/`: `ChambersRing.tsx`, `ChamberCard.tsx`, `CardTilt.ts`.\n- `strata/`: `StrataSticky.tsx`, `FadeinText.tsx`, `IsometricCubes.tsx`.\n- `canvas/`: `ThreeScene.tsx`, `MistShader.ts`, `RaycastHotspots.ts`.\n- `dock/`: `GlassDock.tsx`, `InquiryDrawer.tsx`, `MenuDrawer.tsx`.\n- `forms/`: `InquiryForm.tsx`, `voucher.ts` (tested validation rules).\n- `PROMPT.md`: This exact specification.\n";

export const PITCHLANE_PROMPT = `# Prompt: rebuild "Pitchlane" (self-contained standalone AI presentation platform HTML template)

Paste everything below the line into your AI coding agent.

---

Build a complete, responsive, self-contained single-file HTML landing page (\`public/downloads/pitchlane.html\`) for **Pitchlane** (\`"Pitchlane — Make ideas land."\`), served in Next.js App Router at \`/pitchlane\` via \`src/app/(pitchlane)/pitchlane/route.ts\`. Keep **zero external runtime dependencies, zero network font/image requests, and zero backend API calls** so \`public/downloads/pitchlane.html\` opens identically offline from disk and at \`/pitchlane\`.

**Central visual concept:** An expressive, interactive AI presentation studio where ideas turn into decks before the visitor's eyes. A frosted-frost (\`#F8F9FF\`) canvas with subtle grid geometry and SVG fractal grain hosts a tilted 3D CSS editor window surrounded by four clickable floating slide cards, leading into a marquee bridge, a 4-stage pinned scroll Creation Engine (\`#features\`), a live 4-view Layout Studio (\`#layouts\`), a 4-palette Brand Intelligence switcher (\`#themes\`), a swipeable Template Gallery (\`#templates\`), a \`clip-path\` Presentation Mode player (\`#showcase\`), illustrative concept pricing (\`#pricing\`), and two native modal \`<dialog>\` workflows (\`#demo-dialog\` outline generator and \`#template-dialog\` template inspector).

## Brand & Tokens

- **Document & Metadata (\`public/downloads/pitchlane.html\`):** \`<html lang="en">\` with MIT license header comment, \`<meta name="generator" content="openlanding.page">\`, \`<meta name="theme-color" content="#F7F8FF">\`, \`<meta name="description" content="Pitchlane — from the first idea to the final slide. Explore a richly interactive concept for AI-powered presentations.">\`, and \`<title>Pitchlane — Make ideas land.</title>\`.
- **Palette (\`:root\` & section/theme tokens):**
  - Core \`:root\`: \`--ink: #17182B\` (primary display/body ink), \`--muted: #687085\`, \`--paper: #F8F9FF\` (body ground), \`--violet: #7654DF\` (brand purple), \`--lav: #E6DFFB\` (soft lilac), \`--coral: #FF716C\`, \`--blue: #61BBFA\`, \`--line: rgba(43,45,82,.12)\`, \`:focus-visible\` outline \`#7A66E9\`, \`::selection\` \`#DDD3FF\` / \`#27204E\`.
  - Section & dark surfaces: \`#101125\` (\`.brand-word\`), \`#111431\` (pinned \`.story-track\` Creation Engine), \`#191934\` (\`.themes\` Brand Intelligence), \`#181631\` (\`.player-section\` Presentation Mode), \`#28264F\` (featured \`Studio\` price card), \`#16172E\` (\`.site-footer\`).
  - Live \`.theme-preview\` chip & surface tokens: \`prism\` (\`#9774DF\` / \`#E3DDF8\`, chip \`#B49AFF\`), \`night\` (\`--tp-bg: #11132D\`, \`--tp-accent: #9C91FF\`, \`--tp-soft: #373766\`, chip \`#484775\`), \`citrus\` (\`--tp-fg: #254137\`, \`--tp-accent: #D4793C\`, \`--tp-soft: #D7E2B0\`, chip \`#B0CA65\`), and \`editorial\` (\`--tp-fg: #3C3130\`, \`--tp-accent: #A15C73\`, \`--tp-soft: #E5D1D3\`, chip \`#D9A8B1\`).
- **Embedded Typography (\`@font-face\`):** Embed three WOFF2 base64 data URIs for \`PitchInter\` (\`400\`, \`600\`, \`700\`, \`font-display: swap\`) with fallback stack \`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif\`.
- **Layout & Motion Tokens:** \`--nav-h: 70px\`, \`--ease: cubic-bezier(.22,1,.36,1)\`, \`--ease-cinema: cubic-bezier(.76,0,.24,1)\`, \`.container\` width \`min(1450px, calc(100% - 88px))\` (\`1180px\` / \`62px\` gutter at \`<=1270px\`, \`calc(100% - 36px)\` at \`<=690px\`).

## Layout & Architecture

- **Next.js Route Wrapper (\`src/app/(pitchlane)/pitchlane/route.ts\`):** Export \`GET()\` reading \`public/downloads/pitchlane.html\` synchronously, appending \`<script src="/olp-template-bar.js" defer data-olp-chrome></script>\` before \`</body>\` for \`/pitchlane\` only (never mutating the disk file), and returning \`Content-Type: text/html; charset=utf-8\`.
- **Global Chrome (\`pitchlane.html\`):** Fixed 3px \`.scroll-line\` top progress bar, subtle \`.page-grain\` fractalNoise overlay, and fixed floating glassmorphic \`.nav-wrap\` / \`.site-nav\` (\`height: 72px\` shrinking to \`61px\` on \`.is-scrolled\` past \`30px\`) with 4-diamond \`brand-symbol\` mark, 4 anchor links (\`#features\`, \`#templates\`, \`#showcase\`, \`#pricing\`), \`"Try the demo"\` + \`"Get started free →"\` triggers (\`[data-open-demo]\`), and mobile \`#menu-btn\` / \`#mobile-menu\`.
- **Asset Hydration (\`#assets-json\`):** Inline \`<script type="application/json" id="assets-json">\` stores 8 base64 WebP images (\`cover-iridescent-forms\`, \`cover-momentum\`, \`cover-clear-structure\`, \`cover-fresh-perspective\`, \`cover-night-shift\`, \`photo-architectural-geometry\`, \`photo-sculptural-product\`, \`photo-design-studio\`); startup script hydrates \`[data-img]\` \`src\` and \`[data-bg]\` \`backgroundImage\`.
- **Responsive Breakpoints (\`<=1270px\`, \`<=980px\`, \`<=690px\`, \`<=375px\`):** \`<=980px\` stacks \`.hero-shell\`, \`.story-layout\`, \`.themes-grid\`, and \`.player-header\`; \`<=690px\` switches \`.story-track\` from pinned \`415vh\` sticky scrubbing to a stacked static step card list, converts \`.layout-options\` to a 2×2 grid, stacks \`.pricing-grid\` and \`.use-case-strip\` to \`1fr\`, and swaps desktop nav for \`.mobile-menu\`.

## Sections

1. **Hero & Layered 3D Editor Scene (\`section#home.hero\`)** — Two-column (\`45% 55%\`) hero with \`"✦ Introducing a better way to present"\` pill, \`<h1>\` \`"Present ideas that actually land."\` (gradient-clipped \`"actually land."\`), \`"Start creating — it's free →"\` (\`[data-open-demo]\`) and \`"See how it works"\` (\`#features\`) buttons, social-proof avatars (\`P\`, \`L\`, \`A\`), and \`#hero-visual\` / \`#hero-scene\`: a 3D perspective \`.editor-window\` (\`"Modern Scale-Up"\`, \`"Make it impossible to ignore."\`, \`01 / 12\`) flanked by 4 clickable floating mini-slides (\`.hero-slide-a..d\` triggering template preview or layout studio jumps) and 4 floating badges (\`AI outline\`, \`Auto layout\`, \`Brand themes\`, \`Export ready\`).
2. **Marquee Motion Bridge (\`div.marquee-band\`)** — Ruled horizontal ticker repeating \`"LESS FORMATTING. MORE FEELING. ✦ FROM A THOUGHT TO A DECK ✦ DESIGN WITHOUT THE DRAG ✦ BEHIND EVERY GREAT SLIDE IS A STORY"\`, pausing on hover.
3. **Pinned Creation Engine (\`section#features.story-track\`)** — \`415vh\` dark (\`#111431\`) sticky scroll showcase (\`PITCHLANE / CREATION ENGINE / 001—004\`) mapping scroll progress across 4 phases (\`data-phase="0..3"\`): \`01 / THE SPARK\` (typing prompt \`"Create a launch presentation for an ambitious new idea."\`), \`02 / THE STORY\` (4-row \`.stage-outline\`), \`03 / THE DESIGN\` (fanned 4-card \`.stage-deck\`), and \`04 / THE MOMENT\` (\`.stage-final\` full slide \`"Make every moment count."\`), paired with clickable \`#story-progress\` step buttons.
4. **Interactive Layout Studio (\`section#layouts.layout-section\`)** — \`.lab-shell\` (\`320px 1fr\`) pairing 4 layout selector buttons (\`impact\` \`"Big idea"\`, \`data\` \`"Data story"\`, \`quote\` \`"Statement"\`, \`split\` \`"Split story"\`) and \`"Surprise me with a layout ↗"\` (\`#cycle-layout\`) with a \`16:9\` \`.lab-live-frame\` canvas and \`01 / 04\`..\`04 / 04\` counter (\`#lab-count\`).
5. **Brand Intelligence Theme Switcher (\`section#themes.themes\`)** — Dark (\`#191934\`) split layout with 4 theme chips (\`Prism\`, \`After dark\`, \`Citrus\`, \`Editorial\`) updating CSS custom properties (\`--tp-bg\`, \`--tp-fg\`, \`--tp-accent\`, \`--tp-soft\`) on the tilted \`#theme-preview\` card (\`"Ideas are better in color."\`).
6. **Template Showcase Carousel (\`section#templates.gallery\`)** — Horizontal card row (\`#gallery-row\`) displaying 5 cover templates (\`01 / CREATIVE Iridescent Forms\`, \`02 / STRATEGY Momentum\`, \`03 / BUSINESS Clear Structure\`, \`04 / EDITORIAL Fresh Perspective\`, \`05 / BOLD Night Shift\`) with \`#gallery-prev\`/\`#gallery-next\`, counter (\`01 / 05\`), pointer drag swipe, and \`<dialog id="template-dialog">\` modal preview.
7. **Presentation Player & Use Cases (\`section#showcase.player-section\`)** — Dark (\`#181631\`) \`16:8.1\` \`.presentation-stage\` with 4 slides (\`01\`–\`04\`) transitioning via \`clip-path: inset(...)\` wipes, \`#player-prev\`/\`#player-next\`, dot indicators (\`#player-dots\`), \`←\`/\`→\` keyboard navigation, and 3 \`.use-case\` photo cards (\`PITCH THE FUTURE\`, \`BRING THE TEAM\`, \`MAKE THE LAUNCH\`).
8. **Concept Pricing, Final CTA & Footer (\`section#pricing\`, \`section.final-cta\`, \`footer.site-footer\`)** — 3-column pricing grid (\`Explore\` Free, featured \`#28264F\` \`Studio\` \`$18 / mo*\` \`MOST POPULAR\`, \`Together\` \`Let's talk\`) with explicit fictional-demo disclaimer, concentric \`.final-orbit\` closing CTA (\`"Make your next idea unmissable."\`), dark \`#16172E\` 4-column footer, and \`<dialog id="demo-dialog">\` local outline generator.

## Interactive Mechanics & Logic

- **Scroll & Pointer Engines:** Single \`requestAnimationFrame\`-throttled scroll handler updates \`#scroll-line\` width, \`.is-scrolled\` navbar state, \`--hero-scale\` (\`1\` to \`0.965\`), and pinned \`#story-stage\` \`data-phase\` (\`0..3\`) + \`--story-offset\` + typed prompt substring. \`#hero-visual\` tracks \`pointermove\` (non-touch, desktop, motion-enabled) and exponentially damps \`--hero-tilt-x\` (\`±2deg\`) and \`--hero-tilt-y\` (\`±2.5deg\`).
- **Studio, Theme, Gallery & Player Controls:** \`setLayout(name)\` animates incoming views via Web Animations API (\`650ms\`); \`[data-theme]\` chips update \`aria-pressed\` and \`themePreview.dataset.theme\`; \`moveGallery(index)\` translates \`#gallery-row\` cleanly with \`35px\` pointer-drag threshold and click-suppression after swipe; \`goSlide(next)\` runs bidirectional \`850ms\` \`clip-path\` wipe animations (\`cubic-bezier(.76,0,.24,1)\`) with \`ArrowLeft\`/\`ArrowRight\` keyboard support on \`#presentation-stage\`.
- **Modal Outline Demo (\`#demo-dialog\`) & Template Inspector (\`#template-dialog\`):** Native \`.showModal()\` dialogs enforce single-open exclusivity (\`safeShow\`), close on backdrop click or \`[data-close-dialog]\`, and support \`Pitch deck\`, \`Project update\`, and \`Creative brief\` presets in \`#demo-form\` (validating required \`#demo-idea\` and rendering a 5-step outline locally after \`720ms\` or immediately under reduced motion, explicitly stating no backend or AI service is connected).

## Motion & Fallbacks

- **Keyframes & Reveals:** Hero runs \`editorEnter\`, \`slideInA\`–\`slideInD\`, perpetual \`floatA\`–\`floatD\`, \`badgeIn\`, and \`scrollDot\`; marquee runs \`marquee\` (\`28s linear infinite\`); caret blinks via \`caret\`; dialogs open via \`dialogIn\`; \`.reveal\` blocks use \`IntersectionObserver\` (\`threshold: .13\`, \`rootMargin: '0px 0px -5% 0px'\`).
- **Reduced Motion (\`prefers-reduced-motion: reduce\`):** Disables smooth scroll, forces \`animation-duration\` and \`transition-duration\` to \`.01ms\`, makes \`.reveal\` immediately opaque/untransformed, skips WAAPI slide wipes/blur, skips hero pointer tilt loop, and resolves \`#demo-form\` generation synchronously.

## Assets, Structure & Verification

- **Files:** \`public/downloads/pitchlane.html\` (standalone HTML embedding 3 \`PitchInter\` WOFF2 fonts and 8 WebP images in \`#assets-json\`), \`src/app/(pitchlane)/pitchlane/route.ts\`, \`src/app/(pitchlane)/pitchlane/DESIGN.md\`, \`src/app/(pitchlane)/pitchlane/PROMPT.md\`, and \`public/templates/pitchlane/{preview-1600.webp,cover-*.webp,photo-*.webp}\`.
- **Verification:** Confirm \`/pitchlane\` returns \`text/html\` matching \`public/downloads/pitchlane.html\` plus \`/olp-template-bar.js\`, verify zero console errors and zero external network requests, test pinned \`#features\` scroll phases, \`#layouts\` switcher, \`#themes\` chips, \`#templates\` carousel/dialog, \`#showcase\` keyboard slide navigation, and \`#demo-dialog\` local outline generation, and verify \`prefers-reduced-motion: reduce\` and \`<=690px\` mobile layout with zero horizontal overflow.
`;

export const STRATA_PROMPT = "# Prompt: rebuild STRATA, contemporary ceramic vessels\n\nCreate a complete, responsive, self-contained HTML landing page for **STRATA** — contemporary ceramic vessels and sculptural studio with the title *\"Formed by Earth\"*.\n\n## Brand & Visual System\n- Palette: Basalt `#24221F`, Charcoal Ink `#292620`, Bone `#E9E1D6`, Clay Paper `#EFE9DF`, Raw Stone `#BDA78F`, Terracotta Clay `#AF765D`, Sandstone `#B89C81`, Ceramic Blush `#C58E6A`.\n- Typography: High-contrast architectural serif (Bodoni MT / Didot / EB Garamond) paired with clean geometric sans-serif (Inter).\n- Media: Self-contained base64 embedded imagery and procedural grain filters for zero external network dependency.\n\n## Key Sections & Interactions\n1. **Hero (Centered Gallery Composition):** Distinct vertical hierarchy featuring collection identifier `CONTEMPORARY CERAMICS / COLLECTION 001`, fully readable headline `FORMED BY EARTH.` in upper 17–28%, centered ceramic vessel (55–65svh) with warm spotlight bloom and atmospheric concentric rings, and lower italic subtitle *Defined by time.* Breathing scroll indicator and collection metadata.\n2. **Manifesto:** Editorial statement on architectural permanence and considered living.\n3. **Macro Immersion:** Scroll-driven circular zoom into raw clay mineral grain and surface texture.\n4. **Object Anatomy:** Dimensional specifications, batch numbers, firing temperatures, and silhouette study.\n5. **Craft Journey:** Step-by-step kiln, wheel, and hand-finishing processes with atmospheric background imagery.\n6. **Interior Living:** Architectural placement and interior scale exploration.\n7. **Collection Switcher:** Interactive finish selector (Limestone, Volcanic, Terracotta) updating vessel imagery, background tint, and technical notes in real time.\n8. **Consultation Dialog:** Accessible modal dialog for private commissions with client-side form validation.\n9. **Colophon Footer:** Massive sculptural wordmark, studio directory links, and legal colophon.\n\nEnsure complete accessibility: visible focus rings, Escape key modal closing, ARIA live regions, and comprehensive support for `prefers-reduced-motion`.\n";

export const ARCSIGNAL_PROMPT = `# Prompt: rebuild "Arc & Signal" (an enterprise AI orchestration platform with procedural 2.5D Three.js core & continuous scroll signal)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** enterprise AI orchestration landing page at \`/arcsignal\` inside \`src/app/(arcsignal)/\`, using **Three.js (\`three\`)**, **GSAP (\`gsap\` + \`ScrollTrigger\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom three gsap lucide-react\`. Keep the unit self-contained inside \`src/app/(arcsignal)/\` with static SVG/raster assets in \`public/templates/arcsignal/\` and zero external network dependencies.

**Central visual concept:** A dark-obsidian infrastructure flagship for **Arc & Signal** (\`arc&signal\`, \`"THE INTELLIGENCE ORCHESTRATION LAYER"\`, \`"INTELLIGENCE, IN SYNC."\`) built over a single fixed 7-layer atmospheric backdrop (\`#ambient-system\` in \`AmbientBackgroundSystem\`) and a document-spanning continuous multi-strand cubic-Bezier optical conduit (\`GlobalSignalSystem\`) that enters and exits a procedural **Three.js 2.5D Orchestration Core** (\`HeroCoreCanvas\`), branches into a \`2x2\` **Control Plane** topology (\`CapabilitiesSection\`), threads through a 3-column interactive **Customer Resolution Pipeline** workspace (\`PlatformSection\`), and converges across 5 intake streams into a 6-blade optical reactor (\`FinalCTASection\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Arc & Signal — Intelligence, in Sync."\`, description \`"Connect models, agents, tools, and data in one orchestration layer built for clarity, control, and scale."\`, viewport \`themeColor: "#0C0F1B"\`, \`html\` \`dark scroll-smooth\`, \`body\` \`bg-[#0C0F1B] text-[#F3F4FA] antialiased selection:bg-[#A58AFF]/30 selection:text-[#F3F4FA] overflow-x-hidden\`.
- **Palette (\`arcsignal.css\`):**
  - \`--bg: #0C0F1B\`, \`--bg-abyss: #080b16\`, \`--bg-deep: #0c1020\`, \`--bg-elevated: #10172a\` (primary dark obsidian surfaces and ambient backdrop gradients; vignette edge \`#060811\` / \`#090c18\`)
  - \`--panel: #11172A\` and \`--panel-raised: #171D32\` (control-plane cards, workspace panes, and modals)
  - \`--white: #F3F4FA\`, \`--steel: #9DA7C7\`, \`--muted: #9299B4\` (primary/secondary inks and hairline rules \`rgba(157, 167, 199, 0.18)\`)
  - \`--violet: #A58AFF\`, \`--cobalt: #5367F9\`, \`--bg-violet: #8c72ff\`, \`--bg-periwinkle: #5d6bff\`, \`--bg-cyan-subtle: #7fb5d4\`
  - Signal ramp & text gradients: \`--signal-core: #D4C9FF\`, \`--signal-mid: #977FFF\`, \`--signal-edge: #5367F9\`; \`.text-signal-gradient\` (\`#C4B0FF\` → \`#977FFF\` → \`#5367F9\`); \`.btn-signal-primary\` (\`#9B82FF\` → \`#6D73FC\` → \`#5367F9\`); \`.text-as-one-glow\` (\`-webkit-text-stroke: 1.5px #A58AFF\`); Three.js core accents \`#D9CEFF\`, \`#E2D9FF\`, \`#EEF0FA\`, \`#FFFFFF\`, \`#465380\`, \`#1D2542\`, \`#0D1224\`.
- **Typography (\`layout.tsx\` & \`arcsignal.css\`):** Load \`JetBrains_Mono\` (\`--font-jetbrains-mono\`), \`Outfit\` (\`--font-outfit\`, \`.font-display\` with \`-0.02em\` tracking), and \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`) via \`next/font/google\`. Use \`.font-mono-tech\` (\`tabular-nums\`) for port codes, telemetry, and stage indices.

## Layout & Architecture

- **Root Orchestrator (\`ArcsignalApp.tsx\`):** Coordinates \`selectedHotspot\` (\`'models' | 'agents' | 'tools' | 'data'\`), \`selectedCapability\` (\`'orchestrate' | 'route' | 'observe' | 'govern'\`), \`selectedRouteModel\` (\`'model-1' | 'model-2' | 'model-3'\`), \`simState\` (\`PipelineSimulationState\`), \`routingPreference\` (\`'latency' | 'balance' | 'reasoning'\`), \`experienceMode\` (\`deriveExperienceMode\`), a \`1.8s\` initial boot timer + \`11s\` periodic synchronization pulse, a deterministic \`1050ms\` simulation tick interval when \`simState.status === 'running'\`, and a \`GSAP\` \`ScrollTrigger\` + \`scroll\` listener computing global and per-section scroll progress (\`heroScrollProgress\`, \`capabilitiesScrollProgress\`, \`platformScrollProgress\`, \`ctaScrollProgress\`).
- **Continuous World Layers:** Mounts \`AmbientBackgroundSystem\` (\`z-0\`, \`#ambient-system\` with 7 layers: deep color foundation, subsurface dispersion volumes, SVG structural field + ghost conduits, masked \`72px\` technical grid, SVG fractalNoise film grain, and left-column reading-protection vignette) and \`GlobalSignalSystem\` (\`z-[5]\`, document-wide SVG measuring \`[data-signal-anchor]\` DOM markers + projected Three.js hero core anchors to draw \`masterPathD\`, \`leftStrandD\`, and \`rightStrandD\`).

## Sections

1. **Sticky Header & Mobile Drawer (\`Header.tsx\`)** — \`sticky top-0 z-40\` navigation bar with \`arc&signal\` \`Outfit\` lockup + \`/templates/arcsignal/signal-wave.svg\`, 4 desktop links (\`Platform\`, \`Solutions\`, \`Architecture\`, \`Resources\`) with a measured traveling underline indicator, \`"Book a Demo"\` trigger, \`"Skip to main content"\` link, and \`Escape\`-dismissible mobile menu drawer.
2. **Hero & Procedural 2.5D Orchestration Core (\`HeroSection.tsx\`, \`HeroCoreCanvas.tsx\`)** — Section \`#top\` pairing left-column editorial copy (\`"THE INTELLIGENCE ORCHESTRATION LAYER"\`, \`"INTELLIGENCE, IN SYNC."\` with \`.line-mask\` reveal and \`SYNC.\` letter-spacing compression, \`"EXPLORE PLATFORM"\` and \`"BOOK A DEMO"\` magnetic CTAs, \`"ONE CONTROL PLANE. EVERY INTELLIGENT WORKFLOW."\` microline, and 4 interactive core-layer dots) with a right-column bare **Three.js** WebGL scene (\`HeroCoreCanvas\`) featuring procedural brushed gunmetal \`RoomEnvironment\` PBR rings (\`createArcRingShape\` + \`ExtrudeGeometry\`), traveling manifold light packets, interactive \`models\`/\`agents\`/\`tools\`/\`data\` HUD callouts syncing bi-directionally with Capabilities, and automatic fallback to \`/templates/arcsignal/hero-core-fallback.svg\` when WebGL is unavailable.
3. **The Control Plane 2x2 Connected Topology (\`CapabilitiesSection.tsx\`)** — Section \`#capabilities\` (\`"01 / THE CONTROL PLANE"\`, \`"ONE SYSTEM. EVERY POSSIBILITY."\`) with a sticky left column housing \`"EXPLORE CAPABILITIES"\` stepper, 4-step \`"SIGNAL SEQUENCE // 01 OF 04"\` progress bar, and right-column \`2x2\` interactive topology grid (\`orchestrate\` with \`parallel\`/\`sequential\` fan-out toggle, \`route\` with clickable \`Model A — Fast\`/\`Model B — Balanced\`/\`Model C — Reasoning\` endpoints syncing \`routingPreference\`, \`observe\` with 4 selectable \`OBSERVE_EVENTS\` timeline rows, and \`govern\` with approval policy toggle), pointer tilt, and a traveling shared active outline.
4. **Inside the Platform Walkthrough (\`PlatformSection.tsx\`)** — Section \`#platform\` (\`"02 / INSIDE THE PLATFORM"\`, \`"FROM INPUT TO INTELLIGENCE."\`) featuring an accessible 3-tab switcher (\`WORKFLOW BUILDER\`, \`EXECUTION TRACE\`, \`MODEL ROUTING\` with ArrowLeft/ArrowRight keyboard navigation), \`"RUN INTERACTIVE PIPELINE"\` CTA, and a 3-column workspace window (\`6\` sidebar items, 6-stage SVG/node pipeline canvas \`01 / TRIGGER\` through \`06 / RESULT\`, \`Run\`/\`Pause\`/\`Reset\` + \`Approve\`/\`Reject\` controls at the \`05 / REVIEW\` checkpoint, and right-hand Node Inspector with expandable \`inputs\`/\`tools\`/\`policies\`/\`trace\` accordions).
5. **Final CTA, Convergence Reactor & Footer (\`FinalCTASection.tsx\`, \`Modals.tsx\`)** — Section \`#contact\` (\`"03 / WHAT'S NEXT"\`, \`"MAKE EVERY MODEL MOVE AS ONE."\` with \`.text-as-one-glow\`) paired with a 5-channel optical convergence reactor (\`CH_01\`–\`CH_05\` converging into a rotating 6-blade aperture with interactive branch selector \`01\`–\`04\` and \`OUTGOING_UNIFIED_PATH\`), followed by a \`#080b16\` footer with \`/templates/arcsignal/arc-signal-mark.svg\`, \`PLATFORM\`/\`EXPLORE\`/\`COMPANY\` columns opening \`InfoModal\` (\`resources\`, \`documentation\`, \`about\`, \`privacy\`, \`social\`), copyable \`hello@arcandsignal.example\` contact box, \`"BACK TO TOP"\` button, and \`DemoRequestDialog\` (\`validateDemoRequest\`).

## Interactive Mechanics & Logic

- **Pure Engine (\`utils/signalLogic.ts\`):**
  - \`buildContinuousSignalPath\` and \`buildParallelStrandPath\` compute $C^0$/$C^1$-continuous cubic Bezier SVG paths through document anchors and laterally offset fiber strands.
  - \`deriveExperienceMode\` resolves priority order: \`'booting'\` > \`'executing'\` (\`running\` | \`paused\` | \`awaiting_approval\`) > \`'routing'\` > \`'converging'\` (\`cta\` visible) > \`'idle'\`.
  - \`transitionPipelineState\` enforces the human-in-the-loop gate: \`STEP_TICK\` at index \`3\` (\`04 / EXECUTE\`) pauses at index \`4\` (\`05 / REVIEW\`, \`status: 'awaiting_approval'\`); extra ticks do not auto-advance; \`APPROVE\` transitions to \`completed\` (index \`5\`) and \`REJECT\` transitions to \`rejected\` (index \`4\`).
  - \`getModelForPreference\`, \`validateDemoRequest\`, \`getScrollCapabilityForProgress\`, \`getScrollStageForProgress\`, \`getConvergedStreamCount\`, and \`computeAmbientFieldState\` drive deterministic routing, form checks, scroll mapping, and \`#ambient-system\` CSS variables.

## Motion & Fallbacks

- **CSS & RAF Choreography (\`arcsignal.css\`, \`HeroSection.tsx\`, \`HeroCoreCanvas.tsx\`, \`AmbientBackgroundSystem.tsx\`):** Keyframe \`gridLightSweep\` runs a \`2.1s\` opening sweep (\`--ease-editorial\`). Smooth scroll progress updates \`--bg-focus-x\`, \`--bg-focus-y\`, \`--bg-field-intensity\`, and \`--bg-grid-opacity\` while keeping left editorial columns dark (\`focusXPercent >= 52\`).
- **Reduced Motion & Software WebGL Guards:** \`@media (prefers-reduced-motion: reduce)\` collapses animations/transitions and disables \`.hero-grid-sweep\`; React components disable transforms/RAF packet loops when \`reducedMotion\` is true; \`HeroCoreCanvas\` throttles software GL (\`SwiftShader\`/\`llvmpipe\`/\`softpipe\`) or swaps cleanly to \`hero-core-fallback.svg\` on missing/lost WebGL context.

## Assets, Structure & Verification

- **Files (\`src/app/(arcsignal)/\`):** \`layout.tsx\`, \`arcsignal/{page.tsx,ArcsignalApp.tsx,arcsignal.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`arcsignal/components/{AmbientBackgroundSystem,CapabilitiesSection,FinalCTASection,GlobalSignalSystem,Header,HeroCoreCanvas,HeroSection,Modals,PlatformSection}.tsx\`, \`arcsignal/utils/{signalLogic,signalLogic.test}.ts\`, plus SVGs \`/templates/arcsignal/signal-wave.svg\`, \`/templates/arcsignal/arc-signal-mark.svg\`, and \`/templates/arcsignal/hero-core-fallback.svg\`.
- **Unit & E2E Tests:** \`src/app/(arcsignal)/arcsignal/utils/signalLogic.test.ts\` (Vitest + \`node:assert/strict\`) verifies continuous Bezier path math, \`deriveExperienceMode\`, the \`REVIEW\` approval/reject state machine, model routing, \`validateDemoRequest\`, scroll helpers, and \`computeAmbientFieldState\`; \`tests/e2e/arcsignal.spec.ts\` checks \`/arcsignal\` render, \`390x844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const AUREL_PROMPT = `# Prompt: rebuild "AUREL" (an independent luxury horology showcase for Collection 01 — The Origin)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** luxury horology landing page at \`/aurel\` inside \`src/app/(aurel)/\`, using **GSAP (\`gsap\` + \`gsap/ScrollTrigger\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom gsap lucide-react\`. Keep the entire unit self-contained inside \`src/app/(aurel)/\` with imagery stored in \`public/templates/aurel/\` and zero network submissions.

**Central visual concept:** An architectural Swiss-atelier editorial showcase for **AUREL Collection 01 — The Origin (Calibre AU-01)** set against deep obsidian (\`#0A0B0D\`) and soft graphite (\`#111317\`) stages, threaded together by bespoke SVG calibration rings (\`CalibrationField\`), a pointer-tilting hero watch stage (\`WatchStage\`), an interactive 4-station exploded-movement inspector (\`AnatomySection\`), a swipeable 3-study material gallery (\`GallerySection\`), and a locally validated Private Viewing inquiry modal (\`PrivateViewing\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"AUREL — Independent Luxury Horology"\`, description \`"An exploration of precision, permanence, and the art of making time. Discover AUREL Collection 01 — The Origin."\`, viewport \`themeColor: "#0A0B0D"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, \`body\` \`bg-[#0A0B0D] text-[#F0ECE5] antialiased selection:bg-[#9DB8C9]/25 selection:text-[#F0ECE5] overflow-x-hidden\`.
- **Palette (\`aurel.css\` & \`DESIGN.md\`):**
  - \`--bg: #0A0B0D\` (primary obsidian stage)
  - \`--bg-soft: #111317\` (secondary graphite section & modal surface)
  - \`--metal-dark: #23272B\` (active anatomy tab fill)
  - \`--ivory: #F0ECE5\` (primary editorial ink)
  - \`--silver: #C7CDD2\` (body & secondary text)
  - \`--muted: #89919A\` (metadata labels & micro-captions)
  - \`--ice: #9DB8C9\` (steel-blue accent, focus rings, active callouts)
  - \`--rule: #374047\` (1px hairline borders & SVG calibration strokes)
  - \`--button-light: #F1EEE9\` (primary pill CTA fill with \`#0A0B0D\` ink)
- **Typography (\`layout.tsx\` & \`aurel.css\`):** Load \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`) and \`Manrope\` (\`--font-manrope\`) via \`next/font/google\`, mapped to \`--font-display\`, \`--font-sans\` (\`.font-sans-ui\`), and \`--font-mono: 'IBM Plex Mono', monospace\` (\`.font-mono-tech\` with \`tabular-nums\`).
- **Layout & Motion Tokens (\`aurel.css\`):** \`--gutter: clamp(20px, 4.6vw, 84px)\`, \`--max-content: 1600px\` (\`.aurel-container\`), radial vignette \`.hero-radial-stage\`, \`@keyframes aurelWatchFloat\` (\`7.5s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite\`, \`0px\` to \`-6px\`), and \`@keyframes aurelSlowRing\` (\`240s linear infinite\`).

## Layout & Architecture

- **Root Shell (\`AurelApp.tsx\`):** Wraps \`<Header />\`, \`<main className="flex-1">\` (containing \`<Hero />\`, \`<CollectionIntroduction />\`, \`<AnatomySection />\`, \`<GallerySection />\`, \`<AtelierSection />\`, \`<ManifestoSection />\`, \`<PrivateViewing />\`), and \`<Footer />\` inside \`<MotionProvider>\`. Lifts \`isPrivateViewingOpen\` state so both \`<Header />\` drawer CTA and \`<PrivateViewing />\` open the shared inquiry modal.

## Sections

1. **Fixed Header & Chapter Drawer (\`Header.tsx\`)** — Fixed \`72px\` (\`82px\` \`md\`) header transitioning from transparent to \`bg-[#0A0B0D]/85 backdrop-blur-md\` past \`24px\` scroll. Displays \`"AUREL"\` wordmark (\`#top\`), 4 desktop \`NAV_ITEMS\` (\`COLLECTIONS\` -> \`#collections\`, \`SAVOIR-FAIRE\` -> \`#savoir-faire\`, \`MANIFESTO\` -> \`#manifesto\`, \`ATELIER\` -> \`#atelier\`), and a \`"MENU"\` button opening \`#aurel-index-drawer\` (\`role="dialog"\`, \`Escape\` closes & restores focus) listing numbered chapters \`01\`–\`06\`, specification summary, and \`"REQUEST A PRIVATE VIEWING"\` CTA.
2. **Calibration Hero (\`Hero.tsx\`, \`WatchStage.tsx\`, \`CalibrationField.tsx\`)** — \`min-h-[100svh]\` \`.hero-radial-stage\` backed by \`CalibrationField variant="hero"\` (\`1440×960\` SVG with \`r=650\`/\`532\`/\`398\` rings, 180 radial ticks, and horizontal/vertical graduations). Top headline (\`HERO_METADATA\`: \`"INDEPENDENT HOROLOGY / COLLECTION 01"\`, \`"TIME, REIMAGINED."\`, \`"An exploration of precision, permanence, and the art of making time."\`), center \`<WatchStage />\` (\`/templates/aurel/aurel-hero-watch.png\` \`1140×1046\` with \`perspective: 1200px\` pointer tilt capped at \`rx: ±2.4deg\`, \`ry: ±2.6deg\` + \`.animate-watch-float\`), and lower hairline-intersecting \`"EXPLORE THE COLLECTION"\` pill flanked by \`"CALIBRE AU-01 / 42MM BRUSHED TITANIUM / 50-HOUR RESERVE"\` and \`"LIMITED EDITION / COLLECTION 01 / NO. 01–50"\`.
3. **Collection Introduction (\`CollectionIntroduction.tsx\`)** — Section \`#collections\` (\`01 / THE COLLECTION\`) on \`#0A0B0D\` with \`CalibrationField variant="origin"\`. Asymmetric \`lg:grid-cols-12\`: left 5 columns render \`"THE ORIGIN."\`, \`"EXPLORE THE DETAILS"\` anchor (\`#anatomy\`), and 2-column \`ORIGIN_SPECS\` \`<dl>\` (\`CALIBRE\`, \`CASE MATERIAL\`, \`DIMENSIONS\`, \`POWER RESERVE\`, \`STRAP\`, \`EDITION CONCEPT\`); right 7 columns show \`/templates/aurel/aurel-still-life.webp\` (\`aspect-[16/10]\`, \`FIG. 00 / SCULPTURAL STILL LIFE · REF. AU-01\`) revealed by a scroll-scrubbed \`circle(42%)\` to \`circle(75%)\` \`clipPath\`.
4. **Exploded Calibre Anatomy (\`AnatomySection.tsx\`)** — Section \`#anatomy\` (\`02 / INSIDE THE CALIBRE\`, \`"PRECISION, EXPOSED."\`) on \`#111317\`. Left 8 columns present \`/templates/aurel/aurel-movement-exploded.webp\` (\`16:9\`) overlaid with an SVG metrology reticle (\`1000×562.5\`), elbowed \`<polyline>\` connectors, and 4 interactive numbered pins (\`ANATOMY_HOTSPOTS\`: \`01 / THE ESCAPEMENT\`, \`02 / THE BALANCE\`, \`03 / THE GEAR TRAIN\`, \`04 / THE BRIDGES\`). Right 4 columns provide an accessible \`role="tablist"\` (\`ArrowLeft\`/\`ArrowRight\`/\`ArrowUp\`/\`ArrowDown\` cycling via \`getAdjacentHotspotId\`) and \`role="tabpanel"\` displaying \`frequencyOrMetric\`, \`description\`, and \`specNote\`.
5. **Material & Study Gallery (\`GallerySection.tsx\`)** — Section \`#gallery\` (\`OBJECT / MATERIAL / MOVEMENT\`, \`"STUDIES IN MATTER."\`) on \`#0A0B0D\`. Three tabs (\`GALLERY_SLIDES\`: \`01 / DIAL\`, \`02 / CASE\`, \`03 / MOVEMENT\`) sync with an \`aspect-[4/3]\` cross-fading stage (\`/templates/aurel/aurel-dial-macro.webp\`, \`aurel-case-side.webp\`, \`aurel-caseback.webp\`), corner progress readout (\`formatGalleryProgress\`), segmented progress bar, prev/next buttons (\`getAdjacentGalleryIndex\`), keyboard arrows, touch-swipe (\`> 42px\` delta), and a 4-column typographic specification rail.
6. **Full-Bleed Atelier (\`AtelierSection.tsx\`)** — Section \`#savoir-faire\` (plus \`#atelier\` offset anchor) featuring \`/templates/aurel/aurel-atelier.webp\` with GSAP scroll parallax (\`yPercent: -3.5\` to \`3.5\`, \`scale: 1.06\`), directional \`#0A0B0D/95\` scrim, \`"MADE WITH INTENTION."\`, and \`"OUR PHILOSOPHY"\` CTA (\`#manifesto\`).
7. **Manifesto Statement (\`ManifestoSection.tsx\`)** — Section \`#manifesto\` (\`04 / THE MANIFESTO\`) with an off-center vertical rule (\`left-[22%] lg:left-[28%]\`), rotating \`CalibrationField variant="manifesto"\` (\`-14deg\` to \`14deg\`), staggered word reveal for \`MANIFESTO_WORDS\` (\`NOT MORE TIME. BETTER TIME.\` with italic \`#9DB8C9\` \`"BETTER"\`), and \`"HOROLOGICAL CONCEPT 01 · MEASURED PERMANENCE"\`.
8. **Private Viewing & Inquiry Modal (\`PrivateViewing.tsx\`)** — Section \`#private-viewing\` (\`05 / PRIVATE ENQUIRIES\`, \`"SOME THINGS DESERVE TIME."\`) framed by \`CalibrationField variant="cta"\`, watch close-up, \`"REQUEST A PRIVATE VIEWING"\` modal trigger, and \`"RETURN TO THE ORIGIN"\`. The modal (\`role="dialog"\`) validates \`name\` (\`>= 2\` chars), \`email\` (regex), and \`message\` (\`>= 10\` chars) via \`validatePrivateViewingInquiry\` locally with zero network transmission, rendering a \`"LOCAL DEMO VALIDATION COMPLETE"\` summary with \`"EDIT DEMO INPUTS"\` reset.
9. **Editorial Footer (\`Footer.tsx\`)** — Large \`"AUREL"\` wordmark, \`"BACK TO TOP"\` button, anchor nav (\`NAV_ITEMS\`, \`#anatomy\`, \`#gallery\`, \`#private-viewing\`), and fictional horology concept disclosure.

## Interactive Mechanics & Logic

- **Pure Domain Module (\`data/collection.ts\`):** Centralizes \`NAV_ITEMS\`, \`HERO_METADATA\`, \`ORIGIN_SPECS\`, \`ANATOMY_HOTSPOTS\`, \`GALLERY_SLIDES\`, \`getHotspotById\`, \`getAdjacentHotspotId\`, \`getAdjacentGalleryIndex\`, \`formatGalleryProgress\`, and \`validatePrivateViewingInquiry\`.
- **GSAP Scroll Choreography (\`MotionProvider.tsx\`, \`Hero.tsx\`, \`CollectionIntroduction.tsx\`, \`AtelierSection.tsx\`, \`ManifestoSection.tsx\`):** \`MotionProvider\` refreshes \`ScrollTrigger\` on \`load\` and after \`450ms\`; each section scopes animations inside \`gsap.context(..., sectionRef)\` and reverts cleanly on unmount.

## Motion & Fallbacks

- **Reduced Motion (\`hooks/useReducedMotion.ts\` & \`aurel.css\`):** Subscribes to \`(prefers-reduced-motion: reduce)\` and provides \`reducedMotion\` via \`MotionProvider\`. Disables GSAP timelines/ScrollTriggers, \`WatchStage\` 3D tilt, \`GallerySection\` slide offsets, and CSS \`.animate-watch-float\` / \`.animate-ring-crawl\`.
- **Image Fallbacks:** Every \`<img>\` (\`WatchStage\`, \`CollectionIntroduction\`, \`AnatomySection\`, \`GallerySection\`, \`AtelierSection\`, \`PrivateViewing\`) tracks \`onError\` state and renders a bordered typographic plate fallback.

## Assets, Structure & Verification

- **Files (\`src/app/(aurel)/\`):** \`layout.tsx\`, \`aurel/{page.tsx,AurelApp.tsx,aurel.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`aurel/data/{collection.ts,collection.test.ts}\`, \`aurel/hooks/useReducedMotion.ts\`, \`aurel/components/{AnatomySection,AtelierSection,CalibrationField,CollectionIntroduction,Footer,GallerySection,Header,Hero,ManifestoSection,MotionProvider,PrivateViewing,WatchStage}.tsx\`, and images under \`public/templates/aurel/\` (\`aurel-hero-watch.png\`, \`aurel-still-life.webp\`, \`aurel-movement-exploded.webp\`, \`aurel-dial-macro.webp\`, \`aurel-case-side.webp\`, \`aurel-caseback.webp\`, \`aurel-atelier.webp\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`src/app/(aurel)/aurel/data/collection.test.ts\` covers the 4 hotspots, cyclic hotspot/gallery indexing, \`formatGalleryProgress\`, and \`validatePrivateViewingInquiry\` edge cases; \`tests/e2e/aurel.spec.ts\` checks \`/aurel\` load, \`390×844\` overflow \`<= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const KAIROK_PROMPT = `# Prompt: rebuild "KAIRO K" (an interactive 6-beat optical flythrough, 9-blade iris lab, and mirrorless camera showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** cinematic mirrorless camera showcase for **KAIRO K-01** at \`/kairok\` inside \`src/app/(kairok)/\`, using **Lucide icons (\`lucide-react\`)**, HTML5 Canvas frame scrubbing (\`120\` WebP sequence frames + MP4 fallback), and pure deterministic scroll choreography (\`lib/motion.ts\`). Install \`npm i next react react-dom lucide-react\`. Keep the entire unit self-contained inside \`src/app/(kairok)/\` with media under \`public/templates/kairok/\` and zero network submissions.

**Central visual concept:** An optical journey alternating carbon-black (\`#121315\`) and warm porcelain (\`#F2EFE9\`) editorial chapters accented with anodized copper (\`#e68f63\`). The hero opens into a sticky \`580vh\` 6-beat pinned film sequence (\`CinematicStory\`) that scrubs from the studio camera cutout (\`kairo-02-camera-cutout-alpha.png\`) directly through the copper-ringed lens barrel (\`LensTunnel\`) out into a rain-wet evening city street (\`CityFocusExplorer\`), followed by a 9-blade iris lab (\`OpticalLab\`), exploded engineering inspector (\`SensorDetail\`), exposure curtain (\`PhotoFieldNotes\`), 3-finish chassis explorer (\`CollectionExplorer\`), and local waitlist dialog (\`WaitlistDialog\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"KAIRO K-01 — Concept Mirrorless Camera"\`, description \`"See beyond the expected. An interactive cinematic product experience and optical exploration for the fictional KAIRO K-01 mirrorless camera concept."\`, viewport \`themeColor: "#121315"\`, \`<html lang="en" className="js-ready ... scroll-smooth">\`, body \`bg-[#121315] text-[#f2efe9] antialiased selection:bg-[#e68f63]/30 selection:text-[#f2efe9]\`.
- **Palette (\`styles/globals.css\`, \`DESIGN.md\`, \`lib/assets.ts\`):**
  - \`--black-carbon: #121315\` (primary dark chapter & \`.kairo-carbon-chapter\`), \`--graphite: #1d2024\` (controls & tab containers), \`#16181c\` / \`#0d0e10\` / \`#18191c\` / \`#0e0f11\` (studio frames & footer bar).
  - \`--porcelain: #f2efe9\` (light \`.kairo-porcelain-chapter\` surface & primary button fill), \`--stone: #d2cec7\` (\`.kairo-stone-chapter\` & pill tracks), \`--titanium: #7f858d\`, \`--body-muted: #a8aaa9\`.
  - \`--copper: #e68f63\` (anodized copper ring accent, focus rings, active tabs), \`--copper-soft: #b8785d\` (editorial chapter tags on porcelain).
  - Three camera finishes (\`CAMERA_FINISHES\`): \`carbon\` (\`#1f2226\`), \`silver\` (\`#9ea3a8\`), \`titanium\` (\`#6e6963\`)—all paired with \`#e68f63\` copper lens ring.
- **Typography (\`layout.tsx\` & \`styles/globals.css\`):** Loads \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`) via \`next/font/google\`, defining \`--font-display: 'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, sans-serif\` (\`.font-display-kairo\`), \`--font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif\` (\`.font-sans-kairo\`), and \`--font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace\` (\`.font-mono-kairo\` with \`tabular-nums\`).
- **Story Track & Keyframes (\`styles/cinematic-story.css\`, \`styles/product-sections.css\`):** \`.kairo-story-track\` (\`580vh\` desktop, \`480vh\` \`<= 1024px\`, \`410vh\` \`<= 640px\`), \`.kairo-story-sticky\` (\`100svh\`, \`min-height: 560px\`), \`.kairo-cover-stage\` (\`16:9\` cover coordinate box keeping street hotspots locked), \`@keyframes kairoLensGlint\`, \`.kairo-reticle-corner\`, and \`.kairo-pan-surface\` (\`520ms cubic-bezier(0.16, 1, 0.3, 1)\`).

## Layout & Architecture

- **Root Shell (\`KairokApp.tsx\`):** Tracks \`activeSection\` via \`IntersectionObserver\` across \`['experience', 'optics', 'engineering', 'gallery', 'collection']\`, manages \`manualReducedMotion\` override alongside \`useReducedMotion()\`, holds \`selectedFinish\` (\`'carbon' | 'silver' | 'titanium'\`) and \`waitlistOpen\`, and renders \`<SiteHeader />\`, \`<main>\` (\`<CinematicStory />\`, \`<OpticalLab />\`, \`<SensorDetail />\`, \`<PhotoFieldNotes />\`, \`<CollectionExplorer />\`), \`<SiteFooter />\`, and \`<WaitlistDialog />\`.

## Sections

1. **Fixed Adaptive Header (\`SiteHeader.tsx\`)** — Fixed header transitioning past \`36px\` scroll (\`bg-[#121315]/92 backdrop-blur-md\`) with \`"KAIRO"\` wordmark, 5 nav links (\`Experience\`, \`Optics\`, \`Engineering\`, \`Field Notes\`, \`K-01\`), waitlist trigger, and Escape-dismissible mobile menu with body scroll lock.
2. **6-Beat Pinned Optical Flythrough (\`CinematicStory.tsx\`, \`CameraHero.tsx\`, \`LensTunnel.tsx\`, \`CityFocusExplorer.tsx\`)** — Section \`#experience\` scrubbing across \`STORY_BEATS\`: \`01 / THE OBJECT\` (\`See beyond the expected.\`), \`02 / THE APPROACH\` (\`Look closer.\`), \`03 / THE APERTURE\` (\`Every detail changes the story.\`, rotating reticle & copper glint), \`04 / THROUGH THE FRAME\` (\`Make the ordinary impossible to overlook.\`), \`05 / FIELD NOTES\` (\`A world worth noticing.\`), and \`06 / THE HANDOFF\` (\`Form meets focus.\`). Beat 5 unlocks \`CityFocusExplorer\` with 4 pinned street hotspots (\`CITY_HOTSPOTS\`: \`FN-01 LIGHT\`, \`FN-02 MOTION\`, \`FN-03 DEPTH\`, \`FN-04 DETAIL\`) and 3 \`FOCUS_EMPHASIS_MODES\` (\`balanced\`, \`shopfront\`, \`distant\`) shifting vignette origin and edge blur.
3. **01 / Optical Architecture Lab (\`OpticalLab.tsx\`)** — Section \`#optics\` on \`#f2efe9\` porcelain pairing \`/templates/kairok/kairo-03-lens-macro.webp\` with an animated 9-blade SVG iris (\`#optics svg line\`) controlled by 3 \`APERTURE_PRESETS\`: \`Open\` (\`irisRadiusPercent: 78\`, \`bladeRotationDeg: 0\`, \`sampleBlurPx: 4.5\`), \`Balanced\` (\`52\`, \`18°\`, \`1.5px\`), and \`Narrow\` (\`28\`, \`36°\`, \`0px\`).
4. **02 / Precision Engineering Studio (\`SensorDetail.tsx\`)** — Section \`#engineering\` on \`#121315\` carbon showcasing \`/templates/kairok/kairo-06-exploded-camera.webp\` (\`kairo-pan-surface\` zoom/pan) plus sensor detail toggle (\`full\` vs \`core\`) across 3 \`ENGINEERING_CALLOUTS\` (\`01 OPTICAL ASSEMBLY\`, \`02 IMAGE SENSOR\`, \`03 BODY & CONTROL\`).
5. **03 / Photographic Field Notes (\`PhotoFieldNotes.tsx\`)** — Section \`#gallery\` transitioning via vertical gradient from \`#121315\` through \`#18191c\` to \`#f2efe9\`, toggling \`City / After dark\` (\`kairo-08-sample-photo.webp\`) vs \`Field notes\` (\`kairo-04-city-environment.webp\`) with an interactive \`exposureCurtain\` slider (\`54%\` default).
6. **04 / The K-01 Collection (\`CollectionExplorer.tsx\`)** — Section \`#collection\` on \`#f2efe9\` panning across \`/templates/kairok/kairo-07-camera-collection.webp\` between \`Focus Selected\` and \`Full Lineup\` framing modes for \`Carbon\`, \`Silver\`, and \`Titanium\`, linked to \`"Join the KAIRO list"\` with pre-selected finish.
7. **Closing Invitation Footer & Waitlist Dialog (\`SiteFooter.tsx\`, \`WaitlistDialog.tsx\`)** — Footer (\`#0e0f11\` bar) offers \`"Join the KAIRO list"\`, \`"Replay optical journey"\`, and a manual Reduced Motion toggle; \`WaitlistDialog\` (\`role="dialog"\`, \`Escape\` close) validates email via \`validateWaitlistInput\`, stores local preview entry under \`localStorage\` key \`kairo_k01_demo_waitlist\`, and never sends network requests.

## Interactive Mechanics & Logic

- **Pure Scroll Story Math (\`lib/motion.ts\`):** \`computeStoryState(rawProgress)\` maps \`[0.06..0.64]\` via \`smoothstep(segment(...))\` to \`sequenceFrame\` (\`1..120\`) and \`videoTimeSec\` (\`0..7.91\`), while gating \`heroOpacity\`, \`heroCutoutOpacity\` (fading out the alpha cutout \`kairo-02-camera-cutout-alpha.png\`—never referencing raw green-matte \`kairo-02-camera-cutout.png\`), \`apertureRotationDeg\` (\`-18°..24°\`), \`copperGlintOpacity\`, \`fieldNotesInteractive\` (\`0.63..0.89\`), and \`handoffProgress\` (\`0.86..1.0\`).
- **3-Tier Frame Scrubber (\`hooks/useFrameScrubber.ts\` & \`hooks/useScrollProgress.ts\`):** Preloads \`videoFirst\` & \`videoLast\` (\`Tier 1\`), every 6th frame across \`1..120\` (\`Tier 2\`), and remaining frames in batches (\`Tier 3\`), falling back cleanly to \`<video>\` seeking (\`kairo-09-lens-to-city-flythrough.mp4\`) if sequence frames are unavailable.

## Motion & Fallbacks

- **Reduced Motion (\`hooks/useReducedMotion.ts\`, \`CinematicStory.tsx\`, \`SiteFooter.tsx\`):** System \`(prefers-reduced-motion: reduce)\` or the footer toggle switches \`<CinematicStory />\` into a non-pinned static editorial layout (\`#reduced-motion-field-notes\`) preserving full access to \`CityFocusExplorer\` hotspots and CTAs, while CSS collapses transitions/animations to \`0.01ms\`.

## Assets, Structure & Verification

- **Files (\`src/app/(kairok)/\`):** \`layout.tsx\`, \`kairok/{page.tsx,KairokApp.tsx,kairok.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`kairok/styles/{globals.css,cinematic-story.css,product-sections.css}\`, \`kairok/lib/{assets.ts,motion.ts,motion.test.ts}\`, \`kairok/hooks/{useFrameScrubber,useReducedMotion,useScrollProgress}.ts\`, \`kairok/components/{CameraHero,CinematicStory,CityFocusExplorer,CollectionExplorer,LensTunnel,OpticalLab,PhotoFieldNotes,SensorDetail,SiteFooter,SiteHeader,WaitlistDialog}.tsx\`, and media under \`public/templates/kairok/\` (\`sequence/frame-001.webp\`..\`frame-120.webp\`, \`kairo-01\`..\`kairo-09\`, icons).
- **Unit & E2E Tests:** \`lib/motion.test.ts\` verifies \`clamp01\`/\`segment\`/\`smoothstep\`, all 6 \`computeStoryState\` beats (\`hero\` through \`handoff\`), \`/templates/kairok/\` asset prefix invariants (blocking \`kairo-02-camera-cutout.png\`), and \`validateWaitlistInput\`; \`tests/e2e/kairok.spec.ts\` checks \`/kairok\` load with zero hydration errors, \`#optics svg line\` visibility after clicking \`"Balanced"\`, \`390×844\` overflow \`<= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const PATCHBAY_PROMPT = `# PATCHBAY — One Developer Portfolio, Four Disciplines

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS role-switching developer portfolio at \`/patchbay\`. Use \`lenis\` for smooth scrolling. All template code and styles must reside strictly within \`src/app/(patchbay)/\`. CSS class prefix \`pby-\`.

## Central Idea & Signature Mechanic
A portfolio for multi-disciplinary developers (Web front-end, Full-stack, AI engineer, UX/UI designer) driven by an interactive hardware patch bay. The user plugs a spring-animated cable into any of the four discipline jacks, or navigates via query parameter \`?role=<role>\`:
- The hero headline, subcopy, and metrics re-compose.
- Selected work projects re-rank according to role relevance weights.
- The signal flow stack updates inputs, patched tools, and shipped outputs.
- Process steps adapt to the discipline's methodology.
- The case study deep dive swaps to a relevant technical narrative.
- An amber signal pulse sweeps down the page as sections re-rank.

## Palette
Strict 6-color palette:
- Graphite \`#15161A\` (page canvas)
- Panel \`#1E2024\` (surface cards, chassis, case study background)
- Seam \`#34373D\` (hairlines, borders, empty jack holes)
- Bone \`#ECE8DF\` (high-contrast display text, headings)
- Steel \`#9A9CA3\` (muted text, telemetry labels, mono accents)
- Amber \`#F2A93B\` (the only signal accent: patch cable, LEDs, active state, focus rings)

## Key Sections
1. Fixed Header with active link sliding indicator and role chips.
2. Hero with mask-revealed headline, CTAs, interactive Patch Bay, count-ups, and availability marquee.
3. Selected Work cards with 3D tilt, spotlight, and animated fit meters.
4. Signal Flow stack diagram with travelling pulse wires.
5. Process roadmap with expanding rules and numbered steps.
6. Case Study deep-dive with problem, approach, and metric counters.
7. About & Timeline with career milestones.
8. Contact Brief Generator with validation and downloadable local brief ticket.
9. Footer with SVG jack mark.
`;

export const GLYPHWORK_PROMPT = `# Prompt: rebuild "GLYPHWORK" (an experimental Swiss-modernist independent type foundry and live variable typography laboratory)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** experimental Swiss-modernist type foundry and interactive variable typography specimen laboratory at \`/glyphwork\` inside \`src/app/(glyphwork)/\`. Install \`npm i next react react-dom\`. Keep the entire unit self-contained inside \`src/app/(glyphwork)/\` with variable font and photography assets in \`public/templates/glyphwork/glyphwork/\` and zero external network submissions.

**Central visual concept:** A technical architectural drafting sheet on warm archival milk (\`#F7F7F0\`) ruled with crisp \`1px\` ink borders (\`#111111\`) and calibrated with Spectral Magenta (\`#F02F83\`), Electric Violet (\`#6E57D5\`), and Acid Yellow (\`#E5F56B\`) optical guides. Every section shares live CSS custom properties and React state for a single editable \`GlyphworkVariable\` typeface across a full-viewport specimen lab, a multi-mode type tester with 3-row visual waterfall, an 18-glyph Bézier node microscope, print/packaging application plates, a perpetual license calculator, a terminal specimen footer, and a fixed \`52px\` right-hand millimeter ruler rail.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"GLYPHWORK — Independent Type Foundry"\`, description \`"Experimental Swiss-modernist independent type foundry and live variable typography laboratory."\`, OpenGraph summary card, viewport \`themeColor: "#F7F7F0"\`, \`<html lang="en" className="scroll-smooth">\`, \`body\` base utility classes \`bg-[#0b0b0b] text-[#f4f0e8] antialiased\` overridden by \`glyphwork.css\` (\`background-color: var(--gw-milk); color: var(--gw-ink); overflow-x: hidden;\`) and \`::selection\` (\`#E5F56B\` fill with \`#111111\` ink).
- **Palette (\`glyphwork.css\`):**
  - \`--gw-milk: #F7F7F0\` (primary drafting-sheet canvas)
  - \`--gw-ink: #111111\` (primary hairline borders, display ink, and track rules)
  - \`--gw-magenta: #F02F83\` (cap-height & baseline guide lines, weight slider thumb/fill, active mode pill, cursor arrow CTA)
  - \`--gw-yellow: #E5F56B\` (slant slider thumb, active case/glyph/license selection highlight, tilted \`"STAY INDEPENDENT"\` stamp)
  - \`--gw-violet: #6E57D5\` (x-height & baseline guide lines, width slider thumb/fill, footer \`'W'\` highlight)
  - Application plate placeholders: \`#1C1B1A\` (poster frame backing) and \`#E5E4DE\` (archival packaging frame backing)
- **Typography (\`glyphwork.css\`):**
  - \`@font-face\` \`'GlyphworkVariable'\` loaded from \`/templates/glyphwork/glyphwork/01-specimen-variable.woff2\` (\`format('woff2-variations')\` + \`format('woff2')\`, \`font-weight: 100 1000\`, \`font-stretch: 25% 151%\`, \`font-style: oblique -10deg 0deg\`, \`font-display: swap\`).
  - \`--gw-font-specimen: 'GlyphworkVariable', 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif\` and \`--gw-font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace\` (\`.gw-mono\` with \`font-variant-numeric: tabular-nums\`).
  - \`.gw-specimen-live\` binds \`font-variation-settings: 'wght' var(--gw-wght), 'wdth' var(--gw-wdth), 'slnt' var(--gw-slnt), 'opsz' var(--gw-opsz)\` and \`letter-spacing: var(--gw-tracking)\` with \`font-synthesis: none\`.
- **Variable Axis Defaults (\`glyphwork.css\` & \`typographyLogic.ts\`):** \`--gw-wght: 720\`, \`--gw-wdth: 135\`, \`--gw-slnt: -2.33\` (representing \`slant: 3.5\` degrees mapped via \`-(slant / 15) * 10\`), \`--gw-opsz: 144\`, \`--gw-tracking: -0.004em\` (\`tracking: -4\`), and \`fontSize: 160\`.

## Layout & Architecture

- **Root Shell (\`GlyphworkPage.tsx\` via \`GlyphworkApp.tsx\` & \`page.tsx\`):** Maintains \`snapshot: LabSnapshot\` (\`DEFAULT_SNAPSHOT\` with \`text: "GLYPHWORK"\`, \`mode: "display"\`, \`caseMode: "preserve"\`, \`selectedGlyph: "G"\`), \`history: LabSnapshot[]\` (undo stack capped at 25 entries), \`activeSection: NavSectionId\` tracked via \`IntersectionObserver\` (\`threshold: 0.28\`), and \`fontLoaded: boolean\` verified through \`document.fonts.load("720 16px 'GlyphworkVariable'")\`.
- **CSS Variable Synchronization:** Every \`snapshot.axes\` change writes \`--gw-wght\`, \`--gw-wdth\`, \`--gw-slnt\`, \`--gw-opsz\`, and \`--gw-tracking\` directly to \`document.documentElement.style\`.
- **Desktop Rail Offset:** Main sections apply \`lg:pr-[52px]\` on \`>= 1024px\` viewports to clear the fixed right-hand vertical rail (\`RightRailNav\`), while mobile/tablet viewports swap to a compact \`h-10\` sticky top strip.

## Sections

1. **Fixed Vertical Instrument Rail (\`RightRailNav.tsx\`)** — On \`lg+\` screens, a fixed \`52px\`-wide right-hand rail (\`bg-[#F7F7F0] border-l border-[#111111]\`) split into a \`34px\` vertical navigation track (\`.gw-vertical-rl\` buttons for \`01/SPECIMENS\` -> \`#hero-lab\`, \`02/VARIABLE\` -> \`#specimen-modes\`, \`03/FOUNDRY\` -> \`#applications\`, \`04/LICENSING\` -> \`#foundry-licensing\`, interspersed with direct glyph-inspector chips \`F\`, \`r\`, \`A\`, \`B\`, \`K\`) and an \`18px\` millimeter ruler track (\`96\` ticks, major every \`5\`th tick). On mobile/tablet, renders a \`h-10\` sticky bar with \`"GLYPHWORK"\` badge and \`01/LAB\`, \`02/MODES\`, \`03/GLYPH\`, \`04/LICENSE\` buttons.
2. **Hero Live Specimen Laboratory (\`HeroTypeLab.tsx\` & \`VariableControls.tsx\`)** — Full-viewport (\`min-h-screen\`) stage \`#hero-lab\` with an upper-left corner-ticked \`"GLYPHWORK"\` foundry stamp (\`INDIE TYPE FOUNDRY [EST 2024]\` / \`OPENLANDING COLLECTION 090\`). The center specimen stage renders an editable \`<input>\` (\`Display\`), 2-row \`<textarea>\` (\`Headline\`), or 3-row \`<textarea>\` (\`Paragraph\`) overlaid by dynamic guide rails (\`CAP-HEIGHT // 840pt\` in \`#F02F83\`, \`X-HEIGHT // 520pt\` and \`BASELINE // 0.00px\` in \`#6E57D5\`), dashed side bounds, \`CrosshairMark\` SVGs, \`nodes\` markers, and \`[EDITABLE TEST STRING]\` focus shortcut. Below the stage sit \`"TRY THE TYPEFACE ——— [ CLICK TO TEST RUN ] ↗"\`, \`"LICENSING FROM $49 ↘"\`, \`Display\`/\`Headline\`/\`Paragraph\` buttons, \`Undo\`/\`Reset\` buttons, and the 4-column \`VariableControls\` slider strip (\`WEIGHT [100..900]\`, \`WIDTH [50..150]\`, \`TRACKING [-100..100]\`, \`SLANT [0°..15°]\`) with \`29\` bottom ruler ticks per cell.
3. **Specimen Modes & Waterfall Tester (\`SpecimenModes.tsx\`)** — Section \`#specimen-modes\` (\`02 // TYPE TESTER\`) provides a control bar with \`Display\`/\`Headline\`/\`Paragraph\` mode tabs, \`Aa\`/\`AA\`/\`aa\` case transform toggles (\`preserve\`/\`upper\`/\`lower\`), and 4 preset triggers (\`Preset 01\`–\`04\` backed by \`SPECIMEN_PRESETS\`: \`01 / GLYPHWORK STANDARD\`, \`02 / ULTRA CONDENSED\`, \`03 / EXTENDED MONOGRAPH\`, \`04 / TECHNICAL BODY\`). Below the oversized live specimen input sits a clickable 3-row \`WATERFALL_CUTS\` table (\`150 · Condensed\`, \`500 · Extended\`, \`900 · Ultra Display\`) that sets \`weight\`, \`width\`, and \`slant\` on click or \`Enter\`/\`Space\`.
4. **Glyph Construction Microscope (\`GlyphInspector.tsx\`)** — Section \`#glyph-inspector\` (\`03 // GLYPH INSPECTOR\`) features a \`[×] Guides\` toggle and a 12-column split. Left 7 columns render the selected character at \`clamp(15rem, 25vw, 23rem)\` over \`/templates/glyphwork/glyphwork/glyph-specimen.svg\` with mapped node pins (\`extremum\` in \`#E5F56B\` squares, \`off-curve\` in \`#F02F83\` circles, \`on-curve\` in \`#6E57D5\` circles). Right 5 columns present the 18-character selector grid (\`G L Y P H W O R K A B F r g a e 0 1\`), Unicode codepoint, full glyph name, and live \`<dl>\` metrics (\`ADVANCE\` in EM, \`BEARINGS\` LSB/RSB, \`NODES\` count) from \`computeLiveGlyphMetrics\`.
5. **Physical Applications Showcase (\`ApplicationsShowcase.tsx\`)** — Section \`#applications\` (\`04 // APPLICATIONS\`, \`PRINT & ARCHIVAL EDITIONS\`) pairs a 7-column poster plate (\`/templates/glyphwork/glyphwork/02-application-poster.webp\`) and 5-column archival packaging plate (\`/templates/glyphwork/glyphwork/03-application-packaging.webp\`). Each carries a live variable-type badge echoing \`specimenText\` and an \`"Apply Poster Axes ↗"\` (\`KUNSTHALLE\`: \`weight: 860, width: 142, tracking: -12, slant: 5\`) or \`"Apply Box Axes ↗"\` (\`MONOGRAPH\`: \`weight: 520, width: 82, tracking: 14, slant: 0\`) button that updates axes and scrolls back to \`#hero-lab\`.
6. **Foundry Manifesto & Perpetual Licensing (\`FoundryInfo.tsx\`)** — Section \`#foundry-licensing\` (\`05 // FOUNDRY & LICENSING\`, \`PERPETUAL LICENSE\`) pairs a Zürich/Geneva studio statement and \`"Back to Type Lab ↑"\` trigger with a 3-row \`role="radiogroup"\` selector for \`LICENSE_TIERS\` (\`Desktop & Web Starter\` \`$49\`, \`Multi-Seat Editorial & Brand\` \`$140\`, \`Broadcast, Motion & Exhibition\` \`$290\`), a workstation seat multiplier toggle (\`1–5 Seats\`, \`6–25 Seats\`, \`26–100 Seats\`), computed \`quote.formattedTotal\` via \`calculateLicenseQuote\`, and an \`"Acquire License ↗"\` button showing an accessible \`role="status"\` confirmation banner.
7. **Terminal Specimen Footer (\`TerminalFooter.tsx\`)** — Section \`#terminal-footer\` (\`SECT. 05 // TERMINAL FOOTER\`, \`GLYPHWORK ©\`, \`OPENLANDING TEMPLATE COLLECTION No. 090\`) includes a \`"TYPE TESTING AREA / TRY THE SYSTEM"\` jump button, an \`"ENTER EMAIL FOR SPECIMENS"\` form validated locally with \`validateSpecimenEmail\` (generating a deterministic \`SPEC-090-####\` dispatch code with zero network traffic), a full-width interactive \`"GLYPHWORK"\` specimen word (\`G\` in \`#F02F83\`, \`W\` in \`#6E57D5\`, every letter clickable to inspect in \`#glyph-inspector\`) framed by \`Cap-height\`, \`X-height\`, \`Baseline\`, \`+ 0.24\`, and \`1000 EM\` notations, 4 editorial link columns (\`01 // FONTS\`, \`02 // ACADEMICS\`, \`03 // STUDIO\`, \`04 // SOCIALS\`) with tilted \`#E5F56B\` \`"STAY INDEPENDENT"\` badge, and a bottom calibration bar with millimeter strips and the 4 foundry swatches (\`#F02F83\`, \`#6E57D5\`, \`#E5F56B\`, \`#111111\`).

## Interactive Mechanics & Logic

- **Pure Domain Module (\`utils/typographyLogic.ts\`):** Implements \`clampAxis\`, \`formatTrackingDisplay\`, \`formatTrackingCss\`, \`formatSlantDisplay\`, \`buildFontVariationSettings\` (mapping \`slant\` \`0..15\` to OpenType \`slnt\` \`-10..0\`), \`computeGuideMetrics\` (computing \`capHeightPt\`, \`xHeightPt\`, \`estimatedWidthPx\`, and \`trackingRatio\`), \`applyCaseTransform\`, \`pushHistory\` / \`popHistory\` (deduplicating identical \`LabSnapshot\` states up to \`maxLen = 25\`), \`getGlyphAnatomy\` (rich \`GLYPH_CATALOG\` with \`nodeCoordinates\` plus fallback generator), \`computeLiveGlyphMetrics\` (\`effectiveAdvanceEm\`, \`effectiveLsb\`, \`effectiveRsb\`, \`stemWeightUnits\`, \`slantOffsetPx\`), \`calculateLicenseQuote\` (multipliers \`[1, 1.8, 3.2]\`, optional 40% academic discount with \`$29\` floor), and \`validateSpecimenEmail\`.
- **Keyboard Shortcuts (\`GlyphworkPage.tsx\`):** \`Ctrl/Cmd + Z\` triggers \`handleUndo\` when focus is outside \`<input>\`/\`<textarea>\`, and \`Alt + R\` triggers \`handleReset\` to restore \`DEFAULT_SNAPSHOT\`.

## Motion & Fallbacks

- **CSS Keyframes (\`glyphwork.css\`):** \`gwHeroExpand\` (\`800ms cubic-bezier(0.16, 1, 0.3, 1)\`, scaling from \`scaleY(0.72) scaleX(0.86)\`) and \`gwGuideSweep\` (\`750ms cubic-bezier(0.16, 1, 0.3, 1)\`, sweeping \`scaleX(0.2)\` to \`1\`).
- **Reduced Motion & Font Fallback:** \`@media (prefers-reduced-motion: reduce)\` sets \`scroll-behavior: auto\`, disables \`.gw-animate-hero\` and \`.gw-animate-guide\` animations, and collapses transition/animation durations to \`0.01ms\`. If \`GlyphworkVariable\` fails to load, \`--gw-font-specimen\` falls back to \`'Arial Narrow', 'Helvetica Neue', Arial, sans-serif\` while \`font-synthesis: none\` prevents faux weights.

## Assets, Structure & Verification

- **Files (\`src/app/(glyphwork)/\`):** \`layout.tsx\`, \`glyphwork/{page.tsx,GlyphworkApp.tsx,glyphwork.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`glyphwork/components/glyphwork/{ApplicationsShowcase,FoundryInfo,GlyphInspector,GlyphworkPage,HeroTypeLab,RightRailNav,SpecimenModes,TerminalFooter,VariableControls}.tsx\`, \`glyphwork/utils/{typographyLogic.ts,typographyLogic.test.ts}\`, and assets under \`public/templates/glyphwork/glyphwork/\` (\`01-specimen-variable.woff2\`, \`02-application-poster.webp\`, \`03-application-packaging.webp\`, \`glyph-specimen.svg\`, \`OFL.txt\`) plus \`public/templates/glyphwork/preview-1600.webp\`.
- **Unit & E2E Tests:** \`src/app/(glyphwork)/glyphwork/utils/typographyLogic.test.ts\` verifies default axes, \`buildFontVariationSettings\`, \`computeGuideMetrics\`, \`applyCaseTransform\`, undo history deduplication/popping, \`computeLiveGlyphMetrics\`, \`calculateLicenseQuote\`, and \`validateSpecimenEmail\`; \`tests/e2e/glyphwork.spec.ts\` checks \`/templates/glyphwork\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const HOLLOWAY_PROMPT = `# Prompt: rebuild "HOLLOWAY" (modular living collection and interactive 12 × 8 architectural room-design studio)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** modular furniture showcase and interactive architectural room studio at \`/holloway\` inside \`src/app/(holloway)/\`. Keep the entire unit self-contained inside \`src/app/(holloway)/\` with imagery, textures, and floor-plan JSON/SVG stored in \`public/templates/holloway/holloway/\`, using zero external runtime dependencies beyond Next.js and React.

**Central visual concept:** A sunlit architectural domesticity landing page for **HOLLOWAY (Series No. 092)** rendered on warm lime-plaster ivory (\`#F5F2EA\`) and stone (\`#EBE5D8\` / \`#ECE7DC\` / \`#EFECE3\`) grounds with charcoal ink (\`#262824\`) drafting hairlines. The page pairs editorial photography of five modular pieces (\`sofa\`, \`chair\`, \`table\`, \`shelf\`, \`lamp\`) with a live collision-validated \`12 × 8\` SVG floor-plan studio (\`RoomStudio\`, \`RoomCanvas\`, \`FurnitureControls\`) featuring wall-kick rotation, preset arrangements, open-floor telemetry, and copyable architectural schedules.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"HOLLOWAY — Modular Living & Architectural Room Studio"\`, description \`"Objects for the spaces we live in. Explore the HOLLOWAY modular furniture collection and interactive architectural room-design studio."\`, viewport \`themeColor: "#F5F2EA"\`, body \`bg-[#F5F2EA] text-[#262824] antialiased selection:bg-[#262824] selection:text-[#F5F2EA]\`.
- **Palette (\`holloway.css\`, \`DESIGN.md\`, \`floorPlan.ts\`):**
  - Grounds & surfaces: \`--hw-ivory: #F5F2EA\`, \`--hw-stone: #EBE5D8\`, \`#ECE7DC\` (studio band), \`#EFECE3\` (philosophy & controls), \`#F1E8D9\` / \`#EAE0D0\` (drafting sheet), \`#EAE5D9\` (transition band), \`#F3EFE6\` (footer), \`#E6E0D4\` (hero fallback).
  - Ink & hairline: \`--hw-ink: #262824\`, \`--hw-graphite: #777974\`, \`--hw-line: rgba(38, 40, 36, 0.16)\`, \`--hw-line-strong: rgba(38, 40, 36, 0.42)\`, \`#3A3D37\` button hover.
  - Five module material accents (\`FURNITURE_CATALOG\` & \`MATERIAL_STUDIES\`): \`--hw-blue: #A6BBC7\` (\`sofa\`, \`#B5C8DA\` grid fill), \`--hw-burgundy: #874C54\` (\`chair\`, \`#76404B\` grid fill), \`--hw-oak: #B88C60\` (\`table\`, \`#604431\` grid fill), \`#343536\` (\`shelf\` steel), \`#C89D66\` (\`lamp\` warm glow), \`#E8E2D5\` (lime plaster study).
- **Typography (\`layout.tsx\` & \`holloway.css\`):** Load \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`, \`.font-editorial\`) and \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`, \`.font-ui\`) via \`next/font/google\`, paired with \`.font-drafting\` (\`'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace\`, \`tabular-nums\`).
- **Keyframes (\`holloway.css\`):** \`@keyframes hwFadeLift\` (\`translateY(10px)\` to \`0\` over \`0.7s\`–\`0.8s cubic-bezier(0.16, 1, 0.3, 1)\`) via \`.animate-hw-reveal\`, \`.animate-hw-reveal-delay-1\`, \`.animate-hw-reveal-delay-2\`.

## Layout & Architecture

- **Root Shell (\`HollowayPage.tsx\` & \`useRoomStudio.ts\`):** Initializes \`useRoomStudio()\` state and renders \`<main>\` with 6 vertical sections (\`HollowayHero\`, \`CollectionOverview\`, \`RoomStudio\`, \`FeaturedObjects\`, \`DesignPhilosophy\`, \`FinalTransition\`) followed by \`<HollowayFooter />\`. Selecting a piece in the hero instrument strip, collection ledger, or material archive calls \`handleSelectAndScrollToStudio\` to highlight that piece and smooth-scroll to \`#room-studio\`.

## Sections

1. **Full-Bleed Architectural Hero & Navigation (\`HollowayHero.tsx\`, \`HollowayNav.tsx\`)** — \`min-h-screen\` sunlit room scene (\`/templates/holloway/holloway/00-hero-room-scene.jpg\`), top \`<HollowayNav />\` (\`HOLLOWAY\` wordmark, \`COLLECTION\`, \`ROOM STUDIO\`, \`MATERIALS\`, \`ABOUT\` links, mobile \`INDEX\` dropdown), left/right drafting ruler numerals (\`LEFT_RULER_NUMS\`, \`RIGHT_RULER_NUMS\`), eyebrow \`"A STUDY IN MODULAR LIVING — NO. 092"\`, display \`<h1>\` \`"SPACE, MADE PERSONAL."\`, subtitle \`"Thoughtful pieces. Infinite arrangements. A room that becomes yours."\`, \`"EXPLORE THE ROOM"\` + \`"VIEW THE COLLECTION"\` CTAs, and an interactive bottom instrument strip selecting any of the 5 \`ORDERED_FURNITURE_IDS\` plus reset.
2. **Collection Overview & Typology Ledger (\`CollectionOverview.tsx\`)** — Section \`#collection\` (\`01 / MODULAR COLLECTION SYSTEM\`, \`SCALE 1:20\`). Left 5 columns present \`"OBJECTS PROPORTIONED FOR EVOLVING ROOMS."\` and an interactive \`role="tablist"\` over \`FURNITURE_CATALOG\` (\`01\` \`Atelier 01 Modular Sofa\` \`HW-092-S1\` \`3 × 2 Cells\`, \`02\` \`Vesper Lounge Chair\` \`HW-092-C2\` \`2 × 2 Cells\`, \`03\` \`Plinth Low Table\` \`HW-092-T3\` \`1 × 1 Cell\`, \`04\` \`Cadence Open Shelving\` \`HW-092-SH4\` \`1 × 3 Cells\`, \`05\` \`Column Floor Lamp\` \`HW-092-L5\` \`1 × 1 Cell\`); right 7 columns inspect the active piece photograph and dimensions with \`"Inspect in Room Studio"\`.
3. **Interactive 12 × 8 Room Design Studio (\`RoomStudio.tsx\`, \`RoomCanvas.tsx\`, \`FurnitureControls.tsx\`)** — Section \`#room-studio\` (\`02 / INTERACTIVE ROOM DESIGN STUDIO\`, \`REF. 12-ROOM-FLOOR-PLAN\`). Pairs \`<RoomCanvas />\` (\`768×600\` interactive SVG drafting sheet with \`12 × 8\` \`48px\` grid, column numerals \`01–12\`, row letters \`A–H\`, reserved \`blockedCells\` for service fixture & entry clearance, hover placement validity ghost, collision highlights, and \`"VIEW STATIC CAD SHEET"\` toggle showing \`12-room-floor-plan.svg\`) with \`<FurnitureControls />\` (5 module buttons, 4-way directional nudge, \`90°\` rotate button, 3 \`ROOM_PRESETS\`—\`Canonical\`, \`Reading Sanctuary\`, \`Architect’s Atelier\`—live \`openPercentage\`, \`"Reset"\`, and \`"Copy Schedule"\`).
4. **Featured Objects & Material Palette (\`FeaturedObjects.tsx\`)** — Section \`#materials\` (\`03 / FEATURED OBJECTS & MATERIAL PALETTE\`, \`ARCHIVE 092-M\`). Displays three tactile \`MATERIAL_STUDIES\` (\`MAT-W07\` Oiled Quartersawn Walnut & Oak, \`MAT-F09\` Powder-Blue Architectural Wool Weave, \`MAT-S08\` Warm Mineral Lime & Travertine Finish) pairing close-up material swatches with isolated furniture cutouts and quick-select studio actions.
5. **Design Philosophy & Joinery Craft (\`DesignPhilosophy.tsx\`)** — Section \`#about\` (\`04 / DESIGN PHILOSOPHY & JOINERY CRAFT\`). Full-width \`16:9\` lifestyle studio plate (\`FIG. 04\`) above an asymmetric joinery study (\`FIG. 05 — THREE-WAY INTERLOCKING TIMBER JOINT\`), \`"THE HOME AS AN EVOLVING COMPOSITION."\`, and three hairline editorial tenets.
6. **Final Transition & Inquiry Dossier (\`FinalTransition.tsx\`)** — Section \`#transition\` over \`13-collection-room-scene.jpg\` with \`"MAKE ROOM FOR WHAT MATTERS."\`, \`"DESIGN YOUR SPACE"\` + \`"EXPLORE THE COLLECTION"\` links, and an expandable local inquiry dossier (\`#studio-inquiries\`) validating name and email client-side without network calls.
7. **Measured Architectural Footer (\`HollowayFooter.tsx\`)** — \`#F3EFE6\` ground topped by a full-width rule with 5 vertical ruler ticks, oversized \`"HOLLOWAY"\` wordmark (\`"OBJECTS FOR THE SPACES WE LIVE IN."\`), and 3 navigation columns (\`01 / EXPLORE\`, \`02 / INFORMATION\`, \`03 / CONNECT\`).

## Interactive Mechanics & Logic

- **Collision & Wall-Kick Engine (\`lib/holloway/collision.ts\`):**
  - \`getFootprint\` swaps \`widthCells\` and \`heightCells\` for \`90°\` / \`270°\` rotations; \`validatePlacement\` enforces \`0..12 × 0..8\` bounds (\`out-of-bounds\`), \`blockedCells\` (\`blocked-cell\`: \`[9,0]\`, \`[10,0]\` service fixture and \`[0,6]..[1,7]\` entry clearance), and non-overlapping footprints (\`module-overlap\`).
  - \`rotatePieceWithKick\` tries in-place \`90°\` clockwise rotation followed by 6 architectural wall-kick offsets (\`[-1,0]\`, \`[0,-1]\`, \`[1,0]\`, \`[0,1]\`, \`[-2,0]\`, \`[0,-2]\`).
  - \`calculateRoomMetrics\` computes \`totalCells\` (\`96\`), \`blockedCount\` (\`6\`), \`occupiedCount\`, \`openCount\`, and \`openPercentage\`; \`formatConfigurationSummary\` outputs a monospaced \`NO. 092\` schedule.
- **Studio State & Hydrated Floor Plan (\`lib/holloway/useRoomStudio.ts\`, \`floorPlan.ts\`):** Fetches \`/templates/holloway/holloway/12-room-floor-plan.data.json\` on mount, normalizes via \`normalizeFloorPlanData\` (guaranteeing all 5 pieces including \`lamp\`), and exposes keyboard controls (\`ArrowUp\`/\`Down\`/\`Left\`/\`Right\` nudge, \`R\` rotate, \`Escape\` clear selection).

## Motion & Fallbacks

- **Reduced Motion (\`holloway.css\`):** \`@media (prefers-reduced-motion: reduce)\` sets \`scroll-behavior: auto\` and collapses \`.animate-hw-reveal*\` durations/transitions to \`0.01ms\`.
- **JSON & Static Fallbacks:** If fetching \`12-room-floor-plan.data.json\` fails, \`useRoomStudio\` seamlessly uses \`DEFAULT_FLOOR_PLAN\`; \`RoomCanvas\` toggles to \`12-room-floor-plan.svg\` on demand.

## Assets, Structure & Verification

- **Files (\`src/app/(holloway)/\`):** \`layout.tsx\`, \`holloway/{page.tsx,holloway.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`holloway/components/holloway/{HollowayPage,HollowayNav,HollowayHero,CollectionOverview,RoomStudio,RoomCanvas,FurnitureControls,FeaturedObjects,DesignPhilosophy,FinalTransition,HollowayFooter}.tsx\`, \`holloway/lib/holloway/{collision.ts,collision.test.ts,floorPlan.ts,useRoomStudio.ts}\`, and \`public/templates/holloway/holloway/*\` (\`00\`–\`13\` scenes, alpha cutouts, textures, \`12-room-floor-plan.data.json\`, \`12-room-floor-plan.svg\`).
- **Unit & E2E Tests:** \`collision.test.ts\` verifies footprint rotation, all 3 \`ROOM_PRESETS\` validity, out-of-bounds/blocked/overlap rejection, \`rotatePieceWithKick\` wall kick on \`shelf\`, \`normalizeFloorPlanData\`, and \`calculateRoomMetrics\` (\`96\` total, \`6\` blocked, \`15\` occupied, \`75\` open); \`tests/e2e/holloway.spec.ts\` checks \`/templates/holloway\` load, \`390×844\` overflow \`<= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const FORUM_PROMPT = `# Prompt: rebuild "FORUM" (a celestial dithered revenue-intelligence system with 2.5D Three.js monolith & signal board)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** revenue-intelligence product showcase at \`/forum\` inside \`src/app/(forum)/\`, using **Three.js (\`three\`)**, **GSAP (\`gsap\` + \`@gsap/react\` + \`ScrollTrigger\`)**, **Motion (\`motion/react\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom three gsap @gsap/react motion lucide-react\`. Keep all routes, components, and state self-contained inside \`src/app/(forum)/\` with WebP/image plates in \`public/templates/forum/\` and zero external CRM/API connections.

**Central visual concept:** A celestial, precision-ruled observatory aesthetic for **FORUM** pairing deep obsidian \`#0E100C\` and dark slate \`#171814\` chambers with warm archival khaki \`#B9B28A\`, darkened olive \`#8C876B\`, pale bone \`#D7D1B8\`, and high-contrast ivory \`#F6F3EA\` (\`#000000\`/\`#FFFFFF\` pure shader limits). Features a sticky ruled top bar (\`ForumHeader\`), a real-time **2.5D Three.js Monolith & Solar Eclipse** rendered through a 5-tone \`8x8\` Bayer ordered-dither shader layered over \`02-hero-monolith-clean.webp\` (\`HeroMonolith\` inside \`ForumHero\`), a scroll-scrubbed 72-node noise-to-constellation SVG (\`SignalManifesto\`), a 3-plate \`FeatureGallery\` with detail modals, a \`235vh\` scroll-scrubbed \`IntelligenceEngine\`, an interactive client-side CRM/inbox \`SignalBoardDemo\` simulator with \`ResizeObserver\` SVG connectors, a panoramic \`WideFieldInterlude\`, and a rotating-aperture \`ForumFinale\` + 4-column ruled \`ForumFooter\`.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\` & \`DESIGN.md\`):** Title \`"FORUM — Revenue Intelligence System"\`, description \`"One intelligent system for your contacts, conversations, pipeline, and next move. An OpenLanding interactive product concept."\`, viewport \`themeColor: "#171814"\`, \`html\` \`dark scroll-smooth\`, \`body\` \`bg-[#0E100C] text-[#F6F3EA] antialiased selection:bg-[#B9B28A] selection:text-[#0E100C]\`.
- **Palette (\`forum.css\` & \`DESIGN.md\`):**
  - \`--forum-black: #0E100C\` (primary dark obsidian canvas, header/footer backdrop, lowest Bayer dither tone)
  - \`--forum-ink: #171814\` (charcoal panel surface, manifesto ink on ivory, control bar surface)
  - \`--forum-khaki: #B9B28A\` (celestial khaki accent, active underlines, secondary headlines, \`.reg-cross\` crosshair marks, hairline borders \`rgba(185, 178, 138, 0.38)\`)
  - \`--forum-khaki-dark: #8C876B\` (index labels, muted technical metadata, mid-low Bayer dither tone)
  - \`--forum-ivory: #F6F3EA\` (primary light ink on dark surfaces, Chapter 02 editorial background)
  - \`--forum-pale: #D7D1B8\` (inactive nav links & subtle technical labels)
- **Typography (\`layout.tsx\` & \`forum.css\`):** Load \`Doto\` (variable \`--font-forum-doto\`, \`axes: ["ROND"]\`), \`IBM_Plex_Mono\` (\`400\`, \`500\`, \`--font-forum-mono\`), and \`Plus_Jakarta_Sans\` (\`400\`, \`500\`, \`600\`, \`--font-forum-sans\`) via \`next/font/google\` (\`display: "swap"\`). Define \`.font-doto-hero\` (\`font-weight: 850\`, \`ROND 10\`), \`.font-doto-display\` (\`800\`, \`ROND 5\`), \`.font-doto-ui\` (\`700\`, \`ROND 0\`), \`.font-doto-body\` (\`500\`, \`ROND 15\`), \`.font-mono-tech\` (\`tabular-nums\`), \`.font-prose-support\`, \`.reg-cross\` (\`11x11\` crosshair CSS marks), \`.dither-grid-dark\`, and \`.dither-grid-ivory\`.

## Layout & Architecture

- **Root Shell (\`ForumPage.tsx\` inside \`ForumApp.tsx\`):** Tracks \`activeSection\` across \`['top', 'about', 'platform', 'intelligence', 'demo', 'vision', 'final']\` via \`useSectionSpy\`, shares \`demoCategory\` (\`SignalFilterCategory\`) from \`FeatureGallery\` into \`SignalBoardDemo\`, and increments \`resetTriggerCount\` from \`ForumFooter\`.
- **Resilient Media & Accessible Dialogs (\`ResilientImage.tsx\`, \`AccessibleDialog.tsx\`, \`MagneticButton.tsx\`, \`PointerTiltPlate.tsx\`):** \`FORUM_ASSETS\` (\`lib/forum/assets.ts\`) maps production plates under \`/templates/forum/forum/\` (\`02-hero-monolith-clean.webp\`, \`03-card-signal-observatory.webp\`, \`04-card-network-field.webp\`, \`05-card-command-interface.webp\`, \`06-card-orbital-archive.webp\`, \`07-card-alignment-engine.webp\`, \`08-divider-wide.webp\`) with root \`/templates/forum/\` fallbacks.

## Sections

1. **Ruled Sticky Header & Mobile Drawer (\`ForumHeader.tsx\`, \`ForumLogo.tsx\`)** — \`sticky top-0 z-40\` \`72px/80px\` bar divided by vertical \`#B9B28A/38\` rules with stepped-pixel \`ForumLogo\`, 4 \`Doto\` uppercase links (\`PLATFORM\`, \`INTELLIGENCE\`, \`WORKFLOWS\`, \`ABOUT\`) with \`scaleX\` active underline, \`"EXPLORE PLATFORM"\` and \`"VIEW DEMO"\` \`MagneticButton\` CTAs, and \`Escape\`-dismissible mobile menu (\`#forum-mobile-nav\`).
2. **Hero & Real-Time 2.5D Three.js Monolith (\`ForumHero.tsx\`, \`HeroMonolith.tsx\`)** — Section \`#top\` pairing \`02-hero-monolith-clean.webp\` (LCP image & fallback) with \`HeroMonolith\` (idle-loaded on fine-pointer desktops \`>= 768px\`), split-line \`"TURN EVERY / SIGNAL INTO / MOMENTUM."\` \`font-doto-hero\` headline, \`"One intelligent system for your contacts, conversations, pipeline, and next move."\`, \`"EXPLORE FORUM"\` / \`"SEE THE SYSTEM"\` buttons, \`.reg-cross\` registration marks, and \`001 / SIGNAL SYSTEM\` bottom bar.
3. **Noise-to-Signal Editorial Manifesto (\`SignalManifesto.tsx\`)** — Section \`#about\` on \`#F6F3EA\` (\`#171814\` ink) animating \`generateManifestoDots(72)\` inside a \`720x320\` SVG from prime-harmonic dispersed noise (\`noiseX\`/\`noiseY\`) into a \`12x6\` constellation grid (\`gridX\`/\`gridY\`) via \`GSAP\` \`ScrollTrigger\` scrub or a manual toggle button.
4. **Three Signal Functions Gallery (\`FeatureGallery.tsx\`, \`FeaturePlate.tsx\`)** — Section \`#platform\` displaying 3 \`4:5\` interactive \`PointerTiltPlate\` cards (\`01 SIGNAL CAPTURE\` / \`CONTACT\`, \`02 PATTERN MAPPING\` / \`PIPELINE\`, \`03 DECISION SUPPORT\` / \`FOLLOW-UP\`) with \`GSAP\` entrance reveals, \`AccessibleDialog\` detail modal, and direct category jump into \`#demo\`.
5. **The Intelligence Engine Scroll Narrative (\`IntelligenceEngine.tsx\`)** — Section \`#intelligence\` using a \`235vh\` desktop sticky scroll (\`ScrollTrigger\` \`scrub: 0.25\` + manual phase tabs) stepping through \`01 / COLLECT\` (\`COLLECT THE RIGHT SIGNALS\`), \`02 / CONNECT\` (\`GIVE EVERY SIGNAL CONTEXT\`), and \`03 / ALIGN\` (\`MOVE WITH ONE CLEAR DIRECTION\`).
6. **Interactive Live Signal Board Simulator (\`SignalBoardDemo.tsx\`)** — Section \`#demo\` (\`#workflows\` alias) displaying \`"INTERACTIVE CONCEPT DEMO · SAMPLE DATA · NO LIVE CRM CONNECTION"\`, \`"FROM DETECTION TO DIRECTION."\`, \`"WHAT AM I SEEING?"\` dialog trigger, \`LayoutGroup\` category chips (\`ALL\`, \`CONTACT\`, \`PIPELINE\`, \`FOLLOW-UP\`, \`FORECAST\`), \`RECENT\` vs \`PRIORITY\` sort toggle, 4 selectable \`INITIAL_SIGNALS\` rows (\`SIG // 01-C\` through \`SIG // 04-R\`), \`ResizeObserver\`-measured SVG connector curve linking the selected row to the right-hand signal brief ledger, \`"REVIEWED"\`/\`"ACTIVE"\` status toggle, \`"Copy Brief"\` with \`execCommand\` fallback, and \`"Reset"\` control.
7. **Wide Field Interlude, Final Orbit & Ruled Footer (\`WideFieldInterlude.tsx\`, \`ForumFinale.tsx\`, \`ForumFooter.tsx\`)** — Section \`#vision\` (\`005 / THE WIDE FIELD\`, \`"THE BIGGER PICTURE / WAS ALWAYS THERE."\`) over panoramic \`08-divider-wide.webp\`; \`#final\` (\`006 / FINAL ORBIT\`, \`"READY TO TURN / EVERY SIGNAL / INTO MOMENTUM?"\`) beside a scroll-scrubbed rotating SVG aperture ring; and the 4-column \`ForumFooter\` (\`004 / END OF PAGE\`, \`EXPLORE\`, \`DISCOVER\`, and demo reset trigger).

## Interactive Mechanics & Logic

- **2.5D Monolith & Ordered Dither (\`lib/forum/monolithMath.ts\`, \`monolithScene.ts\`):** Builds stars (\`z -18\` to \`-24\`), an opaque black disc + additive corona shader eclipse (\`z -8\`) re-parked each frame onto the camera ray via \`coronaAnchor(camera, target, planeZ)\`, and a \`1 : 1.15 : 4.6\` (\`MONOLITH\`) \`BoxGeometry\` slab with procedural circuit-engraving bump/emissive maps (\`frameOffsetX\` framing). Renders to a half-float target and quantizes brightness with an \`8x8\` Bayer ordered-dither shader (\`ditherLevel\`) across 5 palette stops (\`#0E100C\`, ink/khaki mix, \`#8C876B\`, \`#B9B28A\`, \`#F6F3EA\`) on a \`2px\` cell grid.
- **CRM Signal Board Engine (\`lib/forum/demoData.ts\`):** \`filterAndSortSignals\` filters by category and sorts by \`recencyRank\` or \`priorityRank\`; \`resolveSelectedSignalId\` preserves selection or selects the first visible record; \`toggleSignalReviewStatus\` toggles \`'ACTIVE' | 'REVIEWED'\` immutably; \`formatSignalBriefForClipboard\` builds the clipboard summary with concept disclaimer; \`generateManifestoDots(72)\` deterministically computes scattered and grid coordinates.

## Motion & Fallbacks

- **Motion & GSAP (\`forum.css\`, \`lib/forum/motion.ts\`):** \`ForumHero\`, \`SignalManifesto\`, \`FeatureGallery\`, \`IntelligenceEngine\`, \`WideFieldInterlude\`, and \`ForumFinale\` register \`ScrollTrigger\` inside \`gsap.matchMedia()\` for cleanup on unmount.
- **Reduced Motion & Touch Fallbacks:** \`useReducedMotion\` + \`@media (prefers-reduced-motion: reduce)\` disable CSS/GSAP/Motion animations, force \`SignalManifesto\` into its ordered grid state, and skip \`HeroMonolith\` WebGL initialization (leaving \`02-hero-monolith-clean.webp\` crisp for LCP, touch devices, \`< 768px\` viewports, and WebGL-less environments).

## Assets, Structure & Verification

- **Files (\`src/app/(forum)/\`):** \`layout.tsx\`, \`forum/{page.tsx,ForumApp.tsx,forum.css,DESIGN.md,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`forum/components/forum/{AccessibleDialog,FeatureGallery,FeaturePlate,ForumFinale,ForumFooter,ForumHeader,ForumHero,ForumLogo,ForumPage,HeroMonolith,IntelligenceEngine,MagneticButton,PointerTiltPlate,ResilientImage,SignalBoardDemo,SignalManifesto,WideFieldInterlude}.tsx\`, \`forum/hooks/{useReducedMotion,useSectionSpy}.ts\`, \`forum/lib/forum/{assets,demoData,demoData.test,monolithMath,monolithMath.test,monolithScene,motion}.ts\`.
- **Unit & E2E Tests:** \`demoData.test.ts\` verifies \`filterAndSortSignals\`, \`resolveSelectedSignalId\`, \`toggleSignalReviewStatus\`, \`formatSignalBriefForClipboard\`, and \`generateManifestoDots\`; \`monolithMath.test.ts\` verifies \`frameOffsetX\`, \`coronaAnchor\`, \`ditherLevel\`, and \`MONOLITH\` proportions; \`tests/e2e/forum.spec.ts\` checks \`/templates/forum\`, \`390x844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\`.
`;

export const ORBITBEYOND_PROMPT = `# Prompt: rebuild "ORBIT & BEYOND" (a speculative 2045 lunar weekend expedition concept showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** cinematic speculative lunar hospitality landing page at \`/orbitbeyond\` inside \`src/app/(orbitbeyond)/\`, using **GSAP (\`gsap\` + \`gsap/ScrollTrigger\`)**, **Motion (\`motion/react\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom gsap motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(orbitbeyond)/\` with orbital photography and MP4 loop assets in \`public/templates/orbitbeyond/orbit-beyond/\` and zero real booking submissions.

**Central visual concept:** A deep-space orbital expedition showcase for **ORBIT & BEYOND (\`EST. 2045\`)** set on obsidian void (\`#030812\`) and midnight navy (\`#091525\`), illuminated by Earthlight Cyan (\`#8DE9FF\`), Mission Blue (\`#178CFA\`), and Habitat Warmth (\`#F6C98C\`) behind frosted \`.liquid-glass\` HUD capsules. Combines a full-viewport muted looping lunar arrival video (\`CinematicMedia\`) with teaser modal, a 3-stage scroll-linked cislunar departure ledger, a 3-zone panoramic Habitat Explorer, a 72-hour three-day itinerary tablist, two lunar excursions with detail modals, an interactive Mission Configurator generating exportable/copyable concept briefs (\`CONCEPT DEMO / NO BOOKING CREATED\`), and an Earthrise footer.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"ORBIT & BEYOND — 2045 Lunar Weekend Concept"\`, description \`"Standalone cinematic concept experience for ORBIT & BEYOND, a speculative 2045 lunar weekend expedition company in the OpenLanding collection."\`, viewport \`themeColor: "#030812"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, \`body\` \`bg-[#030812] text-[#EDF6FD] antialiased selection:bg-[#178CFA]/30 selection:text-[#EDF6FD]\`.
- **Palette (\`orbitbeyond.css\`):**
  - \`--bg-deep-space: #030812\` (primary void canvas & modal backdrop)
  - \`--bg-midnight-navy: #091525\` (card/viewport fallback & subtle glass button base)
  - \`--bg-lunar-shadow: #1E2A36\` (dark basalt secondary surface)
  - \`--text-frost-white: #EDF6FD\` (primary crisp HUD & headline ink)
  - \`--text-regolith-silver: #AAB7C4\` (secondary body & metadata ink)
  - \`--accent-earth-cyan: #8DE9FF\` (HUD eyebrows, SVG orbital arcs, focus rings, italic horizon accents)
  - \`--accent-mission-blue: #178CFA\` (primary pill CTA fill & active tab indicators; \`#2298FF\` hover lift)
  - \`--accent-habitat-warmth: #F6C98C\` (2700K interior callouts, habitat section tags, and concept planner qualifier)
- **Typography (\`layout.tsx\` & \`orbitbeyond.css\`):** Load \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`) and \`Instrument_Serif\` (\`weight: "400"\`, \`style: ["normal", "italic"]\`, \`--font-instrument-serif\`) via \`next/font/google\`. Map \`--font-sans\` (\`.font-display-sans\`), \`--font-serif\` (\`.font-editorial-serif\`), and \`--font-mono: 'IBM Plex Mono', ...\` (\`.font-hud-mono\` with \`tabular-nums\`).
- **Liquid Glass Surface (\`orbitbeyond.css\`):** \`.liquid-glass\` applies \`backdrop-filter: blur(10px) saturate(1.12)\` over \`rgba(255, 255, 255, 0.035)\` with \`rgba(9, 21, 37, 0.88)\` fallback when backdrop blur is unsupported, plus a \`::before\` \`1.4px\` gradient rim mask.

## Layout & Architecture

- **Root Shell (\`OrbitBeyondPage.tsx\` via \`OrbitbeyondApp.tsx\` & \`page.tsx\`):** Holds \`missionPlan: MissionPlan\` (\`DEFAULT_MISSION_PLAN\`), \`prefersReducedMotion\` (\`usePrefersReducedMotion\`), and \`configuratorHeadingRef\` (\`tabIndex={-1}\` focus target on CTA scroll). Renders \`<OrbitHeader />\`, \`<main>\` (\`<LunarHero />\`, \`<DepartureJourney />\`, \`<HabitatExplorer />\`, \`<SeventyTwoHours />\`, \`<LunarExperiences />\`, \`<MissionConfigurator />\`), and \`<FinalHorizon />\` inside \`max-w-[1440px]\` containers.
- **Glass Button (\`GlassButton.tsx\`):** Supports \`variant="primary" | "glass" | "subtle"\` and \`size="sm" | "md" | "lg"\`, adding a pointer-tracked cyan radial glint (\`120px circle\`) and \`motion.button\` scale feedback (\`1.025\` / \`0.985\`) when reduced motion is off.

## Sections

1. **Fixed HUD Header & Mobile Menu (\`OrbitHeader.tsx\`)** — Fixed header transitioning past \`36px\` scroll (\`bg-[#030812]/72 backdrop-blur-md\`). Displays an animated SVG orbiting-ring emblem + \`"ORBIT & BEYOND"\` (\`#lunar-arrival\`), 4 desktop links (\`THE JOURNEY\` -> \`#the-journey\`, \`THE STAY\` -> \`#the-habitat\`, \`EXPERIENCE\` -> \`#lunar-experiences\`, \`MISSION PREVIEW\` -> \`#mission-configurator\`), \`"RESERVE"\` primary pill, and a mobile menu toggle (\`Escape\` & click-outside close).
2. **Lunar Arrival Video Hero (\`LunarHero.tsx\`, \`CinematicMedia.tsx\`)** — Section \`#lunar-arrival\` (\`min-h-[100svh]\`) layering clean poster \`/templates/orbitbeyond/orbit-beyond/01-hero-lunar-clean.webp\` underneath a muted looping \`<video>\` (\`02-hero-lunar-loop.mp4\`) auto-paused by \`IntersectionObserver\`, \`visibilitychange\`, reduced motion, or an open teaser modal. Displays \`"EST. 2045"\` and \`"MISSION PREVIEW / CONCEPT"\` HUD pills, \`"BOOK YOUR WEEKEND / ON THE MOON."\`, \`"RESERVE YOUR SEAT"\` + \`"WATCH TEASER"\` (opening an accessible \`role="dialog"\` video modal with fallback to \`#the-journey\` if video fails), and \`"SCROLL ↓"\`. Scroll scrubs foreground copy down (\`yPercent: 18\`, \`scale: 0.94\`, \`opacity: 0.12\`).
3. **Cislunar Departure Ledger (\`DepartureJourney.tsx\`)** — Section \`#the-journey\` (\`01 · THE DEPARTURE\`, \`"A LITTLE FURTHER FROM ORDINARY."\`) pairs a 4-column \`role="tablist"\` (\`DEPARTURE_STAGES\`: \`01 / LAUNCH\` \`410 KM LEO\` \`7.67 KM/S\` \`T+00:42\`, \`02 / TRANSFER\` \`192,400 KM\` \`1.42 KM/S\` \`T+09:15\`, \`03 / ARRIVAL\` \`0.0 KM\` \`0.166 G\` \`T+14:00\`) with an 8-column \`/templates/orbitbeyond/orbit-beyond/03-orbital-transit.webp\` viewport and SVG trajectory markers synced to \`ScrollTrigger\` progress until manual tab selection.
4. **Panoramic Habitat Explorer (\`HabitatExplorer.tsx\`)** — Section \`#the-habitat\` (\`02 · THE HABITAT\`, \`"YOUR WINDOW TO EVERYTHING."\`, \`"Home, but somewhere entirely new."\`) provides pill tabs and coordinate pins over \`/templates/orbitbeyond/orbit-beyond/04-habitat-interior.webp\` for 3 \`HABITAT_HOTSPOTS\` (\`01 / EARTHRISE LOUNGE\` \`25%, 68%\` \`2700K Amber Coves\`, \`02 / SLEEP POD\` \`48%, 49%\` \`Dual-tier acoustic berths\`, \`03 / OBSERVATION DECK\` \`83%, 46%\` \`160° Field of View\`), scaling the rounded frame from \`0.93\` (\`40px\` radius) to \`1\` (\`28px\` radius) on scroll.
5. **72-Hour Lunar Weekend Itinerary (\`SeventyTwoHours.tsx\`)** — Section \`#seventy-two-hours\` (\`03 · 72 HOURS\`, \`"72 HOURS. AN ENTIRELY NEW PERSPECTIVE."\`) pairs a 4-column vertical timeline tablist (\`ITINERARY_DAYS\`: \`DAY 01 / LANDING\` \`Arrival Under a Blue Moon\`, \`DAY 02 / EXPLORE\` \`Across the Silent Crater Rim\`, \`DAY 03 / RETURN\` \`Earthward Horizon & Ascent\`) with an animated \`#178CFA\` progress rail and an 8-column \`AnimatePresence\` clip-path stage showing photography, elevation, and 3 timed highlights per day.
6. **Beyond the Dome Excursions (\`LunarExperiences.tsx\`)** — Section \`#lunar-experiences\` (\`04 · BEYOND THE DOME\`, \`"THE SURFACE IS JUST THE BEGINNING."\`) showcases two alternating 12-column plates (\`LUNAR_EXPERIENCES\`: \`01 · SURFACE EXCURSION\` \`LOW-GRAVITY WALK\` with dashed \`#8DE9FF\` crater-ridge SVG overlay and \`05-lunar-rover-excursion.webp\`, and \`02 · HABITAT SANCTUARY\` \`THE EARTHRISE LOUNGE\` with \`#F6C98C\` reticle and \`04-habitat-interior.webp\`), each opening a detail modal or pre-configuring \`MissionConfigurator\` via \`onSelectForMission\`.
7. **Interactive Mission Configurator & Dossier Modal (\`MissionConfigurator.tsx\`, \`MissionPreviewDialog.tsx\`)** — Section \`#mission-configurator\` (\`05 · YOUR MISSION\`, \`"MAKE THE WEEKEND YOURS."\`) displays \`"ILLUSTRATIVE MISSION PLANNER — NO REAL FLIGHTS OR BOOKINGS."\` and a tilt-scrubbed (\`rotateX: 4deg -> 0deg\`) \`.liquid-glass\` console. Visitors toggle \`style\` (\`EARTHRISE RETREAT\` vs \`CRATER EXPLORER\`), \`party\` (\`1\`, \`2\`, \`4\`), \`nights\` (\`2\` / \`48 HRS\` vs \`3\` / \`72 HRS\`), and \`roverWalk\` (\`4.2 KM\`), updating the live preview photo, SVG orbital profile, \`scheduleOutline\`, clipboard copy (\`formatMissionBriefText\`), reset (\`DEFAULT_MISSION_PLAN\`), and \`MissionPreviewDialog\` (which supports copying or \`.txt\` download of \`orbit-beyond-2045-<code >.txt\`).
8. **The Final Horizon Footer (\`FinalHorizon.tsx\`)** — Footer \`#final-horizon\` (\`06 · THE FINAL HORIZON\`, \`"SEE YOU ON THE other side."\`) frames \`/templates/orbitbeyond/orbit-beyond/06-final-earthrise.webp\` with scroll parallax (\`scale: 1.07\` -> \`1\`, \`yPercent: 6\` -> \`0\`), dashed orbital arc SVG, \`"PREVIEW YOUR MISSION"\` CTA, and bottom navigation grid.

## Interactive Mechanics & Logic

- **Pure Mission Planner Module (\`lib/orbit-beyond/mission.ts\`):** Exports \`DEFAULT_MISSION_PLAN\`, \`deriveMissionDetails(plan)\` (computing \`styleCode\` \`OB-2045-RET\` / \`OB-2045-EXP\`, \`cabinAllocation\`, \`durationLabel\` \`48\`/\`72\` hours, \`orbitalApogee\` \`96 KM\` / \`118 KM\`, \`surfaceSector\`, and 3-step \`scheduleOutline\`), and \`formatMissionBriefText(plan)\` embedding \`"STATUS: CONCEPT DEMO / NO BOOKING CREATED"\` and \`"ILLUSTRATIVE MISSION PLANNER — NO REAL FLIGHTS OR BOOKINGS."\`.

## Motion & Fallbacks

- **Reduced Motion (\`lib/orbit-beyond/motion.ts\`):** \`usePrefersReducedMotion\` subscribes to \`(prefers-reduced-motion: reduce)\` and passes \`MOTION_TIMINGS\` (\`microHover: 0.22\`, \`disclosure: 0.48\`, \`editorialMask: 0.82\`, \`heroSequenceTotal: 1.45\`) and \`MOTION_EASINGS\` (\`cinematicOut: [0.16, 1, 0.3, 1]\`). When active, background hero video stays paused on \`01-hero-lunar-clean.webp\`, GSAP \`ScrollTrigger\` transforms are skipped, and \`Motion\` transitions snap cleanly.
- **Media Fallbacks:** \`LunarHero\`, \`CinematicMedia\`, \`DepartureJourney\`, \`HabitatExplorer\`, and \`FinalHorizon\` support primary and alternate asset paths (\`ORBIT_ASSETS\`) plus clean architectural SVG/label fallbacks if media fails to load.

## Assets, Structure & Verification

- **Files (\`src/app/(orbitbeyond)/\`):** \`layout.tsx\`, \`orbitbeyond/{page.tsx,OrbitbeyondApp.tsx,orbitbeyond.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`orbitbeyond/components/orbit-beyond/{CinematicMedia,DepartureJourney,FinalHorizon,GlassButton,HabitatExplorer,LunarExperiences,LunarHero,MissionConfigurator,MissionPreviewDialog,OrbitBeyondPage,OrbitHeader,SeventyTwoHours}.tsx\`, \`orbitbeyond/lib/orbit-beyond/{assets,data,mission,mission.test,motion}.ts\`, and media under \`public/templates/orbitbeyond/orbit-beyond/\` (\`01-hero-lunar-clean.webp\`, \`02-hero-lunar-loop.mp4\`, \`03-orbital-transit.webp\`, \`04-habitat-interior.webp\`, \`05-lunar-rover-excursion.webp\`, \`06-final-earthrise.webp\`) plus \`public/templates/orbitbeyond/preview-1600.webp\`.
- **Unit & E2E Tests:** \`src/app/(orbitbeyond)/orbitbeyond/lib/orbit-beyond/mission.test.ts\` checks \`DEFAULT_MISSION_PLAN\`, \`deriveMissionDetails\`, \`formatMissionBriefText\` disclaimer/fields, and \`ORBIT_ASSETS\` / data array counts; \`tests/e2e/orbitbeyond.spec.ts\` checks \`/templates/orbitbeyond\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const POSTMARK_PROMPT = `# Prompt: rebuild "POSTMARK" (a tactile travel-memory journal & digital postcard composer)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** tactile travel-memory journal and postcard composer at \`/postmark\` inside \`src/app/(postmark)/\`, using **GSAP (\`gsap\` + \`ScrollTrigger\`)**, **Motion (\`motion/react\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom gsap motion lucide-react\`. Keep all routes, styles, logic, and components self-contained inside \`src/app/(postmark)/\` with WebP imagery in \`public/templates/postmark/postmark/\` and zero external persistence.

**Central visual concept:** A warm correspondence-desk editorial experience for **POSTMARK** (\`"Collect Places. Keep Stories."\`) rendered on archival linen \`#F7F1E8\`, ivory \`#FFF9EF\`, and parchment \`#E8DDCA\` surfaces with espresso \`#5A3528\` hairlines, charcoal \`#25292C\` ink, and coral-vermilion \`#D85743\` / \`#AD4837\` postal stamps. Opens with a 3D perspective \`EnvelopeEntry\` flap sequence that peels away into \`HeroDesk\`, followed by a torn-paper \`KeepsakeManifesto\`, a desktop-pinned 3-stage \`PostcardBuilderStory\` (\`Choose\` → \`Write\` → \`Stamp\`) with live \`PostcardPreviewDialog\`, an illustrated \`MemoryMap\` with curved Bezier flight arcs, a pointer-draggable \`StampDesk\` with ink cancellation rings, a 4-card flippable \`TravelFilmstrip\`, and \`FinalLetterFooter\` with perforated paper edge and locally validated postal preview form.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"POSTMARK — Collect Places. Keep Stories."\`, description \`"A tactile travel-memory journal for saving photos, locations, handwritten memories, and creating collectible digital postcards."\`, viewport \`themeColor: "#F7F1E8"\`, \`<noscript>\` hiding \`[data-envelope-overlay]\`, \`body\` \`antialiased\` overridden by \`postmark.css\` (\`background-color: var(--pm-paper); color: var(--pm-ink)\`).
- **Palette (\`postmark.css\` & \`sampleMemories.ts\`):**
  - Paper & surface ramp: \`--pm-paper: #F7F1E8\`, \`--pm-hero-paper: #F8F3EA\`, \`--pm-ivory: #FFF9EF\`, \`--pm-parchment: #E8DDCA\`, \`--pm-tan: #D8BD96\`, \`.pm-grid-scrap\` \`#FAF4E8\`, \`#EFE3CC\`, \`#EFE4D1\`, \`#F4EAD8\`, \`#F4EBDD\`, \`#FBF1E6\`, \`#FFF8EC\`, \`#DFC59E\`
  - Ink & espresso tones: \`--pm-ink: #25292C\`, \`--pm-ink-muted: #52565A\`, \`--pm-brown: #5A3528\`, \`#3B2318\` closing serif headline
  - Postal & stamp accents: \`--pm-red: #D85743\`, \`--pm-red-deep: #AD4837\`, \`--pm-peach: #F2C7A3\`, \`--pm-sky: #8FC3E6\`, \`--pm-butter: #F4E07A\`, \`--pm-teal: #77978B\`, \`#4F7893\` Par Avion airmail stripe, \`#E6EEF0\` map sea tint
- **Typography (\`layout.tsx\` & \`postmark.css\`):** Load \`Fraunces\` (\`--font-fraunces\`, \`.font-editorial\` with \`"SOFT" 30, "WONK" 0\`), \`DM_Sans\` (\`--font-dm-sans\`, \`.font-ui\`), and \`Caveat\` (\`--font-caveat\`, \`.font-hand\`) via \`next/font/google\`.
- **Tactile Utilities (\`postmark.css\`):** \`.pm-paper-grain\` (inline SVG \`fractalNoise\`), \`.pm-ruled-paper\` (\`32px\` lines), \`.pm-grid-scrap\` (\`18px\` grid), \`.pm-airmail-band\` (\`-45deg\` \`#D85743\`/\`#FFF9EF\`/\`#4F7893\`), \`.pm-washi-stripe\`, \`.pm-washi-sage\`, \`.pm-photo-print\`, \`.pm-postcard-sheet\`, \`.pm-flip-scene\`/\`.pm-flip-inner.is-flipped\`, and \`@keyframes pm-stamp-ripple\`.

## Layout & Architecture

- **Root Shell (\`PostmarkApp.tsx\`):** Coordinates \`introReady\` and \`introFinished\` between \`EnvelopeEntry\`, \`PostmarkHeader\`, and \`HeroDesk\`. Checks \`shouldSkipEntryIntro()\` (\`prefers-reduced-motion: reduce\`, \`?autostart=1\`, or \`?skipIntro=1\`) on mount to bypass the envelope overlay immediately, calls \`ensureGsapRegistered()\`, and invokes \`ScrollTrigger.refresh()\` after intro completion.

## Sections

1. **Opening Envelope Sequence & Header (\`EnvelopeEntry.tsx\`, \`PostmarkHeader.tsx\`)** — 3D perspective \`EnvelopeEntry\` stamps a \`PostalCancellationSeal\`, draws SVG cancellation arcs, rotates \`.pm-envelope-flap-hinge\` (\`rotateX: 168\`), hands off to \`HeroDesk\`, and peels upward (\`Escape\`-dismissible). \`PostmarkHeader\` locks \`POSTMARK\` + seal, 4 desktop links (\`Features\`, \`Destinations\`, \`Journal\`, \`Download\`), \`"Start Your Journal"\` \`PaperButton\`, and accessible mobile drawer.
2. **Correspondence Hero Desk (\`HeroDesk.tsx\`)** — Section \`#top\` pairing \`"TRAVEL MEMORIES, BEAUTIFULLY KEPT"\` eyebrow, two-line \`"COLLECT PLACES. / KEEP STORIES."\` \`Fraunces\` lockup, \`"Start Your Journal"\` / \`"See How It Works"\` CTAs, and an animated bottom SVG travel route + glider over \`02-hero-postmark-clean.webp\` masked via \`.pm-hero-art-blend\` with pointer-reactive \`PAR AVION\` cancellation mark.
3. **The Keepsake Manifesto (\`KeepsakeManifesto.tsx\`)** — Section \`#manifesto\` topped with a torn-paper SVG edge, scroll-scrubbed clip-path wipes (\`"THE TRIP ENDS. / THE STORY DOESN’T."\`), hand-drawn \`#D85743\` underline beneath \`"moments between destinations"\`, continuous SVG route + paper airplane, and 3 tilted \`MANIFESTO_NOTES\` cards (\`01 · THE PLACE\`, \`02 · THE FEELING\`, \`03 · THE LITTLE DETAIL\`).
4. **Interactive Postcard Builder (\`PostcardBuilderStory.tsx\`, \`PostcardPreviewDialog.tsx\`)** — Section \`#features\` pinning on desktop (\`min-width: 901px\`, \`end: '+=255%'\`) across 3 stages (\`STEP 01 Choose\`, \`STEP 02 Write\`, \`STEP 03 Stamp\`) with clickable stage tabs (\`1/3\`, \`2/3\`, \`3/3\`). Lets visitors switch 3 \`DESTINATION_LIST\` cities (\`Lisbon\` \`PM-LIS-014\`, \`Kyoto\` \`PM-KYO-089\`, \`Copenhagen\` \`PM-CPH-042\`), 3 \`PHOTO_STYLES\` (\`Harbor Overlook\`, \`Quiet Timber Street\`, \`Corner Café Terrace\`), 3 \`STAMP_DEFINITIONS\` (\`Atlantic Harbor\` \`24c\`, \`Cedar & Ridge\` \`38c\`, \`Northern Crossing\` \`50c\`), edit a \`180\`-character \`Caveat\` handwritten note (\`getRemainingNoteChars\`), copy/reset, or open \`PostcardPreviewDialog\`.
5. **Illustrated Memory Atlas (\`MemoryMap.tsx\`)** — Section \`#destinations\` (\`"03 · Illustrated Memory Atlas · Illustrative Demo Map"\`, \`"A line on a map. / A thousand stories around it."\`) displaying a 2D tiltable SVG map linking \`Lisbon\`, \`Copenhagen\`, and \`Kyoto\` via \`computeCurvedRouteGeometry\` flight arcs + animated paper plane and synchronized story excerpt card.
6. **Tactile Stamp Desk Workshop (\`StampDesk.tsx\`, \`SVGStamp.tsx\`)** — Section \`#stamp-desk\` (\`"04 · The Stamp Desk · Tactile SVG Workshop"\`, \`"GIVE EVERY MEMORY ITS MARK."\`) where 3 \`DESK_STAMPS\` (\`LISBOA · 14 OCT\`, \`KYOTO · 03 NOV\`, \`KØBENHAVN · 22 JUN\`) can be dragged via pointer events (\`isPointInPostageZone\` with \`32px\` magnet margin) or stamped via button onto the postcard corner with \`.pm-stamp-ripple-ring\` cancellation feedback and \`"Reset Desk"\`.
7. **Archival Travel Filmstrip (\`TravelFilmstrip.tsx\`)** — Section \`#journal\` (\`"05 · Archival Travel Filmstrip · A Collection of Somewhere"\`, \`"Every postcard is a way back."\`) scrolling horizontally under a desktop pin (\`min-width: 960px\`) across 4 \`FILMSTRIP_VIGNETTES\` (\`01 / THE HARBOR\`, \`02 / THE QUIET STREET\`, \`03 / THE LONG WAY HOME\`, \`04 / A PLACE TO RETURN TO\`) with 3D \`is-flipped\` front/back card rotation and \`01\`–\`04\` + Prev/Next controls.
8. **Final Letter CTA, Perforated Trail & Footer (\`FinalLetterFooter.tsx\`)** — Section \`#download\` featuring fanned \`memoryMap\` + \`postcardBuilder\` prints over an airmail envelope (\`TICKET · 8F77199\`), \`"Your memories belong in a beautiful place."\`, illustrative store/guide/story/privacy disclosures, perforated torn-paper SVG transition, locally validated \`validateDemoEmail\` postal preview form, and \`"Back to top"\` button.

## Interactive Mechanics & Logic

- **Pure Postmark Engine (\`lib/postmark/logic.ts\`, \`sampleMemories.ts\`):**
  - \`getBuilderStageFromProgress\` maps scroll progress \`[0..1]\` onto 3 dwell plateaus (\`0.00–0.30\` Stage \`0\` / \`1/3\`, \`0.33–0.64\` Stage \`1\` / \`2/3\`, \`0.67–1.00\` Stage \`2\` / \`3/3\`) with \`stageWeights\`; \`getProgressForBuilderStage\` resolves manual stage clicks to \`[0.14, 0.48, 0.84]\`.
  - \`sanitizePostcardNote\` normalizes \`\\r\\n\` and clamps to \`POSTCARD_NOTE_MAX_LENGTH\` (\`180\`), paired with \`getRemainingNoteChars\`.
  - \`selectBuilderDestination\` updates default photo/stamp while optionally preserving custom notes (\`preserveCustomNote\`).
  - \`isPointInPostageZone\` performs hit-testing with configurable \`magnetMarginPx\` (\`28\` default / \`32\` in \`StampDesk\`); \`computeCurvedRouteGeometry\` generates quadratic Bezier paths, \`(x, y)\` plane positions, and tangent rotation angles; \`validateDemoEmail\` validates and lowercases demo email input.

## Motion & Fallbacks

- **GSAP + Motion (\`lib/postmark/motion.ts\`, \`postmark.css\`):** \`ensureGsapRegistered\` configures \`ScrollTrigger.config({ ignoreMobileResize: true })\`. Scroll-triggered \`clipPath\` paper slices, SVG \`strokeDashoffset\` pen draws, 3D card flips, and pinned horizontal/vertical sequences clean up via \`gsap.context()\` / \`ScrollTrigger\` teardown.
- **Reduced Motion & Mobile Fallbacks:** \`usePrefersReducedMotion()\` and \`@media (prefers-reduced-motion: reduce)\` skip \`EnvelopeEntry\`, unpin \`PostcardBuilderStory\` (\`< 901px\` or reduced motion) and \`TravelFilmstrip\` (\`< 960px\` or reduced motion into snap-scroll), collapse CSS transitions/animations, and place SVG routes directly at their end coordinates.

## Assets, Structure & Verification

- **Files (\`src/app/(postmark)/\`):** \`layout.tsx\`, \`postmark/{page.tsx,PostmarkApp.tsx,postmark.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`postmark/components/postmark/{EnvelopeEntry,FinalLetterFooter,HeroDesk,KeepsakeManifesto,MemoryMap,MotionText,PaperButton,PostcardBuilderStory,PostcardPreviewDialog,PostmarkHeader,SVGStamp,StampDesk,TravelFilmstrip}.tsx\`, \`postmark/lib/postmark/{assets,logic,logic.test,motion,sampleMemories}.ts\`, plus WebP assets under \`/templates/postmark/postmark/\` (\`02-hero-postmark-clean.webp\`, \`03-feature-postcard-builder.webp\`, \`04-feature-memory-map.webp\`, \`05a-ephemera-collage.webp\`, \`05b-ephemera-stamp-sheet.webp\`).
- **Unit & E2E Tests:** \`src/app/(postmark)/postmark/lib/postmark/logic.test.ts\` tests \`getBuilderStageFromProgress\`, \`getProgressForBuilderStage\`, \`sanitizePostcardNote\`, \`getRemainingNoteChars\`, \`selectBuilderDestination\`, \`isPointInPostageZone\`, \`computeCurvedRouteGeometry\`, and \`validateDemoEmail\`; \`tests/e2e/postmark.spec.ts\` checks \`/templates/postmark\` load, \`390x844\` mobile \`scrollWidth <= 390\`, \`reducedMotion: "reduce"\`, and interactive builder stage clicks with zero page/console errors.
`;

export const TESSERA_PROMPT = `# Prompt: rebuild "TESSERA" (architectural acoustic wall systems with an interactive 3D Resonance Wall hero, pinned chapters, and live Sabine NRC configurator)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** architectural acoustic wall showcase at \`/tessera\` inside \`src/app/(tessera)/\`, using **Three.js (\`three\`)**, **GSAP (\`gsap\` + \`gsap/ScrollTrigger\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom three @types/three gsap lucide-react\`. Keep the entire unit self-contained inside \`src/app/(tessera)/\` with imagery in \`public/templates/tessera/\` and zero external network submissions.

**Central visual concept:** A sculptural dark-gallery showcase for **TESSERA** modular \`600 × 600 mm\` acoustic relief tiles combining a real-time 66-module (\`11 × 6\`) Three.js WebGL Resonance Wall (\`HeroCanvas3D\`) with per-tile \`90°\` rotational memory, a scroll-damped acoustic waveform manifesto, a 3-chapter pinned architectural system walkthrough (\`01. Form\`, \`02. Function\`, \`03. Freedom\`), an acoustic Web Audio comparison studio, a parametric Sabine RT60/NRC wall configurator (\`ProductConfigurator\`), and a CSI \`09 84 33\` architectural specification & inquiry desk (\`CommissionFooterSection\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"TESSERA — Architectural Acoustic Wall Systems"\`, description \`"Modular sculptural acoustic wall installations engineered for architectural interiors. Sound, shaped by design."\`, viewport \`themeColor: "#0B0D10"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, body \`bg-[#0B0D10] text-[#F1F5F9] antialiased selection:bg-[#C89D66]/30 selection:text-[#F8FAFC] overflow-x-hidden\`.
- **Palette (\`tessera.css\`, \`DESIGN.md\`, \`tesseraSystem.ts\`):**
  - Canvas & surfaces: \`--bg-canvas: #0b0d10\`, \`--bg-elevated: #111419\`, \`--bg-specimen: #161a21\`, \`--border-hairline: rgba(226, 232, 240, 0.09)\`, plus \`#121311\` app shell / navbar backdrop.
  - Ink & bronze accent: \`--text-primary: #f1f5f9\`, \`--text-muted: #94a3b8\`, \`--accent-bronze: #c89d66\`, plus warm stone \`#EFEAE0\` / \`#AFA9A0\` / \`#A78960\` navbar tones.
  - Five \`MATERIAL_FINISHES\`: \`raw-limestone\` (\`#C9C4BA\` / \`#E5E1D8\` / \`#7A756C\` / \`#C89D66\`), \`charcoal-felt\` (\`#2A2F37\` / \`#464E5B\` / \`#14171C\` / \`#C89D66\`), \`smoked-walnut\` (\`#6E4E3A\` / \`#966E54\` / \`#3B281D\` / \`#D4AA72\`), \`anodized-bronze\` (\`#9A7853\` / \`#C8A378\` / \`#4F3C28\` / \`#E5C396\`), \`nordic-sage\` (\`#687A71\` / \`#8BA095\` / \`#39453F\` / \`#C89D66\`).
- **Typography (\`layout.tsx\` & \`tessera.css\`):** Load \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`), \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`), and \`IBM_Plex_Mono\` (\`--font-ibm-plex-mono\`, weights \`["400", "500"]\`) via \`next/font/google\`, mapped to \`--font-display\`, \`--font-sans\`, and \`--font-mono\` (\`.font-mono-tabular\` with \`tabular-nums\`).
- **CSS Primitives (\`tessera.css\`):** Pointer-following \`.radial-spotlight\` (\`420px\` radial \`#C89D66\` tint), custom \`.arch-slider\` range input (\`2px\` track, \`16px\` \`#C89D66\` thumb), and \`.line-mask\` reveal container.

## Layout & Architecture

- **Root Shell (\`TesseraApp.tsx\`):** Mounts \`<CustomReticleCursor />\`, fixed \`<Navbar />\`, and \`<main id="main-content">\` containing \`<HeroSection />\`, \`<ManifestoSection />\`, \`<PinnedChaptersSection />\`, \`<MaterialsSection />\`, \`<ProjectsSection />\`, \`<ProductConfigurator />\`, and \`<CommissionFooterSection />\`. Synchronizes \`config\` (\`ConfiguratorState\`), \`metrics\` (\`calculateAcousticMetrics\`), \`liveSpecSummary\` (\`formatSpecificationSummary\`), and \`attachedSummary\` across hero material switches, material rows, case-study presets, the configurator, and the inquiry form.

## Sections

1. **Fixed Architectural Navbar (\`Navbar.tsx\`)** — Fixed \`h-14 md:h-16\` bar with \`"TESSERA"\` wordmark (\`#hero\`), 5 active-tracked links (\`Philosophy\` -> \`#philosophy\`, \`System\` -> \`#system\`, \`Materials\` -> \`#materials\`, \`Projects\` -> \`#projects\`, \`Configurator\` -> \`#configurator\`), \`"Plan your space"\` CTA (\`#inquire\`), and Escape-dismissible mobile menu.
2. **Interactive 3D Resonance Wall Hero (\`HeroSection.tsx\`, \`HeroCanvas3D.tsx\`, \`domain/resonanceWall.ts\`)** — Section \`#hero\` rendering a \`11 × 6\` (\`RESONANCE_COLS = 11\`, \`RESONANCE_ROWS = 6\`, \`RESONANCE_TILE_PITCH = 0.92\`, \`RESONANCE_TILE_SIZE = 0.908\`) Three.js relief wall across 9 module families (\`s-ribbon\`, \`convex\`, \`concave\`, \`fluted-v\`, \`fluted-h\`, \`folded\`, \`crescent\`, \`recess\`, \`slit\`) sculpted along \`evaluateSCurveCenterline\` and \`sampleGlobalSCurveRelief\`. Includes 4 \`HERO_COMPOSITIONS\` (\`Harmonic Wave\`, \`Cathedral Vault\`, \`Radial Aperture\`, \`Tectonic Grid\`), 3 \`HERO_MATERIAL_MODES\` (\`01 IVORY PLASTER\`, \`02 CHARCOAL FELT\`, \`03 PALE OAK\`) synced to the configurator, exploded-view toggle, clickable/draggable per-tile \`90°\` quarter-turn overrides (\`PresetRotationMap\` preserved per preset), \`H\`-key HUD visibility toggle, and a \`ResilientImage\` fallback (\`/templates/tessera/atrium_installation_hero_1794380180899.jpg\`) if WebGL is unavailable.
3. **Acoustic Waveform Manifesto (\`ManifestoSection.tsx\`)** — Section \`#philosophy\` featuring a scroll-scrubbed SVG standing-wave path (\`buildWaveformPath(waveDamping)\`) that calms from chaotic reflection to damped harmonic wave, masked \`.manifesto-line-inner\` typography, and \`/templates/tessera/atrium_installation_hero_1794380180899.jpg\` framed in \`<TiltSurface>\`.
4. **Pinned System Chapters (\`PinnedChaptersSection.tsx\`)** — Section \`#system\` pinned on desktop (\`>= 1024px\` when motion is allowed; stacked fallback otherwise) across 3 chapters: \`01. Form\` (\`Sculpted to quiet a room.\`, \`±0.15 mm\`, \`58 – 82 mm\`, \`EN 13501 A2-s1\`), \`02. Function\` (\`Less echo. Clearer conversation.\`, \`0.95 NRC\`, \`0.98 αw\`, \`-68% RT60\`), and \`03. Freedom\` (\`A wall you can change.\`, \`4 × 90° Axes\`, \`< 8 Seconds\`, \`4.2M+ / Wall\`) with interactive \`FREEDOM_PRESETS\` (\`Cantilever Sweep\`, \`Tessellated Vault\`, \`Monolithic Horizon\`).
5. **Material Atelier & Acoustic Audition (\`MaterialsSection.tsx\`, \`utils/acousticAudio.ts\`)** — Section \`#materials\` displaying \`/templates/tessera/material_atelier_craft_1794380184347.jpg\`, interactive finish rows for all 5 \`MATERIAL_FINISHES\` (\`nrcModifier\`, \`massPerTileKg\`, \`roughness\`, \`metalness\`), Web Audio comparison trigger (\`playAcousticComparison\` for untreated vs. treated room decay), and \`"Load into Configurator"\` sync.
6. **Architectural Case Studies (\`ProjectsSection.tsx\`)** — Section \`#projects\` showcasing Oslo Chamber (\`/templates/tessera/oslo_chamber_project_1794380181917.jpg\`) and Zurich Kunsthalle (\`/templates/tessera/zurich_kunsthalle_project_1794380183581.jpg\`) spreads with one-click buttons that populate \`{ shape, material, pattern }\` presets in \`<ProductConfigurator />\` and scroll smoothly to \`#configurator\`.
7. **Parametric Acoustic Wall Configurator (\`ProductConfigurator.tsx\`)** — Section \`#configurator\` allowing selection of 4 \`TILE_SHAPES\` (\`fluted-ridge\`, \`beveled-prism\`, \`parabolic-dish\`, \`slotted-louver\`), 5 \`MATERIAL_FINISHES\`, 4 \`ARRANGEMENT_PATTERNS\` (\`harmonic-wave\`, \`herringbone\`, \`radial-aperture\`, \`acoustic-gradient\`), grid size (\`columns: 4–10\`, \`rows: 3–6\`), raking \`lightAngleDeg\` slider, and click-to-rotate individual \`<SculptedTileGraphic />\` SVGs (\`0° -> 90° -> 180° -> 270° -> 0°\`). Displays live \`nrc\`, \`sabinsMetric\`, \`rt60UntreatedSec\` -> \`rt60TreatedSec\` (\`rt60ReductionPercent\`), \`totalMassKg\`, \`cleatCount\`, 6-band \`frequencyAbsorption\` (\`125–4000 Hz\`), copyable CSI \`09 84 33\` text, and \`"Transfer Spec to Inquiry"\`.
8. **Specification Commission Desk & Footer (\`CommissionFooterSection.tsx\`)** — Section \`#inquire\` pre-loaded with \`attachedSpecSummary\` and \`suggestedAreaSqM\`, validating \`architectName\`, \`firmOrStudio\`, \`workEmail\`, \`projectTypology\`, and \`targetAreaSqM\` (\`1..50,000 m²\`) via \`validateInquiryForm\` locally to generate a reference dossier without network transmission.

## Interactive Mechanics & Logic

- **Sabine Reverberation & Tessellation Engine (\`domain/tesseraSystem.ts\`):** \`calculateAcousticMetrics\` computes \`wallAreaSqM = tileCount * 0.36\` (\`600×600mm\` modules), clamps \`nrc\` to \`[0.70, 0.99]\`, models \`roomVolumeM3 = wallAreaSqM * 5.5\` with \`0.052\` baseline alpha (\`0.161 * V / A\`), and computes per-band absorption across \`FREQUENCY_BANDS_HZ = [125, 250, 500, 1000, 2000, 4000]\`. \`generateWallTessellation\` applies pattern math plus \`customRotations\`.
- **Resonance Wall Math (\`domain/resonanceWall.ts\`) & Audio (\`utils/acousticAudio.ts\`):** Pure helpers \`buildResonanceWallCatalog\`, \`evaluateSCurveCenterline\`, \`sampleGlobalSCurveRelief\`, \`computeResonanceTileBaseTransform\`, \`rotateTileQuarterTurns\`, and \`snapClockwiseAngleToQuarterTurns\` govern 3D geometry and drag snapping; \`acousticAudio.ts\` synthesizes Web Audio tactile clicks and room-decay comparisons on demand.

## Motion & Fallbacks

- **Reduced Motion & Software WebGL (\`InteractivePrimitives.tsx\`, \`HeroCanvas3D.tsx\`, \`PinnedChaptersSection.tsx\`):** \`usePrefersReducedMotion()\` disables GSAP timelines, \`ScrollTrigger\` pinning, \`MagneticButton\` / \`TiltSurface\` transforms, and \`CustomReticleCursor\`; \`detectSoftwareWebGL()\` adapts quality or swaps to \`HERO_FALLBACK_IMG\` when WebGL is unavailable.

## Assets, Structure & Verification

- **Files (\`src/app/(tessera)/\`):** \`layout.tsx\`, \`tessera/{page.tsx,TesseraApp.tsx,tessera.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`tessera/domain/{tesseraSystem.ts,tesseraSystem.test.ts,resonanceWall.ts}\`, \`tessera/utils/acousticAudio.ts\`, \`tessera/components/{CommissionFooterSection,HeroCanvas3D,HeroSection,InteractivePrimitives,ManifestoSection,MaterialsSection,Navbar,PinnedChaptersSection,ProductConfigurator,ProjectsSection}.tsx\`, plus \`public/templates/tessera/*.jpg\` and \`preview-1600.webp\`.
- **Unit & E2E Tests:** \`tesseraSystem.test.ts\` asserts tile/finish/pattern catalogs, \`computeHeroTileTransform\`, \`generateWallTessellation\`, Sabine \`calculateAcousticMetrics\`, CSI \`09 84 33\` formatting, \`validateInquiryForm\`, 66-tile \`buildResonanceWallCatalog\`, \`sampleGlobalSCurveRelief\`, and per-preset rotation persistence; \`tests/e2e/tessera.spec.ts\` checks \`/templates/tessera\` load, \`390×844\` overflow \`<= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const SURFACE08_PROMPT = `# Prompt: rebuild "SURFACE/08" (an 8-surface interactive WebGL material laboratory)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive WebGL2 material laboratory and hero-background showcase in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/surface08\`, powered by **Three.js (\`three\`)**, **JSZip (\`jszip\`)**, and **Lucide React (\`lucide-react\`)**. Install \`npm i next react react-dom three jszip lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(surface08)/\`, importing only npm packages and files from that folder, with zero external shader assets or textures.

**Central visual concept:** An interactive hero-background studio where eight distinct GPU-driven Three.js surfaces (\`01 CHROMA FLUID\` through \`08 REFRACTION FIELD\`, defaulting to \`02 FLUTED LIGHT\` on first paint) react continuously to cursor velocity, clicks, drags, and wheel deltas inside a persistent imperative \`WebGLRenderer\`, paired with live GPU telemetry, shader parameter tuning, optical transition passes, and one-click code/ZIP export.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"SURFACE/08 — Interactive WebGL Background Laboratory"\`, description \`"An interactive material study and hero-background laboratory featuring eight real-time GPU-driven Three.js surfaces: Chroma Fluid, Fluted Light, Silk Atmosphere, Glass Lens, Aurora Field, Chromatic Ribbons, Bokeh Reactor, and Refraction Field."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (registered config \`#0B0B0B\`, \`#F4F0E8\` + Obsidian HUD & Coral-Prism Tokens):**
  - Ground & Glass Surfaces: \`#08090d\` (header backdrop at \`/70\` & primary CTA ink), \`#0a0c12\` (\`/92\` switcher dock), \`#0a0c14\` (\`/95\` telemetry inspector), \`#0b0d14\` (\`/96\` tune drawer & \`/90\` WebGL fallback card), \`#0d1018\` (\`/90\` dock collapse tab), \`#0e1017\` (\`/80\` inactive palette chip), \`#12151f\` (\`/90\` secondary buttons, hover \`#1a1f2e\`), \`#121520\` (\`/85\` inactive surface tabs, hover \`#191d2b\`).
  - Ink & Accents: \`#f8f6f0\` (hero \`<h1>\`), \`#f4f1ea\` (header lockup, active surface tab & primary button fill), \`#ffd2be\` (italic material accent sub-headline), \`#ff9b7a\` (active surface badge & telemetry highlight), \`#ff8a65\` (active header nav link), \`#ff6b4a\` (focus rings, cursor cue rule, dock highlight pulse, active Tune button).
- **Typography (\`layout.tsx\` & utility classes):** \`HeaderBar\`, \`HeroOverlay\`, \`BackgroundSwitcher\`, \`TunePanel\`, and \`InspectOverlay\` use \`.font-display-face\`, \`.font-editorial-serif\` (italic sub-headline), \`.font-tech-mono\` (uppercase tracking \`0.1em–0.16em\`), and Tailwind sans defaults.
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`public/templates/surface08/surface08-mark.svg\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="14"\`, \`#0B0B0B\`) with centered bold \`"S"\` in \`#F4F0E8\`.
  - \`HeaderBar\` renders \`/templates/surface08/surface08-mark.svg\` (\`20×20\`) beside \`"SURFACE/08"\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Flex Stage (\`Surface08App.tsx\`):** \`<main id="top" data-active-effect={activeEffectId} className="relative flex flex-col justify-between min-h-[100dvh] w-full overflow-x-hidden select-none">\` stacks \`<WebGLCanvas>\` (\`fixed inset-0 z-0\`) behind \`<HeaderBar>\` (\`z-20\`), \`<HeroOverlay>\` (\`z-10 flex-1\`), \`<BackgroundSwitcher>\` (\`z-20\`), \`<TunePanel>\` (\`z-30\`), \`<InspectOverlay>\` (\`z-30\`), and \`<ExportModal>\`.
- **Imperative WebGL2 Engine under \`src/app/(surface08)/surface08/\`:**
  - \`engine/\`: \`effectTypes.ts\`, \`EffectController.ts\`, \`InputField.ts\`, \`QualityManager.ts\`, \`math.ts\`, \`passes/{FullscreenPass,PingPongTargets,TransitionPass}.ts\`.
  - \`effects/\`: 8 modular \`BackgroundEffect\` classes under \`chroma-fluid/\`, \`fluted-light/\`, \`silk-atmosphere/\`, \`glass-lens/\`, \`aurora-field/\`, \`chromatic-ribbons/\`, \`bokeh-reactor/\`, \`refraction-field/\`.
  - \`export/\`: \`componentSourceRegistry.ts\` and \`exportBundle.ts\` (generates standalone React snippet, full component code, README, and downloadable JSZip archive).

## Sections

1. **Header Bar (\`HeaderBar.tsx\`)** — 3-zone top bar (\`bg-[#08090d]/70\`): left \`SURFACE/08\` optical prism lockup, center desktop nav showing \`INTERACTIVE FIELD NOTES · {indexNumber} {label}\`, live \`{fps} FPS · {effectiveQuality}\` readout (\`data-testid="live-fps-readout"\`), \`Inspect Telemetry\` and \`Tune Parameters\` toggles, and right primary \`"Export Source"\` button.
2. **Hero Overlay (\`HeroOverlay.tsx\`)** — Left-aligned editorial block (\`max-w-xl lg:max-w-2xl\`) leaving the right 55–65% open for the reactive shader field: eyebrow (\`data-testid="active-surface-badge"\` + \`PALETTE: {name}\`), rule sweep, \`<h1>\` \`"THE BACKGROUND IS ALIVE."\`, italic accent \`<p data-testid="active-headline-accent">\`, supporting copy + \`activeEffect.shortDescription\`, interaction hint (\`data-testid="active-interaction-hint"\`), 4 action buttons (\`EXPLORE MATERIALS\` cycling surfaces, \`COPY THIS BACKGROUND\`, \`TUNE\`, \`RESET\`), inline \`PALETTE\` swatch selector, and a cursor cue (\`"TRY MOVING OR DRAGGING YOUR CURSOR"\`) that wipes away after first interaction.
3. **Eight GPU Material Surfaces (\`BackgroundSwitcher.tsx\`, \`effects/\`)** — Bottom dock (\`MATERIAL GALLERY · KEYS 1–8 TO SWITCH\`, collapsible via \`Hide Dock\` / \`Show Dock\`) with custom SVG glyphs (\`EffectGlyph\`) and \`role="tablist"\` switching across all 8 surfaces (also bound to keys \`1\`–\`8\`): \`01 CHROMA FLUID\` (\`LIQUID COLOR\`, fluid), \`02 FLUTED LIGHT\` (\`GLASS IN MOTION\`, glass), \`03 SILK ATMOSPHERE\` (\`TRANSLUCENT FOLDS\`, fabric), \`04 GLASS LENS\` (\`SHIFT PERSPECTIVE\`, lens), \`05 AURORA FIELD\` (\`MAGNETIC CURTAINS\`, field), \`06 CHROMATIC RIBBONS\` (\`SCULPTURAL WEAVE\`, ribbon), \`07 BOKEH REACTOR\` (\`OPTICAL APERTURE\`, bokeh), and \`08 REFRACTION FIELD\` (\`CRYSTALLINE FACETS\`, facet).
4. **Tune Drawer, Telemetry Inspector & Export Modal (\`TunePanel.tsx\`, \`InspectOverlay.tsx\`, \`ExportModal.tsx\`)** — \`TunePanel\` adjusts \`interaction\` (\`0–100\`, default \`70\`), \`speed\` (\`0–100\`, default \`45\`), palettes, quality (\`auto\`, \`high\`, \`balanced\`, \`low\`), Pause/Play, Reset, Fullscreen, Copy, and ZIP download. \`InspectOverlay\` (\`data-testid="inspect-telemetry-overlay"\`) reports FPS/frame time, buffer dimensions, DPR, draw calls/tris, VRAM textures/geometries, pointer UV/velocity, and active \`TransitionPass\` family. \`ExportModal\` switches between Integration Snippet, Standalone Component Source, and README tabs with clipboard copy and ZIP download.

## Interactive Mechanics & Logic

- **Persistent WebGL2 Renderer & Input Physics (\`WebGLCanvas.tsx\`, \`InputField.ts\`, \`math.ts\`):** \`WebGLCanvas\` keeps \`<canvas data-testid="surface08-webgl-canvas">\` alive across React HUD updates via \`controlsRef\` and throttles telemetry callbacks to ~4Hz (\`260ms\`). \`InputField\` normalizes pointer coordinates into WebGL UV (\`normalizePointerToUv\`, inverted Y), caps extreme pointer jumps (\`computeClampedVelocity\`), tracks drag displacement, click pulses (\`clickPulse\`), wheel delta, and splat impulses using frame-rate-independent \`dampValue\` and second-order \`stepSpring\`.
- **Optical Surface Transitions (\`EffectController.ts\`, \`TransitionPass.ts\`):** Switching surfaces lazily initializes the target effect and blends \`rtOutgoing\` -> \`rtIncoming\` via \`selectTransitionFamily\` across 4 shader transition families (including \`0: Viscous Fluted Rib Wipe\`, \`1: Silk Fold\`, \`2: Lens Refraction\`, \`3: Facet Wipe\`), or snaps immediately when \`reducedMotion\` is true.
- **Adaptive Quality & Software WebGL Guard (\`QualityManager.ts\`, \`math.ts\`):** \`resolveQualitySettings\` locks software GL (\`SwiftShader|llvmpipe|softpipe|Software|Basic Render\`) to \`'low'\` (\`dpr: 1.0\`, \`simScale: 0.45\`) and adapts \`auto\` mode by FPS (\`< 34\` low, \`< 50\` balanced, \`>= 50\` high, capping hardware DPR at \`1.75\`). Software WebGL uses \`gl.fenceSync\` + \`80ms\` pacing so headless browsers stay responsive.

## Motion & Fallbacks

- **Reduced Motion & Tab Visibility:** Detects \`(prefers-reduced-motion: reduce)\` and \`?autostart=1\`; reduced motion skips the 1.9s cubic-out \`introProgress\` ramp (\`1.0\` immediately), freezes \`elapsedSim\` at \`2.4\`, and bypasses \`TransitionPass\` durations. \`document.visibilitychange\` pauses simulation when the tab is hidden.
- **WebGL2 Unavailable / Context Loss Fallback:** \`checkWebGL2Available()\` failure, constructor throw, or \`webglcontextlost\` (\`preventDefault()\`) mounts \`data-testid="webgl-fallback"\` displaying a calibrated radial CSS gradient built from \`activePalette.swatches\` and \`activePalette.bgHex\` with \`"WebGL2 Hardware Context Unavailable"\`.

## Assets, Structure & Verification

- **File Tree (\`src/app/(surface08)/\`):** \`layout.tsx\`, \`surface08/page.tsx\`, \`surface08/Surface08App.tsx\`, \`surface08/surface08.css\`, \`surface08/icon.svg\`, \`surface08/opengraph-image.tsx\`, \`surface08/assets.tsx\`, \`surface08/assets.generated.ts\`, \`surface08/components/{WebGLCanvas,HeaderBar,HeroOverlay,BackgroundSwitcher,TunePanel,InspectOverlay,ExportModal}.tsx\`, \`surface08/engine/{effectTypes,EffectController,InputField,QualityManager,math}.ts\`, \`surface08/engine/passes/{FullscreenPass,PingPongTargets,TransitionPass}.ts\`, \`surface08/effects/*\`, and \`surface08/export/{componentSourceRegistry,exportBundle}.ts\`.
- **Unit Tests (\`src/app/(surface08)/surface08/engine/math.test.ts\`):** Verifies \`dampFactor\`/\`dampValue\`, \`stepSpring\` convergence, \`normalizePointerToUv\` WebGL Y-inversion and clamping, \`computeClampedVelocity\` magnitude cap, \`resolveQualitySettings\` software GL & FPS tiering, and \`selectTransitionFamily\` transition IDs \`0..3\`.
- **E2E Tests (\`tests/e2e/surface08.spec.ts\`):** Verifies page load at \`/templates/surface08\`, zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const MIZUNOWA_PROMPT = `# Prompt: rebuild "MIZUNOWA" (an interactive Japanese garden with a WebGPU/WebGL 3D koi pond, living canvas fields, and seasonal paper-cut theater)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** interactive Japanese garden experience at \`/mizunowa\` inside \`src/app/(mizunowa)/\`, using **Three.js (\`three/webgpu\` + \`three/tsl\`)**, **Motion (\`motion/react\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom three @types/three motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(mizunowa)/\` with only public assets under \`public/templates/mizunowa/\` and zero external network dependencies beyond \`next/font/google\`.

**Central visual concept:** An editorial digital guide to an imagined Japanese garden ("MIZUNOWA / 水の輪") anchored by a real-time 3D WebGPU/WebGL koi pond hero (\`PondStage\`), transitioning across curved water-edge \`<Shoreline />\` dividers between deep pond green (\`#112C2A\`), warm archival paper (\`#F4EFE2\`), and deep moss (\`#203D33\`) through an interactive 2D koi-wake pond (\`KoiGallery\`), a scroll-scrubbed garden map (\`GardenWalk\`), a circular-wipe 4-season paper-cut theater (\`Seasons\`), single-open disclosures (\`Questions\`), and a magnetic ripple finale (\`PlanYourWalk\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"MIZUNOWA — An imagined garden in motion"\`, description \`"Explore an imagined Japanese garden through a living koi pond, a sakura grove, and a quiet shrine courtyard."\`, viewport \`themeColor: "#112C2A"\`, body \`bg-[#0b0b0b] text-[#f4f0e8] antialiased\`.
- **Canonical Palette (\`mizunowa.css\` & \`DESIGN.md\`):**
  - \`--mnw-pond: #112C2A\` (deep pond jade ground)
  - \`--mnw-paper: #F4EFE2\` (archival paper light ground)
  - \`--mnw-moss: #203D33\` (moss green ground)
  - \`--mnw-vermilion: #9E3F32\` (torii vermilion & primary CTA \`.mnw-btn-primary\`)
  - \`--mnw-sakura: #C7A6A2\` (blossom pink accent)
  - \`--mnw-stone: #D6C7A9\` (warm stepping-stone neutral)
  - \`--mnw-leaf: #526E58\` (woodland leaf green)
  - \`--mnw-ink: #1E2320\` (charcoal ink on paper)
  - \`--mnw-porcelain: #FDFBF5\` (porcelain highlight & button text)
  - \`--mnw-gold: #CB9462\` (gold accent & yamabuki koi)
- **Typography (\`layout.tsx\` & \`mizunowa.css\`):** Load \`Newsreader\` (\`--font-mnw-serif\`, \`subsets: ["latin"]\`), \`Manrope\` (\`--font-mnw-sans\`), and \`IBM_Plex_Mono\` (\`--font-mnw-mono\`, weights \`["400", "500"]\`) via \`next/font/google\`, mapped to \`--mnw-font-serif\`, \`--mnw-font-sans\`, and \`--mnw-font-mono\`. Base body \`18px\` / \`28px\` (\`16px\` / \`25px\` at \`<= 640px\`).
- **Motion & Layout Tokens (\`mizunowa.css\`):** \`--mnw-ease-out: cubic-bezier(.22, 1, .36, 1)\`, \`--mnw-ease-tide: cubic-bezier(.45, 0, .2, 1)\`, durations \`--mnw-fast: 180ms\`, \`--mnw-base: 420ms\`, \`--mnw-slow: 800ms\`, \`--mnw-hero: 1100ms\`, \`--mnw-stagger: 70ms\`; \`--mnw-max-width: 1600px\`, \`--mnw-gutter: 24px\` (\`16px\` mobile), \`--mnw-margin: 48px\` (\`32px\` at \`<= 1024px\`, \`20px\` at \`<= 640px\`), \`--mnw-shore-h: clamp(48px, 6.6vw, 96px)\`; keyframe animations \`mnw-ping\` and \`mnw-ring\`.

## Layout & Architecture

- **Root Shell (\`MizunowaApp.tsx\`):** Adds \`mnw-js\` to \`<html>\` on mount, renders skip link \`"Skip to garden guide"\` (\`#main\`), sticky \`<Header />\`, \`<main id="main">\` containing \`<Hero />\`, \`<KoiGallery />\`, \`<GardenWalk />\`, \`<Seasons />\`, \`<Questions />\`, \`<PlanYourWalk />\`, and \`<Footer />\`.
- **Section Ground Alternation & \`<Shoreline />\`:** Adjacent sections alternate dark/light grounds (\`mnw-surface-dark\` / \`mnw-surface-light\`) joined by \`<Shoreline from=... to=... />\` (a \`1440×96\` SVG with two lapping ripple paths and ground-fill curve using \`--shore-from\` / \`--shore-to\` CSS vars and optional \`flip\` / \`overlap\`).

## Sections

1. **Sticky Header & Accessible Drawer (\`Header.tsx\`, \`BrandMark.tsx\`, \`pond/audio.ts\`)** — Fixed/sticky bar (\`is-scrolled\` after \`24px\` scroll) with custom incomplete-concentric-ring \`<BrandMark />\`, \`"MIZUNOWA"\` + \`"水の輪"\` lockup, 3 \`NAV_LINKS\` (\`PHILOSOPHY\` -> \`#koi\`, \`VIRTUAL TOUR\` -> \`#walk\`, \`ABOUT\` -> \`#seasons\`), Web Audio \`"SOUND OFF"\` / \`"SOUND ON"\` toggle (\`PondGardenAudio\`), \`"ENTER"\` pill, no-JS fallback links (\`.mnw-nojs-nav\`), and focus-trapped mobile dialog drawer (\`#mnw-mobile-menu\`, \`Escape\` + \`Tab\` wrap, body scroll lock).
2. **3D Koi Pond Hero (\`Hero.tsx\`, \`PondStage.tsx\`, \`pond/*\`)** — Full-bleed hero (\`#top\`) displaying \`public/templates/mizunowa/pond-poster.svg\` (\`1600×1200\`) on first paint and mounting a \`THREE.WebGPURenderer\` canvas (\`#243424\` background, \`#283A28\` \`FogExp2\`, directional sun \`0xffecc9\`, hemisphere \`0xd9e6d0\`/\`0x1e2e1d\`, rim \`0xffe7c7\`). Exposes \`data-pond-mode\` (\`poster | opt-in | loading | live | reduced | error\`), \`aria-live\` announcements (\`"Ripple added"\`, \`"Koi food dropped"\`, \`"3D pond walk view active"\`, \`"Returned to garden overview"\`), foreground copy (\`"The Interactive Japanese Garden"\`, \`"RECONNECT"\` / \`"WITH THE FLOW"\`), \`"EXPLORE THE GARDEN"\` link, \`"JOURNEY IN 3D"\` / \`"OVERVIEW CAMERA"\` camera toggle, and \`"SCROLL TO ENTER"\` cue.
3. **Interactive Koi Wake Gallery (\`KoiGallery.tsx\`, \`field/koiField.ts\`)** — Chapter \`01 / 錦鯉 / NISHIKIGOI\` (\`#koi\`), entered via a scroll-scrubbed 4-ellipse \`.mnw-seam\` ripple (\`--seam\`). Hosts an interactive 2D \`<canvas>\` (\`createKoiField\`) with 12-joint articulated koi (\`kohaku\`, \`yamabuki\`, \`shiro\`, \`sanke\`), dashed/solid persistent wake trails, lily pads, click-to-feed pellets (\`MAX_PELLETS = 5\`), \`"Feed the koi"\` button, and 4 expandable \`.mnw-koi-note\` field-note buttons (single-open accordion via \`aria-pressed\`, showing \`<KoiSilhouette />\` SVG and wake \`<LineSample />\`).
4. **Scroll-Driven Garden Walk (\`GardenWalk.tsx\`)** — Chapter \`02 / THE WALK\` (\`#walk\`, paper ground \`#F4EFE2\`). Pairs a sticky \`1200×900\` SVG route map (\`WalkMapArt\` with pond contour, bank stones, sakura canopy \`#C7A6A2\`, stepping stones, vermilion torii, timber hall, dashed preview route, and \`#9E3F32\` \`pathLength={1}\` drawn route) with 3 \`GARDEN_STOPS\` (\`01 Pond edge\` / \`池 Ike\`, \`02 Sakura grove\` / \`桜 Sakura\`, \`03 Shrine courtyard\` / \`参道 Sandō\`). Scroll progress drives \`useSpring\` camera pan/zoom (\`1 + 0.36 * sin(πq)^0.7\`), walker dot, progress rail, stop reel counter, and \`.is-reached\` / \`.is-active\` markers (\`data-live="true"\` when active).
5. **Four Seasons Theater (\`Seasons.tsx\`, \`SeasonScene.tsx\`, \`field/seasonParticles.ts\`)** — Chapter \`03 / 四季 / THE SEASONS\` (\`#seasons\`, moss ground \`#203D33\`). Scroll-progressive word-highlight statement (\`"The garden keeps its shape. The light keeps changing."\`) above a pointer-parallax 4-layer SVG \`<SeasonScene />\` (\`--d\` depths \`4, 10, 18, 34\`) with season-specific palettes (\`spring\` \`#0F2927\`–\`#3D5650\` / \`#F4E3D7\` disc, \`summer\` \`#0C2A25\`–\`#2C5C47\` / \`#F7F1DC\` disc, \`autumn\` \`#1B2B26\`–\`#6A5238\` / \`#EBB57D\` disc, \`winter\` \`#132D2D\`–\`#5B706A\` / \`#FDFBF5\` disc + snow caps), circular \`clipPath\` wipe transitions (\`circle(0% at 70% 86%)\` to \`112%\`), procedural \`createSeasonParticles\` canvas (petals, fireflies, autumn leaves, snow), and an arrow-key-navigable \`role="radiogroup"\` (\`"Choose a season"\`) plus \`.mnw-nojs-only\` static \`<dl>\` fallback.
6. **Questions Accordion (\`Questions.tsx\`)** — Section \`#questions\` on paper ground presenting 6 \`FAQ_ITEMS\` using native \`<details className="mnw-faq-item" name="mnw-faq">\` disclosures so only one opens at a time.
7. **Magnetic Ripple Finale & Submerged Footer (\`PlanYourWalk.tsx\`, \`Footer.tsx\`, \`field/rippleField.ts\`)** — Section \`#plan\` on pond ground with a background \`createRippleField\` canvas (\`rgb: "214, 199, 169"\`, \`origin: [0.5, 0.44]\`, pointer hover ripples on the 3 \`PLAN_STEPS\`), spring-magnetic \`"Explore the garden"\` CTA, and \`"Back to the pond"\` link, followed by \`<Footer />\` with a half-submerged SVG \`"MIZUNOWA"\` wordmark whose fill rises to \`.mnw-footer-mark-waterline\` via \`Reveal variant="water"\`.

## Interactive Mechanics & Logic

- **3D Pond Simulation (\`pond/model.ts\`, \`pond/placement.ts\`, \`pond/water.ts\`, \`pond/fish.ts\`, \`pond/garden.ts\`, \`pond/scene.ts\`):**
  - Multi-harmonic asymmetrical natural pond boundary (\`NATURAL_POND_RX = 2.92\`, \`NATURAL_POND_RZ = 4.32\`, \`pondContourScale\`, \`pondBedElevation\`), plus \`FISH_PATHS\` (\`a = 3.05, b = 2.0, speed = 0.18\` and \`a = 1.7, b = 1.0, speed = -0.24\`), \`fishPose\`, \`fishPolygonalExtents\`, and \`maxRippleRadius\` keeping koi strictly inside \`POND_RX = 4.2\`, \`POND_RZ = 3.0\` with \`>= 0.80\` center separation.
  - \`PlacementRegistry\` spatial hash enforces rotated-ellipse clearance (\`pointInRotatedEllipse\`) across rocks, submerged river stones (\`SUBMERGED_STONE_SPECS\`), sakura roots (\`SAKURA_CENTER\`), shrine (\`SHRINE_CENTER\`), stepping stones (\`shrinePathCenterX\`), and stream trajectory (\`computeCollisionFreeStreamTrajectory\` from \`WATERFALL_SOURCE_POINT\` to \`WATERFALL_IMPACT_POINT\`).
  - \`createPondScene\` tries \`WebGPURenderer({ forceWebGL: false })\`, falls back to \`forceWebGL: true\`, detects software GL (\`SwiftShader|llvmpipe\`), handles \`onDeviceLost\`, supports \`?pondError=1\` failure simulation, pauses when offscreen (\`setViewportActive\`), and drives \`MAX_SHADER_RIPPLES = 12\` / \`MAX_ACTIVE_RIPPLES = 4\` (\`RIPPLE_DURATION = 1.9\`).
- **Procedural Garden Audio (\`pond/audio.ts\`):** \`PondGardenAudio\` synthesizes a 3-second looped stereo pink/brown noise stream (\`AudioContext\`, bandpass at \`620 Hz\` modulated by a \`0.14 Hz\` sine LFO) plus randomized bamboo-spout water trickle drops—strictly inert until user click.
- **2D Canvas Field Lifecycle (\`field/mount.ts\`):** \`mountField\` attaches \`IntersectionObserver\` (\`rootMargin: "120px 0px"\`) and \`ResizeObserver\` so \`koiField\`, \`seasonParticles\`, and \`rippleField\` pause off-screen and seed deterministically via \`seededRandom\`.

## Motion & Fallbacks

- **Reduced Motion & Device Capabilities (\`useMotionPreference.ts\`):** Detects \`prefers-reduced-motion: reduce\`, \`pointer: coarse\`, \`max-width: 899px\`, and \`navigator.connection.saveData\`. Reduced motion skips auto-starting 3D (\`data-pond-mode="reduced"\`, \`"Still pond view"\` status, clickable still SVG pond ripples via \`pondEllipse\` hit-test), disables scroll-driven \`#walk\` animation (\`#walk\` omits \`data-live="true"\`), and draws static koi/season/ripple frames.
- **Mobile & Error Fallbacks:** Supports interactive click-to-ripple on the static poster, \`"Explore the 3D pond"\` / \`"Try 3D again"\` controls, and no-JS visibility for nav links and all season notes.

## Assets, Structure & Verification

- **Files (\`src/app/(mizunowa)/\`):** \`layout.tsx\`, \`mizunowa/page.tsx\`, \`mizunowa/MizunowaApp.tsx\`, \`mizunowa/mizunowa.css\`, \`mizunowa/data/garden.ts\`, \`mizunowa/components/{BrandMark,Footer,GardenWalk,Header,Hero,KoiGallery,PlanYourWalk,PondStage,Questions,Reveal,SeasonScene,Seasons,Shoreline,SplitWords}.tsx\`, \`mizunowa/hooks/{useInView,useMotionPreference}.ts\`, \`mizunowa/field/{koiField,mount,rippleField,seasonParticles}.ts\`, \`mizunowa/pond/{audio,fish,garden,materials,model,placement,scene,textures,water}.ts\`, plus \`public/templates/mizunowa/{garden-map.svg,hero-pond.webp,pond-poster.svg,preview-1600.webp}\`.
- **Unit Tests:** \`pond/model.test.ts\` (4-koi separation \`>= 0.80\` over \`100*PI\` seconds, pond containment, \`HERO_INTRO_DURATION\`, \`PondClock\`, terrain) and \`pond/placement.test.ts\` (\`pointInRotatedEllipse\`, \`PlacementRegistry\` exclusions, stream trajectory).
- **E2E Tests (\`tests/e2e/mizunowa.spec.ts\`):** Verifies \`/templates/mizunowa\` load, zero horizontal overflow at \`390×844\` (including \`#seasons\`), \`reducedMotion: "reduce"\` section visibility and inactive \`#walk\` (\`data-live\`), single-open \`.mnw-koi-note\` toggling, keyboard \`"Feed the koi"\` announcement, \`#walk\` scroll stops & map marker click-back, \`#seasons\` radio click + \`ArrowRight\` navigation, and single-open \`.mnw-faq-item\` disclosures.
`;

export const SERRAFORM_PROMPT = `# Prompt: rebuild "SERRAFORM" (Fold 16 interactive 3D felt divider design studio with 2.5D harmonized rooms, connected accordion geometry, and local room brief)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** architectural textile design studio for **SERRAFORM — Fold 16** at \`/serraform\` inside \`src/app/(serraform)/\`, using **Three.js (\`three\`)**, **Anime.js (\`animejs\`)**, and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom three @types/three animejs lucide-react\`. Keep the entire unit self-contained inside \`src/app/(serraform)/\` with zero external image assets, zero server uploads, and zero network submissions.

**Central visual concept:** A tactile textile-atelier showcase for **Fold 16** (\`16\` connected wool-felt panels, \`b = 0.18 m\`, \`H = 1.60 m\`, \`t = 0.012 m\`, \`2.88 m\` developed length) set on warm rose (\`#F3E8E4\`) with oxblood (\`#4B202A\`) editorial typography and clay (\`#9A463D\`) accents. The hero embeds a full-bleed WebGL Three.js divider (\`FoldStage\` / \`FoldScene\`) inside a dynamically harmonized 2.5D architectural room (\`RoomScene2D5\`) controlled by a 5-column \`HeroStudioDock\` (base color, print pattern, print color with contrast guard, reset, and opening range) whose state flows seamlessly into the folding story (\`#fold\`), construction diagrams (\`#construction\`), FAQ (\`#questions\`), and downloadable local room brief (\`#brief\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"SERRAFORM — Fold 16"\`, description \`"Design Fold 16 in your browser: shape sixteen connected felt panels, mix custom colors with an interactive wheel, choose original prints or local artwork, and prepare a room brief."\`, viewport \`themeColor: "#F3E8E4"\`, body \`bg-[#0b0b0b] text-[#f4f0e8] antialiased\` overridden by \`serraform.css\` (\`background-color: var(--srf-rose)\`, \`color: var(--srf-oxblood)\`).
- **Palette (\`serraform.css\`, \`fold/config.ts\`):**
  - Core tokens: \`--srf-rose: #F3E8E4\`, \`--srf-oxblood: #4B202A\`, \`--srf-clay: #9A463D\`, \`--srf-mauve: #735B60\`, \`--srf-flax: #D8C4A7\`, \`--srf-sage: #A6B3A0\`, \`--srf-porcelain: #FFFCF8\`, plus derived hairlines (\`color-mix(in srgb, #4B202A 18%, #F3E8E4)\`).
  - Curated 10 \`COLOR_PRESETS\`: \`Clay\` \`#9A463D\`, \`Flax\` \`#D8C4A7\` (default base), \`Sage\` \`#A6B3A0\`, \`Oxblood\` \`#4B202A\` (default print), \`Porcelain\` \`#FFFCF8\`, \`Rose\` \`#F3E8E4\`, \`Ochre\` \`#C68D47\`, \`Slate\` \`#4D657A\`, \`Pine\` \`#2E5240\`, \`Charcoal\` \`#2B2426\`.
  - 2.5D Room CSS tokens (\`serraform.css\` + \`paletteCssVars.ts\`): \`--room-wall-base: #F4EAE4\`, \`--room-wall-highlight: #FAF4F0\`, \`--room-wall-shadow: #E4CFC7\`, \`--room-floor-base: #DEC6BC\`, \`--room-floor-far: #EBD8D0\`, \`--room-floor-detail: #C5A89D\`, \`--room-rug: #FAF3EE\`, \`--room-rug-trim: #7B4A4D\`, \`--room-textile-primary: #ECE0DA\`, \`--room-textile-secondary: #E3D3CC\`, \`--room-furniture: #D8C4A7\`, dynamically updated via \`--room-decor-primary\` by \`useHarmonizedRoomVars\`.
- **Typography (\`layout.tsx\` & \`serraform.css\`):** Load \`Anybody\` (\`--font-anybody\`, \`axes: ["wdth"]\`, \`-> --font-display\`), \`Commissioner\` (\`--font-commissioner\`, weights \`400, 500, 600\`, \`-> --font-body\`), and \`Victor_Mono\` (\`--font-victor-mono\`, weights \`400, 500\`, \`-> --font-mono\`) via \`next/font/google\`.
- **Motion Tokens (\`serraform.css\`):** \`--ease-out: cubic-bezier(0.22,1,0.36,1)\`, \`--ease-out-expo: cubic-bezier(0.16,1,0.3,1)\`, \`--ease-in-out: cubic-bezier(0.65,0,0.35,1)\`, \`--dur-instant: 90ms\`, \`--dur-fast: 180ms\`, \`--dur-base: 420ms\`, \`--dur-slow: 700ms\`, \`--dur-hero: 1000ms\`, \`--stagger: 60ms\`, \`--reveal-shift: 24px\`.

## Layout & Architecture

- **Root Shell (\`SerraformApp.tsx\` & \`FoldProvider.tsx\`):** Wraps \`<PleatCurtain />\`, skip link (\`#main-content\`), \`<Header />\`, \`<main id="main-content">\` (\`<Hero />\`, \`<PleatTicker />\`, \`<FoldingExperience />\`, \`<Construction />\`, \`<Questions />\`, \`<BriefSection />\`), and \`<Footer />\` in \`<FoldProvider>\`. \`usePageMotion(rootRef)\` coordinates Anime.js scroll reveals, ticker velocity, and ruler tick animations.

## Sections

1. **Sticky Header & Focus-Trapped Drawer (\`sections/Header.tsx\`, \`brand/Logo.tsx\`)** — Full-width editorial bar (\`80px\` desktop, \`64px\` mobile) with custom \`32×32\` zigzag \`<Logo />\`, \`NAV_ITEMS\` (\`The fold\` -> \`#fold\`, \`Questions\` -> \`#questions\`), \`"Design your divider"\` CTA, and focus-trapped mobile drawer (\`Escape\` + \`Tab\` loop, body scroll lock).
2. **Atelier Hero, 2.5D Room & 5-Column Studio Dock (\`sections/Hero.tsx\`, \`fold/HeroStudioDock.tsx\`, \`fold/FoldStage.tsx\`, \`fold/room/RoomScene2D5.tsx\`)** — Section \`#top\` (\`data-testid="hero-section"\`) rendering \`<RoomScene2D5 />\` across 6 \`ROOM_FAMILIES\` mapped from \`PrintId\` (\`botanicalAtelier\` ROOM 01 for \`bloom\`, \`editorialLoft\` ROOM 02 for \`stripes\`, \`panoramaSalon\` ROOM 03 for \`landscape\`, \`sculptedCoastalRoom\` ROOM 04 for \`waves\`, \`architecturalShowroom\` ROOM 05 for \`solid\`, \`curatedStudio\` ROOM 06 for \`upload\`), overlaid by \`<FoldStage />\` (\`hero-fullbleed-scene-layer\`, drag-to-orbit \`360°\` yaw & \`5°–30°\` elevation, \`Front\`/\`Three quarter\`/\`Side\`/\`Back\` presets + \`15°\` rotate buttons) and \`<HeroStudioDock />\` (\`data-testid="hero-studio-dock"\`). Dock provides: \`Base color\` swatches + \`<NativeColorInput />\`, \`Print\` thumbnails (\`Bloom\`, \`Stripes\`, \`Landscape\`, \`Waves\`, \`Solid\`, plus local upload), \`Print color\` (disabled with \`opacity-55\` for \`Solid\` while preserving hex, plus \`evaluatePrintContrast\` warning \`"Low print contrast — try a lighter or darker color."\` and \`"Suggest contrast"\` fix), \`Reset design and shape defaults\`, and \`Shape\` range (\`0–100%\`, \`hero-shape-range\`) updating \`hero-atelier-readout\` (\`Bloom · #D8C4A7 / #4B202A\`).
3. **Scroll-Driven Pleat Ticker (\`sections/PleatTicker.tsx\`)** — Infinite marquee band (\`"Sixteen pleats"\`, \`"One continuous surface"\`, \`"2,880 mm unfolded"\`, \`"Any colour, any print"\`, \`"Gather it or give it room"\`) separated by SVG zigzag marks whose speed and skew respond to scroll.
4. **Folding Story & 16-Panel Ruler (\`sections/FoldingExperience.tsx\`)** — Section \`#fold\` featuring \`"One continuous surface. Sixteen pleats."\`, a 16-tick panel ruler (\`01\`–\`16\`), and 3 \`STORY_CHAPTERS\` (\`01 Gather it close.\` at \`0%\`, \`02 Give it room.\` at \`100%\`, \`03 Make it yours.\` at \`50%\`), each rendering a live \`<FoldStillCanvas />\` synced to the user's current \`design\` and \`uploadedArt\`. Scrolling \`#fold\` drives \`pushStoryFrame(storyOpening(p), storyChapter(p))\` until manual input takes ownership.
5. **Construction Diagrams & Concept Specs (\`sections/Construction.tsx\`)** — Oxblood (\`#4B202A\`, \`.srf-dark-surface\`) section \`#construction\` (\`"The detail is in the fold."\`) with three illustrated SVG rows (\`TopDownDiagram\` with \`deriveFold(50)\` mitered zigzag polygon, \`MacroPleatDetail\` \`12 mm\` felt weave, and floor support stance \`#3D1821\` / \`#7D362F\` / \`#AF594F\` / \`#C97368\`), plus spec strip (\`Height 1,600 mm\`, \`Panel pitch 180 mm\`, \`Developed length 2,880 mm\`, \`Model thickness 12 mm\`).
6. **Practical Notes Accordion (\`sections/Questions.tsx\`)** — Section \`#questions\` rendering 6 native \`<details className="srf-faq-item">\` items (\`FAQ_ITEMS\`) covering span (\`0.71 m\` to \`2.74 m\`), panel invariance, custom colors/prints, non-acoustic disclaimer, 3D/still parity, and local brief download.
7. **Local Room Brief & Interactive Footer (\`sections/BriefSection.tsx\`, \`forms/BriefForm.tsx\`, \`sections/Footer.tsx\`)** — Section \`#brief\` (\`"Start with the room you have."\`) capturing a live snapshot of \`opening\`, derived span/depth, \`baseHex\`, \`designHex\`, \`print\`, \`view\`, \`uploadedImageName\` (session-only), \`projectName\` (\`2–80\` chars), \`room\` (\`Living space | Workspace | Hospitality | Other\`), and \`notes\` (\`<= 500\` chars) via \`validateBrief\` and \`buildBriefText\` to render an on-page receipt and \`.txt\` download; followed by \`<Footer />\` with interactive cursor-reactive \`"SERRAFORM"\` letter spacing and disclosure.

## Interactive Mechanics & Logic

- **Connected Accordion Geometry (\`fold/geometry.ts\` & \`fold/projection.ts\`):** \`N = 16\`, \`b = 0.18 m\`, \`H = 1.60 m\`, \`t = 0.012 m\`, \`L = 2.88 m\`. Maps \`u = normalizeOpening(opening) / 100\` linearly across cosine \`c = cos(76°) + (cos(18°) - cos(76°)) * u\`, \`theta = acos(c)\`, \`hinges[j] = ((j - 8) * b * c, ((j % 2) - 0.5) * b * s)\` with mitered interior offsets \`±(0, t/(2*c))\` and endpoint normals, plus moving \`feetCenters\` (\`0.10 × 0.38 × 0.012 m\`). \`projectFold\` drives \`<FoldStillCanvas />\` & SVG fallbacks.
- **State Reducer, Color Wheel & Textile Canvas (\`fold/state.ts\`, \`fold/color.ts\`, \`fold/artwork.ts\`, \`fold/upload.ts\`, \`fold/unfold.ts\`):**
  - \`foldReducer\` tracks \`mode\` (\`'story' | 'manual'\`), \`design\` (\`opening: 50\`, \`baseHex: '#D8C4A7'\`, \`designHex: '#4B202A'\`, \`print: 'bloom'\`, \`motifScale: 100\`), and \`view\` (\`yawDeg: 34\`, \`elevationDeg: 20\`). Any design/view action enters \`manual\` mode without erasing unrelated fields.
  - \`color.ts\` converts \`#RGB\`/\`#RRGGBB\` <-> RGB <-> HSV (\`hexToHsv\`, \`hsvToHex\`, \`evaluatePrintContrast\`, \`suggestContrastingPrintColor\`).
  - \`artwork.ts\` composites developed-UV textures (\`u = j/16\`, \`v = y/H\`, mirrored on back face \`1 - u\`) onto a cached wool-felt grain canvas for \`FoldScene\` (\`CanvasTexture\`) and \`HeroStudioDock\` thumbnails.
  - \`upload.ts\` validates PNG/JPEG/WebP magic bytes & headers (\`parseSupportedImageHeader\`, rejecting SVG/GIF/HTML, \`<= 8 MiB\`, \`<= 4096px\`, \`<= 16 MP\`) before decoding \`ImageBitmap\` strictly in-session.
  - \`unfold.ts\` drives \`computeEntranceChoreography\` (\`ENTRANCE_DURATION_SEC = 2.65\`, \`DEMO_FOLD_DURATION_SEC = 3.25\`).

## Motion & Fallbacks

- **Reduced Motion & Still Canvas (\`motion/useReducedMotion.ts\`, \`fold/FoldStillCanvas.tsx\`, \`fold/FoldScene.ts\`):** Under \`(prefers-reduced-motion: reduce)\`, coarse pointers, or WebGL unavailability/context loss (\`onContextLost\`), \`FoldStage\` renders the same \`design\`, \`opening\`, \`view\`, and \`uploadedArt\` on a 2D canvas (\`FoldStillCanvas\`) with immediate pose/view updates and zero scroll scrubbing.

## Assets, Structure & Verification

- **Files (\`src/app/(serraform)/\`):** \`layout.tsx\`, \`serraform/{page.tsx,SerraformApp.tsx,serraform.css,icon.svg,opengraph-image.tsx}\`, \`serraform/brand/Logo.tsx\`, \`serraform/fold/{artwork,color,config,FoldProvider,FoldScene,FoldStage,FoldStillCanvas,geometry,HeroStudioDock,materials,NativeColorInput,projection,state,story,unfold,upload}.*\`, \`serraform/fold/room/{deriveRoomScene,paletteCssVars,paletteHarmonizer,RoomScene2D5,sceneFamilies}.*\` + \`layers/{ArchitecturalShowroom,BotanicalAtelier,CuratedStudio,EditorialLoft,PanoramaSalon,SculptedCoastalRoom,shared}.tsx\`, \`serraform/forms/{BriefForm.tsx,brief.ts}\`, \`serraform/motion/{math,PleatCurtain,useHeroMotion,usePageMotion,useReducedMotion}.*\`, \`serraform/sections/{BriefSection,Construction,FoldingExperience,Footer,Header,Hero,PleatTicker,Questions}.tsx\`.
- **11 Unit Test Suites (\`src/app/(serraform)/serraform/\`):** \`fold/artwork.test.ts\`, \`fold/color.test.ts\`, \`fold/geometry.test.ts\`, \`fold/projection.test.ts\`, \`fold/room/room.test.ts\`, \`fold/state.test.ts\`, \`fold/story.test.ts\`, \`fold/unfold.test.ts\`, \`fold/upload.test.ts\`, \`forms/brief.test.ts\`, and \`motion/math.test.ts\`.
- **E2E Tests (\`tests/e2e/serraform.spec.ts\`):** Verifies \`/templates/serraform\` load, \`390×844\` overflow \`<= 390\`, \`reducedMotion: "reduce"\`, zero hydration errors, independent Base/Print color workflows, \`Solid\` disabling Print color while preserving hex, low-contrast detection & \`"Suggest contrast"\`, 7-pair color/print matrix + \`--room-decor-primary\` sync + Bloom canvas pixel check, and rapid \`<input type="color">\` dragging without React update-depth loops.
`;

export const SOLSTICE_PROMPT = `# Prompt: rebuild "Solstice" (an interactive 2.5D painted desert canyon background with living brushwork)

Paste everything below the line into your AI coding agent.

---

Build a full-bleed, scroll-reactive 2.5D interactive painted desert environment in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/solstice\`, using procedural HTML5 2D Canvas dry-brush/gouache layers, SVG living brushwork (\`LivingBrushOverlay\`), and Lucide icons (\`lucide-react\`). Install \`npm i next react react-dom lucide-react\` (and keep \`gsap\` available if extending timelines). Keep the whole copy unit self-contained inside \`src/app/(solstice)/\`, importing only npm packages and files from that folder, with zero external image assets.

**Central visual concept:** An archival gouache-and-ink desert painting (\`1920×1080\` logical artboard with \`140×90\` overscan bleed) that draws itself over an 8-second opening reveal (\`PaintingRevealTimeline\`)—from blank warm chalk paper to sun bloom, diagonal atmospheric washes, stepped canyon strata, monumental right cliff monolith, flora, geological ink hatching, and a solitary traveler—before settling into a living 2.5D parallax and 4-act scroll-choreographed landscape.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"Solstice — Interactive Painted Desert"\`, description \`"A full-bleed 2.5D interactive painted desert background environment with dry-brush canyon strata, atmospheric haze, pointer parallax, and scroll-reactive depth."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (\`DESERT_PALETTE\` in \`utils/desertPalette.ts\` + layout/HUD tokens):**
  - Sky & archival paper: \`chalkCream\` \`#F5EEE0\`, \`warmCream\` \`#F3E9DA\` (stage & \`<main>\` ground), \`paleSand\` \`#E7D4BF\`, \`warmPaperEdge\` \`#E8D8C4\`, \`mistCream\` \`#F4ECDF\`.
  - Sun & golden glow: \`sunTop\` \`#E5BE78\`, \`sunMid\` \`#DDB876\`, \`sunLower\` \`#DEC08A\`, \`sunGlow\` \`#EFE0C4\`.
  - Atmospheric haze & dunes: \`dustHazeLight\` \`#E8D5C4\`, \`dustHaze\` \`#D8C0B0\`, \`dustHazeDeep\` \`#CAA893\`, \`duneBeige\` \`#DFBE9F\`, \`warmDune\` \`#D9B49A\`, \`sunlitOchre\` \`#D59C73\`, \`mutedOchre\` \`#C98962\`.
  - Terracotta & burnt sienna canyons: \`terracottaLight\` \`#C57B55\`, \`terracotta\` \`#B96B4A\`, \`terracottaDeep\` \`#A35538\`, \`burntSienna\` \`#8A4C38\` (primary HUD button fill, \`#733D2C\` hover), \`burntSiennaDeep\` \`#6E392B\`.
  - Deep shadows, fissures, flora & HUD inks: \`umberShadow\` \`#543029\`, \`deepUmber\` \`#4A2E2B\`, \`charcoalUmber\` \`#331D1A\`, \`inkDark\` \`#261412\`, \`dryGrassLight\` \`#ECD6BE\`, \`dryGrassMid\` \`#7D4B3A\`, \`dryGrassDark\` \`#361E1B\`, HUD surface \`#F6EFE2\` (\`/96\`), pill \`#EFE4D3\` (\`#F7F1E4\` text on sienna).
  - Document shell (\`layout.tsx\`): \`bg-[#0b0b0b] text-[#f4f0e8] antialiased\`.
- **Typography (\`layout.tsx\` & \`solstice.css\`):** Uses system sans/mono stacks (\`font-sans\`, \`font-mono tabular-nums\`) without external \`next/font\` imports; \`solstice.css\` imports Tailwind v4 and styles \`.solstice-slider\`.
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="14"\`, \`#0B0B0B\`) with centered bold \`"S"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Scrollable Runway (\`SolsticeApp.tsx\`):** \`<main className="relative min-h-[320vh] w-full bg-[#F3E9DA]">\` creates a \`320vh\` scroll runway while \`<SolsticeBackground>\` stays \`fixed inset-0 overflow-hidden bg-[#F3E9DA] select-none\` (\`data-testid="solstice-background"\`, \`role="img"\`, exposing \`data-scroll-progress\`, \`data-viewport-profile\`, \`data-ambient\`, \`data-dust\`, \`data-brush\`, \`data-traveler\`, \`data-vegetation\`, \`data-shimmer\`, \`data-pointer\`, \`data-textures\`, \`data-reduced-motion\`, \`data-reveal-progress\`, \`data-reveal-stage\`, \`data-scroll-act\`, \`data-traveler-mode\`).
- **Logical Artboard & Bleed (\`utils/sceneLayout.ts\`):** \`SCENE_WIDTH = 1920\`, \`SCENE_HEIGHT = 1080\`, \`SCENE_BLEED_X = 140\`, \`SCENE_BLEED_Y = 90\` (\`BLEED_WIDTH = 2200\`, \`BLEED_HEIGHT = 1260\`), \`LAYER_CANVAS_SCALE = 0.52\` (\`1144×655\` offscreen painterly caches). \`computeViewportFraming\` selects \`desktop\`, \`tablet\` (\`< 1024px\`, \`focalX: 0.52, focalY: 0.52, parallaxScale: 0.72\`), or \`mobile\` (\`< 640px\`, \`focalX: 0.53, focalY: 0.56, parallaxScale: 0.45\`) with \`1.07\` overscan cover scaling.
- **Query Params (\`SolsticeApp.tsx\`):** Supports \`?skipReveal=1\` and \`?reveal=0.38\` for deterministic opening-state inspection.

## Sections

1. **Archival Sky & Golden Sun (\`DesertSky.tsx\`, \`DesertSun.tsx\`)** — Layer 0 (\`sky\`: \`parallaxX: 3, parallaxY: 2\`) renders the chalk-cream sky and paper substrate; Layer 1 (\`sun\`: \`parallaxX: 11, parallaxY: 7, scrollShiftY: -18\`) blooms the muted golden solar disc and sun wash (\`sunProgress\` in Stage 1, \`0.02–0.185\`).
2. **Distant Ridges & Atmospheric Washes (\`DistantRidges.tsx\`)** — Layer 2 (\`distantRidges\`: \`parallaxX: 20, parallaxY: 10\`) paints diagonal gouache haze bands and far mesas (\`distantWashProgress\` \`0.06–0.26\`).
3. **Midground Canyon Strata (\`CanyonLayers.tsx\`, \`LivingBrushOverlay\` \`"canyonMid"\`)** — Layer 3 (\`canyonMid\`: \`parallaxX: 34, parallaxY: 15, scrollScaleDelta: 0.036\`) layers stepped sandstone benches (\`canyonMidProgress\` \`0.175–0.45\`) overlaid by SVG geological strokes (\`x: -40, y: 380, w: 1490, h: 660\`) animated via \`strokeDashoffset\`.
4. **Monumental Right Cliff Wall (\`CliffWall.tsx\`, \`LivingBrushOverlay\` \`"cliffWall"\`)** — Layer 4 (\`cliffWall\`: \`parallaxX: 48, parallaxY: 20, scrollScaleDelta: 0.052\`) builds the terraced right cliff monolith and fissure (\`cliffWallProgress\` \`0.22–0.52\`) plus SVG cliff contours (\`x: 1200, y: 0, w: 800, h: 760\`).
5. **Live Atmosphere Canvas (\`AtmosphereLayer.tsx\`, \`DustWashSystem.ts\`)** — Renders sweeping dust washes, canyon gusts, sun-dust motes, cliff light shifts, heat shimmer, and paper grain (\`atmosphere\`: \`parallaxX: 26, parallaxY: 12\`), driven by \`DesertWindField\` and \`CinematicScrollController\`.
6. **Foreground Promontory, Traveler & Flora (\`ForegroundLedge.tsx\`, \`TravelerFigure.tsx\`, \`DesertVegetation.tsx\`)** — Layer 5 (\`foreground\`: \`parallaxX: 64, parallaxY: 26, scrollScaleDelta: 0.072\`) anchors the foreground ledge (\`x: 540, y: 820, w: 1460, h: 320\`), wind-animated desert grasses/shrubs (\`VegetationAnimator.ts\`), and the articulated solitary traveler (\`TravelerAnimator.ts\`, responding to wind gusts and scroll acts).
7. **Solstice Developer Controls (\`DebugControls.tsx\`)** — Fixed bottom-right drawer toggled by keyboard \`'D'\` or trigger button, displaying live FPS (\`data-testid="fps-readout"\`), \`revealStageLabel\` (\`data-testid="reveal-stage-label"\`), \`"Pause Ambient"\` / \`"Play Ambient"\`, \`"Reset"\`, \`"Replay Opening"\`, \`"Skip to Complete"\`, \`Scrub Creation\` slider (\`0–8.0s\`), 8 system toggles (\`Brushstroke Animation\`, \`Dust & Atmosphere\`, \`Traveler Animation\`, \`Vegetation Wind\`, \`Heat Shimmer\`, \`Pointer Interaction\`, \`Paper & Textures\`, \`Show FPS\`), motion/wind/brush intensity sliders, and \`Scroll Progress\` override.

## Interactive Mechanics & Logic

- **8-Second Opening Creation Timeline (\`PaintingRevealTimeline.ts\`):** \`OPENING_DURATION_SEC = 8.0\`. \`evaluatePaintingReveal\` maps \`[0, 1]\` across four stages: \`'paper'\` (\`Paper & First Pigment\`, \`0–0.1875\`), \`'brushwork'\` (\`Canyon Brushwork\`, \`0.1875–0.5\`), \`'details'\` (\`Fine Details & Traveler\`, \`0.5–0.75\`), and \`'alive'\` (\`Coming Alive\` / \`Living Painting\`, \`>= 0.75\`), driving imperative \`applyReveal\` handles without React re-renders.
- **4-Act Cinematic Scroll (\`CinematicScrollController.ts\`):** \`evaluateCinematicScroll\` maps \`scrollProgress\` across \`'establishing'\` (\`Establishing View\`, \`0–0.25\`), \`'entering'\` (\`Enter the Landscape\`, \`0.25–0.5\`), \`'passage'\` (\`Atmospheric Passage\`, \`0.5–0.75\`), and \`'settled'\` (\`Final Scenic State\`, \`0.75–1.0\`), controlling \`cameraZoom\` (\`1.0\` to \`1.1\`, bounded \`<= 1.11\` inside bleed), \`cameraPanX\` (\`0\` to \`-34\`), \`cameraPanY\` (\`0\` to \`-16\`), \`depthSeparation\` (\`0.32\` to \`1.18\`), \`hazeMultiplier\` (\`0.65–1.38\`), \`passageDustBoost\`, \`geologicalDetailReveal\`, \`cliffLightShift\`, and \`scrollGustBoost\`.
- **Imperative Animation Loop & Dirty-Checked DOM (\`SolsticeBackground.tsx\`, \`LivingBrushOverlay.tsx\`):** A \`50ms\` interval steps \`DesertWindField\`, \`TravelerAnimator\`, \`VegetationAnimator\`, \`DustWashSystem\`, and \`LivingBrushSystem\` (skipping SVG DOM writes when \`dashOffset|opacity|width\` signatures match), while \`requestAnimationFrame\` applies bounded \`computeLayerTransform\` CSS transforms (\`tx\`, \`ty\`, \`scale\`) clamped to \`maxOffsetX\` / \`maxOffsetY\`.

## Motion & Fallbacks

- **Reduced Motion:** \`SolsticeBackground\` detects \`(prefers-reduced-motion: reduce)\` (\`data-reduced-motion="true"\`), zeroes parallax and scroll scale (\`computeLayerTransform(..., reducedMotion=true)\`), and pauses ambient drift (\`data-ambient="paused"\`) while presenting the complete static canyon composition immediately.
- **Responsive Clamping & Overscan:** \`SCENE_BLEED_X = 140\` and \`SCENE_BLEED_Y = 90\` with \`1.07\` overscan guarantee parallax and \`1.10\` zoom never expose blank edges on \`1280×800\` or \`390×844\`.

## Assets, Structure & Verification

- **File Tree (\`src/app/(solstice)/\`):** \`layout.tsx\`, \`solstice/page.tsx\`, \`solstice/SolsticeApp.tsx\`, \`solstice/solstice.css\`, \`solstice/icon.svg\`, \`solstice/opengraph-image.tsx\`, \`solstice/assets.tsx\`, \`solstice/assets.generated.ts\`, \`solstice/components/{SolsticeBackground,DesertSky,DesertSun,DistantRidges,CanyonLayers,CliffWall,ForegroundLedge,LivingBrushOverlay,TravelerFigure,DesertVegetation,AtmosphereLayer,DebugControls}.tsx\`, \`solstice/hooks/{useAmbientMotion,useParallax,useScrollProgress}.ts\`, \`solstice/systems/{CinematicScrollController,DesertWindField,DustWashSystem,LivingBrushSystem,PaintingRevealTimeline,TravelerAnimator,VegetationAnimator}.ts\`, and \`solstice/utils/{brushTextures,desertPalette,sceneLayout}.ts\`.
- **Unit Tests:** \`src/app/(solstice)/solstice/utils/sceneLayout.test.ts\` (scroll progression, strict parallax depth order from \`sky\` to \`foreground\`, bleed-bound clamping) and \`systems/livingSystems.test.ts\` (4-stage \`PaintingRevealTimeline\`, \`DesertWindField\` directional flow & pointer impulse, \`TravelerAnimator\`, \`CinematicScrollController\`, \`LivingBrushSystem\`, \`DustWashSystem\`, \`VegetationAnimator\`).
- **E2E Tests (\`tests/e2e/solstice.spec.ts\`):** Verifies page load at \`/templates/solstice\`, no horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const CELESTIAL_HORIZON_PROMPT = `# Prompt: rebuild "Celestial Horizon" (a cinematic 2.5D outer-space WebGL hero background)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, reusable 2.5D outer-space landing-page background scene in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/celestial-horizon\`, powered by **Three.js**, **React Three Fiber (\`@react-three/fiber\`)**, **Drei (\`@react-three/drei\`)**, **Motion (\`motion/react\`)**, and **Lucide React (\`lucide-react\`)**. Install \`npm i next react react-dom three @react-three/fiber @react-three/drei motion lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(celestial-horizon)/\`, importing only npm packages and files from that folder, with zero external textures or HDRI files.

**Central visual concept:** A deep nocturnal cosmic horizon engineered for hero typography: a dramatic crescent-lit ringed hero planet (\`HERO_PLANET_CENTER = (5.25, -0.68, -6.5)\`, \`HERO_PLANET_RADIUS = 3.22\`), companion moon, domain-warped FBM nebula clouds, multi-depth starfield, sculpted asteroid silhouettes, and cosmic dust are anchored right-of-center so the left 52% (\`HERO_SAFE_ZONE_NDC\`) remains calm, dark, and legible.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"Celestial Horizon — 2.5D Space Hero Background"\`, description \`"A reusable, cinematic 2.5D outer-space WebGL landing-page background scene built with React, TypeScript, Three.js, React Three Fiber, and Drei."\`, viewport \`themeColor: "#04070f"\`.
- **Palette (registered config \`#0B0B0B\`, \`#F4F0E8\` + Deep-Space & Lighting tokens):**
  - Void & Atmosphere: \`#04070f\` (\`body\` and container background, WebGL clear color), \`#050a16\` (\`fogExp2\` density \`0.014\`), \`#040710\` (hemisphere ground), \`#080d1a\` (debug dock surface at \`/90\` and \`/92\` alpha without \`backdrop-filter\`).
  - Celestial 3-point lighting rig: warm key directional \`#fff0d8\` (intensity \`3.05\` along \`SUN_LIGHT_DIRECTION = (-0.88, 0.43, 0.2)\` normalized × 24), cool hemisphere sky \`#356099\` (intensity \`0.22\`), cool rim directional \`#4f95de\` (intensity \`0.42\` at \`[14, -10, -14]\`).
  - CSS immediate boot gradient + left contrast scrim: \`radial-gradient\` from \`rgba(28, 56, 98, 0.42)\` at \`72% 52%\` to \`rgba(4, 7, 15, 1)\` plus a left-edge linear scrim (\`rgba(4, 7, 15, 0.54)\` to \`0\`).
  - Selection & HUD accents: Tailwind \`text-slate-100\`, \`sky-400/30\`, \`sky-300/35\`, \`sky-200/90\`.
- **Typography (\`next/font/google\` in \`src/app/(celestial-horizon)/layout.tsx\`):**
  - \`Plus_Jakarta_Sans\` (\`--font-sans\`, weights \`400\`, \`500\`, \`600\`, \`700\`, \`subsets: ["latin"]\`, \`display: "swap"\`).
  - \`JetBrains_Mono\` (\`--font-mono\`, weights \`400\`, \`500\`, \`subsets: ["latin"]\`, \`display: "swap"\`).
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="12"\`, \`#0B0B0B\`) with centered bold \`"C"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` copy, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Stage (\`SpaceSceneShowcase.tsx\` & \`SpaceHeroBackground.tsx\`):** \`<main className="relative h-dvh w-screen overflow-hidden bg-[#04070f]">\` wraps \`<SpaceHeroBackground>\` (\`data-testid="space-hero-background"\` exposing \`data-motion\`, \`data-parallax\`, \`data-bloom\`, \`data-wireframe\`, \`data-safe-zone\`, and \`data-webgl-mode\` attributes) with an optional \`children\` slot (\`z-10 pointer-events-none\`) for future hero headlines and CTAs.
- **Modular Scene Architecture under \`src/app/(celestial-horizon)/celestial-horizon/\`:**
  - \`components/space/SpaceHeroBackground.tsx\`, \`SpaceSceneShowcase.tsx\`, \`SpaceCameraRig.tsx\`, \`SpacePostProcessing.tsx\`, \`CelestialLayers.tsx\`, \`SpaceShaders.ts\`, \`SceneDebugDock.tsx\`, \`TextSafeZoneOverlay.tsx\`.
  - \`lib/spaceSceneMath.ts\` (pure TypeScript camera, parallax, deterministic field generators, bloom config, and safe-zone math) and \`lib/proceduralSpaceTextures.ts\` (procedural planet/moon textures, sculpted asteroid geometry, \`detectSoftwareWebGL\`).

## Sections

1. **Deep Backdrop & Starfield (\`DeepBackdropLayer\`, \`StarfieldLayer\`)** — Full-bleed \`SKY_BACKDROP_FRAGMENT\` plane (\`128×76\` at \`z = -38\`) rendering a linear-space deep void gradient with an asymmetric horizon lift behind the planet (\`vec2(0.71, 0.43)\`), extra-dark velvet pocket over the left safe zone, and anti-banding \`hash12\` dither, layered beneath deterministic depth-stratified stars (\`generateStarFieldData\`, \`z\` in \`[-36, -18]\`) attenuated inside \`HERO_SAFE_ZONE_NDC\` via \`safeZoneClearanceFactor\`.
2. **Domain-Warped Nebula Clouds (\`NebulaCloudLayers\`)** — Layered procedural planes running \`NEBULA_CLOUD_FRAGMENT\` (4-octave rotated FBM with \`uTime\`, \`uColorPrimary\`, \`uColorSecondary\`, \`uOpacity\`, \`uSeed\`) with feathered edges for soft atmospheric depth.
3. **Hero Ringed Planet & Companion Moon (\`HeroPlanetAssembly\`, \`CompanionMoonLayer\`)** — Procedural PBR gas-giant/terrestrial sphere (\`createHeroPlanetTextures\`) at \`HERO_PLANET_CENTER\` paired with a Rayleigh + twilight Fresnel scattering shell (\`ATMOSPHERE_RIM_VERTEX\` / \`ATMOSPHERE_RIM_FRAGMENT\`), an outer corona (\`OUTER_CORONA_FRAGMENT\`), multi-band planetary rings (\`PLANETARY_RING_FRAGMENT\`) with analytical sphere-shadow projection, and a floating companion moon (\`Float\` from \`@react-three/drei\` + \`createCompanionMoonTextures\`).
4. **Foreground Asteroid Silhouettes & Cosmic Dust (\`AsteroidSilhouetteLayer\`, \`CosmicDustLayer\`)** — Deterministic sculpted asteroids (\`generateAsteroidFieldData\` + \`createSculptedAsteroidGeometry\`) kept strictly outside the left \`HERO_SAFE_ZONE_NDC\`, plus slow-drifting bokeh dust (\`generateDustFieldData\`, \`z\` in \`[-4.5, 5.0]\`, \`COSMIC_DUST_FRAGMENT\`).
5. **HDR EffectComposer & UnrealBloom (\`SpacePostProcessing.tsx\`)** — Priority-1 R3F render pass pipeline: \`RenderPass\` into a \`THREE.HalfFloatType\` target (\`samples: 4\` on hardware, \`0\` on software GL) -> \`SanitizeHDRShader\` pass (clamping NaNs/Infs to \`[0, 32.0]\`) -> \`UnrealBloomPass\` (\`DEFAULT_BLOOM_CONFIG\`: \`strength: 0.52\`, \`radius: 0.74\`, \`threshold: 0.58\`; half-res pass on software GL) -> \`OutputPass\` (ACES Filmic + sRGB).
6. **Text-Safe Hero Zone Visualizer (\`TextSafeZoneOverlay.tsx\`)** — AnimatePresence-mounted \`data-testid="text-safe-zone-overlay"\` dashed guide box (\`max-w-[580px]\`, \`"Text-Safe Hero Zone"\`, \`"Max 580px · Left 52% Clear"\`) with corner registration marks, wireframe typography bars, and \`"High-contrast dark field · Focal planet balanced right"\` caption.
7. **Collapsible Scene Debug Dock (\`SceneDebugDock.tsx\`)** — Fixed bottom-center \`<aside aria-label="Scene controls">\` with \`"Hide Controls"\` / \`"Show Controls"\` toggle (\`'H'\` keyboard shortcut) and a \`motion.div\` toolbar containing \`Motion\`, \`Parallax\`, \`Bloom\`, \`Wireframe\`, \`Safe Area\`, and \`Reset Camera\` buttons with \`aria-pressed\` states and \`40px\` min touch height.

## Interactive Mechanics & Logic

- **Camera Rig, Drag/Wheel Inspection & Responsive Framing (\`SpaceCameraRig.tsx\`, \`spaceSceneMath.ts\`):** \`BASE_CAMERA_POSITION = (0, 0.15, 12.5)\` looking at \`BASE_CAMERA_TARGET = (0.35, -0.1, -6.5)\` with \`fov: 38\`. \`computeCameraRigTarget\` blends \`narrowFactor = clamp((1.35 - safeAspect) / 0.85, 0, 1)\` so narrow/mobile viewports pull back and recenter smoothly, adds subtle sinusoidal drift when \`motionEnabled\` is true, and clamps pointer parallax (\`px * 0.95\`, \`py * 0.55\`), drag orbit (\`[-4.5, 4.5]\` X, \`[-2.5, 2.5]\` Y), and wheel zoom (\`[-3.5, 5.5]\` Z). \`RoomEnvironment\` PMREM (\`scene.environmentIntensity = 0.14\`) provides subtle reflections and disposes cleanly on unmount.
- **2.5D Layer Parallax & Zero-GC Loop:** \`computeLayerParallaxOffset\` scales pointer offsets by each layer's \`depthFactor\` (\`x: px * depthFactor * 0.65\`, \`y: py * depthFactor * 0.4\`), damped with frame-rate-independent \`dampValue\`. Pre-allocated scratch helpers (\`_currentLookAt\`, \`_dummyObj\`, \`_tempColor\`) prevent per-frame GC allocations.
- **Software WebGL & Context Loss Handling:** \`detectSoftwareWebGL\` selects \`frameloop="demand"\`, \`dpr={1}\`, \`antialias={false}\`, \`samples: 0\`, and half-res bloom on software renderers; hardware uses \`frameloop="always"\`, \`dpr={[1, 2]}\`, and 4× MSAA. Handles \`webglcontextlost\` (\`preventDefault()\`, sets \`webglLost\`) and \`webglcontextrestored\`, and disposes all \`EffectComposer\` passes and render targets on unmount.

## Motion & Fallbacks

- **Reduced Motion:** Subscribes to \`(prefers-reduced-motion: reduce)\` via \`useSyncExternalStore\`; both \`motionEnabled\` and \`parallaxEnabled\` default to \`!prefersReducedMotion\` while remaining individually toggleable via dock overrides.
- **Instant CSS Backdrop & No-Overflow Guarantee:** Radial CSS sky gradient (\`#04070f\`) and left contrast scrim render immediately before WebGL hydration and whenever WebGL is unavailable or lost. Root uses \`h-dvh w-screen overflow-hidden\`.

## Assets, Structure & Verification

- **File Tree (\`src/app/(celestial-horizon)/\`):** \`layout.tsx\`, \`celestial-horizon/page.tsx\`, \`celestial-horizon/CelestialHorizonApp.tsx\`, \`celestial-horizon/celestial-horizon.css\`, \`celestial-horizon/icon.svg\`, \`celestial-horizon/opengraph-image.tsx\`, \`celestial-horizon/assets.tsx\`, \`celestial-horizon/assets.generated.ts\`, \`celestial-horizon/hooks/use-mobile.ts\`, \`celestial-horizon/components/space/{index,SpaceSceneShowcase,SpaceHeroBackground,SpaceCameraRig,SpacePostProcessing,CelestialLayers,SpaceShaders,SceneDebugDock,TextSafeZoneOverlay}.ts[x]\`, and \`celestial-horizon/lib/{spaceSceneMath,proceduralSpaceTextures}.ts\`.
- **Unit Tests (\`src/app/(celestial-horizon)/celestial-horizon/lib/spaceSceneMath.test.ts\`):** Verifies Mulberry32 determinism, \`safeZoneClearanceFactor\` attenuation inside \`HERO_SAFE_ZONE_NDC\`, deterministic star/dust/asteroid placement outside the left safe zone, narrow-viewport camera adaptation, parallax clamping, and \`resolveBloomConfig\` clamping/half-res scaling.
- **E2E Tests (\`tests/e2e/celestial-horizon.spec.ts\`):** Verifies page load at \`/templates/celestial-horizon\`, zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const THELASTLIGHT_PROMPT = `# Prompt: rebuild "The Last Light" (a real-time 3D coastal lighthouse & storm simulation)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, real-time 3D coastal lighthouse environment in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/thelastlight\`, powered by **Three.js (\`three\`, \`OrbitControls\`, \`RoomEnvironment\`)** and **Lucide React (\`lucide-react\`)**. Install \`npm i next react react-dom three lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(thelastlight)/\`, importing only npm packages and files from that folder, with zero external textures, models, or audio files.

**Central visual concept:** A rugged coastal headland with an architectural stone lighthouse and separated keeper's cottage (\`LIGHTHOUSE_POS\`, \`COTTAGE_POS\`, connected by a walkway saddle), a 6-wave Gerstner ocean shader (\`GERSTNER_WAVES\`) with analytical shoreline foam (\`islandShoreSDF\`), a moored wooden boat driven by 5-point buoyancy physics (\`DEFAULT_BOAT_ANCHOR = { x: -9.8, z: 6.4 }\`), a rotating volumetric lighthouse beacon, and a reversible 30-second 5-phase Cinematic Storm Sequence (\`STORM_DURATION = 30\`).

## Brand & Tokens

- **Positioning & Metadata:** Title \`"The Last Light — Interactive 3D Coastal Lighthouse"\`, description \`"Interactive real-time 3D coastal lighthouse environment with Gerstner ocean waves, dynamic weather, volumetric beacon, boat buoyancy physics, and cinematic storm sequence."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (registered config \`#0B0B0B\`, \`#F4F0E8\` + Coastal Night & Amber Beacon tokens):**
  - Ground & Docks: \`#070b11\` (\`html, body\`, \`<main>\`, WebGL fallback screen), \`#0b1118\` (slider thumb border & translucent HUD surface at \`/85\`, \`/92\`, \`/95\` — solid RGBA, never CSS \`backdrop-filter\` over WebGL), \`#0d141e\` (WebGL error card), \`#111a24\` (dock button hover), \`#282932\` (\`FogExp2\` base color).
  - Beacon & Accent Tokens: \`#f59e0b\` (\`.studio-slider\` thumb & focus glow), Tailwind \`amber-400\` / \`amber-500/20\` / \`amber-300\` active tabs and storm button icons, \`sky-400/40\` boat reposition banner, \`slate-100\` / \`slate-300\` / \`slate-400\` typography.
- **Typography (\`next/font/google\` in \`src/app/(thelastlight)/layout.tsx\` + \`thelastlight.css\`):**
  - \`Plus_Jakarta_Sans\` (\`--font-sans\`, weights \`400\`, \`500\`, \`600\`, \`700\`, \`subsets: ["latin"]\`, \`display: "swap"\`).
  - \`JetBrains_Mono\` (\`--font-mono\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`), applied via \`.font-mono-tabular\` (\`font-variant-numeric: tabular-nums\`).
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="14"\`, \`#0B0B0B\`) with centered bold \`"T"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Canvas & Imperative Engine (\`LighthouseExperience.tsx\`, \`LighthouseEngine.ts\`):** \`<main className="relative w-screen h-screen overflow-hidden bg-[#070b11]">\` exposes \`data-camera-mode\`, \`data-weather\` (\`WEATHER\` or \`STORM:{phase}\`), \`data-cutaway\`, and \`data-door-open\`. Mounts an isolated \`<div ref={mountRef} data-testid="lighthouse-canvas-container">\` owned by \`LighthouseEngine\` so HUD state changes never unmount or reinitialize the WebGL context.
- **Simulation vs. Rendering Separation under \`src/app/(thelastlight)/thelastlight/\`:**
  - \`lib/sim/\`: pure headless simulation modules (\`types.ts\`, \`ocean.ts\`, \`buoyancy.ts\`, \`island.ts\`, \`weather.ts\`, \`timeOfDay.ts\`, \`wind.ts\`).
  - \`lib/scene/\`: Three.js scene builders (\`LighthouseEngine.ts\`, \`shaders.ts\`, \`textures.ts\`, \`lighthouse.ts\`, \`islandMesh.ts\`, \`boatMesh.ts\`, \`weatherEffects.ts\`).
  - \`components/\`: \`LighthouseExperience.tsx\` and 7-tab \`ControlDock.tsx\`.

## Sections

1. **Atmospheric Sky & 30s Storm Lighting (\`shaders.ts\`, \`timeOfDay.ts\`, \`weatherEffects.ts\`)** — Custom \`createSkyMaterial\` dome synchronized with \`evaluateTimeOfDay\` (\`Sunrise\` \`6.4h\`, \`Day\` \`12.5h\`, \`Sunset\` \`18.65h\`, \`Night\` \`22.8h\`; default \`18.65h\` \`THUNDERSTORM\`), directional sun & moon lights, \`HemisphereLight\`, \`RoomEnvironment\` PMREM (\`scene.environmentIntensity = 0.42\`), exponential fog (\`0.0075\` base), wind-driven rain streaks, sea spray, cloud coverage, and dual-pulse lightning flashes.
2. **6-Wave Gerstner Ocean & Shoreline SDF (\`ocean.ts\`, \`shaders.ts\`, \`island.ts\`)** — \`GERSTNER_WAVES\` defines 6 non-harmonic irrational wavelengths (\`31.3\`, \`19.7\`, \`12.1\`, \`7.9\`, \`4.85\`, \`3.05\`) shared identically between CPU \`sampleOceanSurface\` and \`createOceanMaterial\` GLSL vertex/fragment shaders, computing analytical normals, Fresnel sky reflection, beacon/lightning glints, and cellular foam hugging \`islandShoreSDF\`.
3. **Coastal Island, Lighthouse & Architectural Inspection (\`islandMesh.ts\`, \`lighthouse.ts\`)** — Sculpted coastal headland (\`islandHeightAt\`) supporting the stone lighthouse tower (\`cutaway\` interior inspection, \`doorOpen\` toggle, \`interiorLights\`, rotating volumetric beacon with \`beaconSpeed\`, \`beamIntensity\`, \`beamSoftness\`, \`beamRange\`) and separated keeper's cottage linked by a walkway, plus debug helpers (\`showBuildingBounds\`, \`showFoundations\`, \`showWalkwayGuides\`).
4. **Moored Boat & 5-Point Buoyancy (\`boatMesh.ts\`, \`buoyancy.ts\`)** — Wooden boat and orange mooring buoy tethered in the lower-left cove (\`DEFAULT_BOAT_ANCHOR\`), stepped via \`stepBoatPhysics\` across 5 hull sample points (\`bow\`, \`stern\`, \`port\`, \`starboard\`, \`center\`), computing pitch, roll, heave, horizontal drift, and rock-collision repulsion (\`clampToSafeWater\`), with optional \`showBoatSamplePoints\`, \`showWaterNormal\`, and click-to-reposition raycasting (\`repositionBoatMode\`).
5. **7-Tab Bottom Developer Dock (\`ControlDock.tsx\`)** — Collapsible bottom toolbar (\`Storm Sequence\` Play/Pause, \`Hide\` / \`Show Controls\` via \`'H'\` key) expanding into 7 tabs (\`Weather\`, \`Sky\`, \`Ocean\`, \`Boat\`, \`Lighthouse\`, \`Arch & Cam\`, \`Cinematic\`) with live telemetry (\`fps\`, \`timeOfDay\`, \`windSpeedKts\`), 4 weather presets (\`CLEAR\`, \`CLOUDY\`, \`RAIN\`, \`THUNDERSTORM\`), 4 time presets, 5 main camera modes (\`cinematic\`, \`orbit\`, \`ground\`, \`ocean\`, \`beacon\` via keys \`1\`–\`5\`) + 4 architectural views (\`front\`, \`side\`, \`elevated\`, \`topdown\` via keys \`6\`–\`9\`), quality presets (\`low\`, \`medium\`, \`high\`), wireframe, and collision/particle toggles.

## Interactive Mechanics & Logic

- **Cinematic Storm Sequence (\`weather.ts\`):** \`evaluateStormSequence(t)\` scrubs reversibly across \`0–30s\` through 5 phases: \`0–5s\` Golden hour -> \`5–10s\` Approaching storm -> \`10–15s\` Rain begins -> \`15–25s\` Thunderstorm (peak swells, sea spray, dual-decay lightning strikes at \`18.8s\`, \`21.1s\`, \`23.6s\`, fog beam) -> \`25–30s\` Storm subsides into moonlit night.
- **Camera Framing & Safety Clamping (\`LighthouseEngine.ts\`):** Default \`HERO_CAMERA_CONFIG\` (\`pos: (-17.5, 8.8, 39.5)\`, \`look: (1.6, 9.2, -1.5)\`, \`fov: 48\`). All non-beacon camera targets clamp \`y >= Math.max(1.2, islandHeightAt(x, z) + 1.5)\` so cameras never clip beneath terrain or waves. \`R\` resets camera.
- **Software WebGL & Disposal Hygiene (\`LighthouseEngine.ts\`):** \`detectSoftwareGl()\` disables antialiasing, \`PCFSoftShadowMap\`, and OrbitControls damping on SwiftShader/llvmpipe/WARP. \`dispose()\` cancels rAF/timeouts, removes window/canvas listeners, and disposes every geometry, material, texture, render target, and \`WebGLRenderer\`.

## Motion & Fallbacks

- **Reduced Motion & WebGL Unavailable:** Reads \`(prefers-reduced-motion: reduce)\` inside \`LighthouseEngine\` to calm continuous camera/ambient motion, and catches WebGL initialization errors to show a centered \`"WebGL Initialization Unavailable"\` fallback card in \`LighthouseExperience.tsx\`.
- **Zero Overflow:** \`html, body\` and \`<main>\` enforce \`overflow: hidden; width: 100%; height: 100%\`, keeping \`390×844\` mobile viewports strictly free of horizontal scrolling.

## Assets, Structure & Verification

- **File Tree (\`src/app/(thelastlight)/\`):** \`layout.tsx\`, \`thelastlight/page.tsx\`, \`thelastlight/ThelastlightApp.tsx\`, \`thelastlight/thelastlight.css\`, \`thelastlight/icon.svg\`, \`thelastlight/opengraph-image.tsx\`, \`thelastlight/assets.tsx\`, \`thelastlight/assets.generated.ts\`, \`thelastlight/components/{LighthouseExperience,ControlDock}.tsx\`, \`thelastlight/lib/scene/{LighthouseEngine,shaders,textures,lighthouse,islandMesh,boatMesh,weatherEffects}.ts\`, and \`thelastlight/lib/sim/{types,ocean,buoyancy,island,weather,timeOfDay,wind}.ts\`.
- **Unit Tests (\`src/app/(thelastlight)/thelastlight/lib/sim/simulation.test.ts\`):** Verifies hero camera NDC projection framing, \`islandShoreSDF\` / \`SAFE_WATER_BOUNDS\` / \`verifyArchitecturalPlacement\`, 6-wave \`sampleOceanSurface\` normals and shoreline foam, 5-point \`stepBoatPhysics\` and \`repositionBoat\` clamping, \`evaluateTimeOfDay\`, \`WEATHER_PRESETS\`, \`dampWeatherState\`, and the 5-phase \`evaluateStormSequence\`.
- **E2E Tests (\`tests/e2e/thelastlight.spec.ts\`):** Verifies page load at \`/templates/thelastlight\`, zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const BLOOM_DECAY_PROMPT = `# Prompt: rebuild "BLOOM//DECAY" (a living 2D mixed-media botanical timelapse artwork)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2D mixed-media botanical timelapse artwork in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/bloom-decay\`, combining a high-DPI HTML5 2D Canvas pipeline (\`BotanicalRenderer\`, \`inkEngine\`, \`engravingPainter\`, \`petalPainter\`), a synchronized SVG hairline contour overlay (\`BotanicalCanvas\`), and Lucide icons (\`lucide-react\`). Install \`npm i next react react-dom lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(bloom-decay)/\`, importing only npm packages and files from that folder, with zero external textures or imagery.

**Central visual concept:** An 18-second botanical herbarium artwork (\`TIMELINE_DURATION_SEC = 18.0\`, virtual \`1920×1080\` canvas) that unfolds across 8 choreographed stages—from aged ivory archival paper (\`#E9E1D3\`) and creases, to ink stems and roots, outward-expanding burgundy and charcoal pigment bleed, calyx swelling, multi-species rose/peony/thistle/anemone blooming, torn paper collage & copperplate engravings, and final wine splatters—before settling into a living botanical composition.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"BLOOM//DECAY — The Living Botanical Canvas"\`, description \`"An interactive 2D mixed-media botanical timelapse artwork combining procedural aged paper, ink diffusion, copperplate engravings, and layered organic floral blooming."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (registered config \`#0B0B0B\`, \`#F4F0E8\` + Archival Paper & Botanical Ink tokens):**
  - Paper & Ground: \`#E9E1D3\` (\`html, body\`, \`<main>\`, stage background, slider thumb border), \`#D7CCBB\` (hover & paper wash).
  - Primary Ink & Controls: \`#1C191A\` (\`body\` text, SVG hairline stem strokes, primary Play/Pause button), \`#424041\` (secondary mono labels/readouts).
  - Wine & Burgundy Accents: \`#722C3B\` (selection tint at 20%, slider thumb, active speed/loop pill, focus ring), \`#51242D\` (active phase quick-jump pill & completed/reduced-motion text).
- **Typography (\`next/font/google\` in \`src/app/(bloom-decay)/layout.tsx\` + \`bloom-decay.css\`):**
  - \`Cormorant_Garamond\` (\`--font-serif\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`) for \`"Timeline Controls"\` title.
  - \`DM_Sans\` (\`--font-sans\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`) for UI controls and body (\`html, body\` base font).
  - \`IBM_Plex_Mono\` (\`--font-mono\`, weights \`400\`, \`500\`, \`subsets: ["latin"]\`, \`display: "swap"\`) for FPS, timestamp, speed, and phase buttons (\`tabular-nums\`).
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="12"\`, \`#0B0B0B\`) with centered bold \`"B"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport & Scroll-Mode Stage (\`BloomDecayExperience.tsx\`, \`BotanicalCanvas.tsx\`):** \`<main className="relative min-h-dvh w-full bg-[#E9E1D3]">\` wraps \`<BotanicalCanvas data-testid="botanical-stage">\` (\`data-phase\`, \`data-progress\`, \`data-mode\`). In \`'auto'\` mode it is \`h-dvh w-screen overflow-hidden\`; in \`'scroll'\` mode it expands to \`min-h-[420vh]\` with a \`sticky top-0 h-dvh\` viewport container.
- **Layered Canvas + SVG Architecture (\`BotanicalCanvas.tsx\`):**
  - Primary \`<canvas data-testid="botanical-canvas" role="img" aria-label="BLOOM//DECAY living botanical mixed-media timelapse artwork">\`.
  - Synchronized \`<svg viewBox="0 0 1440 900">\` rendering \`SVG_HAIRLINE_STEMS\` (\`kind === 'stem' || 'twig'\`) with \`pathLength={1}\`, \`stroke="#1C191A"\`, and \`strokeDasharray="1"\` animated 1:1 alongside the Canvas stems.
- **Modular Botanical Engine (\`lib/botanical/\`):** \`types.ts\`, \`timeline.ts\`, \`noise.ts\`, \`composition.ts\`, \`inkEngine.ts\`, \`engravingPainter.ts\`, \`petalPainter.ts\`, \`renderer.ts\`.

## Sections

1. **Phases 01–02 — Empty Paper & First Ink Marks (\`0s–4s\`, \`ANIMATION_PHASES[0..1]\`)** — \`01. The Empty Canvas\` (\`0–2s\`) renders procedural aged ivory fibers, archival stains, and faint paper creases (\`paperTexture\` toggle); \`02. First Ink Marks\` (\`2–4s\`) draws primary cubic-Bezier \`STEMS\` (\`stem\`, \`woodyBranch\`, \`root\`, \`twig\`, \`umbelRay\`) and synchronized SVG hairline contours across the paper.
2. **Phases 03–04 — Pigment Bleed & Bud Formation (\`4s–9s\`, \`ANIMATION_PHASES[2..3]\`)** — \`03. Pigment Bleed\` (\`4–7s\`) expands deterministic \`generateDiffusionField\` ink washes (\`burgundy\`, \`roseWash\`, \`charcoal\`, \`archivalGray\`) outward from center without ever clipping rectangular borders (\`arrival > 1.15\` at edges); \`04. Flower Bud Formation\` (\`6–9s\`) swells calyxes and tight buds at exact \`FlowerSpec.anchor\` stem tips.
3. **Phase 05 — The Blooming Sequence (\`8s–13s\`, \`ANIMATION_PHASES[4]\`)** — \`05. The Blooming Sequence\` unfolds multi-species botanical blooms (\`ruffledPeony\`, \`openRose\`, \`spiralRose\`, \`cuppedRose\`, \`wildThistle\`, \`wildAnemone\`, \`tinyWildflower\`) across 10 curated palettes (\`charcoalRose\`, \`dustyPeony\`, \`burgundyRose\`, \`sepiaRose\`, \`cuppedDustyRose\`, \`obsidianRose\`, \`wildBurgundy\`, \`driedAnemone\`, \`darkSilhouetteFlower\`, \`sepiaTinyBlossom\`) via \`petalPainter.ts\`.
4. **Phases 06–08 — Botanical Collage, Final Marks & Completed Artwork (\`12s–18s\`, \`ANIMATION_PHASES[5..7]\`)** — \`06. Botanical Collage Development\` (\`12–15s\`) prints torn archival paper scraps and copperplate engravings (\`engravingPainter.ts\`); \`07. Grunge & Final Pigment Marks\` (\`14–17s\`) adds dry-brush wine streaks, dark splatters, and root filigree; \`08. Completed Artwork\` (\`17–18s\`) settles into subtle ambient breathing (\`ambientMotion\` toggle).
5. **Archival Timeline Controls (\`DeveloperControls.tsx\`)** — Fixed top-left floating archival card (\`w-[336px]\`, \`#E9E1D3/95\`, hideable to a \`40×40\` corner eye button) displaying \`phase.number\` + \`phase.name\` (\`data-testid="phase-readout"\`), \`timeSec / 18s\` (\`data-testid="time-readout"\`), live FPS (\`data-testid="fps-readout"\`), custom \`.archival-range\` scrubber (\`cubic-bezier(0.16, 1, 0.3, 1)\` thumb hover), Play/Pause/Resume, Restart, Complete, and expandable Speed (\`0.5×\`, \`1×\`, \`2×\`, \`4×\`), Playback Mode (\`Auto\`, \`Scroll\`, \`Loop\`), Stage Quick-Jump (\`P01\`–\`P08\`), and 5 layer toggles (\`Ambient Motion\`, \`Pointer Parallax\`, \`Ink Diffusion\`, \`Flower Growth\`, \`Paper Texture\`).

## Interactive Mechanics & Logic

- **Deterministic Master Timeline (\`timeline.ts\`):** \`evaluateTimeline(timeSec, options)\` resolves \`TimelineSnapshot\` deterministically for both forward playback and manual scrubbing (\`0–18s\`). \`advanceTimelineState\` supports finite playback (stopping cleanly at \`18.0s\`) and seamless \`loop\` mode (\`LOOP_HOLD_SEC = 3.0\` hold -> \`LOOP_DISSOLVE_SEC = 2.6\` dissolve back to blank paper -> restart).
- **Zero-60Hz-React-Rerender Loop (\`BotanicalCanvas.tsx\`):** Mutable \`engineRef\` and \`pointerSmoothRef\` drive \`BotanicalRenderer\` and SVG \`strokeDashoffset\` / \`translate\` updates inside \`requestAnimationFrame\` with signature caching (\`lastSvgCache\`), throttling React HUD updates (\`onSyncHud\`) to ~8Hz (\`125ms\`).
- **Procedural Noise & Ink Diffusion (\`noise.ts\`):** Deterministic \`mulberry32\` PRNG, \`valueNoise2D\`, and \`fbm2D\` power \`generateDiffusionField\`, ensuring repeatable organic ink expansion where center arrival times precede border thresholds (\`> 1.15\`).
- **Keyboard Shortcuts (\`BloomDecayExperience.tsx\`):** \`Space\` toggles play/pause, \`R\` restarts from \`0s\`, and \`H\` hides/shows the developer panel (ignoring \`<input>\` and \`<textarea>\` targets).

## Motion & Fallbacks

- **Reduced Motion:** Listens to \`(prefers-reduced-motion: reduce)\`; when active, disables auto-play and ambient motion and immediately initializes \`timeSec = TIMELINE_DURATION_SEC\` (\`18.0s\`), \`progress = 1\`, \`phase = ANIMATION_PHASES[7]\` (\`08. Completed Artwork\`), and \`ambientWeight = 0\` with an explanatory note inside the expanded panel while still allowing manual preview/scrubbing.
- **Responsive Stage:** \`computeViewportTransform\` fits the virtual \`1920×1080\` composition cleanly to any desktop or mobile (\`390×844\`) viewport without horizontal overflow.

## Assets, Structure & Verification

- **File Tree (\`src/app/(bloom-decay)/\`):** \`layout.tsx\`, \`bloom-decay/page.tsx\`, \`bloom-decay/BloomDecayApp.tsx\`, \`bloom-decay/bloom-decay.css\`, \`bloom-decay/icon.svg\`, \`bloom-decay/opengraph-image.tsx\`, \`bloom-decay/assets.tsx\`, \`bloom-decay/assets.generated.ts\`, \`bloom-decay/components/{BloomDecayExperience,BotanicalCanvas,DeveloperControls}.tsx\`, and \`bloom-decay/lib/botanical/{types,timeline,noise,composition,inkEngine,engravingPainter,petalPainter,renderer}.ts\`.
- **Unit Tests:** \`src/app/(bloom-decay)/bloom-decay/lib/botanical/noise.test.ts\` (Mulberry32 determinism, \`valueNoise2D\`/\`fbm2D\` bounds, center-outward \`generateDiffusionField\` with unclipped borders) and \`timeline.test.ts\` (all 8 phase boundaries \`0–18s\`, deterministic forward/backward scrubbing, reduced-motion immediate completion, finite hold vs loop hold-and-dissolve cycle).
- **E2E Tests (\`tests/e2e/bloom-decay.spec.ts\`):** Verifies page load at \`/templates/bloom-decay\`, zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const KIRIGAMI_PROMPT = `# Prompt: rebuild "KIRIGAMI" (an interactive 2.5D handcrafted Japanese paper-cut diorama)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2.5D Japanese paper-cut diorama in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/kirigami\`, constructed as an 8-layer geometric SVG pop-up book (\`KirigamiWorld\`) with hinged unfolding choreography (\`unfoldMath.ts\`), ambient wind and pooled sakura petals (\`useWindAnimation\`), 2.5D pointer parallax (\`usePaperParallax\`), and Lucide icons (\`lucide-react\`). Install \`npm i next react react-dom lucide-react\` (with \`gsap\` available in dependencies). Keep the whole copy unit self-contained inside \`src/app/(kirigami)/\`, importing only npm packages and files from that folder.

**Central visual concept:** A sunlit handcrafted cardstock valley (\`1600×900\` logical SVG coordinate space) that unfolds upward like a pop-up book via mousewheel, Play Unfold (\`4.2s\`), or slider scrubbing (\`unfoldProgress\` \`[0, 1]\`), complete with layered paper shadows, subtle handmade washi fiber grain (\`.kirigami-paper-grain\`), interactive village roofs and parting clouds, and a collapsible top-right Scene Controls panel.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"KIRIGAMI — The Living Paper World"\`, description \`"An interactive 2.5D handcrafted Japanese paper-cut landscape with layered cardstock depth, scroll-controlled pop-up unfolding, living wind animation, and pointer parallax."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (\`PAPER_PALETTE\` in \`utils/paperTextures.ts\` + stage/UI tokens):**
  - Stage gradient (\`paper-world.css\`): \`#fbf3e6\` -> \`#f5e5cf\` -> \`#edd7bc\`; Sky gradients: \`skyTop\` \`#FDF6EB\`, \`skyMid\` \`#F9ECDC\`, \`skyHorizon\` \`#F4DFC7\`.
  - Sun & Clouds: \`sunHighlight\` \`#F5C4AB\`, \`sunMain\` \`#EBA586\`, \`sunDeep\` \`#DF8F6E\`, \`cloudTop\` \`#FCF5EA\`, \`cloudMid\` \`#F3DFC7\`, \`cloudBase\` \`#E5BC9B\`, \`cloudRim\` \`#FFFBF4\`.
  - Mountains & Valley: \`mtFarLeftGray\` \`#BCC6B8\`, \`mtPaleSage\` \`#A7B597\`, \`mtDustyBlue\` \`#8EA6A5\`, \`mtOliveMid\` \`#6E8262\`, \`mtForestCenter\` \`#516E55\`, \`mtDeepPine\` \`#3B564C\`, \`meadowCream\` \`#DEDEB8\`, \`meadowSage\` \`#C7CEA7\`.
  - Turquoise River (\`PaperRiver\`): \`riverRim\` \`#D2E4E0\`, \`riverBand1\` \`#9FC1BE\`, \`riverBand2\` \`#82B1AE\`, \`riverBand3\` \`#689F9E\`, \`riverBand4\` \`#528D8E\`, \`riverBand5\` \`#417B7D\`.
  - Village, Torii & Controls: \`pathIvory\` \`#EFE4CE\`, \`woodWall\` \`#A68364\`, \`interiorGlow\` \`#F8D49A\`, \`toriiBright\` \`#D26B4D\`, \`toriiMain\` \`#BE583D\`, \`toriiDark\` \`#8F3E2A\`, \`toriiCap\` \`#6E2E20\`; controls accent \`#B5573C\` (hover \`#9E4931\`, text \`#FFF9F2\`) on \`#FCF6EC\` (\`/75\` and \`/94\`); debug cut-paper outline \`#d946ef\`.
  - Layout shell (\`layout.tsx\`): \`bg-[#0b0b0b] text-[#f4f0e8] antialiased\`.
- **Typography & Styles:** System sans/mono (\`font-mono tabular-nums\` for FPS and readout values); custom \`styles/paper-world.css\` defining \`.kirigami-stage\` (\`perspective: 1600px\`), \`.kirigami-viewport\` (\`inset: -4%; width: 108%; height: 108%; transform-style: preserve-3d\`), \`.kirigami-paper-grain\` (\`mix-blend-mode: multiply; opacity: 0.22\`), \`.kirigami-outlines-on\`, \`.kirigami-depth-on\`, and \`@keyframes riverFlowDash\`.
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="14"\`, \`#0B0B0B\`) with centered bold \`"K"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Stage (\`KirigamiApp.tsx\`, \`KirigamiWorld.tsx\`):** \`<main className="relative h-dvh w-screen overflow-hidden">\` hosts \`<div className={stageClasses} data-testid="kirigami-world" data-unfold={...} data-camera={cameraFrame.category}>\` containing \`.kirigami-viewport\` and \`<svg className="kirigami-svg-root" viewBox={cameraFrame.viewBox} preserveAspectRatio="xMidYMid slice">\`.
- **Responsive Camera Strategy (\`sceneCoordinates.ts\`):** \`computeResponsiveViewBox(w, h)\` adapts between \`'desktop'\` (\`aspect >= 1.35\`, \`0 0 1600 900\`), \`'tablet'\` (\`0.85 <= aspect < 1.35\`), and \`'mobile'\` (\`aspect < 0.85\`, centered around \`x = 865\` keeping the sun, mountain peaks, S-curve river, torii gate, village, and blossoms framed).
- **8 Ordered Depth Layers (\`DEPTH_LAYERS[0..7]\`):** Each \`<PaperLayer layerId={id}>\` registers an \`SVGGElement\` ref for monotonically increasing pointer parallax (\`parallaxX\`: \`2, 6, 11, 17, 23, 30, 40, 52\` px; \`parallaxY\`: \`1, 4, 6, 9, 12, 15, 19, 24\` px).

## Sections

1. **Layers 0–2 — Sky, Sun, Far Mountains & Ornamental Clouds (\`PaperSun.tsx\`, \`PaperFarMountains\`, \`PaperClouds.tsx\`)** — \`Layer 0\` renders the sunlit paper sky gradient (\`grad-sky-paper\`); \`Layer 1\` places the glowing solar disc (\`grad-sun-disc\`, \`grad-sun-halo\`); \`Layer 2\` pairs pale sage/dusty-blue far ridges (\`grad-mt-pale-sage\`, \`grad-mt-dusty-blue\`) with interactive layered cardstock clouds that part when hovered (\`interactive\` mode).
2. **Layers 3–4 — Mid Mountains, Turquoise River, Terraced Hills, Village & Torii (\`PaperMidMountains\`, \`PaperRiver.tsx\`, \`PaperVillage.tsx\`, \`PaperTorii.tsx\`)** — \`Layer 3\` frames olive/forest/pine mountain slopes; \`Layer 4\` renders the 5-band S-curve river (\`riverFlowDash\` shimmer over \`16s\` / \`24s\`), concentric sage rice terraces, traditional Japanese houses whose folded roofs lift on click to reveal warm \`#F8D49A\` interior glow, swaying bamboo, and the cinnabar torii gate.
3. **Layers 5–7 — Pines, Foreground Cliffs, Cherry Blossoms & Petals (\`PaperTrees.tsx\`, \`PaperForeground.tsx\`, \`CherryBlossoms.tsx\`)** — \`Layer 5\` adds valley cypresses and bonsai pines; \`Layer 6\` frames terracotta/cream cliffs, grasses, reeds, and ferns (\`buildGrassBladePath\`, \`buildFernRosettePath\`); \`Layer 7\` anchors framing pines (\`buildPineFanPaths\`) and 3 articulated sakura boughs (\`BLOSSOM_SPAWN_ANCHORS\`: \`upper-right\`, \`mid-left\`, \`lower-right\`) spawning pooled falling 5-petal sakura blossoms (\`buildSakuraBlossomPaths\`).
4. **Top-Right Collapsible Scene Controls (\`SceneControls.tsx\`)** — Compact \`"Controls"\` pill (\`bg-[#FCF6EC]/75\`, \`opacity-45 hover:opacity-100\`) expanding into a \`w-72\` backdrop-blurred drawer (\`fps · cameraCategory\`) with \`Unfold progress\` slider (\`0–100%\`), \`Play Unfold\` / \`Pause Unfold\` (\`4.2s\` sequence), \`Reset\`, 8 toggles (\`Ambient motion\`, \`Pointer parallax\`, \`Falling petals\`, \`Paper shadows\`, \`Paper texture\`, \`Interactive objects\`, \`Layer outlines\`, \`Depth visualization\`), 3 sliders (\`Wind intensity\`, \`Parallax strength\`, \`Shadow intensity\`), and a hide-all button (\`'H'\` key to toggle/restore).

## Interactive Mechanics & Logic

- **Scroll-Controlled Pop-Up Unfolding (\`unfoldMath.ts\`, \`useUnfoldTimeline.ts\`, \`KirigamiApp.tsx\`):** Wheel events (\`deltaY * 0.00055\`, ignored inside \`aside\`) scrub \`unfoldProgress\` \`[0, 1]\`. \`computeUnfoldState\` drives 3 stages (\`0–0.25\` compressed folded book -> \`0.25–0.65\` mountains & hinges separate -> \`0.65–1.0\` full reference world) using cubic ease-out \`subProgress\` and critically-damped \`paperHingeEase\` (~2% pop-up overshoot settling to identity at \`1.0\`), plus \`shadowFactor\` (\`0.35\` -> \`1.0\`).
- **Wind, Petals & Interactive Objects (\`useWindAnimation.ts\`, \`paperGeometry.ts\`):** Steps sakura branch/twig sway, drifting clouds, bamboo/grasses/pine tips, and pooled falling petals originating strictly from \`BLOSSOM_SPAWN_ANCHORS\`, modulated by \`windIntensity\` (\`0–2.2×\`). Clicking village houses or hovering clouds toggles folded relief animations (\`interactive\` prop).
- **Diagnostics & Shadows (\`paperTextures.ts\`, \`paper-world.css\`):** \`computeEffectiveShadowOpacity\` scales drop shadows by \`shadowsEnabled\`, \`shadowIntensity\`, and \`unfoldShadowFactor\`. Debug modes toggle \`.kirigami-outlines-on\` (\`#d946ef\` 1.2px strokes) and \`.kirigami-depth-on\` (false-color \`hue-rotate\` filters per \`[data-depth-layer="0..7"]\`).

## Motion & Fallbacks

- **Reduced Motion:** Both \`KirigamiWorld\` and CSS (\`@media (prefers-reduced-motion: reduce)\`) respect reduced motion: \`riverFlowDash\` pauses (\`kirigami-ambient-paused\` / \`animation: none\`), pointer parallax and wind/petal loops stop, \`unfoldTimeline\` resolves immediately, and shadows lock to full clarity (\`unfoldShadowFactor = 1\`).
- **Zero-Overflow & Overscan:** \`.kirigami-viewport\` uses \`inset: -4%; width: 108%; height: 108%\` inside \`h-dvh w-screen overflow-hidden\` so bounded parallax (\`max 52px\`) never reveals edges.

## Assets, Structure & Verification

- **File Tree (\`src/app/(kirigami)/\`):** \`layout.tsx\`, \`kirigami/page.tsx\`, \`kirigami/KirigamiApp.tsx\`, \`kirigami/kirigami.css\`, \`kirigami/styles/paper-world.css\`, \`kirigami/icon.svg\`, \`kirigami/opengraph-image.tsx\`, \`kirigami/assets.tsx\`, \`kirigami/assets.generated.ts\`, \`kirigami/components/{KirigamiWorld,PaperLayer,PaperSun,PaperClouds,PaperMountains,PaperRiver,PaperVillage,PaperTorii,PaperTrees,PaperForeground,PaperShadow,CherryBlossoms,SceneControls}.tsx\`, \`kirigami/hooks/{usePaperParallax,useUnfoldTimeline,useWindAnimation}.ts\`, and \`kirigami/utils/{paperGeometry,paperTextures,sceneCoordinates,unfoldMath}.ts\`.
- **Unit Tests (\`src/app/(kirigami)/kirigami/utils/kirigami.test.ts\`):** Verifies responsive \`viewBox\` across desktop (\`1440×900\`), tablet (\`900×900\`), and mobile (\`390×844\`), monotonic parallax clamping across layers \`0..7\`, \`buildSakuraBlossomPaths\` geometry, \`computeUnfoldState\` identity resolution at \`1.0\`, and \`computeEffectiveShadowOpacity\`.
- **E2E Tests (\`tests/e2e/kirigami.spec.ts\`):** Verifies page load at \`/templates/kirigami\`, zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const ASAGIRI_PROMPT = `# Prompt: rebuild "Asagiri" (a layered 2.5D Japanese-inspired scenic WebGL hero background)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, reusable 2.5D Japanese-inspired scenic landing-page background in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/asagiri\`, powered by **Three.js**, **React Three Fiber (\`@react-three/fiber\`)**, **Drei (\`@react-three/drei\`)**, and **Lucide React (\`lucide-react\`)**. Install \`npm i next react react-dom three @react-three/fiber @react-three/drei lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(asagiri)/\`, importing only npm packages and files from that folder, with zero external textures, HDRIs, or audio files (zero 404 risk).

**Central visual concept:** A serene Japanese dawn landscape (\`Asagiri\` — morning mist) built from cohesive 3D/2.5D terrain, water, mountain ridges, Myōjin-style vermilion torii gate, granite lantern, pagoda headland, sakura tree, drifting mist planes, and simulated falling sakura petals. Every prominent landmark (celestial disc, Fuji-inspired sacred peak, pagoda, torii gate, stone lantern, sakura bough) is composed in the right third so the left-center field stays calm and open as a hero typography safe zone.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"Asagiri — Japanese Scenic Hero Background"\`, description \`"A serene, layered 2.5D Japanese-inspired scenic landing-page background built with React, TypeScript, Three.js, React Three Fiber, and Drei."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (registered config \`#0B0B0B\`, \`#F4F0E8\` + Dawn / Shoreline / UI tokens):**
  - Ground & fallback backdrop: \`#253243\` (\`html, body\` background), \`#1E2B3C\` (canvas wrapper & Dawn sky zenith), \`#4C6178\` / \`#4D637A\` (mid-sky gradient), \`#D4CBC2\` / \`#D8CFC6\` (mist horizon gradient).
  - Dawn cycle keyframe (\`phase: 0.0\`): ambient \`#9BB0C6\`, hemi sky \`#9CB0C4\`, hemi ground \`#233040\`, key light \`#F9DAC0\`, fill light \`#9BB4CE\`, fog \`#BFC6CE\`, sky mid \`#3B5067\`, sky mist band \`#8E9DAD\`, sky horizon \`#E8DDD0\`, warm glow \`#F6D7BC\`, celestial core \`#FFF8EA\`, celestial halo \`#F5D6BA\`, water near \`#213041\`, water far \`#7F8E9D\`, water reflect \`#F5DFC6\`, mist tint \`#EFE3D7\`, blossom emissive \`#E9C8D0\`, lantern point \`#F6BE74\`, sparkles \`#F7E4C8\`.
  - Shoreline & stone vertex palette: deep bed \`#14202D\`, shallow pebble \`#2B3A45\`, wet shore \`#232C36\`, dry gravel \`#444B50\`, moss \`#2E4239\`, granite \`#3B444E\`.
  - HUD & Dock (\`DebugControlsDock\` & \`TextSafeAreaOverlay\`): dark slate glass \`#16202C\` (with \`/88\` and \`/90\` alpha, never CSS \`backdrop-filter\` over WebGL), button rest \`#212E3E\` / hover \`#2C3C50\`, text \`#DCE2E8\` / \`#E4DFD6\` / \`#F6F2EA\` / \`#E7E2D9\`, active pill \`#F4EFE6\` with ink \`#1A2431\`, focus ring \`#E8D5BC\`, text selection \`#C65D4F\` at 30%.
- **Typography (\`next/font/google\` in \`src/app/(asagiri)/layout.tsx\` + \`asagiri.css\` \`@theme inline\`):**
  - \`Cormorant_Garamond\` (\`--font-display\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`), mapped to \`--font-display: var(--font-display), Georgia, serif\`.
  - \`Plus_Jakarta_Sans\` (\`--font-sans\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`), mapped to \`--font-sans: var(--font-sans), ui-sans-serif, system-ui, sans-serif\`.
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="14"\`, \`#0B0B0B\`) with centered bold \`"A"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Stage (\`AsagiriApp.tsx\`):** Renders \`<main data-audio={audioEnabled ? 'on' : 'off'} className="relative w-screen h-screen overflow-hidden bg-[#1E2B3C]">\` with \`html, body\` set to \`width: 100%; height: 100%; overflow: hidden; background-color: #253243\`.
- **URL Query Controls (\`useSyncExternalStore\`):** Reads \`?cyclePhase=\` (\`[0, 1)\` wrapped modulo 1) and \`?camView=\` (\`default\` | \`torii\` | \`shore\` | \`tree\`) without hydration mismatch.
- **Modular Scene Graph under \`src/app/(asagiri)/asagiri/\`:**
  - \`components/scene/JapaneseScenicBackground.tsx\` (props: \`className\`, \`enableMotion\`, \`enableParallax\`, \`wireframe\`, \`resetSignal\`, \`initialCyclePhase\`, \`cycleDuration\`, \`cameraPreset\`, \`onReady\`) wraps the R3F \`<Canvas>\` with \`role="img"\` and \`aria-label="Serene Japanese dawn landscape background"\` plus \`data-testid="japanese-scenic-canvas"\`.
  - \`components/scene/ScenicStage.tsx\` orchestrates lighting, fog, camera presets, software-GL pacing, and 7 ordered scene layers under \`components/scene/layers/\`.
  - \`components/scene/TextSafeAreaOverlay.tsx\` and \`components/scene/DebugControlsDock.tsx\` sit above the canvas (\`z-10\` and \`z-20\`).
  - \`lib/\` houses pure TypeScript modules: \`scenic-math.ts\`, \`day-night-cycle.ts\`, \`terrain.ts\`, \`wind.ts\`, \`petal-sim.ts\`, \`water-ripples.ts\`, \`procedural-textures.ts\`, \`webgl-utils.ts\`, and \`ambient-audio.ts\`.

## Sections

1. **Sky & Celestial Backdrop (\`SkyAndSunLayer.tsx\`)** — Custom GLSL bokashi gradient shader driven by \`uZenithColor\`, \`uMidSkyColor\`, \`uMistBandColor\`, \`uHorizonColor\`, \`uWarmGlowColor\`, \`uWarmStrength\`, \`uStarOpacity\`, \`uSunUv\`, and \`uTime\`. Includes asymmetric right-third celestial bloom, high-altitude FBM cloud wisps, twinkling night stars (\`step(0.992, starSeed)\`), and subtle washi paper grain to prevent banding.
2. **Layered Mountain Ranges (\`MountainRangesLayer.tsx\`)** — Multi-depth ridge silhouettes computed via \`evaluateRidgeHeight\` / \`generateRidgeProfile\` using Gaussian peaks plus \`craterFlatness\` volcanic plateau math for the Fuji-inspired sacred peak, plus \`leftCalmDip\` keeping the left hero text-safe field low and open, and \`PINE_HEADLAND_RIDGE\` (\`PINE_HEADLAND_PARALLAX = 0.24\`) anchoring the pagoda headland.
3. **Sculpted Shoreline, Lake & Reflections (\`ShorelineTerrainLayer.tsx\`, \`WaterReflectionLayer.tsx\`)** — Single source-of-truth terrain (\`WATER_LEVEL = -2.18\`, \`evaluateShorelineX(z)\`, \`sampleTerrainHeight\`) with a 88×56 non-uniform grid concentrated along the eastern bank (\`u\` focus around \`x in [-1, 10]\`), plus a custom GLSL water shader (\`uTime\`, \`uWindDir\`, \`uWindGust\`, \`uRipples[8]\`, \`uShoreRocks[6]\`, \`GLSL_WATER_DEPTH_FN\`) rendering low-amplitude lake swell and reflections of the sun, torii, lantern, mountains, and horizon mist.
4. **Sacred Architecture & Botanical Hero Anchors (\`ArchitectureLayer.tsx\`, \`BotanicalLayer.tsx\`)** — Procedural Myōjin torii gate at \`TORII_ANCHOR\` (\`x: 2.52, z: -5.18, platformTopY: -1.80, rotationY: -0.15\`) with curved \`ExtrudeGeometry\` kasagi/shimaki lintels and flagstone walkway (\`generateToriiWalkwaySlabs\`), dressed-stone lantern at \`LANTERN_ANCHOR\` (\`x: 4.58, z: -2.42\`) lit by a breathing point light, distant pagoda at \`PAGODA_ANCHOR\` (\`x: 5.75, z: -8.78\`), and a \`CatmullRomCurve3\`-tapered sakura tree at \`SAKURA_TRUNK_ANCHOR\` (\`x: 7.45, z: -1.62\`) emitting wind-swayed blossom clusters (\`blossomEmittersRef\`).
5. **Atmospheric Mist, Petals & Sparkles (\`AtmosphereLayer.tsx\`, \`ScenicStage.tsx\`)** — FBM mist shader planes (\`uTime\`, \`uSpeed\`, \`uSeed\`, \`uOpacity\`, \`uColor\`), deterministic falling/floating/grounded sakura petal simulation (\`petal-sim.ts\`) that spawns expanding lake ripples (\`water-ripples.ts\`, \`MAX_WATER_RIPPLES = 8\`, \`MAX_CONCURRENT_ACTIVE_RIPPLES = 2\`, \`RIPPLE_MIN_COOLDOWN_SECONDS = 2.9\`, \`RIPPLE_MIN_SPACING = 1.65\`) inside \`RIPPLE_VISIBLE_BOUNDS\`, and 14 golden \`Sparkles\` motes in the sunlit right air (\`#F7E4C8\`, hidden in wireframe mode).
6. **Hero Text-Safe Area Overlay (\`TextSafeAreaOverlay.tsx\`)** — Optional \`data-testid="text-safe-area-overlay"\` dashed guide box (\`lg:w-[46%]\`, \`max-w-xl\`) on the left-center field (\`Safe margin: 6% – 52% X\`) with corner registration ticks, \`"Hero Text-Safe Area · Quiet Left-Center Field"\`, sample headline \`"Calm horizons crafted for focused stories"\`, \`"Primary CTA Slot"\`, and \`"Secondary Link Slot"\`.
7. **Collapsible Debug Controls Dock (\`DebugControlsDock.tsx\`)** — Fixed bottom-center \`<aside aria-label="Scene debug controls">\` with \`"Hide Controls"\` / \`"Scene Controls"\` toggle (and keyboard \`'H'\` shortcut) plus \`role="toolbar"\` buttons for \`Motion\`, \`Parallax\`, \`Wireframe\`, \`Safe Area\`, \`Audio\`, and \`Reset Camera\`, using \`aria-pressed\` and solid translucent fills (\`#16202C/90\`).

## Interactive Mechanics & Logic

- **30-Second Day-Night Cycle (\`lib/day-night-cycle.ts\`):** \`computeCyclePhase\` and \`evaluateDayNightPalette\` interpolate seamlessly across \`Dawn\` (\`0.0\`), \`Day\` (\`0.25\`), \`Dusk\` (\`0.5\`), and \`Night\` (\`0.75\`) over \`DAY_NIGHT_CYCLE_DURATION_SECONDS = 30\`, driving all 5 lights (ambient, hemisphere, key directional with 1024×1024 shadow map, fill directional, lantern point light), fog, background color, sky uniforms, water uniforms, and emissives.
- **Camera Rig & Presets (\`scenic-math.ts\`, \`ScenicStage.tsx\`):** Default camera (\`pos [0, 0.35, 10.4]\`, \`target [0, 0.15, -6.0]\`, \`fov 38\`; portrait switches to \`fov 48\` and \`portraitOffsetX = 1.85\`). Inspection presets (\`torii\`, \`shore\`, \`tree\`) snap immediately. Pointer parallax (\`pointermove\` normalized \`[-1, 1]\`, reset on \`pointerleave\`) damps smoothly via \`dampValue\` (\`dampLambda = 3.6\`, or \`7.5\` during camera reset).
- **Procedural PBR & WebGL Safety (\`procedural-textures.ts\`, \`webgl-utils.ts\`):** Deterministic Mulberry32 PRNG (\`createSeededRandom\`), zero external images, software WebGL detection (\`SwiftShader|llvmpipe|softpipe|Software|Basic Render\`) switching \`<Canvas>\` to \`frameloop="demand"\`, \`dpr={1}\`, \`shadows={false}\`, \`antialias={false}\`, and a \`WebGL2RenderingContext.fenceSync\` pacer (140–160ms) so CPU rendering never starves UI input. Handles \`webglcontextlost\` (\`preventDefault()\`, fallback message \`"Restoring scenic background viewport…"\`) and \`webglcontextrestored\`, and disposes \`textures\` on unmount.
- **Procedural Japanese Ambient Audio (\`lib/ambient-audio.ts\`):** \`JapaneseAmbientAudioEngine\` uses Web Audio API (\`MASTER_TARGET_GAIN = 0.22\`, 0.85s fade-in) to synthesize a filtered mountain breeze bed, *furin* wind chimes tuned to the Hirajoshi pentatonic scale (\`HIRAJOSHI_CHIME_FREQUENCIES\`: \`587.33\` to \`1760.0\` Hz with \`FURIN_OVERTONE_RATIOS\` \`1.0\`, \`2.756\`, \`5.404\`), and distant *uguisu* bird calls. Disposes \`AudioContext\` on unmount.

## Motion & Fallbacks

- **Reduced Motion:** Subscribes to \`(prefers-reduced-motion: reduce)\` via \`useSyncExternalStore\`; sets \`enableMotion\` default to \`!prefersReducedMotion\` while still allowing manual dock override (\`motionOverride\`). When disabled, cycle progression, petals, sparkles, mist drift, and camera breathing pause (\`speed={0}\`), while the full static composition renders immediately.
- **WebGL & Viewport Safeguards:** Gradient CSS backdrop (\`from-[#1E2B3C] via-[#4C6178] to-[#D4CBC2]\`) renders behind \`<Canvas>\` and displays \`"Restoring scenic background viewport…"\` if WebGL context is lost. Zero horizontal overflow (\`overflow-hidden\`, \`w-screen h-screen\`).

## Assets, Structure & Verification

- **File Tree (\`src/app/(asagiri)/\`):** \`layout.tsx\`, \`asagiri/page.tsx\`, \`asagiri/AsagiriApp.tsx\`, \`asagiri/asagiri.css\`, \`asagiri/icon.svg\`, \`asagiri/opengraph-image.tsx\`, \`asagiri/assets.tsx\`, \`asagiri/assets.generated.ts\`, \`asagiri/components/scene/{JapaneseScenicBackground,ScenicStage,DebugControlsDock,TextSafeAreaOverlay}.tsx\`, \`asagiri/components/scene/layers/{SkyAndSunLayer,MountainRangesLayer,ShorelineTerrainLayer,WaterReflectionLayer,ArchitectureLayer,BotanicalLayer,AtmosphereLayer}.tsx\`, and \`asagiri/lib/{ambient-audio,day-night-cycle,petal-sim,procedural-textures,scenic-math,terrain,water-ripples,webgl-utils,wind}.ts\`.
- **Unit Tests:** \`src/app/(asagiri)/asagiri/lib/scenic-math.test.ts\` (ridge determinism, right-peak vs left-calm clearance, clamped camera parallax), \`day-night-cycle.test.ts\` (30s periodic wrap, Dawn/Day/Dusk/Night intensities, Hirajoshi audio helpers), and \`environment.test.ts\` (terrain submerged left lake vs dry right shore, walkway slab clearance, wind field, petal simulation, ripple cooldown/spacing).
- **E2E Tests (\`tests/e2e/asagiri.spec.ts\`):** Verifies page load at \`/templates/asagiri\`, no horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const DITHER_CITY_PROMPT = `# Prompt: rebuild "DITHER//CITY" (an interactive 2.5D Bayer-dithered sci-fi megacity)

Paste everything below the line into your AI coding agent.

---

Build a full-viewport, interactive 2.5D sci-fi megacity hero background in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at \`/dither-city\`, powered by **Three.js**, **React Three Fiber (\`@react-three/fiber\`)**, **Motion (\`motion/react\`)**, and **Lucide React (\`lucide-react\`)**. Install \`npm i next react react-dom three @react-three/fiber motion lucide-react\`. Keep the whole copy unit self-contained inside \`src/app/(dither-city)/\`, importing only npm packages and files from that folder, with zero external models or raster textures.

**Central visual concept:** A monolithic brutalist megacity and ringed orbital planet rendered into an offscreen \`WebGLRenderTarget\` and processed through a custom GLSL lithograph pass (\`DitherShader.ts\` + \`HalftoneShader.ts\`) combining 5-stop \`8×8\` ordered Bayer dithering, rotated \`45°\` dual-polarity halftone dot screening, subtle paper grain, and selective \`#A8F23A\` acid-green architectural seam illumination (\`30°\` secondary ink-plate halftone), leaving the left 35–40% negative space dark and legible for \`DITHER//CITY\`.

## Brand & Tokens

- **Positioning & Metadata:** Title \`"DITHER//CITY — Interactive Sci-Fi Megacity"\`, description \`"Interactive 2.5D sci-fi megacity background rendered with procedural Three.js brutalist architecture, a 3D ringed planet, and real-time GLSL Bayer dithering and halftone screening."\`, viewport \`themeColor: "#0B0B0B"\`.
- **Palette (\`PALETTE\` in \`lib/cityConfig.ts\` + \`DitherShader.ts\` 5-stop monochrome ramp + UI tokens):**
  - 5-stop print ramp: \`nearBlack\` \`#0A0B09\` (background & deepest shadow), \`charcoal\` \`#232520\`, \`darkGray\` \`#50524A\` (borders & mid-dark stop), \`agedPaper\` \`#D3D0BA\` (body copy & slider track), \`boneWhite\` \`#EEEBD8\` (display headline & highlight stop).
  - Selective accent: \`acidGreen\` \`#A8F23A\` (window seams, \`//\` slash, primary button fill, slider thumb, focus rings, selection highlight with \`#0A0B09\` text).
  - Inspector & fallback surfaces: \`#141612\` (inactive buttons), \`#181A16\` (reset button), \`#171915\` -> \`#2e302a\` (WebGL boot/unavailable gradient).
- **Typography (\`next/font/google\` in \`src/app/(dither-city)/layout.tsx\` + \`dither-city.css\` \`@theme inline\`):**
  - \`Doto\` (\`--font-doto\`, \`subsets: ["latin"]\`, \`display: "swap"\`) mapped to \`--font-display: var(--font-doto), ui-monospace, monospace\` for \`"DITHER//CITY"\`.
  - \`IBM_Plex_Mono\` (\`--font-ibm-plex-mono\`, weights \`400\`, \`500\`, \`600\`, \`subsets: ["latin"]\`, \`display: "swap"\`) mapped to \`--font-mono: var(--font-ibm-plex-mono), ui-monospace, SFMono-Regular, Menlo, monospace\`.
- **Brand Assets (\`icon.svg\`, \`opengraph-image.tsx\`, \`assets.tsx\`):**
  - \`icon.svg\`: 64×64 rounded square (\`rx="12"\`, \`#0B0B0B\`) with centered bold \`"D"\` in \`#F4F0E8\`.
  - \`opengraph-image.tsx\`: 1200×630 \`ImageResponse\` on \`#0B0B0B\` with \`#F4F0E8\` text, \`#A65D46\` \`/\` slash and stack footer (\`openlanding.page\` · \`Next.js 16 · React 19 · Tailwind v4\`).

## Layout & Architecture

- **Full-Viewport Stage (\`DitherCityApp.tsx\`, \`DitherCityBackground.tsx\`):** \`<div className="relative w-screen h-screen overflow-hidden bg-[#0A0B09]">\` mounts \`<DitherCityBackground data-testid="dither-city-canvas-container" data-state={...} data-dither={...} data-halftone={...} data-wireframe={...} data-motion={...}>\` behind \`<HeroOverlay>\` (\`z-10\`/\`z-20\`) and \`<SceneDebugPanel>\` (\`z-30\`).
- **Modular Scene & Shader Structure under \`src/app/(dither-city)/dither-city/\`:**
  - \`components/\`: \`DitherCityBackground.tsx\`, \`CityScene.tsx\`, \`BuildingCluster.tsx\`, \`RingedPlanet.tsx\`, \`Atmosphere.tsx\`, \`CameraController.tsx\`, \`HeroOverlay.tsx\`, \`SceneDebugPanel.tsx\`.
  - \`lib/\`: \`cityConfig.ts\` (settings, Mulberry32 PRNG, camera/quality math), \`BuildingGenerator.ts\` (procedural geometry merged by material), \`shaders/DitherShader.ts\`, \`shaders/HalftoneShader.ts\`.

## Sections

1. **Header & Left-Zone Hero Overlay (\`HeroOverlay.tsx\`)** — Top gradient bar (\`from-[#0A0B09]/85\`) displaying \`"OpenLanding / Sector 09"\` and a \`"Hide Overlay"\` / \`"Show Overlay"\` toggle (\`aria-pressed\`), paired with an AnimatePresence left-anchored \`<motion.main>\` (\`max-w-[38rem]\`) featuring eyebrow \`"Procedural WebGL Megastructure Canvas"\`, Doto \`<h1>\` \`"DITHER//CITY"\` (\`text-[clamp(2.75rem,6.2vw,5.25rem)]\`), body copy \`"Monolithic brutalist towers, orbital ring horizons, and real-time Bayer screen-tone shading built for atmospheric web surfaces."\`, and CTA \`"Inspect Shader Controls"\` that opens the bottom-right inspector.
2. **Procedural Megacity & Ringed Planet (\`CityScene.tsx\`, \`BuildingGenerator.ts\`, \`BuildingCluster.tsx\`, \`RingedPlanet.tsx\`, \`Atmosphere.tsx\`)** — Deterministic \`generateCityGeometry(204907)\` builds 6 architectural classes (\`industrial_monolith\`, \`brutalist_monolith\`, \`scaffolding_tower\`, \`antenna_spire\`, \`sculptural_dome_tower\`, \`distant_silhouette\`) merged into 5 buffers (\`mainGeometry\`, \`darkDetailGeometry\`, \`scaffoldGeometry\`, \`accentGeometry\`, \`distantGeometry\`). Strictly enforces left negative space (\`x >= -2.5\` for foreground/midground; tall \`tower-d-hero-megastructure\` framing the right), backed by a tilted 3D ringed planet (\`planetOffset\`, \`planetScale\` adapted on portrait) and atmospheric haze.
3. **Bayer Dither & Dual-Polarity Halftone Pass (\`DitherShader.ts\`, \`HalftoneShader.ts\`)** — Single-pass fullscreen orthographic shader reading \`tDiffuse\` with \`~0.75px\` screen-print green registration shift, \`leftShadow\` vignette across the left 35% text zone, \`paperGrain\`, \`bayer8\` 5-level ordered dithering, \`computeHalftoneScreen\` (\`45°\`, \`3.25px\` base cell), \`computeAccentHalftone\` (\`30°\`, \`2.9px\` cell) for selective \`#A8F23A\` glows, and a radial dark vignette.
4. **Collapsible Shader Inspector Dock (\`SceneDebugPanel.tsx\`)** — Bottom-right trigger \`"Inspector / {fps} fps · {drawCalls} calls"\` expanding into a sharp-cornered drawer (\`bg-[#0A0B09]/95\`, \`border-[#50524A]\`) showing FPS / Draw Calls / Triangles, \`Reset Camera\`, 6 toggles (\`Ambient Motion\`, \`Mouse Parallax\`, \`Dither Shader\`, \`Halftone Screen\`, \`Wireframe\`, \`Hero Overlay\`), 8 \`.dither-slider\` controls (\`Green Accent Intensity\`, \`Dither Resolution\`, \`Dither Strength\`, \`Halftone Dot Scale\`, \`Contrast\`, \`Paper Grain\`, \`Fog Density\`, \`Scroll Camera Preview\`), and \`Render Quality\` (\`auto\`, \`high\`, \`medium\`, \`low\`).

## Interactive Mechanics & Logic

- **Camera Framing & Parallax (\`cityConfig.ts\`, \`CameraController.tsx\`):** \`computeCameraFrame\` blends desktop (\`pos [-2.6, 3.4, 34.5]\`, \`look [2.0, 9.4, 0]\`, \`fov 39\`) toward portrait (\`portraitBlend = clamp((1.15 - aspect) / 0.65, 0, 1)\`, shifting \`pos\` to \`[-0.4, 3.2, 46.0]\` and lifting \`planetOffset\` \`[6.2, 11.0, 0]\`). Scroll progress elevates and pushes forward (\`+3.8\` Y, \`-3.4\` Z); pointer parallax (\`px * 0.85\`, \`-py * 0.48\`) disables automatically on touch devices (\`isTouchDevice\`).
- **Quality Tiers, DPR Caps & Visibility Pacing (\`cityConfig.ts\`, \`DitherCityBackground.tsx\`):** \`resolveQualityTier\` maps \`auto\` -> \`'medium'\` on software WebGL, \`'low'\` (\`< 640px\`), \`'medium'\` (\`< 1024px\`), or \`'high'\` (\`>= 1024px\`), capping DPR via \`getDprCap\` (\`1\` low/software, \`1.5\` medium, \`2\` high). \`IntersectionObserver\` + \`document.visibilitychange\` switch \`<Canvas>\` to \`frameloop="demand"\` when offscreen, hidden, or running on SwiftShader/llvmpipe/WARP.

## Motion & Fallbacks

- **Reduced Motion:** \`DitherCityBackground\` subscribes to \`(prefers-reduced-motion: reduce)\` and masks both \`effectiveMotion\` and \`effectiveParallax\` to \`false\` when reduced motion is active, rendering a crisp static city + planet frame.
- **WebGL & Context Loss Fallback:** Before client mount, if WebGL is unsupported, or upon \`webglcontextlost\` (\`preventDefault()\`), renders a dark architectural gradient (\`from-[#0A0B09] via-[#171915] to-[#2e302a]\`).

## Assets, Structure & Verification

- **File Tree (\`src/app/(dither-city)/\`):** \`layout.tsx\`, \`dither-city/page.tsx\`, \`dither-city/DitherCityApp.tsx\`, \`dither-city/dither-city.css\`, \`dither-city/icon.svg\`, \`dither-city/opengraph-image.tsx\`, \`dither-city/assets.tsx\`, \`dither-city/assets.generated.ts\`, \`dither-city/components/{DitherCityBackground,CityScene,BuildingCluster,RingedPlanet,Atmosphere,CameraController,HeroOverlay,SceneDebugPanel}.tsx\`, and \`dither-city/lib/{cityConfig,BuildingGenerator,shaders/DitherShader,shaders/HalftoneShader}.ts\`.
- **Unit Tests:** \`src/app/(dither-city)/dither-city/lib/BuildingGenerator.test.ts\` (all 6 architectural classes, zero NaNs, strict \`x >= -2.5\` left safe-zone clearance, hero megastructure bounds) and \`cityConfig.test.ts\` (Mulberry32 determinism, \`PALETTE\` tokens, parallax clamping & touch disable, \`resolveQualityTier\`/\`getDprCap\`).
- **E2E Tests (\`tests/e2e/dither-city.spec.ts\`):** Verifies page load at \`/templates/dither-city\` (with \`<h1>\` visible), zero horizontal overflow at \`390×844\`, and \`reducedMotion: "reduce"\` visibility. Run \`npm run check\` (\`eslint\`, \`tsc --noEmit\`, \`vitest\`).
`;

export const TALUS_PROMPT = `# Prompt: rebuild "talus" (an air-gapped on-premise AI model foundry & local RAG inference appliance showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** on-premise AI hardware and local inference landing page at \`/talus\` inside \`src/app/(talus)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep all files self-contained inside \`src/app/(talus)/\` with zero external network dependencies.

**Central visual concept:** A deep-obsidian hardware engineering aesthetic for **talus** combining \`#05070A\` canvas, \`#090D14\` dotted \`.talus-surface\` panels, \`#070A0F\` terminal console frame, \`#2563EB\` / \`#3B82F6\` / \`#60A5FA\` steel-blue optical glows, crisp \`#F8FAFC\` / \`#FFFFFF\` ink, and an editorial contrast between \`Manrope\` sans, italic \`Instrument Serif\` display accents, and tabular \`IBM Plex Mono\` telemetry. Features a scroll-reactive \`Navbar\`, a live WebGL/Canvas-2D optical silk wave backdrop (\`HeroWaveBackdrop\`) behind an interactive local RAG console (\`HeroSection\`), an \`EcosystemStrip\`, a 4-card SVG-animated \`ArchitectureBento\`, an interactive workload comparison \`BenefitsBento\`, a 4-KPI \`BenchmarksSection\` ledger, a lease-vs-outright \`PricingSection\`, a \`RequestNodeModal\`, and a dispatch \`FooterSection\`.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"talus — On-Premise AI Model Foundry & Local Inference Appliances"\`, description \`"Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency."\`, viewport \`themeColor: "#05070A"\`, \`html\` \`dark scroll-smooth\`, \`body\` \`bg-[#05070A] text-[#F8FAFC] font-sans antialiased selection:bg-[#2563EB]/40 selection:text-white overflow-x-hidden\`.
- **Palette (\`talus.css\` & components):**
  - Surfaces: \`#05070A\` root background, \`#090D14\` \`.talus-surface\` / \`.talus-surface-featured\` cards (\`20px\` dot texture), \`#070A0F\` terminal command box, \`#020408\` deep shadow base
  - Steel-blue signal ramp: \`#1E3A8A\`, \`#1D4ED8\`, \`#2563EB\`, \`#3B82F6\`, \`#60A5FA\`, \`#93C5FD\`, \`#BFDBFE\`, \`#DBEAFE\`
  - Slate & neutral inks: \`#FFFFFF\`, \`#F8FAFC\`, \`#94A3B8\`, \`#64748B\`, \`#475569\`, \`#1E293B\`
- **Typography (\`layout.tsx\` & \`talus.css\`):** Load \`Manrope\` (\`--font-manrope\`, \`--font-sans\`), \`Instrument_Serif\` (\`400\`, \`normal\`/\`italic\`, \`--font-instrument-serif\`, \`--font-serif\`), and \`IBM_Plex_Mono\` (\`400\`, \`500\`, \`--font-ibm-plex-mono\`, \`--font-mono\`) via \`next/font/google\` and bind via \`@theme inline\`.

## Layout & Architecture

- **Root Shell (\`TalusApp.tsx\`):** Wraps \`TalusPageContent\` in \`MotionProvider\` (\`MotionConfig reducedMotion="user"\`), manages \`modalOpen\` and \`selectedTier\` (\`'s1-desk' | 'r2-rack' | 'foundry-cluster'\`), holds \`heroRef\` (\`HeroSectionHandle\` exposing \`focusConsole()\` and \`runExternalPrompt(prompt)\`), so clicking \`"Run in Sandbox"\` in \`BenefitsBento\` scrolls to the top and streams the selected benchmark query directly inside the hero console.
- **Specular Card Primitive (\`SpecularCard.tsx\`):** Pointer-tracked subtle radial sheen card wrapper supporting \`featured\` top-edge steel-blue highlight.

## Sections

1. **Scroll-Reactive Sticky Navbar (\`Navbar.tsx\`, \`TalusLogo.tsx\`)** — \`sticky top-0 z-40\` header using \`useScroll\` + \`useTransform\` + \`useMotionTemplate\` over \`[0, 64]\` px to fade in \`rgba(5, 7, 10, 0.86)\` and \`14px\` backdrop blur. Contains \`TalusLogo\`, 4 desktop links (\`Architecture\`, \`Benefits\`, \`Benchmarks\`, \`Pricing\`), \`"Console"\` focus button, \`"Request Node"\` modal trigger, and \`AnimatePresence\` mobile drawer (\`Escape\`-dismissible).
2. **Hero, Volumetric Wave Canvas & Local RAG Console (\`HeroSection.tsx\`, \`HeroWaveBackdrop.tsx\`)** — Section \`#top\` pairing \`"Air-gapped local inference — zero cloud leakage"\` pill, two-line headline (\`"Private AI Models at"\` in \`Manrope\` + \`"Sub-40ms Speed"\` in italic \`Instrument Serif\`), 3-stat strip (\`38ms\` Median Local Latency, \`100%\` Air-Gapped Residency, \`12x\` Lower API TCO), and the interactive \`talus-node-01 // local:11434\` console floating over \`HeroWaveBackdrop\` (\`data-testid="hero-wave-canvas"\`). Visitors can type custom queries or click 3 \`HERO_PRESETS\` (\`Clinical RAG\`, \`Legal Discovery\`, \`FinOps Audit\`), cycle 3 \`LOCAL_MODELS\` (\`talus-14b-q4 · Local Qdrant\`, \`talus-8b-fp8 · Local Qdrant\`, \`talus-32b-q4 · Local Qdrant\`), stream simulated tokens at \`28ms\` intervals, inspect inline bracketed citation chips, and verify \`0 Bytes\` egress.
3. **Local Runtime Ecosystem Strip (\`EcosystemStrip.tsx\`)** — Centered horizontal strip with custom \`16x16\` vector glyphs for \`OLLAMA\`, \`QDRANT\`, \`vLLM\`, \`POSTGRESQL\`, \`WIREGUARD\`, \`RUST\`, and \`LINUX\`.
4. **Hardware Architecture Bento (\`ArchitectureBento.tsx\`)** — Section \`#architecture\` (\`"Deploy Anything. Keep Everything."\`) featuring a 3-column bento row (\`01 · Latency\` \`Sub-40ms Engine\` with animated \`LatencyDiagram\` bars \`p50 34ms\`/\`p99 39ms\`, \`02 · Isolation\` \`Physical Air-Gap\` with \`AirGapDiagram\` scanline over \`LAN ENCLAVE 10.40.0.14\`, \`03 · Retrieval\` \`Native Qdrant RAG\` with \`VectorRagDiagram\`) above a full-width card (\`04 · Model Foundry\` \`Automated LoRA Distillation\` with \`DistillationPipelineDiagram\`: \`Rank-16 Adapters\` / \`AWQ & FP8 Export\` / \`SHA-256 Attested\`).
5. **Latency & Economics Workbench (\`BenefitsBento.tsx\`)** — Section \`#benefits\` (\`"Local Speed. Sovereign Economics."\`) comparing \`talus\` against \`cloud\` across 3 selectable \`WORKLOAD_BENCHMARKS\` (\`Clinical RAG\` \`38ms\` vs \`620ms\` \`$142k / yr saved\`, \`Codebase Index\` \`29ms\` vs \`540ms\` \`$188k / yr saved\`, \`Legal Discovery\` \`34ms\` vs \`690ms\` \`$116k / yr saved\`) with \`AnimatedMsValue\`, animated bars, \`"Run in Sandbox"\` button, and 3 compliance callouts (\`HIPAA / SOC2 Ready\`, \`Zero Token Tax\`, \`Append-Only Audit Log\`).
6. **Verified Production KPIs (\`BenchmarksSection.tsx\`)** — Section \`#benchmarks\` displaying a 4-column \`talus-surface-featured\` count-up strip (\`99.4%\` Grounding, \`38ms\` Median TTFT, \`0 Bytes\` Egress, \`12x\` Lower 3-Yr TCO).
7. **Appliance Pricing, Request Modal & Footer (\`PricingSection.tsx\`, \`RequestNodeModal.tsx\`, \`FooterSection.tsx\`)** — Section \`#pricing\` (\`"Choose the node that fits your perimeter."\`) with a spring-animated \`Lease Monthly\` vs \`Buy Outright\` (\`Save 20%\`) switch across 3 \`PRICING_TIERS\` (\`Talus S1 Desk Node\` \`$1,450/mo\` or \`$24,000 outright\`, \`Talus R2 Rack Appliance\` \`"Most Deployed"\` \`$3,800/mo\` or \`$62,000 outright\`, \`Talus Foundry Cluster\` \`Custom\`), opening \`RequestNodeModal\` (tier + \`Air-Gapped On-Prem\` / \`Private VPC\` + email validation returning \`TLS-2026-<TIER>-<4digits>\`), followed by the \`"Bring frontier performance inside your firewall."\` CTA banner and \`#05070A\` footer (\`hardware@talus.local\`, compliance links, and release dispatch email validation).

## Interactive Mechanics & Logic

- **Inference, Pricing & Validation Engine (\`lib/talus-data.ts\`):**
  - \`resolveLocalInferenceResponse(rawQuery, modelId)\` routes Clinical, Legal/MSA, Rust/Codebase, FinOps/Ledger, or FNV-1a hashed custom queries to deterministic citation-tagged answers with \`egressBytes: 0\` and sub-40ms \`ttftMs\` (\`22–39ms\`).
  - \`getWorkloadBenchmark\`, \`getTierPriceDisplay\` (\`lease\` vs \`buy\`), \`validateEmail\`, \`validateNodeRequest\`, \`generateAllocationId\` (\`TLS-2026-(S1|R2|FC)-<4digits>\`), and \`formatKpiMetric\`.
- **Optical Silk Wave Math (\`lib/hero-wave-math.ts\`, \`HeroWaveBackdrop.tsx\`):** WebGL GLSL shader (\`computeSilkWave\`, 3-octave \`fbm\`) with automatic Canvas 2D fallback rendering 5 \`HERO_WAVE_RIBBONS\` (\`deep-cobalt-swell\`, \`sapphire-primary\`, \`counter-current\`, \`ice-crest-primary\`, \`ice-crest-filament\`), \`clampWaveDpr\` (\`MAX_WAVE_DPR = 1.5\`), \`stepDampedValue\`, \`evaluateWaveRibbonY\`, and \`evaluateHorizontalEnvelope\`.

## Motion & Fallbacks

- **Precision Motion (\`PRECISION_EASE = [0.16, 1, 0.3, 1]\`):** Masked slide-up hero lines, \`2.2s\`/\`2.4s\` pulsing status indicators, SVG packet loops, and \`layoutId="pricing-toggle-thumb"\` spring transitions.
- **Reduced Motion & Renderer Resilience:** \`useReducedMotion()\` + \`MotionProvider\` (\`reducedMotion="user"\`) freeze \`HeroWaveBackdrop\` at \`REDUCED_MOTION_WAVE_TIME = 6.4\`, skip token-by-token streaming intervals (rendering full cited answers immediately), disable SVG infinite loops, and display all KPIs at their final targets.

## Assets, Structure & Verification

- **Files (\`src/app/(talus)/\`):** \`layout.tsx\`, \`talus/{page.tsx,TalusApp.tsx,talus.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`talus/components/{ArchitectureBento,BenchmarksSection,BenefitsBento,EcosystemStrip,FooterSection,HeroSection,HeroWaveBackdrop,MotionProvider,Navbar,PricingSection,RequestNodeModal,SpecularCard,TalusLogo}.tsx\`, \`talus/hooks/use-mobile.ts\`, \`talus/lib/{hero-wave-math,hero-wave-math.test,talus-data,talus-data.test}.ts\`.
- **Unit & E2E Tests:** \`talus-data.test.ts\` and \`hero-wave-math.test.ts\` verify \`formatKpiMetric\`, \`resolveLocalInferenceResponse\`, \`getWorkloadBenchmark\`, \`getTierPriceDisplay\`, \`validateNodeRequest\`, \`generateAllocationId\`, \`clampWaveDpr\`, \`stepDampedValue\`, \`evaluateWaveRibbonY\`, and \`evaluateHorizontalEnvelope\`; \`tests/e2e/talus.spec.ts\` checks \`/templates/talus\` load, \`390x844\` mobile \`scrollWidth <= 390\`, live \`hero-wave-canvas\` pixel animation (\`data-renderer\` \`webgl|canvas2d\`), and identical frames under \`reducedMotion: "reduce"\`.
`;

export const CORBEL_PROMPT = `# Prompt: rebuild "corbel" (sovereign AI compute & direct-to-chip liquid-cooled infrastructure)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** sovereign AI compute infrastructure showcase at \`/corbel\` inside \`src/app/(corbel)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(corbel)/\` with architectural campus photography in \`public/templates/corbel/\` and deterministic client-side state without external API calls.

**Central visual concept:** An architectural Swiss-industrial showcase for **corbel** contrasting stark white \`#FFFFFF\` and cool alabaster \`#F6F6F7\` editorial bands with deep basalt \`#0B0D0F\` and obsidian \`#111315\` compute halls, hairline \`1px\` rules, tabular monospace telemetry (\`IBM Plex Mono\`), and geometric \`Manrope\` typography. Features a floating rectangular navbar (\`FloatingNav\`), a full-bleed Nordic hydro-vault hero with scroll-parallax photography and a 4-column bottom telemetry strip (\`HeroSection\`), an ecosystem partner strip (\`PartnerLogoStrip\`), a vertical numbered 4-subsystem \`ShowcaseCarousel\`, a 4-column animated KPI \`AboutBentoSection\` ledger, a filterable regional cluster showcase (\`DeploymentsSection\` + \`ClusterSpecModal\`), a synchronized 4-item thermal/sovereignty \`MethodologySection\` accordion, and a capacity-allocation modal (\`AllocationModal\`) + technical dispatch footer (\`PreFooterAndFooter\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"corbel — Sovereign AI Compute & Direct-to-Chip Infrastructure"\`, description \`"Dedicated, region-locked, direct-to-chip liquid-cooled AI infrastructure engineered for finance, healthcare, and national research laboratories."\`, viewport \`themeColor: "#FFFFFF"\`, \`body\` \`font-sans bg-[#FFFFFF] text-[#111315] antialiased selection:bg-[#111315] selection:text-white overflow-x-hidden\`.
- **Palette (\`corbel-data.ts\` & components):**
  - \`#FFFFFF\` primary white stage and modal body; \`#F6F6F7\` secondary alabaster ledger & methodology surface; \`#EAECEF\` / \`#E5E7EB\` subtle button hover fills; \`#D5DDE2\` frost-slate secondary hero headline ink
  - \`#111315\` primary charcoal ink, active pills, and dark \`IndustrialButton\` fills; \`#23272D\` hover dark button; \`#5A616A\` secondary body ink; \`#9CA3AF\` muted grey secondary display lines
  - \`#0B0D0F\` deep basalt hero/footer/modal backdrop; \`#161B21\` / \`#0E1318\` / \`#080A0C\` photo-fallback gradient ramp
- **Typography (\`layout.tsx\` & \`corbel.css\`):** Load \`Manrope\` (\`--font-manrope\`, \`--font-sans\`) and \`IBM_Plex_Mono\` (\`400\`, \`500\`, \`--font-ibm-plex-mono\`, \`--font-mono\`) via \`next/font/google\` and bind via \`@theme inline\`. Apply \`tabular-nums\` to all KPIs, slide counters, and power/PUE metrics.

## Layout & Architecture

- **Root Shell (\`CorbelLanding.tsx\` inside \`CorbelApp.tsx\`):** Wraps the page in \`MotionRoot\` (\`MotionConfig reducedMotion="user"\`), tracks \`selectedCluster\` (\`ClusterDeployment | null\`), \`allocationOpen\`, and \`allocationPreset\` (\`deploymentModel\`, \`jurisdiction\`), and wires \`AnimatePresence\` modals (\`ClusterSpecModal\`, \`AllocationModal\`) so inspecting any regional cluster or showcase subsystem pre-populates the capacity allocation request form.
- **Architectural Primitives (\`CorbelMarks.tsx\`, \`MotionPrimitives.tsx\`):** \`CorbelLogo\` renders a \`24x24\` stepped corbel SVG mark + lowercase \`"corbel"\` wordmark; \`SectionIndex\` renders \`01 — LABEL\` with a \`scaleX\` animated rule; \`IndustrialButton\` (\`white\`, \`dark\`, \`outline\`) features a dual-layer diagonal \`ArrowUpRight\` slide; \`PhotoWithFallback\` wraps \`next/image\` with a dark gradient fallback.

## Sections

1. **Floating Architectural Nav & Mobile Drawer (\`FloatingNav.tsx\`)** — \`fixed inset-x-0 top-0 z-40\` header transitioning at \`scrollY > 60\` to \`bg-[#0B0D0F]/88 backdrop-blur-xl\`, centering 6 links (\`Home\`, \`Systems\`, \`Clusters\`, \`Cooling\`, \`Pricing\`, \`Specs\`) inside a sharp rectangular pill bar with scroll-spy highlighting (\`bg-white text-[#111315]\`), \`"Get Started"\` CTA, and an \`Escape\`-dismissible \`#mobile-nav-drawer\`.
2. **Nordic Vault Hero & Telemetry Strip (\`HeroSection.tsx\`)** — Section \`#hero\` (\`min-h-[90vh] lg:min-h-[94vh] bg-[#0B0D0F]\`) displaying \`/templates/corbel/hero-nordic-vault.jpg\` with \`useScroll\`/\`useTransform\` parallax (\`y: 0..80\`, \`scale: 1..1.06\`), \`01 SOVEREIGN COMPUTE\` index, masked headline \`"corbel engineers dedicated / liquid-cooled & region-locked / ai infrastructure"\`, \`"Request Capacity"\` + \`"Inspect Regional Clusters"\` CTAs, and a flush bottom 4-column \`hero-telemetry-bar\` (\`99.98%\` Uptime, \`120 kW/Rack\` Thermal Density, \`1.09 PUE\` Annualized Efficiency, \`0B Egress\` Cross-Border Bleed).
3. **Ecosystem Partner Strip (\`CorbelMarks.tsx\` \`PartnerLogoStrip\`)** — 5-column geometric SVG partner strip (\`NORDFJORD GRID\`, \`KINETIC CDU\`, \`VALENCE OPTICS\`, \`BOREAL HYDRO\`, \`HELIOS SILICON\`) bounded by an animated \`HairlineRule\`.
4. **Core Architecture Feature Switcher (\`ShowcaseCarousel.tsx\`)** — Section \`#systems\` (\`02 ARCHITECTURE\`, \`"compute reimagined, engineered / for sovereign direct-to-chip scale"\`) pairing a 4-tab vertical selector (\`01 Direct-to-Chip Thermal\`, \`02 Zero-Egress Fabric\`, \`03 Warm-Water CDU Loops\`, \`04 Hardware Attestation\` with \`layoutId="active-system-rail"\`) and \`01 / 04\` counter against a cross-fading \`next/image\` showcase stage (\`thermal-cdu-manifold.jpg\`, \`optical-server-hall.jpg\`, \`campus-fjord-rjukan.jpg\`, \`campus-helvetia-zug.jpg\`) that passes the slide's \`allocationModel\` into \`AllocationModal\`.
5. **Infrastructure Spec Ledger (\`AboutBentoSection.tsx\`)** — Section \`#specs\` (\`03 INFRASTRUCTURE LEDGER\`, \`"Built for sovereignty, cooled by physics —"\`) rendering 4 \`CountUpMetric\` columns (\`120 kW\` sustained density, \`1.09\` annualized PUE, \`480 MW\` behind-the-meter hydro capacity, \`0 Bytes\` cross-border egress) with animated progress bars and captions.
6. **Regional Deployments & Cluster Dossiers (\`DeploymentsSection.tsx\`, \`ClusterSpecModal.tsx\`)** — Section \`#clusters\` (\`04 DEPLOYMENTS\`, \`"Built for Density, / Locked to Your Jurisdiction"\`) with \`DEPLOYMENT_FILTERS\` (\`All\`, \`Hydro-Cooled Clusters\`, \`Air-Gapped On-Prem\`) animated via \`layoutId="cluster-filter-pill"\`. \`partitionDeployments\` promotes the first match (\`Fjord-01 Sovereign Vault\`, \`48 MW\`, \`1.08 PUE\`, Rjukan) to a 12-column flagship card above the remaining cards (\`Helvetia Core Enclave\` \`16 MW\` Zug, \`Kansai Thermal Campus\` \`32 MW\` Kyoto, \`Nordic Sovereign Node 04\` \`64 MW\` Luleå). Clicking any card opens \`ClusterSpecModal\` with coolant supply, \`800G\` fabric, rack density, grid source, compliance badges (\`ISO 27001\`, \`EU AI Act Ready\`, \`HIPAA/FINMA\`), and a \`"Reserve"\` handoff into \`AllocationModal\`.
7. **Thermal & Sovereignty Methodology (\`MethodologySection.tsx\`)** — Section \`#cooling\` (\`05 METHODOLOGY\`, \`"We are committed to operating / transparent, and physics-first compute."\`) pairing a \`4:5\` sticky image frame (\`methodology-badge\`) with a 4-item accordion (\`01 Direct-to-Chip Hydraulics\`, \`02 Jurisdictional Weight Isolation\`, \`03 Behind-the-Meter Grid Coupling\`, \`04 Deterministic Bare-Metal Orchestration\`).
8. **Pre-Footer Allocation Banner, Footer & Newsletter (\`PreFooterAndFooter.tsx\`, \`AllocationModal.tsx\`)** — Section \`#pricing\` (\`06 RESERVE CAPACITY\`, \`"Ready to deploy dedicated sovereign compute?"\`) over \`optical-server-hall.jpg\`, leading into the \`#0B0D0F\` footer with \`infra@corbel.compute\`, navigation & campus shortcut buttons, a locally validated \`Technical Dispatch\` email form (\`dispatch-confirmed\` status banner), compliance line, and oversized \`16vw\` lowercase \`"corbel"\` wordmark.

## Interactive Mechanics & Logic

- **Domain & Validation Engine (\`lib/corbel-data.ts\`):**
  - \`filterDeployments\` and \`partitionDeployments\` separate the flagship deployment from secondary campuses across filter changes.
  - \`stepCarouselIndex\` and \`formatSlideCounter\` wrap and zero-pad slide indices (\`01 / 04\`).
  - \`formatLedgerValue\` clamps finite non-negative numbers and formats fixed decimals (\`1.09\`, \`120 kW\`, \`480 MW\`, \`0 Bytes\`).
  - \`validateAllocationForm\` validates \`deploymentModel\` (\`Hydro-Cooled Cluster\`, \`Air-Gapped On-Prem\`, \`Custom Feasibility\`), \`rackAllocation\` (\`8–16 Racks\`, \`32–64 Racks\`, \`100+ Racks\`), \`jurisdiction\` (\`Norway\`, \`Switzerland\`, \`Sweden\`, \`Japan\`), and work email; \`createAllocationReceipt\` hashes inputs (FNV-1a style) into a deterministic \`CRB-<CC>-<4digits>\` reference ID (\`Within 4 business hours · Direct Solutions Architect\`).
  - \`validateDispatchEmail\` validates the footer newsletter input before rendering the \`Subscribed to Technical Dispatch\` state.

## Motion & Fallbacks

- **Architectural Motion (\`MotionPrimitives.tsx\` & \`corbel.css\`):** Shared easing \`ARCH_EASE = [0.22, 1, 0.36, 1]\` and \`ARCH_VIEWPORT = { once: true, amount: 0.2 }\` drive \`MaskedLines\`, \`HairlineRule\` (\`scaleX\`), \`CountUpMetric\` (\`animate\` counter), \`layoutId\` rails/pills, and modal spring/ease transitions.
- **Reduced Motion:** \`MotionConfig reducedMotion="user"\` respects OS preferences; \`corbel.css\` collapses CSS animations/transitions and sets \`scroll-behavior: auto\` under \`@media (prefers-reduced-motion: reduce)\`, keeping all sections and KPIs visible immediately.

## Assets, Structure & Verification

- **Files (\`src/app/(corbel)/\`):** \`layout.tsx\`, \`corbel/{page.tsx,CorbelApp.tsx,corbel.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`corbel/components/{AboutBentoSection,AllocationModal,ClusterSpecModal,CorbelLanding,CorbelMarks,DeploymentsSection,FloatingNav,HeroSection,MethodologySection,MotionPrimitives,PreFooterAndFooter,ShowcaseCarousel}.tsx\`, \`corbel/hooks/use-mobile.ts\`, \`corbel/lib/{corbel-data,corbel-data.test}.ts\`, plus images under \`public/templates/corbel/\` (\`hero-nordic-vault.jpg\`, \`thermal-cdu-manifold.jpg\`, \`optical-server-hall.jpg\`, \`campus-fjord-rjukan.jpg\`, \`campus-helvetia-zug.jpg\`, \`campus-kansai-kyoto.jpg\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`src/app/(corbel)/corbel/lib/corbel-data.test.ts\` verifies \`filterDeployments\`, \`partitionDeployments\`, \`formatLedgerValue\`, \`stepCarouselIndex\`, \`formatSlideCounter\`, \`validateAllocationForm\`, \`createAllocationReceipt\`, and \`validateDispatchEmail\`; \`tests/e2e/corbel.spec.ts\` checks \`/templates/corbel\` rendering, \`390x844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\`.
`;

export const ALBEDO_PROMPT = `# Prompt: rebuild "albedo" (spatial world models and 120 Hz physics simulation landing page)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** technical product showcase for **albedo** at \`/albedo\` inside \`src/app/(albedo)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(albedo)/\`, using procedural ASCII/dot-matrix terrain fields, custom inline SVG schematics, and deterministic client-side simulation helpers with zero external image assets or network requests.

**Central visual concept:** A bright precision-engineering interface on cool alabaster paper (\`#F4F6F9\`) and crisp white (\`#FFFFFF\`) surfaces paired with carbon slate controls (\`#1C1F24\` / \`#22252A\`) and cobalt-periwinkle topographic ASCII elevation fields (\`#3B6FE8\`–\`#DCE8FD\`). The centerpiece is a live 120 Hz spatial simulation viewport in the hero where toggling \`PhysicsLayerId\` (\`lidar\`, \`collision\`, \`rain\`, \`thermal\`), \`ScenarioPresetId\` (\`wet-asphalt\`, \`warehouse-pick\`, \`coastal-ridge\`), and deterministic hex seeds (\`rerollSeed\`) immediately updates the procedural \`AsciiTerrainField\`, SVG sensor schematic, and \`computeHeroTelemetry\` readout.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"albedo — Spatial World Models & Real-Time Physics"\`, description \`"Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz."\`, viewport \`themeColor: "#F4F6F9"\`, body \`font-sans bg-[#F4F6F9] text-[#17191C] antialiased selection:bg-[#DCE8FD] selection:text-[#17191C]\`.
- **Palette (\`albedo.css\`, \`DESIGN.md\`, \`HeroSection.tsx\`, \`AsciiTerrainField.tsx\`):**
  - Grounds & surfaces: \`#F4F6F9\` (page ground), \`#FFFFFF\` (cards, benchmark ribbon, licensing band), \`#F4F7FC\` / \`#F1F6FE\` (schematic plates).
  - Ink & borders: \`#17191C\` (primary ink), \`#1C1F24\` / \`#22252A\` (active pills & primary dark CTA), \`#374151\` / \`#555B65\` (secondary copy), \`#6B7280\` / \`#9CA3AF\` (muted captions & line numbers), \`border-black/[0.06]\` hairlines.
  - Periwinkle & cobalt accents: \`#DCE8FD\` (selection & soft highlight), \`#3B6FE8\` / \`#2E5CD1\` (primary brand cobalt), \`#4E80EE\` / \`#487BE8\` / \`#5A8BF0\` / \`#6E9BF5\` / \`#87AEF8\` / \`#8DB4FA\` / \`#93B8FA\` / \`#B7D2FC\` / \`#CFE0FC\` (gradient stops for \`AsciiTerrainField\` \`vibrant\`, \`soft\`, and \`banner\` tones).
- **Typography (\`layout.tsx\` & \`albedo.css\`):** Load \`Manrope\` (\`--font-manrope\` -> \`--font-sans\`) and \`IBM_Plex_Mono\` (\`--font-ibm-plex-mono\`, weights \`["400", "500"]\` -> \`--font-mono\`) via \`next/font/google\`, mapped in \`@theme inline\` (\`albedo.css\`) with \`tabular-nums\` for telemetry metrics and ASCII grids.

## Layout & Architecture

- **Root Shell (\`AlbedoLanding.tsx\`):** Wraps \`<Navbar />\`, \`<main className="flex-1">\` (\`<HeroSection />\`, \`<BenchmarkRibbon />\`, \`<PipelineSection />\`, \`<EnvironmentsSection />\`, \`<SdkSection />\`, \`<LicensingSection />\`), \`<Footer />\`, \`<SandboxModal />\`, and \`<PaperModal />\` inside \`<MotionConfig reducedMotion="user">\`. Lifts \`sandboxOpen\`, \`sandboxDomain\` (\`'Autonomy' | 'Robotics' | 'Digital Twins'\`), \`sandboxContext\`, and \`paperOpen\` so CTAs across the navbar, hero, environment cards, licensing tiers, paper modal, and footer share one unified sandbox workflow.

## Sections

1. **Sticky Glass Navbar (\`Navbar.tsx\`)** — Sticky \`h-16\` bar (\`bg-[#F4F6F9]/85 backdrop-blur-md\`) with geometric diamond-grid \`<svg>\` mark + \`"albedo"\` wordmark + \`"v4.2 Physics Core"\` status chip, 4 anchor links (\`World Engine\` -> \`#engine\`, \`Environments\` -> \`#environments\`, \`SDK\` -> \`#sdk\`, \`Licensing\` -> \`#licensing\`), \`"Paper"\` modal trigger, and mobile drawer.
2. **120 Hz Spatial Simulation Hero (\`HeroSection.tsx\`, \`AsciiTerrainField.tsx\`)** — Left 5 columns display \`"SPATIAL WORLD MODELS · 120 HZ"\`, \`"Simulate reality before it ships."\`, \`"Launch Sandbox"\` + \`"Read Technical Paper"\` buttons, and \`"Trained on 14B physical frames · Deterministic seed replay"\`. Right 7 columns render \`data-testid="hero-spatial-viewport"\` (\`data-active-layer\`, \`data-active-preset\`, \`data-seed\`) backed by \`<AsciiTerrainField />\` (\`64×26\` animated ASCII terrain), frosted 4-tab \`role="tablist"\` (\`LiDAR Returns\`, \`Collision Mesh\`, \`Rain Occlusion\`, \`Thermal\` with \`layoutId="hero-layer-pill"\`), \`<LayerSchematicSvg />\`, 3 \`SCENARIO_PRESETS\` (\`Wet Asphalt Intersection\`, \`Bimanual Warehouse Pick\`, \`Foggy Coastal Ridge\`), seed reroll button (\`rerollSeed\`), and live \`simToRealGap\`, \`physicsStepMs\`, \`activeBodies\`, and \`checksumShort\` telemetry.
3. **Count-Up Benchmark Ribbon (\`BenchmarkRibbon.tsx\`)** — Full-width 4-column white divider grid displaying \`94.2%\` (\`Zero-Shot Sim-to-Real Transfer\`), \`120 Hz\` (\`Closed-Loop Physics Step Rate\`), \`0.8 ms\` (\`Deterministic Collision Solver\`), and \`10,000x\` (\`Parallel Rollout Throughput\`), animated via cubic ease-out \`requestAnimationFrame\` when scrolled into view (\`useInView\`).
4. **3-Stage World Engine Pipeline (\`PipelineSection.tsx\`)** — Section \`#engine\` stepping through \`PIPELINE_STAGES\` (\`01 Conditioned Scene Synthesis\` \`±2.4 mm\`, \`02 Differentiable Rigid & Soft-Body Dynamics\` \`Implicit XPBD / 120 Hz\`, \`03 Calibrated Multi-Sensor Emulation\` \`< 12 μs\` / \`420M rays / sec\`), pairing each stage with an \`<AsciiTerrainField />\` and custom \`<StageVisualOverlay />\` SVG (\`synthesis\`, \`dynamics\`, \`sensors\`).
5. **Interactive Environments Explorer (\`EnvironmentsSection.tsx\`)** — Section \`#environments\` covering 4 \`ENVIRONMENTS\` (\`Autonomous Mobility\`, \`Robotic Manipulation\`, \`Aerial & Offshore\`, \`Off-Road & Mining\`). Selecting a domain switches the \`<AsciiTerrainField />\` (\`corridor\`, \`articulated\`, \`elevation\`, \`canyon\`), \`<EnvironmentContourSchematic />\` SVG, metric chips, sensor/export specifications, and \`"Load Spec in Sandbox"\` button that pre-fills \`SandboxModal\`.
6. **Multi-Language SDK & Replay Workbench (\`SdkSection.tsx\`)** — Section \`#sdk\` with syntax-highlighted code viewer across \`SDK_SNIPPETS\` (\`python\`, \`ros2\`, \`cpp\`, \`cli\`), line numbers, copy-to-clipboard toggle, simulated \`"Run Determinism Check"\` stdout replay counter, and 3 \`SDK_HIGHLIGHTS\` (\`Zero-copy PyTorch & JAX tensors\`, \`Bit-exact deterministic seed replay\`, \`Native ROS2 & Isaac Lab bridges\`).
7. **Compute Licensing & Fleet Estimator (\`LicensingSection.tsx\`)** — Section \`#licensing\` toggling \`Cloud Cluster\` (\`cloud\`) vs \`On-Premise License\` (\`onprem\`) (\`layoutId="licensing-mode-thumb"\`), discrete GPU node selector (\`1, 2, 4, 8, 16\`), live \`calculateComputeEstimate\` output (\`monthlyPriceLabel\`, \`framesPerMonthLabel\`, \`parallelEnvs\`, \`throughputLabel\`), and 3 \`PRICING_TIERS\` (\`Research\`, \`Fleet Pro\`, \`Enterprise\`).
8. **Footer & Modals (\`Footer.tsx\`, \`SandboxModal.tsx\`, \`PaperModal.tsx\`)** — Footer (\`#F4F6F9\`, \`research@albedo.sim\`) includes a locally validated research dispatch email signup; \`SandboxModal\` (\`role="dialog"\`, \`Escape\` close) validates work email with \`validateEmail\` and generates a deterministic \`ALB-{AUT|ROB|DTW}-XXXX\` receipt via \`generateAccessReceiptCode\`; \`PaperModal\` presents \`arXiv:2604.09420\` abstract, copyable BibTeX, and sandbox launch button.

## Interactive Mechanics & Logic

- **Pure Simulation Engine (\`lib/simulation.ts\`):**
  - \`hashSeedToNumber\` (FNV-1a) and \`rerollSeed\` (LCG producing \`#[0-9A-F]{3}-[0-9A-F]{4}\` seeds like \`#A84-992F\`).
  - \`computeHeroTelemetry\` combines \`ScenarioPreset\` base metrics, \`PhysicsLayerConfig\` deltas, and seed hash jitter into \`simToRealGap\`, \`physicsStepMs\`, \`activeBodies\`, and \`checksumShort\`.
  - \`generateAsciiGrid\` samples procedural waves across \`ASCII_CHARS\` (\`' ', '·', ':', '+', '=', '#'\`) for \`grid\`, \`cluster\`, \`ridge\`, \`corridor\`, \`articulated\`, \`elevation\`, and \`canyon\` profiles.
  - \`calculateComputeEstimate\` scales \`parallelEnvs = nodes * 2048\` and pricing (\`$2,400 + (n-1)*950\` cloud vs \`$2,100 + (n-1)*780\` on-prem).

## Motion & Fallbacks

- **Reduced Motion (\`AlbedoLanding.tsx\`, \`AsciiTerrainField.tsx\`, \`BenchmarkRibbon.tsx\`):** Global \`<MotionConfig reducedMotion="user">\` disables Motion transitions; \`AsciiTerrainField\` halts its \`260ms\` interval (\`phase = phaseOffset\`); \`BenchmarkRibbon\` renders final target metrics immediately without count-up animation.

## Assets, Structure & Verification

- **Files (\`src/app/(albedo)/\`):** \`layout.tsx\`, \`albedo/{page.tsx,AlbedoApp.tsx,albedo.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`albedo/lib/{simulation.ts,simulation.test.ts}\`, \`albedo/hooks/use-mobile.ts\`, and \`albedo/components/{AlbedoLanding,AsciiTerrainField,BenchmarkRibbon,EnvironmentsSection,Footer,HeroSection,LicensingSection,Navbar,PaperModal,PipelineSection,SandboxModal,SdkSection}.tsx\`, plus \`public/templates/albedo/preview-1600.webp\`.
- **Unit & E2E Tests:** \`simulation.test.ts\` asserts \`rerollSeed\` uniqueness & format, deterministic \`computeHeroTelemetry\`, \`generateAsciiGrid\` dimensions & charset, \`calculateComputeEstimate\` cloud/on-prem scaling, \`validateEmail\`, and \`generateAccessReceiptCode\`; \`tests/e2e/albedo.spec.ts\` checks \`/templates/albedo\` load, \`390×844\` overflow \`<= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const COURSEGRADE_PROMPT = `# Prompt: rebuild "Course & Grade" (a dry-stone masonry, thermal bluestone terrace & permeable storm-grading showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** architectural hardscaping and civil site-grading studio page at \`/coursegrade\` inside \`src/app/(coursegrade)/\`, using **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom lucide-react\`. Keep the entire unit self-contained inside \`src/app/(coursegrade)/\` with photography stored in \`public/templates/coursegrade/\` and zero external network submissions.

**Central visual concept:** A civil-engineering and architectural masonry flagship for **Course & Grade** (serving Asheville, NC and Charlottesville, VA) alternating between deep basalt (\`#131714\`), dark loam (\`#1E2420\`), warm limestone (\`#F5F3EE\`), and washed gravel (\`#E6E4DC\`) surfaces, anchored by Terracotta laser datum lines (\`#B8532A\`), Permeable Moss (\`#2B6E4F\`), and Frost Storm (\`#3B6E8C\`). Features a global \`[X]\` rotary-laser datum overlay (\`data-grade-laser\`), a real-time 2D HTML5 Canvas storm-runoff cross-section simulator (\`RunoffLabSection\`), watershed ZIP lookup + Scope Bag drawer (\`ScopesSection\` + \`ScopeBagDrawer\`), a sticky 4-layer masonry cross-section tour (\`MasonryTourSection\`), 3 field-survey ledgers with dossiers (\`FieldSurveysSection\` + \`SurveyDossierDrawer\`), and a live hardscape range estimator + site-walk scheduler (\`EstimatorSection\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Course & Grade — Dry-Stone Masonry, Bluestone Terraces & Storm Grading"\`, description \`"Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA."\`, viewport \`themeColor: "#F5F3EE"\`, \`body\` \`bg-[#131714] text-[#131714] font-sans antialiased overflow-x-clip selection:bg-[#B8532A] selection:text-[#F5F3EE]\`.
- **Palette (\`coursegrade.css\`):**
  - \`--color-limestone\` / \`--bg-limestone: #F5F3EE\` (light estimator stage & high-contrast ink)
  - \`--color-gravel\` / \`--bg-gravel: #E6E4DC\` (masonry craft surface & italic hero secondary ink)
  - \`--color-basalt\` / \`--bg-basalt: #131714\` (primary dark stage & footer)
  - \`--color-loam\` / \`--bg-loam: #1E2420\` (dark input fields & field-surveys surface)
  - \`--color-lichen\` / \`--muted-lichen: #626961\` (secondary labels & scrollbar thumb)
  - \`--color-terracotta\` / \`--accent-terracotta: #B8532A\` (rotary laser lines, primary CTA fill, slider thumbs, active rings; \`#9A411E\` hover wipe; \`#E06D44\` / \`#E8835B\` warning readout)
  - \`--color-moss\` / \`--accent-moss: #2B6E4F\` (verified drainage indicator; \`#4BA67A\` positive readout)
  - \`--color-frost\` / \`--accent-frost: #3B6E8C\` (storm water telemetry; \`#5CA4C9\` / \`#6BBCE0\` canvas water tones)
- **Typography (\`layout.tsx\` & \`coursegrade.css\`):** Load \`Source_Serif_4\` (\`600\`, \`700\`, normal/italic, \`--font-serif\`), \`Inter_Tight\` (\`400\`, \`500\`, \`600\`, \`700\`, \`--font-sans\`), and \`Geist_Mono\` (\`400\`, \`500\`, \`700\`, \`--font-mono\`) via \`next/font/google\` (\`display: "swap"\`). Use \`.tabular-nums\` (\`font-variant-numeric: tabular-nums\`) on all metrics, ZIP codes, and estimates.
- **Motion & Scroll CSS Vars (\`coursegrade.css\`):** \`--ease-plane: cubic-bezier(0.19, 1, 0.22, 1)\`, \`--ease-settle: cubic-bezier(0.25, 1, 0.35, 1)\`, \`--ease-wipe: cubic-bezier(0.77, 0, 0.175, 1)\`, \`--ease-spring: linear(0, 0.42 10%, 0.88 24%, 1.03 36%, 1.00 56%, 1)\`, and \`requestAnimationFrame\`-updated \`--scroll-p\`, \`--hero-p\`, and \`--scroll-vel\`.

## Layout & Architecture

- **Root Shell (\`CourseAndGradePage.tsx\` via \`CoursegradeApp.tsx\` & \`page.tsx\`):** Runs a single \`requestAnimationFrame\` scroll engine updating \`--scroll-p\`, \`--hero-p\`, \`--scroll-vel\`, \`headerState\` (\`'top' | 'scrolled' | 'hidden'\`), and \`activeSection\`, plus an \`IntersectionObserver\` assigning \`data-in="true"\` to \`[data-reveal]\` elements. Binds global \`[X]\` keydown (outside form fields) to toggle \`gradeLaserActive\` (\`data-grade-laser\`), manages \`bagItems\`/\`bagRegion\`/\`bagAccessWidth\` for \`ScopeBagDrawer\` and \`activeDossier\` for \`SurveyDossierDrawer\`, and mounts a compact \`48px\` mobile bottom quick-action bar (\`Call Crew\` + \`Book Site Walk\`).

## Sections

1. **Reactive Header & Grade Progress Rail (\`Header.tsx\`, \`Logo.tsx\`)** — Fixed header with top \`2px\` \`.grade-progress-rail\` (\`linear-gradient(90deg, #B8532A 0%, #B8532A 48%, #2B6E4F 100%)\` scaled by \`--scroll-p\`), animated SVG laser \`Logo\`, 4 desktop links (\`Runoff\`, \`Scopes\`, \`Craft\`, \`Surveys\`) with sliding terracotta indicator, \`[X]\` Laser Datum toggle button, Scope Bag drawer trigger with badge count, and full-screen \`.mobile-menu-panel\` (\`clip-path: circle(...)\` reveal).
2. **Bluestone Terrace Hero (\`HeroSection.tsx\`)** — Full-viewport (\`min-h-[100svh]\`) \`#top\` stage showcasing \`/templates/coursegrade/hero-bluestone-terrace.jpg\` with \`.hero-shutter\` unclip entrance, dual directional dark gradients, global \`.grade-laser-overlay\` (\`2.4% PITCH AWAY →\`, \`-10.5" CUT · 8" #57 GRANITE\`), display headline \`"Graded to outlast / the hundred-year rain."\`, magnetic \`.btn-terracotta\` \`"Book Site Walk"\` CTA (with \`.btn-roll-wrap\` dual-label roll), and \`"Test Runoff"\` jump to \`#runoff-lab\`.
3. **Interactive Storm Runoff Lab (\`RunoffLabSection.tsx\`)** — Section \`#runoff-lab\` on \`#131714\` with a \`600×320\` 2D \`<canvas>\` cross-section simulator paused off-screen via \`IntersectionObserver\`. Compares 3 \`BASE_ASSEMBLIES\` (\`clay-sod\`, \`open-57-bluestone\`, \`permeable-french-drain\`) across \`0.5–4.5 in/hr\` rainfall and \`0.5–3.5%\` pitch sliders, rendering animated raindrops, \`#57\` granite aggregate particles (\`165\` stones), subsurface water table fill, SDR-35 pipe flow, and live \`standingWaterIn\`, \`surfaceRunoffGpm\`, \`hydrostaticPsi\`, \`waterTablePct\`, and \`effectivePercolationInHr\` telemetry.
4. **Trade Scopes & Watershed ZIP Strip (\`ScopesSection.tsx\`)** — Section \`#scopes\` on \`#131714\` with a single-row ZIP & watershed lookup (\`28801\`, \`28804\`, \`22901\`, \`22903\`, \`28711\` quick pills + 5-digit input via \`lookupWatershedZip\`), 3 pointer-spotlight \`.scope-card\` columns (\`TRADE_SCOPES\`: \`01 Retaining Walls\` \`$86 / sq ft\`, \`02 Bluestone Terraces\` \`$48 / sq ft\`, \`03 French Drains\` \`$42 / lf\`) with \`.accordion-grid\` expandable subgrade specs (\`ASTM\` & warranty) and \`"Add to Bag"\` actions, plus a \`$65\` \`Stone Sample Box\` trigger (\`100%\` credited toward build scopes).
5. **Sticky Four-Layer Masonry Tour (\`MasonryTourSection.tsx\`)** — Section \`#masonry\` on \`#E6E4DC\` pairing a sticky left \`4:5\` \`.macro-stage-frame\` cross-clip photo viewport with 4 right-column clickable/scroll-synced layers (\`MASONRY_STAGES\`: \`01 Rotary Laser Plane\` \`±0.08 in\` with \`macro-laser-grade.jpg\`, \`02 Geotextile & #57 Stone\` \`40% voids\` with \`subgrade-stone-base.jpg\`, \`03 Dry-Stone Hearting\` \`1:6 batter\` with \`service-retaining-wall.jpg\`, \`04 Cast-Iron Outfalls\` \`2,840 gal/hr\` with \`service-french-drain.jpg\`).
6. **Field Surveys Ledger & Dossier Drawer (\`FieldSurveysSection.tsx\`, \`SlideOverDrawers.tsx\`)** — Section \`#surveys\` on \`#1E2420\` listing 3 completed projects (\`FIELD_SURVEYS\`: \`AVL-118 Kenilworth Slope Wall\`, \`CHO-940 Monticello Courtyard\`, \`AVL-210 Brentwood Perimeter Drain\`) with \`photo-wipe-x\` thumbnails, imperial/hydraulic metrics, and \`"Dossier"\` buttons opening \`SurveyDossierDrawer\` (soil encountered, elevation delta, subgrade assembly, peak storm test, elevation notes, inspector sign-off, license stamp).
7. **Hardscape Range Estimator & Site-Walk Scheduler (\`EstimatorSection.tsx\`)** — Section \`#estimator\` on \`#F5F3EE\` (\`#131714\` ink) letting visitors pick a scope (\`Retaining Wall\`, \`Bluestone Terrace\`, \`French Drain\`), adjust quantity slider, choose access (\`Flat Yard\`, \`10%+ Slope\`, \`36" Gate\`), toggle add-ons (step lights \`+$1,450\`, downspout tie-in \`+$680\`), review computed \`lowEstimate\`–\`highEstimate\` and \`mobilizationDays\`, and submit a locally validated site-walk form (\`validateBookingForm\`) generating ticket \`CG-2026-419\`.
8. **Footer & Urgent Washout Callback (\`FooterSection.tsx\`)** — Deep basalt \`#131714\` footer displaying \`NC LGC #84192 · VA Class A #2705-194032\`, consolidated section links + \`$65\` Sample Box trigger, an urgent storm-washout callback input validated via \`validateWashoutContact\`, a monumental full-width \`"COURSE & GRADE"\` serif centerpiece, and \`"Top"\` button.

## Interactive Mechanics & Logic

- **Hydrology Engine (\`lib/hydrology.ts\`):** Exports \`BASE_ASSEMBLIES\`, \`calculateRunoffMetrics\` (computing catchment inflow \`(600 * rain * 0.6233) / 60\` gpm, clay surface ponding vs \`#57\` open-base percolation vs \`0.0 in\` standing water on \`permeable-french-drain\`), and \`getScrollTelemetryPhase\`.
- **Estimator, ZIP & Bag Engine (\`lib/estimator.ts\`):** Exports \`WATERSHED_ZIPS\`, \`lookupWatershedZip\` (exact match + \`287\`/\`288\` NC and \`229\`/\`228\` VA corridor fallbacks), \`calculateBagSummary\` (\`1.03\` VA quarry multiplier, \`12%\` narrow \`36"\` gate factor, \`100%\` \`$65\` sample-box credit when scopes exist), \`calculateEstimateRange\` (\`0.94x\`/\`1.09x\` rounded to \`$50\`, \`14\` vs \`11\` mobilization days), \`validateBookingForm\`, and \`validateWashoutContact\`.

## Motion & Fallbacks

- **CSS Keyframes (\`coursegrade.css\`):** Under \`@media (prefers-reduced-motion: no-preference)\`, defines \`heroShutterUnclip\`, \`headerDrop\`, \`heroLineRise\`, \`heroDockRise\`, \`heroCtaWipe\`, and \`logoLaserDraw\`, plus 5 \`[data-reveal]\` vocabularies (\`mask-rise\`, \`photo-wipe\`, \`photo-wipe-x\`, \`rule-draw\`, \`cascade-snap\`).
- **Reduced Motion & Touch Fallbacks:** When \`(prefers-reduced-motion: reduce)\` matches, all \`[data-reveal]\` nodes immediately receive \`data-in="true"\`, \`RunoffLabSection\` renders a crisp static cross-section frame, \`.macro-stage-frame\`/\`.accordion-grid\` disable transitions, and \`@media (hover: none)\` disables magnetic transforms.

## Assets, Structure & Verification

- **Files (\`src/app/(coursegrade)/\`):** \`layout.tsx\`, \`coursegrade/{page.tsx,CoursegradeApp.tsx,coursegrade.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`coursegrade/components/{ArchitecturalImage,CourseAndGradePage,EstimatorSection,FieldSurveysSection,FooterSection,Header,HeroSection,Logo,MasonryTourSection,RunoffLabSection,ScopesSection,SlideOverDrawers}.tsx\`, \`coursegrade/hooks/{use-magnetic,use-mobile}.ts\`, \`coursegrade/lib/{data,estimator,hydrology,engineering.test}.ts\`, and photos under \`public/templates/coursegrade/\` (\`hero-bluestone-terrace.jpg\`, \`macro-laser-grade.jpg\`, \`service-bluestone-patio.jpg\`, \`service-french-drain.jpg\`, \`service-retaining-wall.jpg\`, \`subgrade-stone-base.jpg\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`src/app/(coursegrade)/coursegrade/lib/engineering.test.ts\` tests \`calculateRunoffMetrics\`, \`getScrollTelemetryPhase\`, \`lookupWatershedZip\`, \`calculateBagSummary\`, \`calculateEstimateRange\`, \`validateBookingForm\`, and \`validateWashoutContact\`; \`tests/e2e/coursegrade.spec.ts\` checks \`/templates/coursegrade\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const SOLWAY_PROMPT = `# Prompt: rebuild "solway" (off-grid architectural sanctuaries & seasonal creative residencies showcase)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** North Atlantic architectural hospitality and residency showcase at \`/solway\` inside \`src/app/(solway)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(solway)/\` with photography and SVG emblem in \`public/templates/solway/\` and zero external form submissions.

**Central visual concept:** A dark pastoral editorial sanctuary showcase for **solway** (\`57°N — 62°N\` across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway) resting on deep obsidian (\`#0A0B0A\` / \`#070807\` / \`#0D0F0D\`), bone-ivory ink (\`#F4F2EC\`), lichen-stone neutrals (\`#A3A69E\` / \`#C6C9C1\` / \`#72766D\`), and Highland moss (\`#5C6350\` / \`#7D856E\`). Pairs live 2D HTML5 Canvas atmosphere (\`HeroMistCanvas\` drifting Highland sea-mist + \`FooterAtmosphereCanvas\` 4×4 ordered Bayer dither horizon), a smoked-glass Stay Availability Finder, a filterable 4-estate sanctuary archive with dossier modals, a 4-season daylight & provision switcher, a directional resident archive, a Private Stay vs. Keyholder Fellowship comparison, and a locally validated reservation dossier generator (\`SLW-2026-XXX\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"solway — Off-Grid Architectural Sanctuaries"\`, description \`"A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway."\`, viewport \`themeColor: "#0A0B0A"\`, \`<html lang="en" className="dark ... scroll-smooth">\`, \`body\` \`bg-[#0A0B0A] text-[#F4F2EC] font-sans antialiased selection:bg-[#5C6350]/45 selection:text-[#F4F2EC] overflow-x-hidden\`.
- **Palette (\`layout.tsx\`, \`solway.css\`, \`components/\`, \`lib/solway.ts\`):**
  - \`#0A0B0A\` (primary obsidian canvas), \`#070807\` (footer obsidian floor), \`#0D0F0D\` (Seasons & Membership dark stage), \`#111311\` / \`#141714\` / \`#101210\` (filter tracks, smoked-glass panels, dossier modal surface), \`#060706\` (modal backdrop)
  - \`#F4F2EC\` (primary bone-ivory editorial ink), \`#F2EFE9\` (pill CTA & active tab fill with \`#0D0E0D\` ink), \`#E6E3DC\` / \`#C6C9C1\` / \`#A3A69E\` / \`#72766D\` (secondary stone-gray hierarchy)
  - \`#5C6350\` (selection wash & moss atmospheric bloom), \`#7D856E\` (active Keyholder card border), plus seasonal gradient tints (\`#18201E\`, \`#222820\`, \`#26241B\`, \`#121618\`)
- **Typography (\`layout.tsx\` & \`solway.css\`):** Load \`Cormorant_Garamond\` (\`--font-cormorant-garamond\`), \`Manrope\` (\`--font-manrope\`), and \`IBM_Plex_Mono\` (\`weight: ["400", "500"]\`, \`--font-ibm-plex-mono\`) via \`next/font/google\`, mapped to \`--font-serif\`, \`--font-sans\`, and \`--font-mono\` (used with \`tabular-nums\` for coordinates, rates, daylight, and indices).

## Layout & Architecture

- **Root Shell (\`SolwayLanding.tsx\` via \`SolwayApp.tsx\` & \`page.tsx\`):** Wrapped in \`<MotionProvider>\` (\`MotionConfig reducedMotion="user"\` plus a spring-smoothed \`#141714/82\` fine-pointer \`cursor-lens\` pill triggered by \`enterLens\`/\`leaveLens\`). Manages \`heroRegion\`, \`heroSeason\`, \`heroStayType\`, \`activeLandscape\`, \`appliedRegion\`, \`dossierSanctuary\`, \`reservationOpen\`, \`reservationSession\`, and \`reservationPreset\` across \`<Navbar />\`, \`<main>\` (\`<HeroSection />\`, \`<EthosSection />\`, \`<SanctuaryCollection />\`, \`<SeasonsStage />\`, \`<ResidentVoices />\`, \`<MembershipSection />\`), \`<FooterSection />\`, \`<SanctuaryDossierModal />\`, and \`<ReservationModal />\`.

## Sections

1. **Fixed Obsidian Navbar & Mobile Drawer (\`Navbar.tsx\`)** — Fixed \`h-16 md:h-20\` bar transitioning past \`36px\` scroll (\`bg-[#0A0B0A]/80 backdrop-blur-md\`). Displays \`/templates/solway/solway-emblem.svg\` + \`"solway"\`, 5 anchor links (\`Sanctuaries\` -> \`#sanctuaries\`, \`Seasons\` -> \`#seasons\`, \`Residents\` -> \`#residents\`, \`Membership\` -> \`#membership\`, \`Almanac\` -> \`#almanac\`), \`"Inquire"\` (\`Creative Residency\`), magnetic \`"Reserve Stay"\` pill (\`Private Stay\`), and a mobile drawer button (\`Escape\` closes).
2. **Twilight Landscape Hero & Availability Finder (\`HeroSection.tsx\`, \`HeroMistCanvas.tsx\`)** — Section \`#top\` (\`min-h-[94vh]\`) parallax-scrolling \`/templates/solway/hero-highland-twilight.jpg\` behind 5 drifting \`MIST_BANKS\` rendered on \`<canvas>\`. Left 7 columns display \`"Off-Grid Architectural Sanctuaries · 57°N — 62°N"\` and word-revealed \`"Quiet architecture for / long northern light."\`; right 5 columns house a smoked-glass \`"Stay Availability Finder"\` selecting \`REGION_OPTIONS\` (\`All Regions\`, \`Scottish Highlands\`, \`Faroe Islands\`, \`Western Norway\`, \`Outer Hebrides\`), \`HERO_SEASON_OPTIONS\` (\`Winter Hearth\`, \`Vernal Light\`, \`Midnight Sun\`, \`Autumn Mist\`), and \`HERO_STAY_TYPES\` (\`Private Stay · 3–10 Nights\`, \`Residency · 14–60 Days\`) to filter \`#sanctuaries\` or open \`ReservationModal\`.
3. **Architectural Ethos Band (\`EthosSection.tsx\`)** — Hairline-framed 12-column band pairing a word-revealed vernacular restoration statement on the left (\`lg:col-span-7\`) with a 3-row \`<dl>\` (\`08 Sanctuaries\`, \`100% Off-Grid\`, \`Hardware Kill-Switch\`) on the right.
4. **Sanctuary Collection & Dossier Modal (\`SanctuaryCollection.tsx\`, \`SanctuaryDossierModal.tsx\`)** — Section \`#sanctuaries\` (\`The Collection\`) provides a \`layoutId="landscape-pill"\` tablist (\`All Landscapes\`, \`Highland Stone\`, \`Fjord Timber\`, \`Coastal Cliff\`), region-filter notice banner, and 2-column \`ScrubbedCurtain\` grid of \`SANCTUARIES\` (\`SLW · 01 Torridon Bothy\` \`£680/night\`, \`SLW · 02 Kalsoy Cliff House\` \`£740/night\`, \`SLW · 03 Aurland Ridge Cabin\` \`£890/night\`, \`SLW · 04 Harris Machair Pavilion\` \`£620/night\`). Clicking a card opens \`SanctuaryDossierModal\` (\`role="dialog"\`) with architectural notes, 5-row specs, seasonal rate schedule, and \`"Request Dates"\` trigger.
5. **Four-Season Provisions Stage (\`SeasonsStage.tsx\`)** — Section \`#seasons\` (\`"Every season reshapes the house."\`) presents a centered 4-tab \`layoutId="season-tab"\` switcher (\`Vernal · Spring\`, \`Solstice · Summer\`, \`Moorland · Autumn\`, \`Polar · Winter\`) syncing a \`ScrubbedCurtain\` photograph, smoked-glass telemetry card (\`daylight\`, \`meanTemp\`, \`tideWind\`, \`hearthReady\`), and 3 seasonal provisions (\`Larder Box\`, \`Field Craft\`, \`Studio Kit\`).
6. **Resident Archive Voices (\`ResidentVoices.tsx\`)** — Section \`#residents\` (\`Resident Archive\`) renders a cyclic pull-quote stage (\`RESIDENT_VOICES\`: Elena Vance, Henrik Lind, Maren Solberg) with \`01 / 03\` counter (\`formatIndexNumber\`) and directional \`AnimatePresence\` transitions (\`getNextResidentIndex\`).
7. **Access & Keyholder Fellowship (\`MembershipSection.tsx\`)** — Section \`#membership\` (\`"Two ways to inhabit Solway."\`) toggles focus between \`Private Stay\` (\`STAY_FEATURES\`) and \`Keyholder Fellowship\` (\`KEYHOLDER_FEATURES\`, \`60 annual fellows · Equivalent to £300/night across 14 annual nights\`) across two ledger cards wired to \`ReservationModal\`.
8. **Horizon Banner, Bayer-Dithered Footer & Reservation Modal (\`FooterSection.tsx\`, \`FooterAtmosphereCanvas.tsx\`, \`ReservationModal.tsx\`)** — Pre-footer \`"Step outside the signal."\` banner (\`/templates/solway/horizon-prefooter-dusk.jpg\`) above \`#almanac\` (\`bg-[#070807]\`) backed by \`FooterAtmosphereCanvas\` (\`7px\` cell grid, ~\`24fps\` ordered 4×4 Bayer dithering with \`SOLWAY_DITHER_PALETTE\` and pointer mist bloom). Includes \`concierge@solway.stays\` and a locally validated Seasonal Almanac email form (\`validateAlmanacEmail\`). \`ReservationModal\` validates stay format, sanctuary, season, guest count (\`1–6\`), full name, and email (\`validateReservationInquiry\`), returning a deterministic receipt code (\`SLW-2026-XXX\` via \`generateInquiryReference\`).

## Interactive Mechanics & Logic

- **Pure Sanctuary & Validation Module (\`lib/solway.ts\`):** Implements \`filterSanctuaries\`, \`getNextResidentIndex\`, \`formatIndexNumber\`, \`validateAlmanacEmail\`, \`validateReservationInquiry\`, \`generateInquiryReference\`, and \`mapHeroStayTypeToFormat\`.
- **Dither Engine (\`lib/footerDither.ts\`):** Implements \`BAYER_4X4\`, \`SOLWAY_DITHER_PALETTE\`, \`getBayerThreshold\`, \`sampleAtmosphereField\` (two sinusoidal ridges, horizon glow, drifting coastal mist waves, tide ripples, pointer bloom, and smooth top fade), and \`quantizeDitherLevel\`.
- **Motion Math (\`lib/motionMath.ts\`):** Implements \`tokenizeEditorialSegments\`, \`computeWordDelay\`, \`computeMagneticOffset\`, \`mapScrollToCurtainInset\`, and \`mapScrollToParallax\`.

## Motion & Fallbacks

- **Editorial Primitives (\`EditorialPrimitives.tsx\`):** Provides \`EDITORIAL_EASE = [0.22, 1, 0.36, 1]\`, \`MaskedLine\`, \`WordReveal\`, \`ScrubbedCurtain\`, \`EditorialPhoto\` (with graceful typographic fallback), \`MagneticButton\`, and \`HairlineRule\`.
- **Reduced Motion:** \`MotionConfig reducedMotion="user"\` disables pointer lens overlay (\`MotionProvider\`), hero parallax/zoom (\`HeroSection\`, \`FooterSection\`), word-reveal staggers (\`WordReveal\`), and canvas animation loops (\`HeroMistCanvas\` & \`FooterAtmosphereCanvas\` draw one static frame and pause off-screen via \`IntersectionObserver\`).

## Assets, Structure & Verification

- **Files (\`src/app/(solway)/\`):** \`layout.tsx\`, \`solway/{page.tsx,SolwayApp.tsx,solway.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`solway/components/{EditorialPrimitives,EthosSection,FooterAtmosphereCanvas,FooterSection,HeroMistCanvas,HeroSection,MembershipSection,MotionProvider,Navbar,ReservationModal,ResidentVoices,SanctuaryCollection,SanctuaryDossierModal,SeasonsStage,SolwayLanding}.tsx\`, \`solway/hooks/use-mobile.ts\`, \`solway/lib/{footerDither,footerDither.test,motionMath,motionMath.test,solway,solway.test}.ts\`, and media under \`public/templates/solway/\` (\`hero-highland-twilight.jpg\`, \`horizon-prefooter-dusk.jpg\`, \`sanctuary-torridon-bothy.jpg\`, \`sanctuary-kalsoy-cliff.jpg\`, \`sanctuary-aurland-ridge.jpg\`, \`sanctuary-harris-machair.jpg\`, \`solway-emblem.svg\`, \`preview-1600.webp\`).
- **Unit & E2E Tests:** \`solway.test.ts\`, \`footerDither.test.ts\`, and \`motionMath.test.ts\` verify sanctuary filtering, cyclic resident indexing, email/reservation validation, Bayer dithering/atmosphere math, word tokenization, magnetic clamping, and scroll curtain/parallax mapping; \`tests/e2e/solway.spec.ts\` checks \`/templates/solway\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const WEFT_PROMPT = `# Prompt: rebuild "weft" (a deterministic AI workflow agent platform with interactive control plane & approval gates)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** AI workflow agent platform showcase at \`/weft\` inside \`src/app/(weft)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep all files, state, and tests self-contained inside \`src/app/(weft)/\` with zero external API dependencies.

**Central visual concept:** A crisp daylight engineering aesthetic for **weft** (\`"Deterministic AI Workflow Agents for Production Work"\`) pairing pure white \`#FFFFFF\` and pale ice-blue \`#F9FAFD\` / \`#F4F6FB\` surfaces with crisp \`#E6E9F2\` hairlines, deep slate \`#11131A\` / \`#606575\` inks, ambient iris \`#E0E7FF\` and pearl-apricot \`#FFF7F2\` / \`#F6D6C2\` blurs, and beveled indigo CTAs (\`#6B6FF6\` → \`#4B43E2\` / \`#4F46E5\`). Features a sticky backdrop-blurred \`Navbar\`, an interactive 3-preset live workflow pipeline canvas (\`HeroCanvas\`) with human-in-the-loop approval gates, an 8-connector \`StackStrip\`, a 3-tab \`ControlPlaneSection\` (\`Model Routing\`, \`Guardrails\`, \`Human Approvals\`), a runtime \`ComparisonSection\`, a filterable 6-card \`PlaybooksSection\` with detail/clone drawers, a scroll-driven \`ReliabilitySection\` governance timeline, an annual/monthly \`PricingSection\`, \`WorkspaceModal\` + \`WalkthroughModal\`, and a parallax wordmark \`FooterSection\`.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"weft — Deterministic AI Workflow Agents for Production Work"\`, description \`"AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates."\`, viewport \`themeColor: "#FFFFFF"\`, \`body\` \`font-sans bg-white text-[#11131A] antialiased selection:bg-[#E0E7FF] selection:text-[#11131A]\`.
- **Palette (\`weft.css\` & components):**
  - Surfaces & borders: \`#FFFFFF\` base, \`#F9FAFD\` / \`#FAFBFD\` / \`#F4F6FB\` / \`#F8FAFF\` tinted bands, \`#E6E9F2\` / \`#E5E8F2\` / \`#EAEDF6\` / \`#CBD5E1\` hairlines
  - Indigo / iris brand ramp: \`#4F46E5\` primary focus/brand indigo, \`#6B6FF6\` / \`#4B43E2\` / \`#6C70F8\` / \`#5B58F0\` / \`#4840E0\` / \`#6366F1\` / \`#818CF8\` button & badge gradients, \`#A5B4FC\` / \`#C7D2FE\` / \`#E0E7FF\` / \`#F5F7FF\` active tints, \`#3730A3\` deep accent
  - Ink & warm callout tones: \`#11131A\` primary ink, \`#3C4152\` / \`#4C5266\` / \`#606575\` / \`#666D80\` / \`#9AA0B4\` slate ramp, \`#FFF7F2\` / \`#F6D6C2\` variance/apricot pills
- **Typography (\`layout.tsx\` & \`weft.css\`):** Load \`Manrope\` (\`--font-manrope\`, \`--font-sans\`) and \`IBM_Plex_Mono\` (\`400\`, \`500\`, \`--font-ibm-plex-mono\`, \`--font-mono\`) via \`next/font/google\` and map via \`@theme inline\`. Enforce \`focus-visible\` \`2px solid #4F46E5\`.

## Layout & Architecture

- **Root Shell (\`WeftLandingPage.tsx\` inside \`WeftApp.tsx\`):** Wrapped in \`MotionProvider\`, manages \`modalIntent\` (\`mode: 'start' | 'demo' | 'signin'\`, optional \`planName\` and \`clonedPlaybook\`) for \`WorkspaceModal\` and \`walkthroughOpen\` for \`WalkthroughModal\`. Cloning any playbook in \`PlaybooksSection\` opens \`WorkspaceModal\` pre-mapped to its operational category (\`Finance Ops\`, \`Engineering Automation\`, \`Customer Operations\`).

## Sections

1. **Sticky Backdrop Navbar & Mobile Drawer (\`Navbar.tsx\`, \`WeftLogo.tsx\`)** — \`sticky top-0 z-40\` \`64px\` bar over \`bg-white/85 backdrop-blur-md\` with \`WeftLogo\`, 4 animated-underline links (\`Control Plane\`, \`Playbooks\`, \`Reliability\`, \`Pricing\`), \`"Sign in"\` button, beveled \`MagneticButton\` \`"Start Building"\` CTA, and \`Escape\`-dismissible mobile menu.
2. **Hero & Live Multi-Step Agent Canvas (\`HeroCanvas.tsx\`)** — Ambient drifting iris/apricot glow backdrop framing \`BlurRevealWords\` H1 (\`"AI Agents Built for / Production [GitBranch badge] Work."\`), \`"Typed tool calls, deterministic retries, and human sign-off before every write."\`, \`"Start Building"\` + \`"90s Walkthrough"\` buttons, and a live 3-stage pipeline simulator cycling or manually switching 3 \`WORKFLOW_PRESETS\` (\`Invoices\` \`stripe.invoice.overdue\` \`tr_94a8c1\`, \`PR Security\` \`github.pr.opened\` \`tr_71d3e9\`, \`Support\` \`zendesk.ticket.p1\` \`tr_52f0b4\`) with \`Run\`/\`Auto-Play\` controls, animated \`liveMs\` counter, and \`"Approve & Dispatch"\` gate transitioning from \`awaiting_approval\` to \`completed\` (\`#WF-8841\`–\`#WF-8843\`).
3. **Native Stack Connectors (\`StackStrip.tsx\`)** — 8-cell hairline grid (\`PostgreSQL\`, \`Stripe\`, \`Linear\`, \`GitHub\`, \`Slack\`, \`Supabase\`, \`Notion\`, \`Webhook\`) on \`#F9FAFD\`.
4. **Typed Control Plane Workbench (\`ControlPlaneSection.tsx\`)** — Section \`#control-plane\` (\`"Every step typed, gated, and observable."\`) with \`layoutId="control-tab"\` segmented control switching \`Model Routing\` (\`standard\` vs \`ambiguous\` confidence paths), \`Guardrails\` (\`strictSchema\` toggle), and \`Human Approvals\` (\`pending\` / \`approved\` / \`revision\` interactive sign-off states).
5. **Prompt Chains vs Weft Runtime Matrix (\`ComparisonSection.tsx\`)** — 4-row table (\`Retries\`, \`Tool calls\`, \`Debugging\`, \`Permissions\`) contrasting ad-hoc prompt chains against Weft Runtime (\`#F5F7FF\` / \`#F8F9FF\` highlighted column).
6. **Production Playbooks Library (\`PlaybooksSection.tsx\`)** — Section \`#playbooks\` filtering 6 \`PLAYBOOKS\` across \`All\`, \`Engineering\`, \`Finance\`, and \`Operations\` (\`AR Split-Term Collector\`, \`Vendor Invoice Matching\`, \`PR Security Auditor\`, \`Incident Rollback\`, \`VIP Ticket Escalation\`, \`CRM Account Dedup\`) with bespoke mini-UI stage headers, guardrails, SLA targets, detail inspection, and \`"Clone"\` handoff to \`WorkspaceModal\`.
7. **Reliability Metrics & Governance Spine (\`ReliabilitySection.tsx\`)** — Section \`#reliability\` (\`"Engineered like backend infrastructure."\`) pairing a sticky left column with a \`2x2\` \`AnimatedNumber\` KPI block (\`99.95%\` Workflow SLA, \`100%\` Typed Tool Calls, \`< 120ms\` Routing Overhead, \`SOC2\` Audit Ready) against a scroll-driven \`useSpring(scrollYProgress)\` vertical spine linking \`01 Idempotent Keys\`, \`02 Time-Travel Replay\`, \`03 Ephemeral Credentials\`, and \`04 Append-Only Ledger\`.
8. **Pricing, Action Modals & Parallax Footer (\`PricingSection.tsx\`, \`ActionModals.tsx\`, \`FooterSection.tsx\`)** — Section \`#pricing\` (\`"Predictable pricing at any scale."\`) toggling \`Monthly\` vs \`Annual (-20%)\` via \`layoutId="pricing-billing-thumb"\` across \`Builder\` (\`$0\`), \`Team\` (\`$149/mo\` or \`$119/mo\` \`"Save $360/yr"\`), and \`Enterprise\` (\`Custom\`), followed by \`"Ship agents your ops team can trust."\` CTA band, locally validated footer email subscription, and scroll-parallax oversized \`"weft"\` wordmark (\`useTransform\` \`'30%'\` → \`'16%'\`).

## Interactive Mechanics & Logic

- **Workflow & Pricing State Engine (\`lib/workflow-engine.ts\`):**
  - \`createInitialRunState\`, \`startWorkflowRun\`, \`advanceRunPhase\`, \`approveWorkflowGate\`, \`switchWorkflowPreset\`, \`getNextPresetId\`, and \`getStepStatus\` implement a deterministic 3-step execution state machine (\`idle\` → \`step1\` → \`step2\` → \`awaiting_approval\` → \`completed\`), locking step 3 in \`paused\` until explicit \`approveWorkflowGate\` adds \`approval.latencyMs\`.
  - \`filterPlaybooks\` filters by \`'All' | 'Engineering' | 'Finance' | 'Operations'\`; \`formatTierPrice\` computes monthly, \`-20%\` annual savings, \`$0\`, and \`Custom\` tiers; \`validateEmail\` and \`validateWorkspaceSubmission\` validate work email and \`USE_CASE_OPTIONS\` (\`Finance Ops\`, \`Engineering Automation\`, \`Customer Operations\`, \`Custom Stack\`).

## Motion & Fallbacks

- **Motion Primitives (\`MotionPrimitives.tsx\`):** Defines \`EASE_PRECISION = [0.22, 1, 0.36, 1]\` and \`SPRING_TACTILE = { type: 'spring', stiffness: 420, damping: 30, mass: 0.6 }\` powering \`MagneticButton\` (capped \`±4px\` fine-pointer spring pull + diagonal sheen), \`BlurRevealWords\`, and \`ScrollProgressBar\`.
- **Reduced Motion & Pointer Guards:** \`useReducedMotion()\` disables ambient orbital drift, auto-play loop cycling in \`HeroCanvas\`, \`MagneticButton\` pointer offsets and sheen, \`AnimatedNumber\` count-up interpolation, and \`ScrollProgressBar\` / footer parallax transforms; \`weft.css\` sets \`scroll-behavior: auto\` under \`@media (prefers-reduced-motion: reduce)\`.

## Assets, Structure & Verification

- **Files (\`src/app/(weft)/\`):** \`layout.tsx\`, \`weft/{page.tsx,WeftApp.tsx,weft.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}\`, \`weft/components/{ActionModals,ComparisonSection,ControlPlaneSection,FooterSection,HeroCanvas,MotionPrimitives,MotionProvider,Navbar,PlaybooksSection,PricingSection,ReliabilitySection,StackStrip,WeftLandingPage,WeftLogo}.tsx\`, \`weft/lib/{workflow-engine,workflow-engine.test}.ts\`.
- **Unit & E2E Tests:** \`src/app/(weft)/weft/lib/workflow-engine.test.ts\` tests \`createInitialRunState\`, \`startWorkflowRun\`, \`advanceRunPhase\`, \`approveWorkflowGate\`, \`switchWorkflowPreset\`, \`getNextPresetId\`, \`getStepStatus\`, \`filterPlaybooks\`, \`formatTierPrice\`, \`validateEmail\`, and \`validateWorkspaceSubmission\`; \`tests/e2e/weft.spec.ts\` verifies \`/templates/weft\` rendering, \`390x844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const TIDEWELL_PROMPT = `# Prompt: rebuild "Tidewell" (risograph-inspired CRM operations landing page with spatial Chaos-to-Clarity board, ROI calculator & 2.5D studio windowsill)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** CRM operations landing page for **Tidewell** (\`"Tidewell — Your CRM, finally handled."\`) at \`/tidewell\` inside \`src/app/(tidewell)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(tidewell)/\` with risograph illustrations and animated GIFs in \`public/templates/tidewell/\` and zero external API submissions.

**Central visual concept:** A warm risograph-printed pastoral stationery aesthetic for **Tidewell** — a small crew of human strategists and quiet AI agents who clean, wire, and run your HubSpot, Salesforce, or Pipedrive CRM every week. Pairs a cream rag-paper canvas (\`#F3EBDD\` / \`#F6EEDB\`) and forest-green ink (\`#1F3D2B\`) with warm peach-gold highlights (\`#E8B27A\` / \`#F0C287\`), halftone dot fields, a misty valley hero with an interactive HTML5 \`<canvas>\` halftone fog layer and animated winding river deal dots, a scroll-driven Chaos-to-Clarity CRM cleanup board, a 3×2 animated risograph services gallery, a 4-stage watershed cadence timeline, a Humans + AI handoff loop with 90-day field notes, monthly/quarterly retainers + a live CRM Leak & ROI Calculator, an inline 20-minute audit booking card, a 2.5D multi-plane SVG studio windowsill footer with an interactive brass desk lamp, and a sticky live operations bar.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Tidewell — Your CRM, finally handled."\`, description \`"A small crew of human strategists and AI agents who clean, wire, and run your HubSpot, Salesforce, or Pipedrive CRM every week."\`, OpenGraph website metadata + Twitter \`summary_large_image\`, viewport \`width: "device-width"\`, \`initialScale: 1\`, \`themeColor: "#F3EBDD"\`, \`<html lang="en" className="scroll-smooth">\`, \`body\` \`bg-[var(--paper)] text-[var(--ink)] antialiased selection:bg-[var(--accent)] selection:text-[var(--ink)]\`.
- **Palette (\`tidewell.css\` \`:root\`):**
  - Surfaces & borders: \`--paper: #F3EBDD\` (page ground), \`--paper-hero: #F6EEDB\` (hero frame, plates, inputs, inverted foreground ink), \`--surface: #EAE0CE\` (bento cards, process plates, pricing & booking surfaces), \`--surface-tint: #DDE4D8\` (eyebrow pills & CRM badges), \`--line: rgba(31, 61, 43, 0.16)\`, \`--line-strong: rgba(31, 61, 43, 0.42)\`, \`--glass-bg: rgba(246, 238, 219, 0.74)\`, \`--glass-dark: rgba(31, 61, 43, 0.86)\`.
  - Forest inks & peach-gold accents: \`--ink: #1F3D2B\` (primary ink, focus outline, dark cards & sticky bar), \`--ink-deep: #152B1E\` (hover dark ink & SVG linework), \`--ink-mid: #34563D\`, \`--ink-soft: #546A5B\`, \`--accent: #E8B27A\` (peach-gold river glow, scroll hairline, accents), \`--accent-bright: #F0C287\`, plus \`#F7E8D2\` (duplicate card tint on the Clarity board) and \`#7C2D12\` (inline booking validation error ink).
- **Typography (\`layout.tsx\` & \`tidewell.css\`):** Load \`Fraunces\` (\`--font-fraunces\`, mapped to \`--font-serif\` / \`.font-editorial\`), \`Plus_Jakarta_Sans\` (\`--font-plus-jakarta-sans\`, mapped to \`--font-sans\` / \`.font-body\`), and \`JetBrains_Mono\` (\`--font-jetbrains-mono\`, mapped to \`--font-mono\` / \`.font-data\` with \`font-variant-numeric: tabular-nums\`) via \`next/font/google\`. \`.hero-display\` (\`clamp(2.75rem, 5vw, 4rem)\`) and \`.section-heading\` (\`clamp(2rem, 3.6vw, 2.75rem)\`) add a subtle peach-gold offset text shadow (\`2px 2px 0 rgba(232, 178, 122, 0.55)\` / \`1.5px 1.5px 0 rgba(232, 178, 122, 0.5)\`).
- **Textures & Tokens (\`tidewell.css\`):** \`.halftone-dots\` (\`10px\`), \`.halftone-dots-fine\` (\`8px\`), \`.halftone-dots-wide\` (\`14px\`), \`.halftone-divider\` (\`22px\` masked horizontal band), \`.bento-halftone-corner\`, \`--radius-sm: 6px\`, \`--radius-control: 10px\`, \`--radius-row: 14px\`, \`--radius-card: 20px\`, \`--radius-pill: 999px\`, \`--ease: cubic-bezier(0.2, 0.8, 0.2, 1)\`, \`--container: 1440px\`.

## Layout & Architecture

- **Root Shell (\`TidewellApp.tsx\` & \`page.tsx\`):** Wrapped in \`<TidewellMotionShell>\` (\`MotionConfig reducedMotion="user"\` plus a fixed top \`2.5px\` peach-gold \`scaleX\` scroll progress hairline \`[data-testid="scroll-progress-bar"]\`). Renders a keyboard \`"Skip to content"\` link (\`#main-content\`), full-page \`<PaperGrainOverlay />\` (\`feTurbulence\` SVG grain at \`0.045\` opacity), \`<HeroSection />\`, \`<main id="main-content">\` (\`<TrustAndClaritySection />\`, \`<ServicesAndProcessSection />\`, \`<HumansAiAndCasesSection />\`, \`<PricingAndBookingSection />\`), and \`<FooterAndStatusBar />\`.
- **Shared Visual & Motion Primitives (\`TidewellVisuals.tsx\`, \`MotionPrimitives.tsx\`):** Provides \`TidewellMark\` (dual wave emblem), \`EyebrowPill\`, \`PrimaryPillAction\` (dark forest or inverted cream pill with circular arrow disc), \`CheckBoxMark\`, \`HalftoneDivider\` (\`AnimatedHalftoneDivider\`), \`PrintImage\` (\`<img>\` for \`.gif\` and \`next/image\` for \`.jpg\` over a cream-to-forest CSS halftone fallback), \`MaskedWordHeading\`, \`KineticText\`, \`StaggerGroup\`/\`StaggerItem\`, \`KineticCard\`, \`ParallaxPrintPlate\`, \`ParallaxBackdrop\`, \`SlidingPillGroup\` (\`segmented\`, \`grid3\`, \`chips\` variants with \`layoutId\`), and \`AnimatedNavLink\`.

## Sections

1. **Pastoral Valley Hero & Frosted Navbar (\`HeroSection.tsx\`)** — Framed \`min-h-[calc(100svh-56px)]\` (\`md:min-h-[calc(100svh-68px)]\`) stage over \`ParallaxBackdrop\` (\`/templates/tidewell/hero_c2c418bc.jpg\`), interactive pointer-reactive \`<canvas data-testid="hero-fog-canvas">\` halftone mist grid, and an SVG winding river (\`RIVER_PATH_D\` stroke reveal + 5 traveling gold deal dots via \`getPointAtLength()\`). Houses the frosted-paper navbar (\`Tidewell.\`, 5 links \`#clarity\` \`Clarity\`, \`#services\` \`Services\`, \`#process\` \`Process\`, \`#work\` \`Work\`, \`#pricing\` \`Pricing\`, \`"Book a call"\` pill, and mobile drawer), centered cream-sky copy (\`"HUBSPOT · SALESFORCE · PIPEDRIVE"\`, \`MaskedWordHeading\` \`"Your CRM, finally handled."\`, \`"Book a call"\` + \`"See how it works"\`), and flanked hillside telemetry cards (\`Clean Records\` \`98.4%\` with 8 monthly \`Jan\`–\`Aug\` bars on left; dark-forest \`Pipeline Synced\` \`$4.2M\` sparkline + \`"412 dupes merged"\` / \`"Lead routed → Maya"\` rows on right).
2. **Trust Strip & Chaos-to-Clarity Spatial Board (\`TrustAndClaritySection.tsx\`)** — Monochrome SVG emblem trust strip (\`NORTHWOOD LABS\`, \`KESTREL FREIGHT\`, \`BRAMBLE HEALTH\`, \`LINDEN PAY\`, \`ALDER & CO.\`) leading into \`#clarity\` (\`"CHAOS TO CLARITY"\` / \`"Watch three years of CRM residue straighten out."\`). Pairs a \`SlidingPillGroup\` (\`Messy\` vs \`Clean\`) and \`[data-testid="duplicates-merged-counter"]\` (\`0\` to \`1,204 duplicates merged\`) with \`[data-testid="clarity-board"]\`: 12 \`CLARITY_CARDS\` (\`c1\`–\`c12\`) gliding from tilted messy states into 3 clean pipeline columns (\`Qualified\`, \`Proposal\`, \`Closing\`) as scroll progress advances, while 3 duplicate cards (\`c2\`, \`c5\`, \`c8\`) dissolve and trigger \`.merge-pulse-ring\` halos on recipient records (with a stacked mobile board below \`md\`).
3. **Services Gallery & Watershed Process (\`ServicesAndProcessSection.tsx\`)** — Section \`#services\` (\`"WHAT WE ACTUALLY DO"\` / \`"Six jobs your reps shouldn't do on Friday."\`) renders a 3×2 \`.bento-card\` gallery (\`Setup\`, \`Migration\`, \`Automation\`, \`Reporting\`, \`Training\` with 5 animated risograph GIFs plus \`Data hygiene\` static print, \`FIG 01\`–\`FIG 06\`). Section \`#process\` (\`"THE CADENCE"\` / \`"Audit, rebuild, run, optimize."\`) pairs a 12-column watershed split (\`/templates/tidewell/pipeline-map_763d8f8e.jpg\`) with a scroll-illuminated 4-column horizontal river SVG and 4 stage cards (\`01 Audit\` \`Days 1–4\`, \`02 Rebuild\` \`Weeks 2–3\`, \`03 Run\` \`Every week\`, \`04 Optimize\` \`Quarterly\`).
4. **Humans + AI Handoff Loop & Field Notes (\`HumansAiAndCasesSection.tsx\`)** — Section \`#how-it-works\` (\`"HUMANS + AI AGENTS"\` / \`"Software does the grunt work. A strategist signs off."\`) contrasts \`Your Strategist\` vs \`Quiet Background Crew\` alongside \`/templates/tidewell/studio-strategist_097fbf97.jpg\` (\`1:1\`), plus the \`"LIVE HANDOFF LOOP"\` panel pairing \`/templates/tidewell/handoff-loop_8de8cc13.jpg\` (\`16:9\`) with a 3-stage key (\`01 Enrich / Dedupe / Route / Draft\`, \`02 Human Strategist Sign-Off\`, \`03 HubSpot / Salesforce / Pipedrive\`). Section \`#work\` (\`"FIELD NOTES"\` / \`"Quiet results from teams who stopped babysitting their CRM."\`) presents 3 \`CASE_STUDIES\` (\`Kestrel Freight\` \`14 hrs/wk\`, \`Bramble Health\` \`99.1%\`, \`Alder & Co.\` \`+$380k\`) with \`IntersectionObserver\`-triggered \`CountUpStat\` animations.
5. **Retainer Tiers & CRM Leak ROI Calculator (\`PricingAndBookingSection.tsx\`)** — Section \`#pricing\` (\`"RETAINERS"\` / \`"Clear retainers. Less than one ops hire."\`) toggles \`Monthly\` vs \`Quarterly\` (\`Save ~12%\`) across \`PRICING_TIERS\`: \`Tidy\` (\`$2,800\` / \`$2,450\`), featured dark-forest \`Handled\` (\`MOST POPULAR\`, \`$4,900\` / \`$4,300\`, saves \`$7,200/yr\`), and \`Embedded\` (\`$8,200\` / \`$7,300\`). Below, \`[data-testid="roi-calculator"]\` pairs 3 range sliders (\`Leads / month\` \`60–1500\`, \`Current close rate\` \`5%–38%\`, \`Average deal size\` \`$2,000–$60,000\`) with a dark-forest output panel displaying tweened \`Estimated Monthly Pipeline Recovered\`, \`Rep Hours Returned / Month\`, \`Projected Annual ROI\`, and a 5-month (\`M1\`–\`M5\`) solid + mist-fade stacked trajectory chart.
6. **20-Minute Audit Booking Card (\`PricingAndBookingSection.tsx\`)** — Section \`#book\` centers a cream booking card over \`ParallaxBackdrop\` (\`/templates/tidewell/footer-bg_1b49b61c.jpg\`). Left column pairs \`"20-MINUTE CRM AUDIT"\` / \`"Ready to like your CRM again?"\` with a one-click \`hello@tidewell.co\` copy button (\`aria-live="polite"\`); right column hosts a 4-step form (\`1. Pick a day\` \`Tue 10 | Wed 11 | Thu 12\`, \`2. Pick a time (ET)\` \`10:00 AM | 1:30 PM | 4:00 PM\`, \`3. Which CRM are we rescuing?\` \`HubSpot | Salesforce | Pipedrive\`, \`4. Work email\`) validating locally and swapping to \`[data-testid="booking-confirmation"]\` (\`"SLOT HELD"\`).
7. **2.5D Studio Windowsill Footer & Sticky Live Status Bar (\`FooterAndStatusBar.tsx\`, \`StudioWindowsillScene.tsx\`)** — Editorial footer (\`Services\`, \`Company\`, \`Resources\`, colophon) set above \`[data-testid="studio-windowsill-scene"]\`: a 5-plane pure-SVG/CSS diorama (\`0.0x\` speckled cream wall, \`0.35x\` halftone window strip & swaying fern shadows, \`0.5x\` woodgrain forest sill, \`0.85x\` potted Boston fern + stacked linen notebooks + steaming ceramic mug + turned-brass desk lamp, \`1.0x\` stippled halftone light cone) with pointer-driven 2.5D parallax and an accessible button toggling \`data-lamp-state="on|off"\`. Anchored by a sticky \`44px\` dark-forest \`<aside>\` showing live \`Team online\` clock (\`[data-testid="live-clock"]\`), hover/focus-pausing \`.ticker-track\` marquee, and incrementing \`[data-testid="live-pipeline-counter"]\` (\`$4,821,400\`+).

## Interactive Mechanics & Logic

- **Pure Domain & Motion Helpers (\`lib/tidewell.ts\`):**
  - \`interpolateClarityCard(card, progress)\` and \`computeMergedDuplicatesCount(progress)\`: uses \`easeOutCubic\` across \`0..1\` to interpolate \`CLARITY_CARDS\` into 3 columns × 3 rows (\`colTargets = [2.4, 35.8, 69.2]\`, \`rowTargets = [22, 52, 82]\`), flips \`showCleanContent\` at \`0.52\`, fades duplicate cards between \`0.58\` and \`0.86\`, and climbs \`0\` to \`MAX_DUPLICATES_MERGED\` (\`1204\`) after \`0.15\`.
  - \`getTierDisplayPrice\` / \`getAnnualSavingsForTier\` return monthly/quarterly pricing and 12-month savings.
  - \`calculateRoiMetrics(inputs)\` clamps \`leadsPerMonth\` (\`40..2000\`), \`closeRatePct\` (\`4..45\`), \`avgDealSize\` (\`1000..120000\`), models 12% recovered leads + 1.8% close-rate lift (\`0.65\` conservatism factor), calculates \`repHoursReturnedPerMonth\` (\`18 + leads * 0.08\`, clamped \`20..140\`), computes \`projectedAnnualRoiPct\` against \`$58,800/yr\` (floor \`110%\`), and generates 5 normalized \`comparisonBars\` (\`M1\`–\`M5\`).
  - \`validateBookingForm(input)\` enforces trimmed non-empty email, \`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/\` format, and selected \`day\`/\`time\` with clear inline error strings (no network request).
  - \`normalizePointerPosition\`, \`computeParallaxLayerOffset\` (clamped depth \`0..1.25\`), \`TIDEWELL_SPRINGS\` (\`expressive\`, \`snappy\`, \`gentle\`), \`computeStaggerDelay\`, and \`computeBoundedParallaxRange\` bound all pointer parallax and scroll overscan (\`safeScale\`).

## Motion & Fallbacks

- **Springs, Canvas & CSS Choreography:** \`TIDEWELL_SPRINGS\` (\`expressive\`: \`320/24/0.85\`, \`snappy\`: \`460/28/0.7\`, \`gentle\`: \`180/26/1\`) power \`MotionPrimitives.tsx\`. \`HeroSection\` drives the \`<canvas>\` fog grid and SVG \`getPointAtLength\` deal dots via \`requestAnimationFrame\`; \`StudioWindowsillScene\` layers CSS keyframes (\`fernSwaySlow\`, \`fernSwayCounter\`, \`fernShadowDrift\`, \`mugSteamRise\`, \`lampConeBreathe\`) with pointer parallax.
- **Reduced Motion & Media Fallbacks:** \`<MotionConfig reducedMotion="user">\` disables Motion transforms; \`tidewell.css\` \`@media (prefers-reduced-motion: reduce)\` freezes \`.word-reveal\`, \`.river-stroke-animate\`, keyframe loops, \`.ticker-track\`, and \`.reveal-block\` in settled states; JS listeners freeze hero fog/dots after 1 frame, lock the Clarity board to \`'clean'\`, light the full Process river (\`1\`), show final \`CountUpStat\` values immediately, skip \`useTweenNumber\` interpolation, pause \`FooterAndStatusBar\` pipeline increments, and zero out 2.5D windowsill pointer parallax. \`PrintImage\` shows a cream-to-forest halftone fallback if an asset fails to load.

## Assets, Structure & Verification

- **Files (\`src/app/(tidewell)/\`):** \`layout.tsx\`, \`tidewell/{page.tsx,TidewellApp.tsx,tidewell.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx,DESIGN.md,PROMPT.md}\`, \`tidewell/hooks/use-mobile.ts\`, \`tidewell/lib/{tidewell,tidewell.test}.ts\`, and \`tidewell/components/tidewell/{HeroSection,TrustAndClaritySection,ServicesAndProcessSection,HumansAiAndCasesSection,PricingAndBookingSection,FooterAndStatusBar,StudioWindowsillScene,TidewellVisuals,MotionPrimitives}.tsx\`.
- **Media (\`public/templates/tidewell/\`):** \`preview-1600.webp\`, \`hero_c2c418bc.jpg\`, \`archive-hygiene_ce63dd18.jpg\`, \`pipeline-map_763d8f8e.jpg\`, \`process-audit_43605562.jpg\`, \`process-rebuild_f3104afb.jpg\`, \`process-run_2f387736.jpg\`, \`process-optimize_fd78cae7.jpg\`, \`studio-strategist_097fbf97.jpg\`, \`handoff-loop_8de8cc13.jpg\`, \`case-kestrel_e1367c24.jpg\`, \`case-bramble_1b624c67.jpg\`, \`case-alder_3d7462c8.jpg\`, \`footer-bg_1b49b61c.jpg\`, plus 5 animated GIFs (\`service-setup_b20f6604.gif\`, \`service-migration_e3cdfbc9.gif\`, \`service-automation_2aa7e587.gif\`, \`service-reporting_a246c273.gif\`, \`service-training_1fbc8f46.gif\`).
- **Unit & E2E Tests:** \`src/app/(tidewell)/tidewell/lib/tidewell.test.ts\` tests Chaos-to-Clarity interpolation, \`0\`–\`1204\` merged duplicate counter, monthly/quarterly pricing, ROI scaling, booking validation, 2.5D pointer normalization/layer offsets, and stagger/overscan helpers; \`tests/e2e/tidewell.spec.ts\` verifies \`/templates/tidewell\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const LAALAMOSA_PROMPT = `# Prompt: rebuild "La Alamosa" (historic adobe hacienda, organic lavender farm, Campo dining & Dairy Barn shop)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** hospitality, culinary, spa, and farm-shop landing page for **La Alamosa** (\`"La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque"\`) at \`/laalamosa\` inside \`src/app/(laalamosa)/\`, using **Motion (\`motion/react\`)** and **Lucide icons (\`lucide-react\`)**. Install \`npm i next react react-dom motion lucide-react\`. Keep the entire unit self-contained inside \`src/app/(laalamosa)/\` with editorial photography in \`public/templates/laalamosa/\` and zero external API or payment calls.

**Central visual concept:** A sun-washed New Mexican adobe monograph for **La Alamosa** (\`Est. 1932\` at \`4803 Rio Grande Blvd NW, Los Ranchos de Albuquerque, NM 87107\`, \`4,992 ft\` elevation) built around alternating warm adobe plaster (\`#F6F0E8\` / \`#EBE1D3\` / \`#DFD2C0\`), deep bosque charcoal bands (\`#191B17\` / \`#242721\`), and Grosso lavender-plum accents (\`#503E6E\` / \`#C3B1E0\`). A single shared \`<EstateProvider>\` season selector (\`Spring acequia\`, \`June lavender bloom\`, \`Autumn cottonwood\`, \`Winter kiva\`) synchronously reshapes the Grounds field notes, Campo seasonal menus, and highlighted Hacienda Spa offers, while interactive Stay Itinerary and Farm Bag drawers calculate live subtotals, spa add-ons, and complimentary \`$75\` shipping progress locally.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque"\`, description \`"Historic John Gaw Meem adobe hacienda, 25-acre organic Grosso lavender farm, Campo dining, Hacienda Spa, and 1934 Dairy Barn Farm Shop in Los Ranchos de Albuquerque."\`, OpenGraph website card + Twitter \`summary_large_image\`, viewport \`width: "device-width"\`, \`initialScale: 1\`, \`themeColor: "#F6F0E8"\`, \`<html lang="en" className="scroll-smooth">\`.
- **Palette (\`laalamosa.css\` \`:root\` & \`@theme inline\`):**
  - Plaster & dark bands: \`--color-paper: #F6F0E8\` (primary adobe plaster ground & dark-band foreground), \`--color-paper-2: #EBE1D3\` (Grounds & Farm Shop alternating band, form/ledger surfaces), \`--color-paper-3: #DFD2C0\` (image frames & progress bar track), \`--color-dark: #191B17\` (Campo, Spa ledger & Footer ground), \`--color-dark-2: #242721\` (dark cards, inputs & active tab fill).
  - Inks, rules & scrims: \`--color-ink: #1D1916\`, \`--color-ink-secondary: #3D3630\`, \`--color-ink-muted: #564D45\`, \`--color-dark-ink: #F6F0E8\`, \`--color-dark-ink-secondary: #D0C9BE\`, \`--color-dark-ink-muted: #A39C91\`, \`--color-rule-light: rgba(29, 25, 22, 0.14)\`, \`--color-rule-dark: rgba(246, 240, 232, 0.16)\`, \`--color-border-control: #73685D\`, \`--color-border-control-dark: #888277\`, \`--color-scrim-hero: rgba(25, 27, 23, 0.56)\`, \`--color-scrim-dark: rgba(25, 27, 23, 0.84)\`.
  - Lavender, plate & status tokens: \`--color-accent: #503E6E\`, \`--color-accent-hover: #3E2F57\`, \`--color-accent-ink: #F6F0E8\`, \`--color-accent-on-dark: #C3B1E0\`, \`--color-focus: #362652\`, \`--color-focus-dark: #D9CBF0\`, \`--color-plate-adobe: #D4BC9C\`, \`--color-plate-acequia: #426352\`, \`--color-plate-sandia: #B5773B\`, \`--color-plate-lavender: #6C588F\`, \`--color-error: #9E251F\`, \`--color-error-dark: #F29994\`.
- **Typography & Layout Tokens (\`laalamosa.css\`):** Maps \`--font-display: 'EB Garamond', Georgia, serif\` (headings \`h1\` \`clamp(2.25rem, 3.8vw, 3.5rem)\`, \`h2\` \`clamp(1.85rem, 3vw, 2.85rem)\`, \`.wordmark-text\`), \`--font-sans: 'Jost', system-ui, -apple-system, sans-serif\` (\`16px\` / \`1.6\`), and \`--font-mono: 'PT Mono', ui-monospace, SFMono-Regular, monospace\` (\`tabular-nums\` for plates, coordinates, rates, dates, and totals). \`.la-container\` caps at \`85rem\` (\`padding-inline: clamp(1rem, 4vw, 4rem)\`), desktop breakpoint at \`60rem\` (\`960px\`), radii \`--radius-pill: 9999px\`, \`--radius-card: 1.5rem\`, \`--radius-inner: 1rem\`, \`--radius-control: 1rem\`, and \`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)\`.

## Layout & Architecture

- **Root Shell (\`LaalamosaApp.tsx\` & \`EstateContext.tsx\`):** Wraps \`<EstateProvider>\` inside \`<MotionConfig reducedMotion="user">\`. \`EstateShell\` renders \`<ScrollProgressRail />\` (\`2px\` top \`#503E6E\` \`scaleX\` bar), sets \`inert\` on the main page wrapper whenever \`anyDialogOpen\` (\`bagDrawerOpen || stayDrawerOpen || dossierRoomId !== null || mobileMenuOpen\`) is true, renders a \`"Skip to main content"\` link (\`#main-content\`), \`<Header />\`, \`<main id="main-content">\` (\`<Hero />\`, \`<Grounds />\`, \`<Rooms />\`, \`<Campo />\`, \`<FarmShop />\`, \`<LaQuinta />\`), \`<Footer />\`, and global accessible overlays (\`<MobileMenu />\`, \`<StayDrawer />\`, \`<BagDrawer />\`, \`<RoomDossier />\`).
- **Accessible Dialog & Primitives (\`Dialog.tsx\`, \`Disclosure.tsx\`, \`MotionPrimitives.tsx\`):** \`Dialog\` provides \`drawer\`, \`center\`, and \`sheet\` variants with body-scroll lock, initial focus placement, \`Tab\`/\`Shift+Tab\` focus trapping, backdrop click close, \`Escape\` dismissal, and focus restoration. \`Disclosure\` animates \`grid-template-rows: 0fr -> 1fr\`; \`MotionPrimitives.tsx\` supplies \`MaskedHeadline\`, \`CurtainPhoto\` (clip-path reveal + scroll parallax + hover zoom + graceful alt fallback), \`MagneticButton\`, \`RollingNumber\`, \`StaggerBand\`/\`StaggerItem\`, and \`ShakeOnError\`.

## Sections

1. **Monograph Header & Mobile Sheet (\`Header.tsx\`, \`LaAlamosaMark.tsx\`, \`MobileMenu.tsx\`)** — Desktop (\`>=60rem\`) top bar pairs 3 metadata columns (\`Los Ranchos de Albuquerque\`, \`Est. 1932\`, \`4803 Rio Grande Blvd NW\`) and centered \`<LaAlamosaMark />\` (\`svg\` adobe portal arch, acequia waterline & lavender stem) + \`"La Alamosa"\` wordmark above a \`.la-double-rule\`, 5 smooth-scrolling links (\`#grounds\` \`Grounds\`, \`#rooms\` \`Rooms\`, \`#campo\` \`Campo\`, \`#farm-shop\` \`Farm shop\`, \`#la-quinta\` \`La Quinta\`), \`"Farm bag (N)"\` button with \`RollingNumber\`, and \`"Reserve"\` pill. Below \`60rem\`, collapses to wordmark + \`"Menu"\` button opening the full-screen \`MobileMenu\` sheet.
2. **Hacienda & Lavender Field Hero (\`Hero.tsx\`)** — Section \`.la-hero-bg-section\` (\`clamp(500px, calc(100dvh - 108px), 680px)\`) over parallaxed \`hero-hacienda-lavender\` (\`Plate 01\`, \`Rio Grande Valley, 4,992 ft\`) and \`--color-scrim-hero\`. Pairs \`"Adobe hacienda and lavender farm since 1932"\` (\`MaskedHeadline\` H1) with a quick-booking card (\`#hero-checkin\` date, \`#hero-wing\` wing select, \`"Request stay"\` opening \`StayDrawer\` prefilled, \`"Browse Farm Shop"\`, and \`"Seasonal Harvest Dispatch"\` anchor).
3. **Grounds, Seasons & Zone Plates (\`Grounds.tsx\`)** — Section \`#grounds\` (\`"Twenty-five organic acres in the Rio Grande bosque"\`) pairs left-column shared-pill selectors for 4 \`SEASONS\` (\`Spring acequia\`, \`June lavender bloom\`, \`Autumn cottonwood\`, \`Winter kiva\`) and 5 \`ZONES\` (\`1932 Meem Hacienda\`, \`Organic Grosso Lavender Fields\`, \`Campo Kitchen and Bar\`, \`Hacienda Spa and Saltwater Pool\`, \`1934 Dairy Barn Farm Shop\`) with a right-column \`4/3\` \`CurtainPhoto\` (\`Plate 02\`–\`Plate 06\` + GPS coordinates) and a 4-cell \`GROUND_LEDGER\` (\`Est. 1932\`, \`25 organic acres\`, \`45 guest rooms\`, \`4,992 ft elevation\`).
4. **Wing Filterable Rooms & Dossier Modal (\`Rooms.tsx\`, \`RoomCard.tsx\`, \`RoomDossier.tsx\`)** — Section \`#rooms\` (\`"Forty-five rooms across historic adobe and open fields"\`) filters \`ROOMS\` across \`All wings\`, \`1932 Meem Hacienda\` (\`Meem Historic Adobe Room\`, \`380 sq ft\`, \`$345\`), \`Farm Modern\` (\`Farm Modern King\`, \`430 sq ft\`, \`$425\`), \`Field Suites\` (\`Field Luxury Suite\`, \`680 sq ft\`, \`$580\`), and \`Foreman’s House\` (\`The Foreman’s House\`, \`1,040 sq ft\`, \`$790\` — rendered as a full-width featured card when \`All wings\` is active) with \`aria-live="polite"\` room count, expandable \`"Architecture and policies"\` disclosures, \`"Room notes"\` opening \`RoomDossier\`, and \`"Select room"\` prefilling \`StayDrawer\`.
5. **Campo Seasonal Kitchen & Hacienda Spa Ledger (\`Campo.tsx\`, \`SpaLedger.tsx\`)** — Dark section \`#campo\` (\`la-band-dark\`) splits into Act A (\`"Campo and Bar Campo"\`, \`Plate 07\`, keyboard-accessible \`role="tablist"\` with Arrow/Home/End support for \`Breakfast\`, \`Dinner\`, and \`Botanical cocktails\` dynamically pulled from the active \`EstateContext\` season) and Act B (\`"Hacienda Spa and seasonal stays"\`, \`Plate 08\`, \`SPA_TREATMENTS\` ledger with \`"Add to stay"\` / \`"Added"\` toggles syncing \`stayDraft.selectedSpaIds\`, \`ESTATE_AMENITIES\`, and \`SEASONAL_OFFERS\` \`Winter Respite\` / \`Weeknight Farm Getaway\` highlighting whichever offer matches the active season).
6. **1934 Dairy Barn Farm Shop & Bag Drawer (\`FarmShop.tsx\`, \`ProductTile.tsx\`, \`BagDrawer.tsx\`)** — Section \`#farm-shop\` (\`"The 1934 Dairy Barn Farm Shop"\`, \`"Open daily 8 AM to 6 PM"\`) filters 6 \`PRODUCTS\` across \`All goods\`, \`Lavender apothecary\` (\`Grosso Lavender Salve\` \`$25\`, \`Organic Lavender Lotion\` \`$24\`, \`Lavender Skin Care Oil\` \`$28\`), \`Botanical spirits\` (\`Botanical Western Dry Gin\` \`$49\`), and \`Rio Grande pantry\` (\`Blue Corn Piñon Pancake Mix\` \`$14\`, \`Estate Raw Bosque Honey\` \`$18\`). Each \`3/4\` \`ProductTile\` includes an \`"Ingredients and batch notes"\` disclosure and \`"Add to bag"\` button wired to \`BagDrawer\` (\`$75\` complimentary ground shipping progress bar, \`+/-\`/remove controls, linen gift-wrap checkbox, and local \`"Order summary ready"\` preview).
7. **La Quinta Gatherings, Inquiry Form & Dusk Footer (\`LaQuinta.tsx\`, \`InquiryForm.tsx\`, \`Footer.tsx\`)** — Section \`#la-quinta\` pairs \`la-quinta-ballroom\` (\`Plate 09\`) and the \`LA_QUINTA_CAPACITIES\` table (\`La Quinta Ballroom\` \`Up to 180 guests\`, \`Formal Gardens\` \`Up to 220 guests\`, \`Full Estate Buyout\` \`45 guest rooms\`) with \`<InquiryForm />\` (\`Full name\`, \`Email address\`, \`Gathering type\`, \`Preferred season\`, \`Estimated guests\` \`2–220\`, \`Notes\`, and local \`"Inquiry summary prepared"\` preview). Anchored by dark \`<Footer />\` over parallaxed \`footer-lavender-dusk\`, hosting \`#dispatch\` (\`"Seasonal Harvest Dispatch"\` email form with \`"Preview recorded..."\` confirmation), estate colophon, nav links, and \`"Back to top"\`.

## Interactive Mechanics & Logic

- **Pure Domain Logic (\`lib/estateLogic.ts\`):**
  - \`getDefaultStayDates()\` sets \`2027-06-15\` to \`2027-06-18\`; \`calculateStayNights\` computes UTC day difference; \`validateCheckIn\` and \`validateCheckOut\` return calm 3-part validation errors when dates are missing or \`checkOut <= checkIn\`.
  - \`calculateStayEstimate\` multiplies \`room.rate * nights\` and adds \`selectedSpaIds\` prices + optional \`SEASONAL_OFFERS\` \`summaryNote\`.
  - \`addBagItem\`, \`updateBagQuantity\`, \`removeBagItem\`, and \`calculateBagTotals\` manage line items and compute \`remainingForFreeShipping\`, \`shippingProgressPercent\`, and \`qualifiesForFreeShipping\` against \`ESTATE_FACTS.freeShippingThreshold\` (\`$75\`).
  - \`validateEmailField\`, \`validateFullName\` (\`>= 2\` chars), and \`validateGuestCount\` (integer \`2..220\`) validate all forms strictly client-side with zero network requests.
- **Stay Itinerary Drawer (\`StayDrawer.tsx\`):** Syncs check-in/out, guest count (\`1–4\`), room, seasonal offer, spa treatment checkboxes, and \`DINNER_OPTIONS\`, updating a live subtotal ledger (\`RollingNumber\`) and producing an inline \`"Stay itinerary request summary"\` on submit.

## Motion & Fallbacks

- **Motion Primitives (\`lib/motionMath.ts\`, \`MotionPrimitives.tsx\`):** \`GALLERY_EASE = [0.19, 1, 0.22, 1]\` and springs (\`TACTILE_SPRING\` \`460/32/0.7\`, \`PILL_SPRING\` \`420/34/0.8\`, \`DRAWER_SPRING\` \`320/34/0.9\`) drive \`layoutId\` pills (\`grounds-season-pill\`, \`grounds-zone-pill\`, \`rooms-wing-pill\`, \`campo-menu-tab\`, \`shop-category-pill\`), \`CurtainPhoto\`, \`MagneticButton\` (\`clampMagneticOffset\`), \`computeParallaxRange\` (\`subtle\` \`±5%\` / \`1.12x\`, \`medium\` \`±9%\` / \`1.2x\`, \`dramatic\` \`±13%\` / \`1.28x\`), \`splitHeadlineChunks\` (orphan-free phrase chunks), and \`ShakeOnError\`.
- **Reduced Motion & Fallbacks:** \`<MotionConfig reducedMotion="user">\` and \`useReducedMotion()\` disable \`ScrollProgressRail\`, parallax drift (\`overscanScale = 1\`), \`MaskedHeadline\` masks, \`CurtainPhoto\` clip-path reveals, \`MagneticButton\` offsets, \`RollingNumber\` flips, and \`ShakeOnError\` shakes while \`Dialog\` falls back to a \`160ms\` opacity fade and \`laalamosa.css\` disables smooth scrolling. \`CurtainPhoto\` and \`Hero\` handle image load errors cleanly.

## Assets, Structure & Verification

- **Files (\`src/app/(laalamosa)/\`):** \`layout.tsx\`, \`laalamosa/{page.tsx,LaalamosaApp.tsx,laalamosa.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx,DESIGN.md,PROMPT.md}\`, \`laalamosa/context/EstateContext.tsx\`, \`laalamosa/data/{images,laAlamosaData}.ts\`, \`laalamosa/hooks/use-mobile.ts\`, \`laalamosa/lib/{estateLogic,estateLogic.test,motionMath,motionMath.test,smoothScroll}.ts\`, and \`laalamosa/components/{BagDrawer,Campo,Dialog,Disclosure,FarmShop,Footer,Grounds,Header,Hero,InquiryForm,LaAlamosaMark,LaQuinta,MobileMenu,MotionPrimitives,Photo,ProductTile,RoomCard,RoomDossier,Rooms,SpaLedger,StayDrawer}.tsx\`.
- **Media (\`public/templates/laalamosa/\`):** \`preview-1600.webp\` and 20 JPEG photographs (\`hero-hacienda-lavender_d491799a.jpg\`, \`zone-{hacienda,lavender,campo,spa,dairybarn}_*.jpg\`, \`room-{meem,farm-modern,field-suite,foremans}_*.jpg\`, \`campo-dining_f5889430.jpg\`, \`spa-ledger-mood_453793d7.jpg\`, \`shop-{salve,lotion,oil,gin,pancake,honey}_*.jpg\`, \`la-quinta-ballroom_3d2a9c85.jpg\`, \`footer-lavender-dusk_b4a6bb56.jpg\`).
- **Unit & E2E Tests:** \`estateLogic.test.ts\` and \`motionMath.test.ts\` verify stay-night math, date/email/name/guest validators, stay estimates, \`$75\` shipping bag totals, magnetic clamping, parallax overscan, and headline chunking; \`tests/e2e/laalamosa.spec.ts\` checks \`/templates/laalamosa\` load, \`390×844\` mobile \`scrollWidth <= 390\`, and \`reducedMotion: "reduce"\` visibility.
`;

export const RAW_TEMPLATES: Omit<TemplateItem, "registrationOrder">[] = [
  {
    slug: "amaoto",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "AMAOTO",
    description: "The sound of rain, kept dry. A wagasa atelier landing page with a scroll-driven procedural umbrella.",
    category: "3d",
    categories: ["3d","studio"],
    industry: "Wagasa Atelier",
    stack: "Next.js 16 - Three.js WebGL - Procedural Model - CSS Motion",
    badges: ["40-Rib Umbrella", "Scroll Open", "Commission Form"],
    previewImage: "/templates/amaoto/preview.svg",
    promptMarkdown: AMAOTO_PROMPT,
    model: "GPT-6.1 Sol High",
  },

  {
    slug: "orrery",
    hasDownload: true,
    createdAt: "2026-10-20",
    title: "Orrery",
    description:
      "The orchestration layer for teams of AI agents. A 10-slide keynote experience with clockwork motion.",
    category: "ai",
    categories: ["ai","saas","deck","3d","glass"],
    industry: "AI & DevTools",
    stack: "Next.js 16 · Tailwind v4 · GSAP Observer · Motion",
    badges: ["Keynote Deck", "GSAP", "Keyboard Nav"],
    previewImage: "/templates/orrery/title-orbits-1600.webp",
    promptMarkdown: ORRERY_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "keytu",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "KEYTU",
    description:
      "Technical mountaineering apparel told as an ascent of K2. Pinned altitude meter and tritone photography.",
    category: "commerce",
    categories: ["commerce","marketing"],
    industry: "Apparel & Goods",
    stack: "Next.js 16 · Tailwind v4 · GSAP ScrollTrigger · Lenis",
    badges: ["Scroll Journey", "Altitude Meter", "Tritone Photos"],
    previewImage: "/templates/keytu/hero-k2-1600.webp",
    promptMarkdown: KEYTU_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "koji",
    hasDownload: true,
    createdAt: "2026-10-20",
    title: "KŌJI",
    description:
      "Fermentation kitchen in Tokyo with 3D WebGPU dish showcase, brutalist aesthetics, and scroll-scrubbed video.",
    category: "3d",
    categories: ["3d","commerce","food"],
    industry: "Hospitality & Dining",
    stack: "Next.js 16 · Three.js (WebGPU/TSL) · Scroll-World",
    badges: ["WebGPU 3D", "Scroll Video", "TSL Shaders"],
    previewImage: "/templates/koji/hero-dish-poster-1600.webp",
    promptMarkdown: KOJI_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "trace",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "TRACE",
    description:
      "Spatial intelligence for the moving city. A parallax field guide with a scroll-reactive Three.js signal orb.",
    category: "3d",
    categories: ["3d","saas"],
    industry: "Urban Systems",
    stack: "Next.js 16 · Three.js · Scroll Parallax · IntersectionObserver",
    badges: ["Scroll Field", "Three.js 3D", "Parallax Type"],
    previewImage: "/templates/trace/trace-preview.svg",
    promptMarkdown: TRACE_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "calder",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "CALDER & ROWE",
    description:
      "Hard decisions, argued well. A small law firm's page that is a bound brief being drafted: a pinned memorandum writes itself word by word as you scroll, margin notes arrive in gold, and filing a matter presses the firm's seal onto a docket number.",
    category: "editorial",
    categories: ["editorial"],
    industry: "Law & Advisory",
    stack: "Next.js 16 · Tailwind v4 · React 19 · SVG · Lenis",
    badges: ["Self-Drafting Brief", "Seal Press", "Midnight & Gold"],
    previewImage: "/templates/calder/preview-1600.webp",
    promptMarkdown: CALDER_PROMPT,
    model: "Claude Sonnet 5.5 High",
  },
  {
    slug: "vector",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "VECTOR/90",
    description:
      "Runtime maps for systems in motion. A retro 90s wireframe developer-tool landing page powered by procedural Three.js geometry.",
    category: "3d",
    categories: ["3d","saas"],
    industry: "Developer Tools",
    stack: "Next.js 16 · Three.js · WebGL Wireframe · Scroll Motion",
    badges: ["Retro CGI", "Runtime Maps", "Three.js Scene"],
    previewImage: "/templates/vector/vector-preview.svg",
    promptMarkdown: VECTOR_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "loophouse",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "LOOPHOUSE",
    description:
      "Tools in circulation, work in common. A community workshop landing page with an interactive modular pegboard tool wall, magnetic dock unlatching, and live project tray staging.",
    category: "studio",
    categories: ["studio"],
    industry: "Workshop & Tool Library",
    stack: "Next.js 16 · Tailwind v4 · Interactive Pegboard · Clockwork Motion",
    badges: ["Pegboard Tool Wall", "Trade Kits", "Magnetic Docking"],
    previewImage: "/templates/loophouse/preview-1600.webp",
    promptMarkdown: LOOPHOUSE_PROMPT,
    model: "Gemini 3.8 Flash High",
  },
  {
    slug: "wowflutter",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "WOWFLUTTER",
    description:
      "Every record is an issue. An independent label's site built as a magazine you turn by hand: drag a page corner and the leaf lifts on a real hinge.",
    category: "editorial",
    categories: ["editorial","marketing"],
    industry: "Music & Records",
    stack: "Next.js 16 · Tailwind v4 · CSS 3D Page-Turn · Pointer Events",
    badges: ["Page-Turn Magazine", "Drag to Turn", "Riso Print"],
    previewImage: "/templates/wowflutter/preview-1600.webp",
    promptMarkdown: WOWFLUTTER_PROMPT,
    model: "Claude Sonnet 5.5 High",
  },
  {
    slug: "verane",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "Maison Vérane",
    description:
      "Composed slowly, worn for hours. A Grasse haute perfumery landing page with an interactive twelve-hour dry-down clock and raw organ composer.",
    category: "editorial",
    categories: ["editorial","commerce"],
    industry: "Haute Parfumerie",
    stack: "Next.js 16 · Tailwind v4 · React 19 · External Store",
    badges: ["Dry-Down Clock", "Interactive Organ", "Scroll Journey"],
    previewImage: "/templates/verane/preview-1600.webp",
    promptMarkdown: VERANE_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "noctiluca",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "Noctiluca",
    description:
      "A house made of moving light. The page is a 3D corridor you walk through: scroll moves the camera room by room, and every wall is a live shader gradient.",
    category: "3d",
    categories: ["3d","gradient"],
    industry: "Light Museum",
    stack: "Next.js 16 · Tailwind v4 · React 19 · WebGL2 · CSS 3D",
    badges: ["Walkable 3D Page", "Live Gradients", "Light Composer"],
    previewImage: "/templates/noctiluca/preview-1600.webp",
    promptMarkdown: NOCTILUCA_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "iridia",
    hasDownload: true,
    createdAt: "2026-10-21",
    title: "IRIDIA",
    description:
      "The spatial architecture of kinetic light. The page is an orbital 3D prismatic pavilion with live Navier-Stokes shader gradients, real-time Cauchy dispersion and interactive synthesizer.",
    category: "3d",
    categories: ["3d","gradient"],
    industry: "Kinetic Light & Optics",
    stack: "Next.js 16 · Tailwind v4 · React 19 · WebGL2 · CSS 3D",
    badges: ["Orbital 3D Page", "Live Gradients", "Spectral Synthesizer"],
    previewImage: "/templates/iridia/preview-1600.webp",
    promptMarkdown: IRIDIA_PROMPT,
    model: "Gemini 3.8 Flash High",
  },
  {
    slug: "bathys",
    hasDownload: true,
    createdAt: "2026-10-22",
    title: "BATHYS",
    description:
      "Autonomous hadal exploration vehicles engineered for the 11,000-metre breach. Pinned hydrostatic dive stage with live pressure gauge, water-column absorption, and procedural acoustic sonar.",
    category: "editorial",
    categories: ["editorial","3d"],
    industry: "Oceanography & Robotics",
    stack: "Next.js 16 · Tailwind v4 · React 19 · Canvas Sonar · Hydrostatic Physics",
    badges: ["Hadal Dive", "Sonar Radar", "Hydrostatic Telemetry"],
    previewImage: "/templates/bathys/hero-submersible-descent-1600.webp",
    promptMarkdown: BATHYS_PROMPT,
    model: "Gemini 3.8 Flash High",
  },
  {
    slug: "aubade",
    hasDownload: true,
    createdAt: "2026-10-22",
    title: "AUBADE",
    description:
      "Leave at dusk. Wake somewhere else. An overnight-sleeper landing page where the page is the train window: scroll becomes lateral travel through five flat colour-field legs of the night, with the Simplon tunnel as the set piece.",
    category: "marketing",
    categories: ["marketing","editorial"],
    industry: "Night Train",
    stack: "Next.js 16 · Tailwind v4 · React 19 · SVG · Lenis",
    badges: ["Scroll-to-Travel Window", "Colour-Field Landscapes", "Split-Flap Board"],
    previewImage: "/templates/aubade/preview-1600.webp",
    promptMarkdown: AUBADE_PROMPT,
    model: "Claude Opus 5.5 Medium",
  },
  {
    slug: "satsuma",
    hasDownload: true,
    createdAt: "2026-10-22",
    title: "Satsuma",
    description:
      "Reels that land, made by hand. A short-reel marketplace whose hero is a curved video wheel: ten cards on the inside of a cylinder drift, can be flung with momentum, and each card's width, lean and edge height come from one pure function of its position.",
    category: "app",
    categories: ["app"],
    industry: "Creator Marketplace",
    stack: "Next.js 16 · Tailwind v4 · React 19 · SVG · Lenis",
    badges: ["Curved Video Wheel", "Drag & Momentum", "Segment Packs"],
    previewImage: "/templates/satsuma/preview-1600.webp",
    promptMarkdown: SATSUMA_PROMPT,
    model: "Claude Sonnet 5.5 High",
  },
  {
    slug: "kinetic",
    hasDownload: true,
    createdAt: "2026-10-22",
    title: "KINETIC",
    description:
      "Autonomous 3D delivery journey and freight operations. Pinned 5-chapter route narrative with procedural electric truck Unit 104 travelling a 1,400-meter highway, live HUD telemetry tags, and interactive command center console.",
    category: "threejs",
    categories: ["threejs"],
    industry: "Freight & Autonomous Logistics",
    stack: "Next.js 16 · Tailwind v4 · React 19 · Three.js WebGL · Lenis",
    badges: ["3D Delivery Truck", "1,400m Route", "Command Center"],
    previewImage: "/templates/kinetic/preview-1600.webp",
    promptMarkdown: KINETIC_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "volume-zero",
    hasDownload: true,
    createdAt: "2026-10-23",
    title: "VOLUME ZERO",
    description:
      "Acoustic architecture for rooms that listen back. A WebGPU chamber maps source, listener and reflection paths as you scroll.",
    category: "studio",
    categories: ["studio","3d"],
    industry: "Acoustic Architecture",
    stack: "Next.js 16 · React 19 · Three.js WebGPU · TSL · SVG",
    badges: ["Acoustic Chamber", "WebGPU / WebGL2", "Live Ray Field"],
    previewImage: "/templates/volume-zero/preview-1600.svg",
    promptMarkdown: VOLUME_ZERO_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "openhouse",
    hasDownload: true,
    createdAt: "2026-10-23",
    title: "OPENHOUSE",
    description:
      "A single-action conversion page for small businesses, built around a threshold form that turns a first click into a clear next step.",
    category: "marketing",
    categories: ["marketing","minimalistic"],
    industry: "Small Business Services",
    stack: "Next.js 16 · Tailwind v4 · Local Form State · CSS Motion",
    badges: ["Single CTA", "Threshold Form", "Reduced Motion"],
    previewImage: "/templates/openhouse/preview.svg",
    promptMarkdown: OPENHOUSE_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "handoff",
    hasDownload: true,
    createdAt: "2026-10-23",
    title: "HANDOFF",
    description: "Good work, routed well. A builder-friendly conversion page for small teams that need reliable operators.",
    category: "marketing",
    categories: ["marketing","saas","minimalistic"],
    industry: "Outsourcing & Operations",
    stack: "Next.js 16 · Tailwind v4 · Local Form State · CSS Motion",
    badges: ["Pipeline Route", "Fit Brief", "Builder Ready"],
    previewImage: "/templates/handoff/preview.svg",
    promptMarkdown: HANDOFF_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "truecut",
    hasDownload: true,
    createdAt: "2026-10-23",
    title: "TRUECUT Works",
    description:
      "Field engineering, shown clearly. An image-led conversion page with a survey-line field log, proof reels, and one site-visit action.",
    category: "commerce",
    categories: ["commerce","marketing"],
    industry: "Field Engineering & Commissioning",
    stack: "Next.js 16 · Tailwind v4 · Local Form State · CSS Motion · Media Placeholders",
    badges: ["Field Log", "Proof Reels", "Single CTA"],
    previewImage: "/templates/truecut/preview-1600.webp",
    promptMarkdown: TRUECUT_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "nomi",
    hasDownload: true,
    createdAt: "2026-10-23",
    title: "NOMI",
    description: "A light, plastic-tinted mobile workspace landing page for tutoring studios, built around a pinned phone that unlocks four moments.",
    category: "marketing",
    categories: ["marketing","minimalistic"],
    industry: "Tutoring & Education",
    stack: "Next.js 16 · Tailwind v4 · CSS/DOM Phone UI · Local Form State",
    badges: ["Light Mode", "Pinned Phone", "Plastic UI"],
    previewImage: "/templates/nomi/preview-1600.webp",
    promptMarkdown: NOMI_PROMPT,
    model: "Claude Sonnet 5.5 High",
  },
  {
    slug: "kazeko",
    hasDownload: true,
    createdAt: "2026-10-24",
    title: "Studio Kazeko",
    description: "A little wonder. A world of feeling. A Japanese-inspired animation studio with an original countryside illustration and a scroll-driven pencil-to-colour scene.",
    category: "studio",
    categories: ["studio","minimalistic","portfolio"],
    industry: "Animation & Film",
    stack: "Next.js 16 · SVG Illustration · CSS Motion · Lenis",
    badges: ["2D Animation", "Pencil to Picture", "Countryside"],
    previewImage: "/templates/kazeko/preview-1600.webp",
    promptMarkdown: KAZEKO_PROMPT,
    model: "GPT-6.1 Sol High",
  },
  {
    slug: "alpine-reel",
    hasDownload: true,
    createdAt: "2026-10-24",
    title: "ALPINE REEL",
    description:
      "Fourteen eight-thousanders as one moving film frame. A cold-blue horizontal reel with snap physics, parallax and a door-tilt peak dossier.",
    category: "marketing",
    categories: ["marketing","portfolio"],
    industry: "Mountain Cinema",
    stack: "Next.js 16 · React 19 · Horizontal Reel · Pointer Physics",
    badges: ["14-Peak Reel", "Snap Physics", "Door-Tilt Dossier"],
    previewImage: "/templates/alpine-reel/preview-1600.svg",
    promptMarkdown: ALPINE_REEL_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "rill",
    hasDownload: true,
    createdAt: "2026-10-24",
    title: "RILL",
    description: "Field hydrology for farms that keep water in the ground. An image-led watershed story with a live rain gauge and ecosystem footer.",
    category: "editorial",
    categories: ["editorial"],
    industry: "Climate Agriculture",
    stack: "Next.js 16 · Tailwind v4 · React 19 · SVG Watershed · Motion",
    badges: ["Watershed Stage", "Image-led", "42 mm Threshold"],
    previewImage: "/templates/rill/preview-1600.webp",
    promptMarkdown: RILL_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "hiyas",
    hasDownload: true,
    createdAt: "2026-10-24",
    title: "HIYAS",
    description: "Guided eight-thousand-metre expeditions planned with precision. A live route room for peaks, camp rhythm, support and return.",
    category: "app",
    categories: ["app"],
    industry: "High-Altitude Expeditions",
    stack: "Next.js 16 · Tailwind v4 · React 19 · SVG Planner · Motion",
    badges: ["Route Planner", "14 Peaks", "Sherpa Partnership"],
    previewImage: "/templates/hiyas/preview-1600.webp",
    promptMarkdown: HIYAS_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "mio",
    hasDownload: true,
    createdAt: "2026-10-24",
    title: "Mio Hazuki",
    description: "Little worlds, made just for you. A digital artist commission portfolio with an original coded twilight harbor, illustrated worlds, and a lantern-led invitation.",
    category: "editorial",
    categories: ["editorial"],
    industry: "Digital Artist & Illustration",
    stack: "Next.js 16 · Original 2D SVG · CSS Motion · Lenis",
    badges: ["Coded Harbor", "Artist Portfolio", "Commission Brief"],
    previewImage: "/templates/mio/preview-1600.webp",
    promptMarkdown: MIO_PROMPT,
    model: "GPT-6.1 Sol High",
  },
  {
    slug: "satoyama",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "里山日和 — Satoyama",
    description: "A slower kind of day. A fully code-illustrated picture book about rural Japan, with living landscapes, six chapters and a little wandering.",
    category: "deck",
    categories: ["deck","editorial","minimalistic","portfolio"],
    industry: "Culture & Rural Life",
    stack: "Next.js 16 · React 19 · SVG · CSS Animation",
    badges: ["Illustrated Picture Book", "Living Landscape", "Activity Carousel"],
    previewImage: "/templates/satoyama/preview-1600.webp",
    promptMarkdown: SATOYAMA_PROMPT,
    model: "GPT-6.1 Sol High",
  },
  {
slug: "tally",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "TALLY",
    description: "Sell your hours like your goods. A pastel shop-counter landing page for service-led small Shopify businesses, built around a perforated two-part claim ticket that stamps and detaches at checkout.",
    category: "deck",
    categories: ["deck","saas","minimalistic"],
    industry: "Shopify & Service Commerce",
    stack: "Next.js 16 · Tailwind v4 · React 19 · Original SVG · Lenis",
    badges: ["Perforated Claim Stub", "Deposit Calculator", "Pastel Shop Counter"],
    previewImage: "/templates/tally/preview-1600.webp",
    promptMarkdown: TALLY_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "aftercart",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "AFTERCART",
    description: "A pastel store-health console for small Shopify shops that need a calm partner after launch.",
    category: "saas",
    categories: ["saas","marketing"],
    industry: "Shopify Care Services",
    stack: "Next.js 16 · React 19 · SVG UI · Local Form State · CSS Motion",
    badges: ["Health Console", "Care Tracks", "Local Call Form"],
    previewImage: "/templates/aftercart/preview.svg",
    promptMarkdown: AFTERCART_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "fixture",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "FIXTURE",
    description: "Your shop, fitted out properly. A Shopify studio for small merchants whose storefront fits itself out as you scroll: shell, fixtures, wiring, signage, then the sign flips to OPEN.",
    category: "marketing",
    categories: ["marketing","studio"],
    industry: "E-commerce Services",
    stack: "Next.js 16 · Tailwind v4 · React 19 · DOM Storefront · Lenis",
    badges: ["Self-building Store", "Swiss Grid", "Flat-price Tags"],
    previewImage: "/templates/fixture/preview-1600.webp",
    promptMarkdown: FIXTURE_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "chinagraph",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "CHINAGRAPH",
    description: "Marked for keeps. A deadstock fashion label edited on a contact sheet: a loupe sweeps the roll, six frames get looped in grease pencil, and each enlarges to a full-screen look in a strobe flash.",
    category: "editorial",
    categories: ["editorial","brutalist","portfolio"],
    industry: "Fashion & Apparel",
    stack: "Next.js 16 · Tailwind v4 · React 19 · AI-generated stills · Lenis",
    badges: ["Contact Sheet", "Image-led", "Shoppable Looks"],
    previewImage: "/templates/chinagraph/preview-1600.webp",
    promptMarkdown: CHINAGRAPH_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "valence",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "VALENCE",
    description:
      "Ask only for what the asset earns. A smooth pastel B2B lead-capture showcase where a 3D capsule dossier unseals across a Splash Gate, a 1-field Squeeze Page, and a 4-field Lead Capture configurator.",
    category: "marketing",
    categories: ["marketing","saas","glass"],
    industry: "B2B Lead Generation & Funnel Intelligence",
    stack: "Next.js 16 · Tailwind v4 · Three.js 3D · Pill UI · Lenis",
    badges: ["3D Pastel Capsule", "Splash · Squeeze · Lead Gen", "Live Asset Preview"],
    previewImage: "/templates/valence/preview-1600.webp",
    promptMarkdown: VALENCE_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "pipkin",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "Pipkin",
    description: "Cooked Tuesday, at your door Friday. A pastel jam-shop page that follows one jar from order to doorstep through five illustrated scenes, then lets you build a box.",
    category: "commerce",
    categories: ["commerce","editorial","food"],
    industry: "Small Shop & E-commerce",
    stack: "Next.js 16 · React 19 · Original SVG · CSS Motion · Lenis",
    badges: ["Order-to-Doorstep Scroll", "Live Box Builder", "Pastel SVG World"],
    previewImage: "/templates/pipkin/preview-1600.webp",
    promptMarkdown: PIPKIN_PROMPT,
    model: "Claude Sonnet 5.5 High",
  },
  {
    slug: "serein",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "SEREIN Bureau",
    description: "Small weather, closely observed. A fold-out atmospheric almanac with procedural isobars, a pressure trace and an accordion forecast strip.",
    category: "minimalistic",
    categories: ["minimalistic","editorial","marketing"],
    industry: "Weather & Publishing",
    stack: "Next.js 16 · SVG/CSS · Accordion Physics · Local Form State",
    badges: ["Accordion Almanac", "Procedural SVG", "Pastel Field Notes"],
    previewImage: "/templates/serein/preview.svg",
    promptMarkdown: SEREIN_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "nulo",
    hasDownload: true,
    createdAt: "2026-10-25",
    title: "NULO",
    description: "An optical lab for moving days, built as a draggable focus dial that tunes frames through screen, street, and night.",
    category: "minimalistic",
    categories: ["minimalistic","app"],
    industry: "Optical Lab & Eyewear",
    stack: "Next.js 16 · React 19 · SVG / CSS Geometry · Lenis",
    badges: ["Focus Dial", "Frame Configurator", "No Photos"],
    previewImage: "/templates/nulo/preview.svg",
    promptMarkdown: NULO_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "flori",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "Flori",
    description: "A little bloom, a brighter day. A pastel flower club with original botanical postcards, a live bouquet composer, and a signup that remembers your flower feeling.",
    category: "commerce",
    categories: ["commerce","minimalistic","marketing"],
    industry: "Flowers & Lifestyle",
    stack: "Next.js 16 · React 19 · Original SVG · CSS Motion · Lenis",
    badges: ["Bouquet Composer", "Botanical Postcards", "Pastel Flower Club"],
    previewImage: "/templates/flori/preview-1600.webp",
    promptMarkdown: FLORI_PROMPT,
    model: "GPT-6.1 Sol High",
  },
  {
    slug: "understudy",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "Understudy",
    description: "Your first job, rehearsed. A rehearsal studio for first jobs where the scroll pushes you through the logo's proscenium into the dark house, then runs the page like a show: an endless ring of parts, rehearsal, casting and a signed contract.",
    category: "editorial",
    categories: ["editorial","portfolio","studio"],
    industry: "Careers & Education",
    stack: "Next.js 16 · React 19 · Scroll-Driven CSS · Original SVG · Lenis",
    badges: ["Proscenium Push-In", "Held Scroll Scenes", "No Photos"],
    previewImage: "/templates/understudy/preview-1600.webp",
    promptMarkdown: UNDERSTUDY_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "nightline",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "NIGHTLINE",
    description: "A European sleeper-train booking page where the window is the interface and scroll is the speed of the journey.",
    category: "editorial",
    categories: ["editorial","minimalistic"],
    industry: "Night Train Travel",
    stack: "Next.js 16 ? Raw WebGL2 ? CSS Motion ? Local Form State",
    badges: ["Rain Window", "Raw WebGL2", "Station Rail"],
    previewImage: "/templates/nightline/preview.svg",
    promptMarkdown: NIGHTLINE_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "cullet",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "Cullet",
    description: "Designed in glass. A real-time material studio whose hero is a slab of frosted quartz cut into shards that tilt, lift and carry selectable text; scrolling cleaves it apart into a pinned glossary of five optical terms, a live WebGL glass sampler with a glTF readout, and a library of six cuts.",
    category: "3d",
    categories: ["3d","glass"],
    industry: "3D & Design Tools",
    stack: "Next.js 16 · React 19 · three.js WebGL · Scroll-Driven CSS · Lenis",
    badges: ["Cleaving Glass Hero", "Live Material Sampler", "No Photos"],
    previewImage: "/templates/cullet/preview-1600.webp",
    promptMarkdown: CULLET_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "assemblage",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "ASSEMBLAGE",
    description: "Make the idea visible before you make it real. A mixed media material study for independent brands, built from paper, acetate, ink and one clear next step.",
    category: "marketing",
    categories: ["marketing","studio","minimalistic"],
    industry: "Brand Direction & Creative Strategy",
    stack: "Next.js 16 · Tailwind v4 · CSS Collage · Local Form State",
    badges: ["Mixed Media", "Material Index", "Single CTA"],
    previewImage: "/templates/assemblage/preview.svg",
    promptMarkdown: ASSEMBLAGE_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "firstday",
    hasDownload: true,
    createdAt: "2026-10-26",
    title: "FIRSTDAY",
    description: "Big futures. Small first steps. An original miniature campus opens into an interactive learning world with project briefs, a sticky workspace story, and a local first-day preview.",
    category: "marketing",
    categories: ["marketing","minimalistic"],
    industry: "Education & Career Exploration",
    stack: "Next.js 16 · React 19 · Original Isometric Artwork · CSS Motion · Lenis",
    badges: ["Miniature Campus", "Scroll Project Story", "Interactive Learning Paths"],
    previewImage: "/templates/firstday/preview-1600.webp",
    promptMarkdown: FIRSTDAY_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "lowtide",
    hasDownload: true,
    createdAt: "2026-10-27",
    title: "LOWTIDE",
    description: "Let the tide go out. A sleep ring told as one night on a moonlit tidal flat: scroll is the clock, five low tides tell the story.",
    category: "3d",
    categories: ["3d","glass"],
    industry: "Sleep Tech & Wearables",
    stack: "Next.js 16 · React 19 · Three.js WebGL · GSAP · Lenis · Tone.js",
    badges: ["Scroll Is The Clock", "Lantern Reveal", "Generative Sound"],
    previewImage: "/templates/lowtide/preview-1600.webp",
    promptMarkdown: LOWTIDE_PROMPT,
    model: "Claude Opus 5.5 High",
  },
  {
    slug: "loam",
    hasDownload: true,
    createdAt: "2026-10-28",
    title: "LOAM",
    description: "Grown, not made. An interactive 3D macro experience through living mycelium networks: scroll descends from the fruiting mushroom into the subterranean web that LOAM cultivates into custom molded packaging.",
    category: "3d",
    categories: ["3d"],
    industry: "Biomaterials & Sustainable Packaging",
    stack: "Next.js 16 · React 19 · Three.js WebGL · GSAP · Lenis",
    badges: ["3D Subterranean Descent", "Hold To Inspect", "Procedural Mycelium"],
    previewImage: "/templates/loam/preview-1600.webp",
    promptMarkdown: LOAM_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "perigee",
    hasDownload: true,
    createdAt: "2026-10-30",
    title: "PERIGEE",
    description: "At the edge of curved spacetime. A full-screen 3D relativistic Schwarzschild black hole scroll experience and geodesic telemetry observatory.",
    category: "3d",
    categories: ["3d","saas"],
    industry: "Astrophysics & Deep Space Telemetry",
    stack: "Next.js 16 · React 19 · Three.js WebGL · GSAP · Lenis",
    badges: ["Raymarched Black Hole", "Geodesic Slingshot", "Singularity Inspector"],
    previewImage: "/templates/perigee/preview-1600.webp",
    promptMarkdown: PERIGEE_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "xibalba",
    hasDownload: true,
    createdAt: "2026-10-30",
    title: "XIBALBA",
    description: "Night of the Jade Cenote. An interactive vertical descent scroll into the subterranean botanical reserve and nocturnal equinox ceremony of Xibalba.",
    category: "3d",
    categories: ["3d"],
    industry: "Botanical Reserve & Ceremony",
    stack: "Next.js 16 · React 19 · Canvas Additive Physics · Black-Key Alpha",
    badges: ["Vertical Descent Scroll", "Canvas Waterfalls", "Alpha Keying", "Sprite Physics"],
    previewImage: "/templates/xibalba/preview-1600.webp",
    promptMarkdown: XIBALBA_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "synapxe",
    hasDownload: true,
    createdAt: "2026-10-30",
    title: "Synapxe",
    description: "Cyberpunk Technical Apparel Storefront — Engineered Urban Shell Systems, 3-Layer ePTFE Storm Shells, and Modular Techwear.",
    category: "commerce",
    categories: ["commerce","3d","ai"],
    industry: "Cyberpunk Techwear & Apparel",
    stack: "Next.js 16 · React 19 · Three.js 3D · Tailwind v4 · Canvas Rain",
    badges: ["3D Fabric Lab", "Loadout Builder", "Biometric Sizing", "Hardware Cart"],
    previewImage: "/templates/synapxe/preview-1600.webp",
    promptMarkdown: SYNAPXE_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "morta",
    hasDownload: true,
    createdAt: "2026-10-31",
    title: "MORTA",
    description: "A sculptural sterling-silver jewellery house with cinematic photography and interactive ring studies.",
    category: "3d",
    categories: ["3d","editorial"],
    industry: "Jewellery & Craft",
    stack: "Next.js 16 ? React 19 ? Three.js ? Tailwind v4",
    badges: ["3D Ring Study", "Editorial", "Bespoke Commissions"],
    previewImage: "/templates/morta/preview-1600.webp",
    promptMarkdown: MORTA_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "lumen",
    hasDownload: true,
    createdAt: "2026-10-31",
    title: "LUMEN",
    description: "The AI Workflow Playbook landing page featuring real-time optical glassmorphism, interactive workflow choreography, and custom shader studio.",
    category: "3d",
    categories: ["3d","ai","glass"],
    industry: "AI & Productivity",
    stack: "Next.js 16 · React 19 · Three.js · Tailwind v4 · GSAP",
    badges: ["Glassmorphism", "AI Playbook", "Shader Studio", "WebGL2"],
    previewImage: "/templates/lumen/preview-1600.webp",
    promptMarkdown: LUMEN_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "noiseclub",
    hasDownload: true,
    createdAt: "2026-11-01",
    title: "NOISE CLUB",
    description: "An independent sound-culture collective and interactive concept zine featuring the Teenage Engineering PO-33 K.O! micro-sampler.",
    category: "editorial",
    categories: ["editorial","brutalist","app","studio"],
    industry: "Sound Culture & Portable Instruments",
    stack: "Next.js 16 · React 19 · Web Audio API · Tailwind v4 · GSAP · Lenis",
    badges: ["Physical Modeling Audio", "16-Step Sequencer", "PO-33 Hardware Illustration", "Live Microphone Sampling"],
    previewImage: "/templates/noiseclub/preview-1600.webp",
    promptMarkdown: NOISECLUB_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "warpwander",
    hasDownload: true,
    createdAt: "2026-10-31",
    title: "WARP & WANDER",
    description: "An original 16-bit-inspired side-scrolling pixel adventure and interactive concept showcasing the Analogue Pocket multi-format handheld.",
    category: "editorial",
    categories: ["editorial","app","gradient"],
    industry: "Gaming & Hardware",
    stack: "Next.js 16 · React 19 · Canvas 2D · GSAP · Web Audio",
    badges: ["16-Bit Pixel Art", "Analogue Pocket", "Side-Scrolling World", "Mini-Platformer"],
    previewImage: "/templates/warpwander/preview-1600.webp",
    promptMarkdown: WARPWANDER_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "ctrlroom",
    hasDownload: true,
    createdAt: "2026-11-01",
    title: "CTRL/ROOM",
    description: "An original 2D pixel-desktop operating system and interactive 15-key macro-deck simulator featuring the Elgato Stream Deck MK.2.",
    category: "app",
    categories: ["app","saas"],
    industry: "Hardware & Productivity",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Motion",
    badges: ["Pixel Desktop OS", "15-Key Simulator", "Stream Deck MK.2", "Window Manager"],
    previewImage: "/templates/ctrlroom/preview-1600.webp",
    promptMarkdown: CTRLROOM_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "parallel",
    hasDownload: true,
    createdAt: "2026-10-31",
    title: "PARALLEL",
    description: "Interactive 3D urban simulation and decision intelligence platform exploring divergent futures, infrastructure disruptions, and explainable interventions.",
    category: "ai",
    categories: ["ai","saas","3d"],
    industry: "AI & Simulation",
    stack: "Next.js 16 · React 19 · Three.js · Zustand · Tailwind v4 · GSAP",
    badges: ["Digital Twin", "Urban Simulation", "Dual Futures", "Causal Analysis"],
    previewImage: "/templates/parallel/preview-1600.webp",
    promptMarkdown: PARALLEL_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "pello",
    hasDownload: true,
    createdAt: "2026-11-01",
    title: "Pello",
    description: "Money for the life you want. An editorial finance experience with original lifestyle photography and a live balance-to-goals planner.",
    category: "marketing",
    categories: ["marketing","minimalistic","app"],
    industry: "Personal Finance",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Native Motion",
    badges: ["Balance Planner", "Original Photography", "Purposeful Motion"],
    previewImage: "/templates/pello/preview-1600.webp",
    promptMarkdown: PELLO_PROMPT,
    model: "GPT-6.1 Terra Max",
  },
  {
    slug: "avel",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Avel",
    description: "A warm, editorial AI landing page with a family of model personalities, an original coastal hero, and a rotating community orbit.",
    category: "ai",
    categories: ["ai","minimalistic","editorial"],
    industry: "Artificial Intelligence",
    stack: "Next.js 16 · React 19 · Native Motion",
    badges: ["Model Switcher", "Original Photography", "Orbit Carousel"],
    previewImage: "/templates/avel/preview-1600.webp",
    promptMarkdown: AVEL_PROMPT,
    model: "GPT-6.1 Terra Max",
  },
  {
    slug: "landingx",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Landing X",
    description: "An editorial showcase for a landing-page agent skill, with a filterable project index and six ready-to-fill 16:9 image slots.",
    category: "marketing",
    categories: ["marketing","ai","saas"],
    industry: "Creative Tools & AI",
    stack: "Next.js 16 · React 19 · Native Motion",
    badges: ["Project Showcase", "Agent Skill", "16:9 Image Slots"],
    previewImage: "/templates/landingx/preview-1600.webp",
    promptMarkdown: LANDINGX_PROMPT,
    model: "GPT-6.1 Terra Max",
  },
  {
    slug: "mercer",
    hasDownload: true,
    createdAt: "2026-11-02",
    title: "Jules Mercer",
    description: "Creative developer portfolio featuring an interactive procedural (2,3) torus knot in Three.js, blueprint telemetry HUD, and interactive code experiments.",
    category: "portfolio",
    categories: ["portfolio","3d"],
    industry: "Creative Development & 3D Web",
    stack: "Next.js 16 · React 19 · Three.js · Tailwind v4 · Lucide",
    badges: ["Procedural Torus Knot", "Custom Shaders", "Interactive HUD", "Blueprint Telemetry"],
    previewImage: "/templates/mercer/preview-1600.webp",
    promptMarkdown: MERCER_PROMPT,
    model: "GPT-6.1 Sol Max",
  },
  {
    slug: "stillwater",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Stillwater",
    description: "A cinematic coastal retreat with original architectural photography, a villa gallery, and a local inquiry preview.",
    category: "minimalistic",
    categories: ["minimalistic","editorial"],
    industry: "Hospitality & Travel",
    stack: "HTML · CSS · JavaScript",
    badges: ["Original Photography", "Retreat Gallery", "Standalone HTML"],
    previewImage: "/templates/stillwater/preview-1600.webp",
    promptMarkdown: STILLWATER_PROMPT,
    model: "GPT-6",
  },
  {
    slug: "halodesk",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Halo Desk",
    description:
      "A desktop productivity app for focused planning, clear priorities, and beautifully structured days.",
    category: "saas",
    categories: ["saas","app","minimalistic"],
    industry: "Productivity & Desktop Software",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Lucide",
    badges: ["Miniature Desktop App", "Focus Timer", "Curated Templates", "Calm UI"],
    previewImage: "/templates/halodesk/preview-1600.webp",
    promptMarkdown: HALODESK_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "riff",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Riff",
    description: "Fall for the sound before the selfie. A music-first 18+ dating app that matches people through playlists, genres, favorite artists, and listening chemistry.",
    category: "app",
    categories: ["app","editorial","marketing","brutalist"],
    industry: "Music & Dating",
    stack: "Next.js 16 · Tailwind v4 · Lucide · Motion",
    badges: ["Music First", "Taste Matcher", "Zine Aesthetic", "Zero-Skip Records"],
    previewImage: "/templates/riff/preview-1600.webp",
    promptMarkdown: RIFF_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "inesvale",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Ines Vale",
    description: "Photographs of fleeting places, quiet emotions, and everything we almost miss. Fine-art and editorial photography portfolio of Ines Vale.",
    category: "portfolio",
    categories: ["portfolio","editorial","minimalistic"],
    industry: "Fine Art & Editorial Photography",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Monograph Drawer", "Archival Lightbox", "Shutter Carousel", "Field Journal"],
    previewImage: "/templates/inesvale/preview-1600.webp",
    promptMarkdown: INESVALE_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "nicopark",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Nico Park",
    description: "Playful, modular, tactile industrial and digital product design portfolio for independent product designer Nico Park, featuring LOOP personal audio hardware, FORMA workspace, and interactive design experiments.",
    category: "portfolio",
    categories: ["portfolio","app"],
    industry: "Industrial & Product Design",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Lucide · Motion",
    badges: ["Exploded Hardware", "Interactive Audio App", "Tactile Controls", "Asterisk Lab"],
    previewImage: "/templates/nicopark/preview-1600.webp",
    promptMarkdown: NICOPARK_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "poppypatch",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "Poppy Patch",
    description: "Playful, tactile starter kits for growing edible mushrooms at home. Easy to grow, impossible not to love.",
    category: "commerce",
    categories: ["commerce","marketing","minimalistic","gradient","food"],
    industry: "Food & Agriculture",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Motion",
    badges: ["Tactile UI", "Mushroom Kits", "Interactive Drawer"],
    previewImage: "/templates/poppypatch/preview-1600.webp",
    promptMarkdown: POPPYPATCH_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "razorline",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "RAZORLINE",
    description: "Uncompromising velocity. Engineered rebellion. Direct-to-consumer launch flagship for the RAZORLINE RL-01 performance running series.",
    category: "commerce",
    categories: ["commerce"],
    industry: "Performance Footwear & Athletics",
    stack: "Next.js 16 · React 19 · Tailwind v4 · Lucide",
    badges: ["Hollow-Cavity Sole", "Telemetry HUD", "Kinetic Typography", "Cart Drawer"],
    previewImage: "/templates/razorline/preview-1600.webp",
    promptMarkdown: RAZORLINE_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "nexus",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "nexus",
    description:
      "High-contrast organic and highly creative marketing agency website with tactile clay sculptures, hand-drawn botanical illustrations, and editorial serif typography.",
    category: "marketing",
    categories: ["marketing","editorial","studio"],
    industry: "Marketing & Creative Agency",
    stack: "Next.js 16 · React 19 · Motion",
    badges: ["Clay Sculptures", "Botanical Art", "Editorial Serif"],
    previewImage: "/templates/nexus/preview-1600.webp",
    promptMarkdown: NEXUS_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "starriot",
    createdAt: "2026-11-02",
    hasDownload: true,
    title: "STAR RIOT",
    description: "Disco fever. Future sounds. Zero ordinary nights. Step into the place where the dance floor becomes the whole universe.",
    category: "marketing",
    categories: ["marketing","gradient"],
    industry: "Nightlife & Music",
    stack: "Next.js 16 · React 19 · Motion · Lucide",
    badges: ["Scroll Showcase", "Interactive Equalizer", "Guestlist Generator"],
    previewImage: "/templates/starriot/preview-1600.webp",
    promptMarkdown: STARRIOT_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "zeno",
    createdAt: "2026-11-03",
    hasDownload: true,
    title: "ZENO.",
    description: "ZENO is an independent creative practice building identities, campaigns, and digital experiences for brands ready to challenge convention.",
    category: "portfolio",
    categories: ["portfolio", "studio", "editorial"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/zeno/preview-1600.webp",
    promptMarkdown: ZENO_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "penumbra",
    createdAt: "2026-11-03",
    hasDownload: true,
    title: "PENUMBRA",
    description: "Architecture, after dark. An independent architectural lighting design practice shaping how spaces are seen, felt, and remembered through light.",
    category: "studio",
    categories: ["studio", "editorial", "minimalistic"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/penumbra/preview-1600.webp",
    promptMarkdown: PENUMBRA_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "lenus",
    hasDownload: true,
    createdAt: "2026-11-03",
    title: "LENUS",
    description: "Reality is just the start. A creative studio with a procedural optical lens, explodable assembly, focus controls and an accessible still preview.",
    category: "3d",
    categories: ["3d", "studio"],
    industry: "Creative Studio & Immersive Experiences",
    stack: "Next.js 16 · React 19 · Three.js · TypeScript · Tailwind CSS",
    badges: ["Procedural Optics", "Interactive Assembly", "Physical Glass", "Accessible Fallback"],
    previewImage: "/templates/lenus/preview-1600.webp",
    promptMarkdown: LENUS_PROMPT,
    model: "GPT-6.1 Sol",
  },
];

export const SAVEPOINT_PROMPT = `# Rebuild SAVEPOINT. — Every cartridge holds a world.

Build a complete, isolated fictional game archive at \`/savepoint\` in Next.js App Router, React, TypeScript and Tailwind v4. Use imperative Three.js, GSAP with ScrollTrigger and Zustand. Read the installed Next.js documentation before using its APIs. Do not use React Three Fiber or Drei. All source belongs in \`src/app/(savepoint)/\`; imports must be installed packages or relative imports contained in that route group. Every interactive component, SavepointApp.tsx and page.tsx starts with \`'use client';\`. Keep the layout a server component for fonts and metadata.

This is an imaginary collection, not a store, emulator or playable game service. Use no checkout, trailer, download or licensing claims. Build all five sections and the reversible physical game-detail interaction. Every control must work and every game record must be complete.

## Assets

Reuse the supplied assets, unchanged, from \`/templates/savepoint/\`. The six hardware references are \`deck-01-three-quarter.png\`, \`deck-01-front.png\`, \`deck-01-slot-detail.png\`, \`cartridge-shell-front.png\`, \`cartridge-shell-three-quarter.png\` and \`cartridge-shell-rear.png\`. For every game ID in the complete catalog below, the label is \`label-<id>.png\` and the matching world plate is \`world-<id>.webp\`. All 26 originals are required. Preserve label aspect ratios; never substitute generic artwork or remote photos. Put the icon, generated textures and previews in the same public directory, with the gallery preview at \`/gallery/savepoint.webp\`.

## Visual direction

Dark, tactile, editorial and spacious. Use charcoal #121419, deep #0B0D12, surfaces #1B1F28 and #252934, warm white #F2F0E8, muted #A9ADB7, thin warm-white rules at 15% opacity, and functional acid lime #CDF266. Violet #7971B7 and coral #F47D62 are secondary accents. The ten approved worlds supply the color. Load Space Grotesk for display, IBM Plex Mono for utility and Plus Jakarta Sans for body through next/font/google, with system fallbacks. No generic SaaS feature grids, neon backgrounds, fake CRT noise or split headline/illustration hero.

## Section 01 — The archive

Header: SAVEPOINT. wordmark; working ARCHIVE, THE DECK, MANIFEST and INDEX anchors; status \`10 WORLDS / 01 CONSOLE\`. Center the heading \`EVERY CARTRIDGE / HOLDS A WORLD.\` above \`Ten strange little universes. One console. Pick a cartridge and press start.\`

Render a real infinite rail of thirty physical cartridges using one reusable shell factory. Show the active cover raised and turned outward at center, with neighboring spines spreading apart. Give each game its real artwork, crisp title band, accent and readable spine. Render realistic matte polymer, soft lighting and contact shadows. A floating index damps toward an integer target, wraps without gaps and drives spread, opening and caption direction. Provide previous/next buttons, keyboard arrows, raycast selection, horizontal drag/swipe with a six-pixel click threshold, and horizontal wheel browsing. Vertical scrolling must stay native. Clicking an inactive spine selects; clicking the active cover boots. Drag release only snaps. Keep React updates out of the frame loop.

Below: index, title, year, genre, \`BOOT THIS GAME ↗\`, \`CHOOSE A WORLD. INSERT TO BEGIN.\`, navigation instructions and \`SCROLL TO DISCOVER ↓\`. Keep the whole hero centered and usable in one viewport, including a 390×844 phone.

## Procedural hardware and physical boot

Use the img2threejs workflow against all six reference renders to construct \`createDeck01Model.ts\` and \`createCartridgeModel.ts\`; preserve staged geometry and reference comparisons, semantic parts, materials, anchors and assembly controls. DECK/01 is the approved low charcoal wedge with an inclined wide landscape screen, real recessed rear/top slot, four front controls, vent ribs, seam and lime LED. Never replace it with an upright monitor. The universal shell has a recessed front label, grip marks, rear screws, seam and connector tongue.

Console dimensions: width 2.4, depth 2.745, front height about .30, rear 1.08. Slot local width .99, depth .18, entrance y=1.075 and z=-1.05, floor y=.76, dock y=.84, alignment y=1.55. Expose Object3D slotEntrance, slotAlignment, slotFullyInserted and screenPlane anchors. Transform anchors to world space before interpolating cartridge position and quaternion. These coordinates must agree with actual modeled geometry.

One main scene owns the rail, active cartridge, console and camera. Choreograph archive → extracting → console-entering → aligning → inserting → booting → screen-expanding → game-detail. Retreat neighboring objects and pull the camera back during extraction so the moving cartridge stays framed. Align directly above the aperture, seat the connector down its vertical axis, and clip only the active shell below the cavity rim. Wake the physical screen with READING ROM and WORLD FOUND telemetry plus the correct world art. Project all four screen-plane corners into viewport coordinates; expand the semantic HTML takeover from that actual quadrilateral. Never open detail by a fake unrelated image swap.

Support SKIP INTRO, early Escape cancellation, reverse physical ejection, repeated boot/return cycles, focus restoration, reduced motion, \`?game=<id>\` deep links and browser Back/Forward. The dialog uses the matching world plate, large title, metadata, tagline, full description, WORLD NOTES and ARCHIVE DATA, with working previous/next world and BACK TO ARCHIVE actions. Trap focus, make background sections inert and lock body scrolling while busy. Dispose timelines, listeners, observers, frame loops, geometries, materials and textures on unmount. WebGL failure must preserve an accessible image archive and boot/back controls.

## Section 02 — Hardware interlude

Heading \`ONE CONSOLE. INFINITE DETOURS.\` Use a lightweight imperative secondary canvas with the same DECK/01 factory. Provide four real camera/callout presets: \`01 / INCLINED WIDE APERTURE\`, \`02 / TOP-LOADING SLOT CAVITY\`, \`03 / TACTILE DECK CONTROLS\`, \`04 / VENTED POLYMER CHASSIS\`. Show a downward alignment guide in the slot view and a working diagnostic wireframe toggle. Pair this studio with all three approved deck references and cartridge front/rear studies. Pause rendering with IntersectionObserver offscreen; render only on invalidation or camera motion. Own and dispose its resources independently of the primary scene. Supply a reference-image fallback if unavailable.

## Section 03 — Manifesto

Heading \`THE BEST WORLDS DON'T ASK YOU TO HURRY.\` Write a short, thoughtful essay about curiosity, self-contained worlds, physical-media rituals and memory slots. Layer cropped Mossheart and Deep Current world plates next to the text with small archive annotations. Scope restrained GSAP ScrollTrigger clipped-line reveals and subtle image parallax to this section; reduced motion shows everything immediately. Keep the continuous charcoal background and generous editorial rhythm.

## Section 04 — Complete catalog

Heading \`FIND YOUR NEXT DETOUR.\` List all ten games as open artwork/editorial rows, with actual world art, a smaller matching label, SVP-01 through SVP-10, year, genres and hook. Stack rows on mobile. Filters: ALL (ten); EXPLORATION (Lost Signal, Mossheart, Deep Current); MYSTERY & HORROR (Dead Channel, Ghost Frequency); ACTION & ARCADE (Turbo Saints, Neon Ruins, Sunken Arcade); STRATEGY & FANTASY (Mossheart, Moon Relay, Paper Kingdom). Expose selection using aria-pressed and announce the result count.

Every row has working SELECT ON SHELF and INSERT & BOOT actions. Select the correct shortest wrapped target and scroll/focus the archive. For boot, wait for scrolling to reach the stage and for the physical rail to settle, then run the full insertion sequence. Do not use arbitrary timeouts or directly jump to detail. A new browse gesture cancels a pending request.

## Section 05 — Footer and cursor

Heading \`YOUR NEXT WORLD IS WAITING.\` Provide \`RETURN TO THE CARTRIDGES ↑\`, which scrolls to the hero and focuses its boot control. Footer contains SAVEPOINT., \`10 ARCHIVED WORLDS / REVISION 01\`, \`AN IMAGINARY COLLECTION, BUILT TO BE EXPLORED\`, the four working anchors and a clearly fictional copyright note. Add a fine-pointer-only cursor enhancement: understated outline ring, smaller over spines and acid-lime BOOT pill over the active cover. Keep native cursor and visible semantic actions; never show it on touch or make it necessary.

## Release requirements

Use relative route-local imports and public template asset URLs. Include DESIGN.md, this complete rebuild prompt, icon and gallery previews. Register the template in the gallery and copy-bundle metadata with all runtime dependencies. Run \`npm run check\`, copy-bundle generation, TypeScript, \`npm run test\` and \`npx playwright test tests/e2e/savepoint.spec.ts\`. Verify 1920×1080, 1366×768, 1024×768, 768×1024 and 390×844, keyboard-only use, touch, reduced motion, filters, all anchors, history, context recovery and repeated physical boot/eject. Require zero page errors, hydration warnings, missing media or horizontal overflow. Record real results and model evidence in VERIFICATION.md and MILESTONE_STATUS.json.

## Complete game catalog

Use the following records verbatim as the runtime content source. Artwork URLs point to the approved local files.


\`\`\`json
[
  {
    "id": "lost-signal",
    "title": "Lost Signal",
    "year": 1998,
    "genre": [
      "Sci-fi",
      "Exploration",
      "Puzzle"
    ],
    "accent": "#8BAAF7",
    "hook": "A distant transmission draws a lone explorer into a forgotten planetary observatory.",
    "tagline": "Some messages were never meant to be answered.",
    "description": "Beyond the mapped edge of the system, an abandoned observatory has begun transmitting again. Cross silent canyons, restore forgotten relays, and uncover who \\u2014 or what \\u2014 is still listening.",
    "worldNotes": [
      "The observatory was built to record the sky. Its final log contains a voice from beneath the planet.",
      "Every relay restores a fragment of a conversation that began before the station existed."
    ],
    "indexNumber": "01",
    "archiveSpecs": {
      "catalogCode": "SVP-01 / 98",
      "romCapacity": "64 MEGABIT MASK ROM",
      "saveBattery": "SRAM + LITHIUM CELL (3 SLOTS)",
      "perspective": "ISOMETRIC / FIXED TELEMETRY"
    },
    "labelUrl": "/templates/savepoint/label-lost-signal.png",
    "worldUrl": "/templates/savepoint/world-lost-signal.webp"
  },
  {
    "id": "mossheart",
    "title": "Mossheart",
    "year": 1996,
    "genre": [
      "Fantasy",
      "Adventure"
    ],
    "accent": "#9EBC7B",
    "hook": "Ancient machinery sleeps beneath a forest that remembers everything.",
    "tagline": "The roots remember your name.",
    "description": "Follow a wandering seedkeeper into the green machinery beneath an ancient woodland. Mend forgotten engines without breaking the living roots that have made them home.",
    "worldNotes": [
      "Trees archive their memories in rings of copper and sap. Read the oldest trunks to find paths that have vanished.",
      "Repair changes the forest rather than resetting it; each awakened machine earns its place in the canopy."
    ],
    "indexNumber": "02",
    "archiveSpecs": {
      "catalogCode": "SVP-02 / 96",
      "romCapacity": "32 MEGABIT MASK ROM",
      "saveBattery": "EEPROM (2 GARDENS)",
      "perspective": "TOP-DOWN / HAND-PAINTED"
    },
    "labelUrl": "/templates/savepoint/label-mossheart.png",
    "worldUrl": "/templates/savepoint/world-mossheart.webp"
  },
  {
    "id": "turbo-saints",
    "title": "Turbo Saints",
    "year": 1999,
    "genre": [
      "Arcade",
      "Racing"
    ],
    "accent": "#F58A5C",
    "hook": "Chase sunset, speed and the final finish line across impossible highways.",
    "tagline": "One last lap before the sun goes out.",
    "description": "Race a crew of roadside legends across highways suspended over a burning sea. Trade clean corners for dangerous shortcuts as the sunset clock counts down the final championship.",
    "worldNotes": [
      "Each driver carries a cassette recorded for someone waiting at the finish. The radio reveals their stories between races.",
      "Roads fold through abandoned toll booths, coastal flyovers and the ruins of a city built around speed."
    ],
    "indexNumber": "03",
    "archiveSpecs": {
      "catalogCode": "SVP-03 / 99",
      "romCapacity": "96 MEGABIT MASK ROM",
      "saveBattery": "EEPROM / LAP RECORDS",
      "perspective": "CHASE CAMERA / ARCADE"
    },
    "labelUrl": "/templates/savepoint/label-turbo-saints.png",
    "worldUrl": "/templates/savepoint/world-turbo-saints.webp"
  },
  {
    "id": "dead-channel",
    "title": "Dead Channel",
    "year": 2001,
    "genre": [
      "Horror",
      "Mystery"
    ],
    "accent": "#D45E66",
    "hook": "A broadcast from a town erased from every map refuses to go silent.",
    "tagline": "Stay tuned. Stay inside.",
    "description": "A late-night television repair leads you to a town absent from every map. Follow its emergency broadcasts through empty rooms and discover why every screen is showing tomorrow.",
    "worldNotes": [
      "The broadcast schedule is the only reliable clock in town. Missing a program changes what waits outside.",
      "Domestic spaces repeat with subtle errors: an extra door, a photograph turned around, a voice one room ahead."
    ],
    "indexNumber": "04",
    "archiveSpecs": {
      "catalogCode": "SVP-04 / 01",
      "romCapacity": "128 MEGABIT MASK ROM",
      "saveBattery": "SRAM (1 TRANSMISSION)",
      "perspective": "FIXED CAMERA / ANALOGUE"
    },
    "labelUrl": "/templates/savepoint/label-dead-channel.png",
    "worldUrl": "/templates/savepoint/world-dead-channel.webp"
  },
  {
    "id": "moon-relay",
    "title": "Moon Relay",
    "year": 1997,
    "genre": [
      "Puzzle",
      "Strategy"
    ],
    "accent": "#D9C68E",
    "hook": "Reconnect a silent lunar network one brilliant circuit at a time.",
    "tagline": "A small light. A very long way home.",
    "description": "Route power across a stranded lunar communications network. Balance fragile circuits, moving shadows and limited reserves to carry one final message back to Earth.",
    "worldNotes": [
      "Sunlight travels slowly across the crater floor, turning safe routes into frozen gaps.",
      "Every station holds a handwritten message from its former operator; reconnecting them assembles a shared farewell."
    ],
    "indexNumber": "05",
    "archiveSpecs": {
      "catalogCode": "SVP-05 / 97",
      "romCapacity": "24 MEGABIT MASK ROM",
      "saveBattery": "EEPROM / 12 CIRCUITS",
      "perspective": "ORTHOGRAPHIC / GRID"
    },
    "labelUrl": "/templates/savepoint/label-moon-relay.png",
    "worldUrl": "/templates/savepoint/world-moon-relay.webp"
  },
  {
    "id": "neon-ruins",
    "title": "Neon Ruins",
    "year": 2002,
    "genre": [
      "Action",
      "Platformer"
    ],
    "accent": "#B58AF5",
    "hook": "Carry a forbidden signal across the rooftops of a collapsing neon city.",
    "tagline": "Keep the signal moving.",
    "description": "Leap between unstable towers in a city dismantling itself at dawn. A stolen transmitter is your only weapon, opening routes through the electric ghosts of its infrastructure.",
    "worldNotes": [
      "The skyline is a circuit diagram. Redirecting current can save a platform and darken an entire neighborhood.",
      "Billboards preserve fragments of a language the city has ordered its residents to forget."
    ],
    "indexNumber": "06",
    "archiveSpecs": {
      "catalogCode": "SVP-06 / 02",
      "romCapacity": "128 MEGABIT MASK ROM",
      "saveBattery": "FLASH / CHECKPOINTS",
      "perspective": "SIDE-SCROLLING / PARALLAX"
    },
    "labelUrl": "/templates/savepoint/label-neon-ruins.png",
    "worldUrl": "/templates/savepoint/world-neon-ruins.webp"
  },
  {
    "id": "paper-kingdom",
    "title": "Paper Kingdom",
    "year": 1995,
    "genre": [
      "Tactical",
      "Fantasy"
    ],
    "accent": "#D99B79",
    "hook": "Rewrite the fate of a kingdom folded from maps, letters and memories.",
    "tagline": "Every fold changes the story.",
    "description": "Command a tiny court across maps that fold into mountains and letters that become bridges. Rewrite a disputed inheritance with careful tactics and the memories hidden in the margins.",
    "worldNotes": [
      "Units carry histories on their reverse sides. Turning a soldier over can reveal a diplomat.",
      "Rain is the kingdom\\u2019s oldest enemy; protecting an archive may matter more than holding a fortress."
    ],
    "indexNumber": "07",
    "archiveSpecs": {
      "catalogCode": "SVP-07 / 95",
      "romCapacity": "16 MEGABIT MASK ROM",
      "saveBattery": "SRAM / 3 CHRONICLES",
      "perspective": "ISOMETRIC / TURN-BASED"
    },
    "labelUrl": "/templates/savepoint/label-paper-kingdom.png",
    "worldUrl": "/templates/savepoint/world-paper-kingdom.webp"
  },
  {
    "id": "deep-current",
    "title": "Deep Current",
    "year": 2000,
    "genre": [
      "Underwater",
      "Exploration"
    ],
    "accent": "#64C1C2",
    "hook": "Descend beyond the last charted depth in a fragile research vessel.",
    "tagline": "There is still light below.",
    "description": "Pilot a fragile survey vessel past the last marked contour on the ocean floor. Listen to the hull, ration your power and follow an impossible light into the deep.",
    "worldNotes": [
      "Sonar reveals architecture where geology should be. No two survey passes return the same shape.",
      "The cabin is a small refuge: a thermos, a notebook and a window that becomes a mirror as you descend."
    ],
    "indexNumber": "08",
    "archiveSpecs": {
      "catalogCode": "SVP-08 / 00",
      "romCapacity": "96 MEGABIT MASK ROM",
      "saveBattery": "SRAM / DIVE LOG",
      "perspective": "FIRST-PERSON / SONAR"
    },
    "labelUrl": "/templates/savepoint/label-deep-current.png",
    "worldUrl": "/templates/savepoint/world-deep-current.webp"
  },
  {
    "id": "ghost-frequency",
    "title": "Ghost Frequency",
    "year": 2003,
    "genre": [
      "Rhythm",
      "Mystery"
    ],
    "accent": "#B4A2F3",
    "hook": "Decode the city hidden between music, static and midnight transmissions.",
    "tagline": "Somewhere between stations, a city listens.",
    "description": "Tune a pirate receiver to rhythms that reveal a second city after midnight. Follow missing musicians through its stations and reconstruct the song that keeps its streets from disappearing.",
    "worldNotes": [
      "Each district occupies a different band of the spectrum. Their melodies overlap at places the map cannot show.",
      "Silence is a deliberate note; listening without playing can reveal an entirely different route."
    ],
    "indexNumber": "09",
    "archiveSpecs": {
      "catalogCode": "SVP-09 / 03",
      "romCapacity": "128 MEGABIT MASK ROM",
      "saveBattery": "FLASH / MIX TAPES",
      "perspective": "SIDE VIEW / RHYTHMIC"
    },
    "labelUrl": "/templates/savepoint/label-ghost-frequency.png",
    "worldUrl": "/templates/savepoint/world-ghost-frequency.webp"
  },
  {
    "id": "sunken-arcade",
    "title": "Sunken Arcade",
    "year": 1994,
    "genre": [
      "Surreal",
      "Platformer"
    ],
    "accent": "#F2A57C",
    "hook": "Beneath the waves, every arcade cabinet opens another dream.",
    "tagline": "One more coin. One more dream.",
    "description": "Explore a drowned amusement hall where each glowing cabinet opens a pocket universe. Collect forgotten tokens and follow the tide toward the machine still waiting for its first player.",
    "worldNotes": [
      "The water never reaches the screens. Their glow draws tiny schools of fish through the abandoned aisles.",
      "Dreams borrow pieces from neighboring games, turning familiar platforms into shifting conversations."
    ],
    "indexNumber": "10",
    "archiveSpecs": {
      "catalogCode": "SVP-10 / 94",
      "romCapacity": "16 MEGABIT MASK ROM",
      "saveBattery": "PASSWORD / TOKEN LEDGER",
      "perspective": "SIDE-SCROLLING / DREAM LOGIC"
    },
    "labelUrl": "/templates/savepoint/label-sunken-arcade.png",
    "worldUrl": "/templates/savepoint/world-sunken-arcade.webp"
  }
]
\`\`\`
`;

export const AUVEN_PROMPT = "# Rebuild AUVEN — standalone landing page\n\nRecreate the supplied AUVEN experience as one complete, self-contained HTML document at /auven. The canonical source is public/downloads/auven.html, imported from AUVEN_Standalone_Experience.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nA premium outsourcing partner combining elite global talent with seamless operational integration. The people behind what's next: a silk-inspired fullscreen depth-map hero, interactive capability explorer, team culture showcase, engagement model selector, and operational process framework.\n\n## Page structure\nSilk depth-map hero, marquee ticker, editorial introduction, interactive capabilities explorer, people and culture gallery, engagement model selector, five-stage operational framework, business impact metrics, trust indicators, and contact connection form.\n\n## Visual system\nPreserve the original composition and typography: system sans-serif, Georgia serif accents, and monospaced technical labels. Use the supplied palette: #0a151e, #111f2a, #060e14, #a2aeb6, #d7b698, #f0d7bd, #f0eee9, #e2dfd8. Preserve the original inline WebP imagery and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve the capability tab switcher with animated stats and images, interactive model selector cards, mobile drawer menu, and locally handled inquiry submission. The connection form must explicitly confirm that no message was sent without a backend.\n\nRetain the fullscreen depth-map WebGL silk canvas with pointer response, masked headline rises, staggered section reveals, ticker marquee, hover image zoom, and subtle smooth transitions. Preserve the original reduced-motion and coarse-pointer fallbacks.\n\n## Integration and verification\nServe the same document at /auven and /downloads/auven.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

export const NEMA_PROMPT = "# Rebuild NEMA — standalone landing page\n\nRecreate the supplied NEMA experience as one complete, self-contained HTML document at /nema. The canonical source is public/downloads/nema.html, imported from NEMA_Transparent_Cloud_Footer.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nA fictional conversational AI workspace for questions that become ideas, research, and creative projects. Think out loud. Go further: an editorial AI workspace combining a live conversation shell, interactive artifact studio, spatial workbench, structured research dossiers, and curated collections.\n\n## Page structure\nInteractive conversation hero, marquee ticker, editorial statement, artifact chapter with step progression, spatial workbench with draggable cards, dark research dossier, travel collection showcase with sidecard, interactive project map, prompt slips, transparent pricing table, FAQ accordion, cloudscape finale, and accessible modal dialog.\n\n## Visual system\nPreserve the original composition and typography: Arial/Helvetica sans-serif, Georgia serif italic accents, and Courier New monospace labels. Use the supplied palette: #f8f2ea, #f3ece4, #342d46, #756b7e, #e67c61, #b7cdb7, #e8d9e5, #dcd3d0, #fffdfb. Preserve the original inline WebP imagery, cloudscape backgrounds, and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve the interactive conversation input and prompt chips, draggable workbench cards, research tab switcher, artifact viewer dialog, interactive map stage with connected svg nodes, collection selector, and local newsletter form. All forms must explicitly state that no details are submitted or stored.\n\nRetain smooth in-view entrance reveals, spinning orbit motifs, floating sticker transforms, ticker marquee, hover card tilts, and dialog transitions. Preserve the original reduced-motion and coarse-pointer branches.\n\n## Integration and verification\nServe the same document at /nema and /downloads/nema.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

export const VELORA_PROMPT = "# Rebuild VELORA — standalone landing page\n\nRecreate the supplied VELORA experience as one complete, self-contained HTML document at /velora. The canonical source is public/downloads/velora.html, imported from VELORA_Standalone_Experience.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nA fictional instant global money transfer app. Money moves. You don't wait: centered copy framing a sticky interactive globe, live currency converter, seamless transfer flow breakdown, and corridor coverage map.\n\n## Page structure\nSticky globe hero runway, live exchange rates and transfer calculator, interactive 4-step transfer flow, human story showcase, app features split, corridor coverage map, security FAQ accordion, fee transparency overview, final CTA scene, footer, and sign-up dialog modal.\n\n## Visual system\nPreserve the original composition and typography: Trebuchet MS and Avenir Next type stacks, and SFMono monospace labels. Use the supplied palette: #06131c, #081925, #0d2631, #8bf4bc, #7ce9e7, #ccff9b, #f4fbf8, #a4bbc5. Preserve the original inline WebP imagery and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve the live exchange calculator with dynamic currency conversion and currency swap, flow stage step switcher, corridor selector with speed estimates, security FAQ accordion, and native HTML dialog signup modal with local success message. The signup modal must explicitly state that no information is sent or saved.\n\nRetain the sticky scroll-linked globe shell with orbit canvas, scroll progress indicator, pulse indicators, hover card elevations, tab transitions, and smooth modal entrances. Preserve the original reduced-motion and coarse-pointer branches.\n\n## Integration and verification\nServe the same document at /velora and /downloads/velora.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

RAW_TEMPLATES.push({ slug: "savepoint", createdAt: "2026-11-04", hasDownload: true, title: "SAVEPOINT.", description: "Ten strange little universes. One console. A tactile cartridge archive with a physical insertion ritual.", category: "3d", categories: ["3d", "editorial"], industry: "Independent Games", stack: "Next.js 16 · React 19 · Three.js · GSAP · Tailwind v4", badges: ["Procedural 3D", "Physical Boot", "Interactive Archive"], previewImage: "/templates/savepoint/preview-1600.webp", promptMarkdown: SAVEPOINT_PROMPT, model: "GPT-6.1 Sol High" });

export const WAYPOINT_PROMPT = `# Prompt: rebuild "Waypoint" (direct career outreach & pipeline deck with parallax, 4 bento widgets & rolling odometer)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** career outreach and pipeline landing page for **Waypoint** (\`"Pitch with intention. Land the offer."\`) at \`/waypoint\` inside \`src/app/(waypoint)/\`, using **GSAP (\`gsap\` + \`@gsap/react\` + \`ScrollTrigger\`)** and **Phosphor Icons (\`@phosphor-icons/react\`)**. Install \`npm i next react react-dom gsap @gsap/react @phosphor-icons/react\`. Keep the unit self-contained inside \`src/app/(waypoint)/\` with supplied WebP artwork in \`public/templates/waypoint/\` and zero external network dependencies.

**Central visual concept:** A calm, high-trust editorial flight deck for senior software engineers and product designers set on a light pastel-brown canvas (\`#EDE6DF\` / \`#F5EFEB\`) with crisp white cards (\`#FFFFFF\`), obsidian/charcoal ink (\`#121417\` / \`#2B2F38\`), warm bronze hero/featured accents (\`#836953\`), and four pastel status tints (sage \`#D8EADF\`, sky \`#DBE8FA\`, apricot \`#FCE8DC\`, lavender \`#ECE6F6\`). The experience pairs GSAP ScrollTrigger scrub/pinning chapters (\`Hero\`, \`ProductPanorama\`, \`ProductStory\`, \`InterludeSection\`, \`PaperTrail\`) with a tabbed 4-widget interactive bento lab + live pipeline (\`BentoGrid\` + \`HeroDashboard\`), a Monthly/Annual rolling odometer pricing section (\`PricingSection\`), FAQ accordion, early-access waitlist card, deep colophon footer (\`#16181D\`), and an accessible \`<dialog>\` workspace preview (\`WorkspaceDialog\`).

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"Waypoint — Direct Career Outreach & Pipeline Deck"\`, description \`"Waypoint turns unstructured job hunting into an intentional, visual career pipeline for senior software engineers and product designers."\`, viewport \`themeColor: "#EDE6DF"\`, \`html\` \`lang="en"\` with \`scroll-smooth\`, \`body\` \`.wyp-body bg-[#EDE6DF] text-[#121417] antialiased overflow-x-hidden selection:bg-[#DBE8FA] selection:text-[#121417]\`, plus \`<noscript>\` rule forcing \`[data-reveal]\` visible.
- **Palette (\`waypoint.css\` \`@theme\` & component accents):**
  - Grounds & surfaces: \`--color-wyp-canvas: #ede6df\`, \`--color-wyp-hero: #f5efeb\`, \`--color-wyp-surface-tint: #e5ddd4\`, \`--color-wyp-card: #ffffff\`, \`--color-wyp-card-subtle: #faf8f5\`, border \`--wyp-line: #d8d0c5\`, plus warm topographic/paper stops (\`#F3EDE5\`, \`#F2D9B5\`, \`#F1CFAE\`, \`#E8BA8C\`, \`#E7C39D\`, \`#D9B591\`, \`#D5B591\`, \`#D1B08C\`, \`#D0AC84\`, \`#CFBAA6\`, \`#C6A989\`, \`#C6A17E\`, \`#C3B5AA\`, \`#BDA48B\`, \`#BCAA98\`, \`#B99A7C\`, \`#A88D75\`).
  - Obsidian/slate inks & bronze emphasis: \`--color-wyp-obsidian: #121417\`, \`--color-wyp-charcoal: #2b2f38\`, \`--color-wyp-slate: #666e7d\`, \`#535964\`, \`#302B28\`, \`#23201E\`, \`#171919\`, \`#171C1C\`, \`#000000\`, hero accent \`"Land the offer."\` & featured \`Professional\` pricing card \`#836953\` (hover CTA \`#6A5240\`).
  - Pastel status pairs: \`--color-wyp-sage: #d8eadf\` / \`#216143\`, \`--color-wyp-sky: #dbe8fa\` / \`#1E4F94\` (also \`:focus-visible\` outline), \`--color-wyp-apricot: #fce8dc\` / \`#8A3E1B\`, \`--color-wyp-lavender: #ece6f6\` / \`#4B3878\`, and colophon footer \`--color-wyp-colophon: #16181d\`.
- **Typography & Easing (\`layout.tsx\` & \`waypoint.css\`):** Load \`Plus_Jakarta_Sans\` (\`--font-jakarta\` → \`--font-display\`, \`--font-body\`) and \`JetBrains_Mono\` (\`--font-jetbrains\`) via \`next/font/google\` (\`latin\`, \`display: "swap"\`). Easing tokens: \`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)\`, \`--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)\`, \`--ease-smooth: cubic-bezier(0.16, 1, 0.3, 1)\`, \`--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)\`.

## Layout & Architecture

- **Root Orchestrator (\`WaypointApp.tsx\`):** Wraps \`<div className="wyp-page">\` inside \`<Motion>\` (global GSAP ScrollTrigger choreography), rendering a skip link (\`.wyp-skip-link\` to \`#main-content\`), fixed \`SiteHeader\` (with \`MobileNav\` focus-trapped mobile dialog), \`<main id="main-content">\` sequencing 9 sections (\`Hero\`, \`ProductPanorama\`, \`ProductStory\`, \`InterludeSection\`, \`BentoGrid\`, \`PaperTrail\`, \`PricingSection\`, \`FaqSection\`, \`ConversionCard\`), \`Footer\`, and \`WorkspaceDialog\` (listening globally for \`a[href='#get-started']\`, \`a[href='#signin']\`, and \`[data-dialog-title]\`).
- **Responsive Breakpoints:** Desktop \`1200px\` \`.wyp-container\` (\`calc(100% - 96px)\`), \`1024px\` height/width threshold for pinned \`ProductStory\`, \`860px\`/\`640px\` stacking for \`InterludeSection\`, and \`320px–1920px\` overflow-free flow.

## Sections

1. **Fixed Glass Header & Mobile Dialog (\`SiteHeader.tsx\`, \`MobileNav.tsx\`)** — \`fixed top-0 z-40 h-16\` blurred bar (\`bg-[#F5EFEB]/85\`) with \`Logo\`, 4 nav links (\`Features\` \`#features\`, \`Pipeline\` \`#pipeline\`, \`Pricing\` \`#pricing\`, \`FAQ\` \`#faq\`), \`"Sign in"\` (\`#signin\`) + \`"Start free"\` (\`#get-started\`) dialog triggers, and \`MobileNav\` (\`role="dialog"\`, \`aria-label="Mobile navigation"\`, focus wrap on \`Tab\` + close on link click).
2. **Pastel Horizon Hero & Concept Deck (\`Hero.tsx\`)** — Section \`#top\` with \`.wyp-hero-landscape\` parallax layer, two-line \`[data-hero-line]\` headline (\`"Pitch with intention."\` in \`#121417\`, \`"Land the offer."\` in \`#836953\`), \`"Start your pipeline"\` & \`"Explore the flight deck"\` CTAs, and \`#pipeline\` \`.wyp-hero-deck\` displaying \`SuppliedArtwork\` \`id={1}\` (\`waypoint-01-hero-dashboard\`).
3. **Concept Artwork Panorama (\`ProductPanorama.tsx\`)** — Section \`#overview\` (\`"Find your bearings"\`, \`"Your search, in one place."\`) with 4 interactive tabs (\`The bigger picture\` \`id: 9\`, \`The details, together\` \`id: 3\`, \`Small things, considered\` \`id: 6\`, \`A change of scenery\` \`id: 7\`), \`01 / 04\` counter, and Previous/Next concept artwork buttons.
4. **Pinned 4-Beat Workflow Story (\`ProductStory.tsx\`)** — Section \`#story\` (\`"From first pitch to real momentum."\`) pinning \`.wyp-story-canvas\` on \`(min-width: 1024px) and (min-height: 720px)\` across 4 beats (\`01 Prepare\` \`id: 5\`, \`02 Navigate\` \`id: 2\`, \`03 Connect\` \`id: 4\`, \`04 Own it\` \`id: 6\`) with progress selector buttons and \`.wyp-mobile-story-visual\` inline cards on mobile/reduced motion.
5. **Topographic Route Interlude (\`InterludeSection.tsx\`)** — Section \`#wpv-interlude\` with \`WAYPOINT\` outline watermark, \`"40° 43′ 55.3″ N / THE WAY FORWARD"\` marker, chapter HUD, and scroll-scrubbed SVG \`strokeDashoffset\` + moving \`dotRef\` along \`getPointAtLength(totalLength * progress)\`.
6. **Tabbed Feature Bento Lab & Live Pipeline (\`BentoGrid.tsx\`, \`HeroDashboard.tsx\`)** — Section \`#features\` with an accessible 4-tab switcher (\`Interview radar\`, \`Pipeline\`, \`Privacy\`, \`Replies\` supporting \`ArrowLeft\`/\`ArrowRight\`/\`Home\`/\`End\` + \`"All tools"\` reset) over 4 interactive micro-widgets (\`CalendarWidget\`, \`KanbanWidget\`, \`EncryptionWidget\`, \`ReplyFeedWidget\`) plus the full interactive \`HeroDashboard\` (\`[data-parallax]\`, clickable company cards advancing stages + \`"Reset"\` button).
7. **Scroll-Scrubbed Paper Trail (\`PaperTrail.tsx\`)** — Section \`#paper-trail\` with word-opacity scrub (\`"Every conversation has a next step."\`), \`[data-route-line]\` scaleY timeline across 3 stages (\`First pitch\` Oct 22, \`A real conversation\` Oct 28, \`The next chapter\` Nov 05), stacked notes (\`SuppliedArtwork\` \`id={10}\`), and Next/Previous note buttons.
8. **Pricing Grid & Rolling Odometer (\`PricingSection.tsx\`, \`PricingCard.tsx\`, \`OdometerCounter.tsx\`)** — Section \`#pricing\` (\`"Transparent while you search."\`) with sliding \`Monthly Billing\` / \`Annual Billing\` (\`Annual savings\`) switch driving \`OdometerCounter\` (\`$0\` \`Starter\`, \`$28\` ↔ \`$22\` \`Professional\` in \`#836953\`, \`$58\` ↔ \`$48\` \`Studio & Coaching\`).
9. **FAQ Accordion, Early Access & Colophon Footer (\`FaqSection.tsx\`, \`ConversionCard.tsx\`, \`Footer.tsx\`, \`WorkspaceDialog.tsx\`)** — Section \`#faq\` (4 questions, first open), \`#early-access\` email validation card (\`placeholder="Enter your personal work email"\`, \`Join early access\`, local confirmation + 6 selectable employer pills \`Linear\`, \`Stripe\`, \`Figma\`, \`Anthropic\`, \`Vercel\`, \`Airbnb\`), \`#16181D\` colophon footer (\`Product\`/\`Company\`/\`Resources\`/\`Legal\` opening \`WorkspaceDialog\` info mode + oversized \`"waypoint"\` watermark), and native \`<dialog className="wyp-dialog">\` with \`containDialogFocus\` and \`Escape\`/backdrop close.

## Interactive Mechanics & Logic

- **Pure Modules (\`lib/parallaxMath.ts\`, \`lib/pipelineState.ts\`, \`lib/pricingMath.ts\`, \`lib/dialogFocus.ts\`):**
  - \`calculateParallaxOffset(scrollY, maxOffset = 110, factor = 0.22)\`: returns \`0\` for \`scrollY <= 0\`, otherwise \`Math.min(scrollY * factor, maxOffset)\`.
  - \`INITIAL_PIPELINE\` (\`linear\`, \`stripe\` in \`pitched\`; \`figma\` in \`in_review\`; \`vercel\` in \`panel_round\`; \`anthropic\` \`$420k Total Comp\` in \`offer_stage\`), \`advanceCardStage(pipeline, cardId)\` (immutably cycles \`pitched → in_review → panel_round → offer_stage → pitched\`), and \`countByStage(pipeline)\`.
  - \`calculatePlanPrice(plan, cadence)\`: \`starter\` (\`$0\` \`/ permanent free\`), \`pro\` (\`$28\` monthly / \`$22\` annual), \`studio\` (\`$58\` monthly / \`$48\` annual); \`formatOdometerDigits(amount)\` splits digits for \`OdometerCounter\` (\`translateY(-numIndex * 10%)\`).
- **4 Bento Sandboxes:** \`CalendarWidget\` (November Week 45 grid; days \`5\` Anthropic, \`8\` Linear, \`12\` Figma with per-day completion checkboxes), \`KanbanWidget\` (click + HTML5 drag-and-drop across 4 \`[data-kanban-stage]\` columns), \`EncryptionWidget\` (\`E2EE Active\` / \`Client-Only Decrypt\` ↔ \`Unsealed\` / \`Plaintext Cached\` toggle), and \`ReplyFeedWidget\` (\`+ Simulate Inbound\` cycling \`Elena Rostova\` / \`Karri Saarinen\` / \`Dylan Field\` with expandable thread previews).

## Motion & Fallbacks

- **GSAP ScrollTrigger & Parallax (\`Motion.tsx\`, \`ProductStory.tsx\`, \`useParallax.ts\`):** \`Motion\` wraps animations in \`gsap.matchMedia()\` for \`(prefers-reduced-motion: no-preference)\`, animating \`[data-hero-line]\`, \`.wyp-hero-deck\` clip-path, \`.wyp-hero-landscape\` \`y: 65\`, \`[data-panorama]\` clip-path scrub, \`[data-word]\` opacity scrub, \`[data-route-line]\` \`scaleY\`, \`[data-stack-note]\` \`y: 55\`, and refreshing on \`document.fonts.ready\` + \`ResizeObserver\`.
- **Reduced Motion & No-JS:** Under \`prefers-reduced-motion: reduce\`, \`useParallax\` returns \`0\`, \`InterludeSection\` locks route to \`100%\`, \`ProductStory\` skips pinning and exposes all 4 \`.wyp-mobile-story-visual\` blocks, and \`OdometerCounter\` disables vertical roll while all 4 bento widgets remain interactive.

## Assets, Structure & Verification

- **Files (\`src/app/(waypoint)/\`):** \`layout.tsx\`, \`waypoint/{page.tsx,WaypointApp.tsx,waypoint.css,icon.svg,opengraph-image.tsx}\`, \`waypoint/hooks/useParallax.ts\`, \`waypoint/lib/{dialogFocus,parallaxMath,parallaxMath.test,pipelineState,pipelineState.test,pricingMath,pricingMath.test}.ts\`, and \`waypoint/components/{AccordionItem,BentoGrid,ConversionCard,FaqSection,Footer,Hero,HeroDashboard,InterludeSection,Logo,MobileNav,Motion,OdometerCounter,PaperTrail,PricingCard,PricingSection,ProductPanorama,ProductStory,SiteHeader,SuppliedArtwork,WorkspaceDialog}.tsx\` + \`components/bento/{CalendarWidget,EncryptionWidget,KanbanWidget,ReplyFeedWidget}.tsx\`.
- **Public Assets (\`public/templates/waypoint/\`):** \`waypoint-01-hero-dashboard\` through \`waypoint-10-journal-workspace\` (\`800\` & \`1600\` \`.webp\`), \`topographic-800/1600.webp\`, \`hero-bg.webp/.jpg\`, \`hero-bg-1920.webp\`, and \`preview-1600.webp\`.
- **Unit & E2E Tests:** \`parallaxMath.test.ts\`, \`pipelineState.test.ts\`, and \`pricingMath.test.ts\` verify offset clamping, immutable stage cycling, and monthly/annual pricing math; \`tests/e2e/waypoint.spec.ts\` exercises hero artwork & live board advance/reset, artwork gallery switching, all 4 bento widgets + keyboard lab tabs + calendar checkbox persistence, story beats, paper trail + employer pills, odometer pricing flip, FAQ accordion, early-access & \`WorkspaceDialog\` \`Escape\`/focus restoration, mobile nav focus trap, \`320px–1920px\` overflow checks, and \`reducedMotion: "reduce"\`.
`;

RAW_TEMPLATES.push(
  {
    slug: "auven",
    title: "AUVEN",
    description: "A premium outsourcing partner combining elite global talent with seamless operational integration.",
    category: "saas",
    categories: ["saas", "marketing"],
    industry: "Global Talent & Operations",
    badges: ["Standalone HTML", "Depth-Map Shader", "Interactive Capabilities"],
    createdAt: "2026-11-08",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/auven/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: AUVEN_PROMPT,
  },
  {
    slug: "nema",
    title: "NEMA",
    description: "A fictional conversational AI workspace for questions that become ideas, research, and creative projects.",
    category: "ai",
    categories: ["ai"],
    industry: "Conversational AI & Creative Tools",
    badges: ["Standalone HTML", "AI Workspace", "Spatial Canvas"],
    createdAt: "2026-11-08",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/nema/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: NEMA_PROMPT,
  },
  {
    slug: "velora",
    title: "VELORA",
    description: "A fictional instant global money transfer app concept with interactive rates, sticky globe visual, and currency exchange calculator.",
    category: "app",
    categories: ["app", "saas"],
    industry: "Fintech & Global Payments",
    badges: ["Standalone HTML", "Currency Calculator", "Interactive Globe"],
    createdAt: "2026-11-08",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/velora/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: VELORA_PROMPT,
  },
  {
    slug: "strata",
    createdAt: "2026-11-05",
    hasDownload: true,
    title: "STRATA",
    description: "Contemporary ceramic vessels. A study of earth, form, and considered living with interactive material finishes.",
    category: "commerce",
    categories: ["commerce", "editorial", "minimalistic"],
    industry: "Ceramics & Contemporary Objects",
    stack: "HTML · CSS · JavaScript",
    badges: ["Standalone HTML", "Ceramic Study", "Material Showcase"],
    previewImage: "/templates/strata/preview-1600.webp",
    promptMarkdown: STRATA_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "pitchlane",
    createdAt: "2026-11-05",
    hasDownload: true,
    title: "Pitchlane",
    description: "From the first idea to the final slide. A richly interactive product concept for AI-powered presentation design.",
    category: "deck",
    categories: ["deck", "saas", "ai"],
    industry: "AI & Presentation Design",
    stack: "HTML · CSS · JavaScript",
    badges: ["Standalone HTML", "Interactive Deck", "Slide Motion"],
    previewImage: "/templates/pitchlane/preview-1600.webp",
    promptMarkdown: PITCHLANE_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "khora",
    createdAt: "2026-11-05",
    hasDownload: true,
    title: "KHORA",
    description: "A subterranean geothermal sanctuary carved into volcanic basalt. Descend through chambers of stone, steam and water.",
    category: "editorial",
    categories: ["editorial", "minimalistic"],
    industry: "Architecture & Wellness",
    stack: "HTML · CSS · JavaScript",
    badges: ["Standalone HTML", "Subterranean Journey", "Editorial Motion"],
    previewImage: "/templates/khora/preview-1600.webp",
    promptMarkdown: KHORA_PROMPT,
    model: "GPT-6 Astra Max",
  },
  {
    slug: "arcsignal",
    createdAt: "2026-11-06",
    hasDownload: true,
    title: "Arc & Signal",
    description: "Connect models, agents, tools, and data in one orchestration layer built for clarity, control, and scale.",
    category: "ai",
    categories: ["ai", "saas", "3d", "gradient"],
    industry: "Enterprise AI & Infrastructure",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Procedural 2.5D Core", "Continuous Signal", "Interactive Control Plane"],
    previewImage: "/templates/arcsignal/preview-1600.webp",
    promptMarkdown: ARCSIGNAL_PROMPT,
    model: "Gemini 4 Argon High",
  },
  {
    slug: "waypoint",
    createdAt: "2026-11-05",
    hasDownload: true,
    title: "Waypoint",
    description: "The direct career outreach and pipeline deck for senior engineers and designers.",
    category: "saas",
    categories: ["saas", "app", "minimalistic", "editorial"],
    industry: "Career & Recruiting",
    stack: "Next.js 16 · React 19 · Tailwind v4",
    badges: ["Continuous Parallax", "Playable Bento", "Rolling Odometer", "Zero-Knowledge Encryption"],
    previewImage: "/templates/waypoint/preview-1600.webp",
    promptMarkdown: WAYPOINT_PROMPT,
    model: "Gemini 3.8 Flash High",
  },
  {
    slug: "aurel",
    createdAt: "2026-11-06",
    hasDownload: true,
    title: "AUREL",
    description: "An exploration of precision, permanence, and the art of making time. Discover AUREL Collection 01 — The Origin.",
    category: "gsap" as TemplateCategory,
    categories: ["gsap" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/aurel/preview-1600.webp",
    promptMarkdown: AUREL_PROMPT,
    model: "Gemini 4 Argon High",
  }
);

export const CIRRO_PROMPT = "# Rebuild CIRRO — standalone landing page\n\nRecreate the supplied CIRRO experience as one complete, self-contained HTML document at /cirro. The canonical source is public/downloads/cirro.html, imported from CIRRO_Standalone_Experience.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nAn independent creative growth studio combining strategy, inventive creative, and a culture of experimentation. Growth is engineered: service selectors, case-study dialogs, a six-step method, and a configurable growth lab turn the studio story into an experiment.\n\n## Page structure\nPhotographic hero, manifesto, services, featured work, project gallery, method, growth lab, about, and contact.\n\n## Visual system\nPreserve the original composition and typography: system sans-serif, Georgia serif accents where present, and monospaced technical labels. Use the supplied palette: #0a1b14, #10291d, #173b2b, #d3ff61, #f4f5ef, #e7ede4, #0c1b14, #9fb4a7, #a5c3fc. Preserve the original inline imagery and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve the service selector, FUSE/NORTH/HUSH project dialogs, budget slider, creative and channel selectors, signal recalculation, mobile menu, and local inquiry preview. The inquiry must explicitly say that no message was sent.\n\nRetain the hero and footer WebGL light fields, masked heading entrances, staggered reveals, sticky method progression, hover states, and pointer response. Preserve the original reduced-motion and coarse-pointer branches.\n\n## Integration and verification\nServe the same document at /cirro and /downloads/cirro.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

export const OROVA_PROMPT = "# Rebuild OROVA — standalone landing page\n\nRecreate the supplied OROVA experience as one complete, self-contained HTML document at /orova. The canonical source is public/downloads/orova.html, imported from OROVA_Editorial_Reimagined.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nAn independent creative practice exploring identity, objects, imagery, and the spaces in between. We make it matter: a sculptural optical lens and editorial project studies frame an independent creative practice through form, color, space, gesture, identity, and object.\n\n## Page structure\nTypographic hero, manifesto, six selected projects, pinned stories, expertise, approach, studio, and contact.\n\n## Visual system\nPreserve the original composition and typography: system sans-serif, Georgia serif accents where present, and monospaced technical labels. Use the supplied palette: #f5f0e7, #e7ded1, #d4c2b0, #1b1e1c, #696964, #d4cec4, #3146be, #f0ab92. Preserve the original inline imagery and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve the six project buttons and native project-viewer dialog with previous/next navigation, expertise controls, mobile drawer, and contact action. Keep the contact action as the supplied concept interaction without inventing a backend.\n\nRetain the original optical-lens WebGL shader, pointer response, masked hero typography, project hover effects, staggered reveals, and three-chapter pinned image wipes with progress indicators. Preserve mobile and reduced-motion fallbacks.\n\n## Integration and verification\nServe the same document at /orova and /downloads/orova.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

export const VYRA_PROMPT = "# Rebuild VYRA — standalone landing page\n\nRecreate the supplied VYRA experience as one complete, self-contained HTML document at /vyra. The canonical source is public/downloads/vyra.html, imported from VYRA_Standalone_Experience.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas/WebGL, and browser APIs without npm dependencies or external asset requests.\n\n## Concept\nA sound-design concept with sculptable frequency fields, interactive presets, and a visual studio for shaping ideas. Sound you can shape: procedural wave fields become a hands-on visual sound studio with adjustable texture, intensity, spread, motion, and character.\n\n## Page structure\nWave-field hero, manifesto, interactive studio, features, frequency chapter, preset library, process, pricing, and waitlist finale.\n\n## Visual system\nPreserve the original composition and typography: system sans-serif, Georgia serif accents where present, and monospaced technical labels. Use the supplied palette: #f5f7fb, #edf2f8, #111b32, #101a31, #64718a, #d9e0ec, #39c9dd, #77ebed, #8488f4, #b9f4e7. Preserve the original inline imagery and procedural artwork rather than substituting unrelated media.\n\n## Interactions and motion\nPreserve Harmonic Drift, Glass Tide, Pulse Mesh, and Afterimage presets; Flow/Focus/Fray character selection; intensity/spread/motion sliders; field reset; library filters and previous/next controls; monthly/yearly pricing; mobile menu; and locally validated waitlist feedback. No signup data is submitted or saved.\n\nRetain the procedural hero field, animated studio canvas, scroll-linked feature selection, frequency-line transformations, process progress, library movement, and tactile control states. Keep the original background-tab, viewport, and reduced-motion guards.\n\n## Integration and verification\nServe the same document at /vyra and /downloads/vyra.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.\n";

export const TOURNE_PROMPT = "# TOURNE: hand-turned vessels, made to order\n\nBuild an isolated Next.js 16 / React 19 / TypeScript / Tailwind v4 landing page at `/tourne` for a fictional pottery studio in Tacoma, Washington. Use `three` (WebGL) and `lenis`. Everything lives in `src/app/(tourne)/` and imports only npm packages or its own files (no `@/` aliases). CSS class prefix `tn-`.\n\n## Central idea\nThe wheel turns and clay rises under your hands, so the page is a real-time 3D lathe. Scrolling pulls a lump of clay into a vessel, draggable handles reshape its profile, glazes recolour it, and the same state feeds the collection and the order form.\n\n## Palette (only these hex values, tints via `color-mix()`)\nbone `#F4EEE3` (page), oat `#E9DFCE` (tint), clay `#A8492D` (the only accent), soot `#1F1A17` (ink and dark slabs), umber `#6B5E54` (muted text), celadon `#8FB5A0` (rare accent on dark slabs and glaze), porcelain `#FFFDF8` (cards). The 3D vessel's glaze and clay colours are content colours and live in `tourne/vessel/`.\n\n## Type\nFraunces (display, `SOFT` 100, opsz 144), DM Sans (body), DM Mono (readouts), through `next/font/google` with distinct CSS variables. Fluid `clamp()` sizes. Geometry is heavily curved: pills and 28 to 48 px radii. Background uses slowly drifting organic blobs.\n\n## Sections\n1. Fixed pill header: logo, nav with a sliding active pill, magnetic \"Reserve a slot\" CTA, mobile full-screen menu opening with a circle clip-path, focus trap, Escape to close. Compresses after 80 px, hides on scroll down.\n2. Hero: \"Shape it. We throw it.\" with a CSS keyframe load sequence, count-up stats (11,482 pieces, 1,305 °C), a live \"Wheel 62 rpm\" readout, an SVG moon jar over drifting blobs.\n3. Workshop (signature): sticky stage with a 3D wheel and three steps. Throw: a 230 svh block whose scroll progress pulls the lump into the vessel and speeds the wheel. Shape: SVG profile editor with four width handles (lip, neck, belly, foot) and a height bar, pointer drag plus arrow keys, live spec (height, width, volume). Glaze: six glazes.\n4. Studio: glaze marquee, four process steps with drawn rules, two potter portraits (placeholders until generated), facts with count-ups.\n5. Forms: five forms (Moon Jar, Tall Ewer, Tea Bowl, Bud Vase, Storage Crock) as tilt cards with pointer spotlight and sibling dimming; \"Put it on the wheel\" loads the form.\n6. Order: sticky summary of the live vessel with a quote, floating-label form (name, email, postcode, note), shake on invalid, loading, then a choreographed success stamp with a hashed reference. No network request.\n7. Footer.\n\n## The mechanic\n`vessel/profile.ts`: five control radii at height fractions `[0, .38, .68, .87, 1]` joined by Catmull-Rom, sampled to 44 points and passed to `THREE.LatheGeometry` (96 segments). `throwParams(target, t)` blends a `LUMP` profile into the target; `t = easeOutQuint(sectionProgress(...))`. `volumeMl` integrates πr² over the inner wall (5.5 mm wall). `vesselReducer` clamps parameters and handles `set`, `form`, `glaze`, `reset`. Scroll values go to a ref and CSS custom properties from one rAF loop, never React state.\n\n3D rules: dynamic import; start on idle for fine pointers and on tap for touch; never mount under reduced motion; pause off-screen and in hidden tabs; DPR capped at 1.5; dispose everything; context loss falls back to the server-rendered SVG poster.\n\n## Motion\nOrganic / analog, expressive. Verbs: breathe, unfurl. Tokens in `@theme` (`--ease-out`, `--ease-out-expo`, `--ease-in-out`, `--ease-spring`, `--dur-instant` 90 to `--dur-hero` 1200 ms, `--reveal-shift`, `--stagger`). At least four reveal types (mask-rise words, clip-path wipes, drawn rules, staggered scale cascades, count-ups). Buttons wipe, roll their label and press to `scale(.97)` with a spring release. Hide pre-reveal states only under `prefers-reduced-motion: no-preference` and ship a `<noscript>` override. Reduced motion: everything visible, no ambient loops, no WebGL. At most three ambient loops in view.\n\n## Quality bar\nOne `h1`, landmarks, labelled sliders and radio group, visible focus, AA contrast. Unit tests for motion math, vessel profile and reducer, order validation and content. Playwright spec for the signature interaction, form, keyboard and reduced motion. Register in the six gallery locations, add `docs/image-prompts/tourne.md` and a DESIGN.md with the motion map.\n";

RAW_TEMPLATES.push(
  {
    slug: "cirro",
    title: "CIRRO",
    description: "An independent creative growth studio combining strategy, inventive creative, and a culture of experimentation.",
    category: "studio",
    categories: ["studio", "marketing"],
    industry: "Creative Agency & Growth Marketing",
    badges: ["Standalone HTML", "Growth Lab", "Interactive Case Studies"],
    createdAt: "2026-11-07",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/cirro/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: CIRRO_PROMPT,
  },
  {
    slug: "orova",
    title: "OROVA",
    description: "An independent creative practice exploring identity, objects, imagery, and the spaces in between.",
    category: "editorial",
    categories: ["editorial", "studio", "portfolio"],
    industry: "Creative Practice & Art Direction",
    badges: ["Standalone HTML", "Editorial Portfolio", "Optical Lens Shader"],
    createdAt: "2026-11-07",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/orova/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: OROVA_PROMPT,
  },
  {
    slug: "vyra",
    title: "VYRA",
    description: "A sound-design concept with sculptable frequency fields, interactive presets, and a visual studio for shaping ideas.",
    category: "app",
    categories: ["app", "saas"],
    industry: "Music & Sound Design",
    badges: ["Standalone HTML", "Interactive Sound Fields", "Preset Library"],
    createdAt: "2026-11-07",
    hasDownload: true,
    stack: "HTML · CSS · JavaScript",
    previewImage: "/templates/vyra/preview-1600.webp",
    model: "Gemini 4 Argon High",
    promptMarkdown: VYRA_PROMPT,
  }
);

RAW_TEMPLATES.push({
  slug: "tourne",
  title: "TOURNE",
  description: "A pottery studio where you sculpt a vessel on a real-time 3D wheel: scroll to pull the clay, drag the profile, choose the glaze, then order it.",
  category: "3d",
  categories: ["3d", "commerce"],
  industry: "Ceramics & Pottery",
  badges: ["Lathe Configurator", "Scroll-Pulled Clay", "Procedural 3D"],
  createdAt: "2026-11-08",
  hasDownload: true,
  stack: "Next.js 16 · React 19 · Three.js · Lenis · Tailwind v4",
  previewImage: "/templates/tourne/preview-1600.webp",
  model: "Claude Sonnet 5.5 Low",
  promptMarkdown: TOURNE_PROMPT,
});

RAW_TEMPLATES.push(
  {
    slug: "kairok",
    createdAt: "2026-11-08",
    hasDownload: true,
    title: "KAIRO K",
    description: "See beyond the expected. An interactive cinematic product experience and optical exploration for the fictional KAIRO K-01 mirrorless camera concept.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/kairok/preview-1600.webp",
    promptMarkdown: KAIROK_PROMPT,
    model: "Gemini 4 Argon High",
  }
);

RAW_TEMPLATES.push({
  slug: "patchbay",
  createdAt: "2026-11-08",
  hasDownload: true,
  title: "PATCHBAY",
  description: "A developer portfolio that re-routes itself. Plug into Web, Full-stack, AI, or UX/UI to re-compose the page around that discipline.",
  category: "portfolio" as TemplateCategory,
  categories: ["portfolio" as TemplateCategory],
  industry: "Developer Portfolio & Software Engineering",
  stack: "Next.js 16 · React 19 · Lenis · Tailwind v4",
  badges: ["Role Switcher", "Spring Physics", "Signal Flow"],
  previewImage: "/templates/patchbay/preview-1600.webp",
  promptMarkdown: PATCHBAY_PROMPT,
  model: "Claude Sonnet 5.5 Low",
});

export const RADIUS_PROMPT = "# RADIUS — Every street is yours\n\nBuild an isolated Next.js 16 / React 19 / TypeScript landing-page template for RADIUS, an electric urban bicycle. The public gallery path is `/templates/radius`; keep template code within `src/app/(radius)/`, use relative imports, and prefix CSS classes `rd-`. The primary action is **Build your ride**. This is a product concept: do not invent range, speed, weight, price, stock, availability, service guarantees, or a real transaction.\n\n## Central idea\n\nA bike is built for the way its rider moves, so a diagonal urban billboard unfolds into a technical build sheet with a consistent bicycle side profile. Industrial product-document details meet street typography. Mood: kinetic, precise, urban, tactile, optimistic.\n\n## Visual system\n\n- Chalk `#F3F0E8`: main paper and light text.\n- Gunmetal `#272B32`: text, hairlines, dark fields.\n- Tangerine `#F26836`: primary action and directional accents, with gunmetal text.\n- Technical blue `#244BA8`: billboard, blueprint field and route study, with chalk text.\n- Ice mint `#B8E9DD`: occasional contrast, route pin and feedback.\n- Exo 2 italic 600/800/900 for large display type, Space Grotesk for body and interface, IBM Plex Mono for engineering labels. Load through `next/font/google` with distinct variables.\n- Draw the original mark as an outlined wheel with one diagonal radius. Use sharp edges, clipped diagonal planes, technical rule lines and restrained graphic overlays.\n\n## Sections\n\n1. Sticky header with a wordmark, in-page navigation, build CTA, accessible mobile menu and scroll progress rail.\n2. A full-height diagonal billboard: “Every street is yours.”, the complete bicycle, oversized fragmented background type, a circular wheel-height selector, and links to the builder and model breakdown. On mobile, keep the whole bike visible.\n3. Model breakdown: technical profile on a blueprint grid, compact detail strips and the supplied angled product photograph.\n4. Build Your Ride: a matched-angle transparent bicycle in graphite, tangerine or cream; city or gravel tires; independent rear rack, basket and lights; reset and live text summary. Represent tires and accessories with aligned SVG overlays. The supplied accessory images are standalone objects and are not pre-aligned. Maintain the same canvas and mounting geometry for every finish. Keep the previous finish visible beneath an interruptible incoming wipe.\n5. A street-plan surface study with a native keyboard-operable range slider, city/mixed/rough presets, an illustrated route and tire diagram. Clearly label it as illustrative rather than a performance test.\n6. Rider photograph and close details of the frame and tire.\n7. Fit and care guidance in accessible native accordions, with general suggestions only.\n8. Illustrated interest form with name/email validation and a clearly labeled local preview. On success state explicitly that nothing was sent or saved; do not perform network requests or save personal data.\n9. A parts-outline footer with navigation and back-to-top link.\n\n## Motion and accessibility\n\nMotion is precise and kinetic; the verbs are **wipe** and **lock**. The signature moment is the diagonal hero field flattening into the model sheet as the visitor scrolls. Use an interruptible CSS entrance, individual headline masks, image wipes, drawn rules and modest rises. State and hover feedback should be quick and deliberate; avoid perpetual wheel rotation. Use a single passive, requestAnimationFrame-throttled scroll scheduler; update only the affected elements and stop changing the hero once its scroll progress is complete.\n\nThe form may remount after the success state, so newly inserted reveal elements must also be observed. Under reduced motion, show all content immediately and remove positional movement. Without JavaScript, show the finished page and static bicycle/route, disable controls that require a script, and explain why. Use real semantic buttons, radios, checkboxes, slider, labels and focus indicators. All controls work by keyboard and touch; prevent horizontal overflow at 320px.\n\n## Assets and verification\n\nUse the ten supplied source images documented in `docs/image-prompts/radius.md`. Process them via `npm run images -- radius` to responsive local WebP/AVIF variants, preserving alpha and product geometry. User-supplied provenance and unspecified licensing must remain documented. Render the side finishes at their shared 3:2 aspect ratio. Do not imply the illustrative SVG accessory layers are photographs.\n\nRegister the route, palette, media, copy bundle, gallery item, expected gallery tests and shared e2e path. Capture the actual hero for the gallery preview. Unit-test configurator state, terrain mapping, form validation and scroll math; browser-test the builder, form retry, keyboard slider, mobile menu, overflow, scroll handoff, reduced motion and no-JavaScript states. Run the repository's isolation, palette and media checks, tests, TypeScript and Playwright.\n";

RAW_TEMPLATES.push({
  slug: "radius",
  createdAt: "2026-11-09",
  hasDownload: true,
  title: "RADIUS",
  description: "An electric urban bicycle concept that unfolds from a street billboard into an interactive build sheet.",
  category: "commerce",
  categories: ["commerce"],
  industry: "Urban Mobility & Cycling",
  stack: "Next.js 16 · React 19 · TypeScript · CSS",
  badges: ["Bike Configurator", "Technical Editorial", "Local Demo"],
  previewImage: "/templates/radius/preview-1600.webp",
  promptMarkdown: RADIUS_PROMPT,
  model: "GPT-6.1 Terra Max",
});

RAW_TEMPLATES.push(
  {
    slug: "glyphwork",
    createdAt: "2026-11-09",
    hasDownload: true,
    title: "GLYPHWORK",
    description: "Experimental Swiss-modernist independent type foundry and live variable typography laboratory.",
    category: "brutalist" as TemplateCategory,
    categories: ["brutalist"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/glyphwork/preview-1600.webp",
    promptMarkdown: GLYPHWORK_PROMPT,
    model: "Gemini 4 Argon High",
  }
,
  {
    slug: "holloway",
    createdAt: "2026-11-09",
    hasDownload: true,
    title: "HOLLOWAY",
    description: "Objects for the spaces we live in. Explore the HOLLOWAY modular furniture collection and interactive architectural room-design studio.",
    category: "studio" as TemplateCategory,
    categories: ["studio"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/holloway/preview-1600.webp",
    promptMarkdown: HOLLOWAY_PROMPT,
    model: "Gemini 4 Argon High",
  }
);

export const DAYMARK_PROMPT = `﻿# Prompt: rebuild "DAYMARK" (architectural sunlight study & illustrative residential solar page)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** editorial residential solar landing page for **DAYMARK** (\`"◒ DAYMARK"\`, \`"A brighter way to power home."\`) at \`/daymark\` inside \`src/app/(daymark)/\`, using **zero external animation, chart, or icon libraries**—the interactive SVG sun-path arc, dynamic shadow polygon, warm-light multiply overlay, scroll-linked study, and native \`<dialog>\` consultation flow run purely in React + TypeScript + CSS. Install \`npm i next react react-dom\`. Keep the unit self-contained inside \`src/app/(daymark)/\` with supplied photography in \`public/assets/daymark/\` and zero external network requests.

**Central visual concept:** An architectural daylight study rather than a hard-sell solar calculator. The hero cuts a diagonal \`clip-path\` photograph behind a copper solar arc (\`Track\`), leading into a \`180vh\` sticky sun-path instrument (\`#study\`) where visitors scrub or step from \`06:00\` to \`18:00\` in 15-minute increments, toggle seasonal elevation curves (\`Spring\`, \`Summer\`, \`Autumn\`, \`Winter\`), and inspect three qualitative roof zones (\`01 Main roof\`, \`02 West wing\`, \`03 East edge\`). All readouts explicitly state that the study is illustrative and never invent energy or savings figures.

## Brand & Tokens

- **Positioning & Metadata (\`layout.tsx\`):** Title \`"DAYMARK — A brighter way to power home"\`, description \`"An illustrative study in sunlight and residential solar design."\`, \`html\` \`lang="en"\`.
- **Palette (\`daymark.css\` scoped under \`.dm\`):**
  - \`--paper: #F0E8D9\` (limestone warm paper canvas, button ink, active zone outline, and native \`<dialog>\` background)
  - \`--ink: #252821\` (graphite primary ink, dark \`#factors\` canvas, roof zone markers, shadow polygon fill at \`0.15\` opacity, and footer/dialog accents)
  - \`--copper: #C46D48\` (solar arc stroke & halo, section kickers, ruled dividers, warm multiply overlay \`.dm-warm\`, and \`#consultation\` invite background)
  - \`--blue: #2C4EEA\` (primary CTA fill \`.dm-button\`, \`:focus-visible\` \`3px\` outline, active study tab/season/zone highlight, and time slider \`accent-color\`)
  - \`--sun: #F6D873\` (SVG sun core circle fill and \`.dm-noscript\` banner background)
- **Typography (\`daymark.css\`):** System editorial grotesk stack \`Arial, Helvetica, sans-serif\` for \`.dm\`, \`Georgia, serif\` (\`font-weight: 400\`, \`-0.065em\` tracking) on italicized \`<em>\` display phrases inside \`h1\`/\`h2\`, and \`ui-monospace, monospace\` (\`10px\`–\`11px\`, \`0.05em\`–\`0.08em\` tracking) for kickers, nav items, section headers, factor labels, and coordinates.

## Layout & Architecture

- **Single-Page Client Module (\`sections/DaymarkPage.tsx\`):** \`page.tsx\` renders \`<DaymarkPage />\`, which encloses \`<noscript>\` guidance (\`.dm-noscript\`), sticky/top \`.dm-nav\` header (\`68px\`, \`"◒ DAYMARK"\`, \`01 / SUN\` \`#study\`, \`02 / ROOF\` \`#approach\`, \`03 / PLAN\` \`#factors\`, \`"LET’S TALK ↗"\` \`#consultation\`), 6 main architectural bands (\`Hero\`, \`SunPathStudy\`, \`Approach\`, \`ProjectFactors\`, \`FieldJournal\`, \`Consultation\`), and \`.dm-footer\` (\`"◒ DAYMARK"\`, \`"Made for a brighter way of living."\`, \`"FICTIONAL CONCEPT / ILLUSTRATIVE ONLY"\`, \`"BACK TO TOP ↑"\`).
- **Responsive Breakpoints (\`daymark.css\`):** Below \`800px\`, \`.dm-nav-cta\` hides, \`.dm-hero\` stacks the \`60svh\` house image above \`.dm-hero-copy\` without diagonal \`clip-path\`, \`.dm-study\` releases sticky positioning (\`height: auto\`, \`position: static\`), \`.dm-study-grid\` stacks vertically, \`.dm-instrument\` reflows into a 4-column grid, \`.dm-strip\` compresses to \`30px 1fr 80px\`, and \`.dm-factors\` and \`.dm-field\` collapse to \`1fr\`, maintaining \`scrollWidth === 390\` at \`390x844\`.

## Sections

1. **Top Navigation & Diagonal Split Hero (\`DaymarkPage.tsx\`)** — Section \`#top\` (\`height: calc(100svh - 68px)\`, \`min-height: 650px\`) pairing left \`.dm-hero-copy\` (\`"SOLAR, CONSIDERED / 01—04"\`, \`"A brighter way to power home."\`, \`"Explore your roof ↗"\` blue CTA to \`#study\`, \`"See the approach ↗"\` text link to \`#approach\`) with \`.dm-hero-image\` (\`clip-path: polygon(18% 0, 100% 0, 100% 100%, 0 100%)\` over \`/assets/daymark/01-home-hero.webp\`) overlaid with \`<Track minutes={600} />\` and bottom footer strip (\`RESIDENTIAL SOLAR DESIGN\` / \`FOLLOW THE LIGHT ↓\`).
2. **Sticky Daylight & Sun-Path Study (\`SunPathStudy\`)** — \`180vh\` section \`#study\` housing a \`100vh\` sticky \`.dm-study-inner\` frame labeled \`"01 / THE SUN STUDY"\` · \`"ILLUSTRATIVE · NOT A SOLAR ASSESSMENT"\`: left copy (\`"A DAY, IN LIGHT"\`, \`"Every roof has a rhythm."\`) with \`"Daily path"\` / \`"Seasonal variation"\` tabs and 4 season buttons (\`Spring\`, \`Summer\`, \`Autumn\`, \`Winter\`); right \`.dm-study-visual\` over \`01-home-hero.webp\` combining dynamic warm copper overlay (\`.dm-warm\`), dynamic SVG shadow polygon (\`.dm-shadow\`), \`<Track />\` quadratic Bezier arc + sun dot + halo, and 3 clickable circular roof zone pins (\`01\` Main roof at \`63%, 40%\`, \`02\` West wing at \`40%, 50%\`, \`03\` East edge at \`81%, 43%\`); and bottom \`.dm-instrument\` control bar showing daypart (\`MORNING LIGHT\` / \`MIDDAY\` / \`LATE AFTERNOON\`), \`HH:MM\` readout, \`−\`/\`+\` 15-minute step buttons, \`<input type="range" min="360" max="1080" step="15" aria-label="Time of day" />\`, and \`aria-live="polite"\` zone note.
3. **Ruled Architectural Approach (\`#approach\`)** — \`"02 / THE APPROACH"\` · \`"FROM FIRST LIGHT TO A THOUGHTFUL PLAN"\`, \`"A little more considered. Every step of the way."\`, followed by 3 horizontal ruled \`.dm-strip\` rows (\`01 / Survey\` + \`02-roof-aerial.webp\`, \`02 / Shape\` + \`03-solar-detail.webp\`, \`03 / Review\` + \`04-site-visit.webp\`).
4. **Qualitative Project Factors (\`ProjectFactors\`)** — Dark \`--ink\` section \`#factors\` (\`"03 / A STARTING POINT"\`, \`"Consider the whole picture."\`) with 3 native \`<select>\` controls (\`01 / Roof orientation\`: \`South-facing\` / \`East or west-facing\` / \`Not sure yet\`; \`02 / Surrounding shade\`: \`Little shade\` / \`Some shade\` / \`Significant shade\` / \`Not sure yet\`; \`03 / Your priorities\`: \`Everyday living\` / \`Future flexibility\` / \`Understanding options\`) updating the \`aria-live="polite"\` \`"YOUR ILLUSTRATIVE BRIEF"\` readout.
5. **In the Field Editorial Band (\`.dm-field\`)** — Two-column spread pairing \`/assets/daymark/04-site-visit.webp\` (\`680px\` desktop height) with \`"IN THE FIELD / DAYMARK JOURNAL"\`, \`"Good ideas start on the ground."\`, and \`"Meet us at the beginning ↗"\` link to \`#consultation\`.
6. **Consultation Invitation & Native Dialog (\`Consultation\`)** — Copper section \`#consultation\` (\`"04 / THE NEXT CHAPTER"\`, \`"Let’s find your place in the sun."\`, \`"Start a conversation ↗"\`, \`"Fictional service · inquiry demonstration"\`) opening a native \`<dialog className="dm-dialog">\` (backdrop click & \`Escape\` dismissible) containing \`Name\`, \`Email\`, and \`What are you imagining?\` fields and a \`"Preview inquiry ↗"\` button that swaps locally to \`"DEMONSTRATION COMPLETE"\` / \`"Thank you for imagining with us."\` stating \`"Your inquiry was not sent. This is a local demonstration with no backend."\`.

## Interactive Mechanics & Logic

- **Pure Sun-Path Math (\`sun/model.ts\`):**
  - \`sunPosition(minutes, elevation)\`: clamps \`t = Math.max(0, Math.min(1, (minutes - 360) / 720))\` (\`06:00\` = \`360\` to \`18:00\` = \`1080\`) and computes \`{ x: 10 + 80 * t, y: 70 - 52 * elevation * Math.sin(Math.PI * t) }\`.
  - \`formatTime(minutes)\`: zero-pads hours and minutes to \`"HH:MM"\`.
- **Seasonal Elevation, Warmth, Shadow & Scroll Precedence (\`DaymarkPage.tsx\`):**
  - \`seasons = { Spring: 0.82, Summer: 1, Autumn: 0.72, Winter: 0.5 }\` scales both the SVG quadratic path control point \`Q 50 \${70 - 104 * elevation} 90 70\` and \`sunPosition\`.
  - Warmth multiply opacity equals \`0.08 + Math.abs(minutes - 720) / 360 * 0.19\`; shadow polygon shifts \`(720 - minutes) / 120\` horizontally and \`Math.abs(minutes - 720) / 90\` vertically.
  - Scroll listener updates \`--track-scale\` (\`1 - Math.max(0, (progress - 0.85) / 0.15) * 0.9\`) and advances \`minutes\` snapped to 15-minute increments only while \`!manual.current\`; any slider or \`−\`/\`+\` click sets \`manual.current = true\` so manual input always takes precedence.
  - Daypart labels: \`< 660\` (\`"Morning light"\`), \`< 840\` (\`"Midday"\`), \`>= 840\` (\`"Late afternoon"\`).

## Motion & Fallbacks

- **CSS Keyframes & Scroll Reveals (\`daymark.css\`, \`DaymarkPage.tsx\`):** Keyframes \`dm-wipe\` (\`900ms cubic-bezier(.22,1,.36,1)\` diagonal hero reveal), \`dm-rise\` (\`900ms .12s\`), and \`dm-draw\` (\`1.5s\` stroke dashoffset \`150\` → \`0\`). An \`IntersectionObserver\` (\`threshold: 0.12\`) sets \`data-motion="reveal"\` and \`data-visible="true"\` on \`.dm-strip, .dm-field img, .dm-factors > div\`.
- **Reduced Motion & No-Script:** \`@media (prefers-reduced-motion: reduce)\` disables all animations/transitions, unpins \`.dm-study\` (\`height: auto\`, \`.dm-study-inner { position: static }\`), resets \`--track-scale\` transform, and skips observer hiding; \`<noscript>\` shows \`.dm-noscript\` warning banner while keeping all sections legible.

## Assets, Structure & Verification

- **Files (\`src/app/(daymark)/\`):** \`layout.tsx\`, \`daymark/{page.tsx,daymark.css,icon.svg}\`, \`daymark/sections/DaymarkPage.tsx\`, and \`daymark/sun/{model.ts,model.test.ts}\`.
- **Public Assets (\`public/assets/daymark/\`):** \`01-home-hero.webp\`, \`02-roof-aerial.webp\`, \`03-solar-detail.webp\`, \`04-site-visit.webp\`, and \`05-evening-house.webp\`.
- **Unit & E2E Tests:** \`src/app/(daymark)/daymark/sun/model.test.ts\` verifies \`sunPosition\` clamping/midday peak (\`x: 10..90\`, \`y: 18\` at \`720\`) and \`formatTime(735) === "12:15"\`; \`tests/e2e/daymark.spec.ts\` checks \`/templates/daymark\` render, \`"Time of day"\` slider \`900\` → \`"15:00"\`, \`"Seasonal variation"\` → \`"Winter"\`, local inquiry dialog submission (\`"inquiry was not sent"\`), \`ArrowRight\` keyboard step to \`735\`, \`position: static\` + \`scrollWidth === 390\` + \`Escape\` dialog close under \`reducedMotion: "reduce"\`, and \`javaScriptEnabled: false\` noscript visibility.
`;
RAW_TEMPLATES.push({ slug: "daymark", createdAt: "2026-11-09", hasDownload: true, title: "DAYMARK", description: "An architectural sunlight study for a more thoughtful approach to residential solar.", category: "editorial", categories: ["editorial"], industry: "Residential solar", stack: "Next.js 16 · React 19 · TypeScript", badges: ["Interactive study", "Editorial", "Responsive"], previewImage: "/gallery/daymark.webp", promptMarkdown: DAYMARK_PROMPT, model: "GPT-6.1 Terra Max" });

export const GRANDSTAND_PROMPT = "# GRANDSTAND — Tonight begins here\n\nBuild a self-contained Next.js 16 / React 19 / TypeScript repertory-theatre landing page at `/templates/grandstand`. GRANDSTAND is fictional: every production, venue, date, seat, price and receipt is illustrative. No seat is reserved, no money is taken and no personal data is sent.\n\nAn evening begins with a place in the house, so a perforated ticket and a proscenium lead to an interactive theatre seating plan. Use burgundy `#511C2F`, parchment `#F4E7D1`, vermilion `#E45D3D`, teal `#102F38` and lime `#E7F584`. Use Anton for condensed display, DM Sans for body and IBM Plex Mono for utility labels. Repeat ticket perforations, rules, cue numbers and playbill typography throughout.\n\nBuild a masthead with a schedule strip and mobile drawer; a left-hand ticket hero with “Tonight begins here” and a large stage photograph; a scroll-driven curtain and lighting cue; a season with three selectable abstract playbills; the seating plan; an ensemble editorial spread; access information and an illustrated venue map; and a ticket-shaped closing invitation and footer. The primary action is “Choose your seat.”\n\nThe SVG plan contains three named sections, six rows and eight seats in each row. Show distinct available, selected and unavailable states. Allow up to six seats; selecting or removing a seat updates an illustrative total using integer cents. Provide buttons to zoom to a section and a native section/row/seat alternative. The selected production carries into the summary. A native, keyboard-accessible dialog presents a clearly labeled demonstration receipt. Escape closes the dialog and returns focus; reset clears the selection.\n\nMotion is cinematic and precise: cue and reveal. Slide the hero title into place, open the curtain with scroll, wipe between posters and light the chosen seat. Keep all content visible with reduced motion and without JavaScript. Make every interaction work with touch and keyboard, with visible focus and no horizontal overflow down to 320px.\n\nUse the six supplied images documented in `docs/image-prompts/grandstand.md`; process responsive WebP/AVIF variants without upscaling. Draw the seat and venue maps in SVG/CSS and render all program text in HTML. Register the template with the gallery and its palette and media checks. Test seat selection, limits, totals, selected production, keyboard, mobile, reduced motion and the no-JavaScript fallback.\n";
RAW_TEMPLATES.push({ slug: "grandstand", createdAt: "2026-11-09", hasDownload: true, title: "GRANDSTAND", description: "A repertory theatre season with a stage-inspired seat picker and illustrative ticket preview.", category: "editorial", categories: ["editorial"], industry: "Theatre & live performance", stack: "Next.js 16 · React 19 · TypeScript", badges: ["Interactive seat picker", "Theatre editorial", "Local demo"], previewImage: "/gallery/grandstand.webp", promptMarkdown: GRANDSTAND_PROMPT, model: "GPT-6.1 Terra Max" });

export const KINFIELD_PROMPT = "# KINFIELD — Move in your own rhythm\n\nBuild an isolated Next.js and React landing page for KINFIELD, a fictional movement and recovery studio, using the supplied portrait sequence, instructor photographs and studio interior. The page should feel like a tactile contemporary dance program, with bone, olive, aubergine, melon and cocoa, softly rounded image masks and typographic annotations.\n\nBegin with a 23/58/19 triptych: manifesto, movement portrait and editorial ledger. On desktop the portrait opens outward as three coordinated poses change with scroll. On mobile recompose around a single portrait with tappable controls. Follow with a shared practice stage for Grounding, Range and Recovery; a real SVG movement atlas with shoulders, hips and spine; a three-level, nine-routine practice matrix; an illustrative class timetable; two asymmetric instructor stories; a session preview; and a closing invitation.\n\nUse one source of truth for timetable and session selection. Date validation must reject invalid or past dates. Label the timetable and confirmation as a demo with no reservation, availability, payment or data submission. Keep controls accessible by keyboard, pointer and touch; preserve no-JavaScript content and honor reduced motion. Use the locally supplied assets from public/assets/kinfield and scoped kf- styles.\n\nUse Animate UI Effects and a calm spring for restrained, staggered section introductions. Start scene effects when their leading edge is about 30% into the viewport, and give the desktop hero's first pose three times its original scroll lead without changing the motion speed. Keep the GSAP portrait sequence tied directly to native scroll, use a static hero on short desktop viewports and without JavaScript, and keep interactive panels visible and reachable throughout their handoffs. Give each scene its own visible movement: trace the practice annotation, rotate the atlas measurement guides, hinge the timetable strips individually, open the portraits from opposite directions, turn the session sheet gently like a page, and draw the closing arc. All of these must reverse with scrolling and become static under reduced motion.\n";
RAW_TEMPLATES.push({ slug: "kinfield", createdAt: "2026-11-09", hasDownload: true, title: "KINFIELD", description: "A movement studio presented as a tactile portrait study, with an interactive atlas and illustrative session preview.", category: "editorial", categories: ["editorial"], industry: "Movement & wellbeing", stack: "Next.js 16 · React 19 · TypeScript · GSAP · Animate UI", badges: ["Movement Atlas", "Editorial Motion", "Local Demo"], previewImage: "/gallery/kinfield.webp", promptMarkdown: KINFIELD_PROMPT, model: "GPT-6.1 Terra Max" });

export const FRAMEONE_PROMPT = "# FRAME/ONE — Every frame has a story\n\nBuild an isolated Next.js 16 / React 19 / TypeScript director and photographer portfolio at `/templates/frameone`. FRAME/ONE, its four projects, credits and inquiry are fictional. Do not invent real clients, awards or endorsements. The inquiry is a local demonstration and must state that nothing has been sent.\n\nThe central idea: a director discovers a story on a contact sheet, so visitors navigate the portfolio by choosing a frame that expands into a full-viewport film reel and returns to its original location. Use a dense 16-frame sheet with a larger blank exposure for “Every frame has a story.” Include “View the films” and “Start a project.” Frame titles and captions appear as projected subtitles over imagery. Use a slim perforated film-leader rail and a fixed bottom transport; do not make a conventional hero or repeat OROVA's editorial gallery.\n\nUse exactly silver paper `#DED9CF`, deep espresso `#201D1E`, projector red `#B13F32`, muted cyan `#8DA7A9` and cream `#F7F2E9`. Use League Gothic for condensed film-title display, Crimson Pro for editorial body and projected subtitles, and Anonymous Pro for frame counters and controls. Generate only tints from those colors. Repeat perforations, frame counters, red cues, projected captions and leader dividers.\n\nSections: interactive contact sheet; selected widescreen film reel with a desktop sticky scroll scene; nonfiction / fiction / commercial work switcher; staggered screenplay director notes; behind-the-scenes proof sheet; project inquiry; end credits. The projects are Where the Breakwater Ends, The Room Keeps Light, An Object in Daylight and Across the Blue Hour, each explicitly fictional and paired with two consistent stills.\n\nHover or focus a desktop frame for a muted still sequence and a pointer-tracked scanline. Never tilt every contact frame. Selecting a cell uses a transform-only shared-element expansion into an accessible full-viewport viewer, with previous/next, visible transport, director notes, opt-in muted still playback, arrow-key navigation, Escape, focus containment and restoration to the exact source cell. A phone uses a two-column mosaic and never autoplays. With JavaScript disabled, render an accessible list of all project descriptions and keep the page readable.\n\nMotion personality: cinematic analog, with the verbs expose and splice. Use a staggered irregular illumination on load, varied reveal transforms, a scroll-progress line and a small parallax shift in the pinned film. Use magnetic primary controls and restrained pointer-tracked radial illumination plus subtle perspective tilt on supporting proof-sheet elements. Press states compress. State changes use directional splices. Animate continuous movement using transform and opacity, not layout properties. Preserve static, complete content under `prefers-reduced-motion`; disable hover pointer effects on coarse devices. Use the existing browser animation capabilities without adding dependencies.\n\nBuild a client-side inquiry with name, email and project-detail validation, accessible errors, a preparing state and an unsent local confirmation. Do not issue a network request or claim a real message was delivered.\n\nUse the responsive asset helper and the image prompts in `docs/image-prompts/frameone.md`. The user will supply eight cinematic stills, two backstage photographs, a director portrait and grain; until then, render labeled abstract exposures rather than broken images. Process delivered images with `npm run images -- frameone` and review a contact sheet. Provide route metadata, favicon, Open Graph image, gallery registration, copy bundle, design notes, unit tests for navigation/geometry/validation and browser tests for viewer, touch, keyboard, no-JS and reduced motion.\n";
RAW_TEMPLATES.push({ slug: "frameone", createdAt: "2026-11-09", hasDownload: true, title: "FRAME/ONE", description: "A fictional director portfolio navigated through an interactive film contact sheet.", category: "portfolio", categories: ["portfolio", "editorial"], industry: "Film & photography", stack: "Next.js 16 · React 19 · TypeScript · CSS motion", badges: ["Contact sheet", "Film viewer", "Editorial motion"], previewImage: "/gallery/frameone.webp", promptMarkdown: FRAMEONE_PROMPT, model: "GPT-6.1 Terra Max" });

RAW_TEMPLATES.push(
  {
    slug: "forum",
    createdAt: "2026-11-09",
    hasDownload: true,
    title: "FORUM",
    description: "One intelligent system for your contacts, conversations, pipeline, and next move. An OpenLanding interactive product concept.",
    category: "gsap" as TemplateCategory,
    categories: ["gsap" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/forum/preview-1600.webp",
    promptMarkdown: FORUM_PROMPT,
    model: "Gemini 4 Argon High",
  }
,
  {
    slug: "orbitbeyond",
    createdAt: "2026-11-09",
    hasDownload: true,
    title: "ORBIT & BEYOND",
    description: "Standalone cinematic concept experience for ORBIT &amp; BEYOND, a speculative 2045 lunar weekend expedition company in the OpenLanding collection.",
    category: "gsap" as TemplateCategory,
    categories: ["gsap" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/orbitbeyond/preview-1600.webp",
    promptMarkdown: ORBITBEYOND_PROMPT,
    model: "Gemini 4 Argon High",
  }
);

const AERUNE_PROMPT = "# Rebuild AERUNE — make room for better air\n\nBuild a complete, isolated Next.js 16 App Router / React 19 / TypeScript landing template for the fictional AERUNE workplace air intelligence platform. All code imports must stay within `src/app/(aerune)/` or npm packages; install `lenis` for fine-pointer smooth scrolling. The public gallery route is `/templates/aerune` in this repository.\n\nThe central idea is that air changes over the course of a building's day. Give the visitor a three-stop, keyboard-accessible timeline: Arrival 08:30 (620 ppm CO₂, 38 people, 61% airflow), Meeting peak 13:15 (980 ppm, 86 people, 89% airflow), and Evening 18:40 (530 ppm, 12 people, 34% airflow). The selected moment updates the airflow trace, readings, timestamp, and suggested response together. Clearly label all data as an example; never imply real sensor data or make unsupported health claims. Use tested pure functions for bounded indexing, progress math, and inquiry validation.\n\nThe visual system is atmospheric, precise, calm, futuristic, and human. Use these seven colors: night `#101A1D`, paper `#F3EFE5`, porcelain `#FCFAF4`, mist `#C6D8CF`, slate `#A6B3AC`, ember `#ED7546`, forest `#203631`. Make additional tints with `color-mix()`. Use Geist for display and body and Geist Mono for instrument labels, loaded with `next/font/google`. Draw an original open circular airflow mark; include a favicon and 1200×630 Open Graph image.\n\nCompose a dark, generously rounded atmospheric hero with centered headline “Make room for better air.”, a clear product explanation, the action “Explore the demo”, and a layered original dashboard preview. Follow it with an editorial statement, the live timeline, three capability cards and a sensor illustration, a dark three-step process, a workplace story, six useful FAQs, a local inquiry, and a dark typographic footer. Responsive layouts stack in logical reading order. Use SVG contour lines, room grids, timetables and small status signals as the recurring graphic vocabulary. The requested brand board was explicitly waived by the user.\n\nMotion is technical and cinematic, with the verbs scan and focus. The signature moment is the airflow path redrawing as a timeline selection changes the metrics. Choreograph the hero, vary section reveals, draw lines, give cards and actions hover/focus/press states, show scroll progress and use a sticky desktop demo. Use tokenized easing and durations. Keep content visible with JavaScript off and with reduced motion; disable smooth scrolling, parallax and continuous motion for reduced motion and touch. Include visible focus, semantic landmarks, keyboard and mobile navigation, and no horizontal overflow.\n\nThe inquiry validates name and email, shows a preparing state, and then states that this local preview has not been sent or saved. It makes no network request. Media supplied later by the user is documented in `docs/image-prompts/aerune.md`: `hero-atmosphere.png`, `building-at-dusk.png`, and `sensor-detail.png` go in `assets/incoming/aerune/` and are processed with `npm run images -- aerune`. Until then, show labeled placeholders with original CSS/SVG illustration.\n\nInclude a design spec, this prompt, gallery metadata and copy bundle registration, preview screenshot, unit tests, and Playwright checks for timeline controls, inquiry, keyboard, mobile, reduced motion, and no-JS content. Run the repository's isolation, palette and media checks, unit suite, TypeScript, Playwright, and mobile accessibility/performance checks.\n";
RAW_TEMPLATES.push({ slug: "aerune", createdAt: "2026-11-10", hasDownload: true, title: "AERUNE", description: "A fictional workplace air intelligence platform explored through an interactive building day.", category: "saas", categories: ["saas"], industry: "Workplace air intelligence", stack: "Next.js 16 · React 19 · TypeScript · CSS motion", badges: ["Interactive timeline", "Airflow visualisation", "Responsive"], previewImage: "/gallery/aerune.webp", promptMarkdown: AERUNE_PROMPT, model: "GPT-6.1 Terra Max" });

export const ECHOLOG_PROMPT = `# Rebuild ECHOLOG — standalone landing page

Recreate the supplied ECHOLOG experience as one complete, self-contained HTML document at /echolog. The canonical source is public/downloads/echolog.html, imported from ECHOLOG_threejs_revised.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Three.js, Canvas 2D, and browser APIs without external asset requests.

## Concept
A personal sonic archive application and sound journal: "Keep the moments you can hear." ECHOLOG records voice memories, ambient sounds, and fleeting thoughts in an organized personal audio library. The experience combines an authored procedural 3D Three.js handset with concentric rounded layers, live Canvas 2D sound-field visualizers with interactive mode switching, a working local audio recorder simulator, an interactive sound archive browser, and a local concept newsletter preview.

## Page structure
Sequential chapters:
1. Hero (#hero): Sequential entrance with masked headline typography, live sound field background canvas, 3D handset stage, and bottom metadata.
2. Memories (#memories): Sound memory vignette cards with waveform previews and duration counters.
3. Studio / Recorder (#record): Working interactive voice recorder simulator with peak meter, simulated recording, audio state transitions, and seed samples.
4. Journey (#journey): 3-step spatial capture walkthrough with sticky handset perspectives.
5. Audio Journal (#journal): Interactive sonic archive entry browser with category filters, audio waveform playback triggers, and memory cards.
6. Soundscape (#soundscape): Ambient sound field explorer with live Canvas 2D sound synthesis and Rain / City / Morning mode buttons.
7. Download (#download): Closing call-to-action with concept reservation form, platform badges, and local confirmation feedback.

## Visual system
Continuous dark canvas: #0E0C0C background, #100D0E ink black, #2D1518 oxblood panel shadows, #DB705D coral accent, #E9715E ember glow, #F2C5AE peach highlights, #F5ECE5 ivory typography, and #B99F97 muted technical labels. Typography uses Manrope for display headlines and interface body copy paired with JetBrains Mono for timestamps, readouts, and tabular audio meters.

## Interactions and motion
- Six procedural 3D handset host stages with concentric rounded profiles, real bottom connector cutouts, and dynamic screen textures (record, playback, library).
- Live Canvas 2D sound fields with seeded noise waveforms, glowing particle rings, and smooth 600ms mode blending across Rain, City, and Morning presets.
- Interactive voice recorder simulator with timer counter, simulated peak animation, and local library save/delete state handling.
- Mobile drawer navigation with Escape key dismissal and focus restoration.
- Local concept newsletter form with inline validation feedback and no network requests.
- Full reduced-motion and no-JavaScript fallbacks using model-derived WebP posters and complete semantic text visibility.

## Integration and verification
Serve the same document at /echolog and /downloads/echolog.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.
`;

RAW_TEMPLATES.push({
  slug: "echolog",
  createdAt: "2026-11-11",
  hasDownload: true,
  title: "ECHOLOG",
  description: "Record voice memories, ambient sounds, and fleeting thoughts in one beautifully organized personal sonic archive.",
  category: "3d",
  categories: ["3d", "app"],
  industry: "Audio & Sonic Archive",
  stack: "HTML · CSS · Three.js · Canvas 2D",
  badges: ["Standalone HTML", "Three.js Handset", "Live Sound Field"],
  previewImage: "/templates/echolog/preview-1600.webp",
  promptMarkdown: ECHOLOG_PROMPT,
  model: "Gemini 4 Argon High",
});

export const ROOTED_PROMPT = `# Rebuild ROOTED — standalone landing page

Recreate the supplied ROOTED experience as one complete, self-contained HTML document at /rooted. The canonical source is public/downloads/rooted.html, imported from ROOTED_standalone.html. Preserve its copy, responsive layouts, embedded media, inline SVG, styles, and JavaScript. Use native HTML, CSS, Canvas 2D, and browser APIs without external asset requests.

## Concept
A plant care companion and home botanical organizer: "A little greener, every day." ROOTED helps plant lovers track watering routines, sunlight exposure, growth milestones, and care notes. The experience features an upscaled hero visual of the companion handset framed by potted houseplants and botanical shadow play, an interactive Care Lab, plant profile guides, and local demonstration actions.

## Page structure
Sequential chapters:
1. Hero: Upscaled hero visual featuring the ROOTED phone screen in a terracotta pot with monstera foliage, headline "A little greener, every day", and quick action buttons.
2. Introduction: Editorial manifesto on mindful plant care and home botanical rituals.
3. Story: Pinned routine walkthrough with plant care cards and schedule reminders.
4. Care Lab: Interactive plant care simulator with moisture, light, and humidity adjustments.
5. Guides: Plant care cards covering watering, lighting, repotting, and soil mixes.
6. Botanical Interlude: Full-width atmospheric greenery photography and serene reflection.
7. FAQ: Expandable accordion addressing plant care inquiries.
8. Final CTA & Footer: App preview, download triggers, and local contact demonstration.

## Visual system
Botanical foundation: #F0EEDF warm paper background, #203725 deep botanical ink, #436948 foliage green accent, #7B9C71 soft sage highlight, #B97857 terracotta clay warm accent, #F8F6EC card background tint, #183221 deep forest shade, and #CCD2BF hairline dividers. Typography combines classic serif display headers with contemporary sans-serif interface elements.

## Interactions and motion
- High-resolution hero image scaling responsively across desktop, tablet, and mobile.
- Interactive Care Lab with responsive slider and button feedback.
- Mobile drawer navigation with Escape key dismissal and focus restoration.
- Expandable botanical guide cards and accordion items.
- Local contact form and app download triggers with instant feedback.
- Full reduced-motion and no-JavaScript fallbacks preserving all text and botanical imagery.

## Integration and verification
Serve the same document at /rooted and /downloads/rooted.html. Keep it isolated from the gallery styles and application runtime. Register searchable gallery metadata, a real screenshot preview, the copyable rebuild prompt, and the downloadable HTML. Verify desktop and phone layouts, reduced motion, no-JavaScript content, navigation and key controls, and that the route and download return identical content. Keep all demo forms local and render user-entered strings with textContent.
`;

RAW_TEMPLATES.push({
  slug: "rooted",
  createdAt: "2026-11-11",
  hasDownload: true,
  title: "ROOTED",
  description: "Keep track of watering, light, growth, and routines for every plant you love.",
  category: "app",
  categories: ["app", "minimalistic"],
  industry: "Botanical & Plant Care",
  stack: "HTML · CSS · JavaScript",
  badges: ["Plant Care App", "Botanical Editorial", "Standalone HTML"],
  previewImage: "/templates/rooted/preview-1600.webp",
  promptMarkdown: ROOTED_PROMPT,
  model: "Gemini 4 Argon High",
});

RAW_TEMPLATES.push(
  {
    slug: "postmark",
    createdAt: "2026-11-11",
    hasDownload: true,
    title: "POSTMARK",
    description: "A tactile travel-memory journal for saving photos, locations, handwritten memories, and creating collectible digital postcards.",
    category: "gsap" as TemplateCategory,
    categories: ["gsap" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/postmark/preview-1600.webp",
    promptMarkdown: POSTMARK_PROMPT,
    model: "Gemini 4 Carbon High",
  }
);

export const MESAMARKET_PROMPT = `# MESA MARKET — Good things come into season

Build an isolated Next.js 16 / React 19 / TypeScript farm-to-door grocery landing page at \`/templates/mesamarket\`. MESA MARKET is fictional: every piece of produce, farm origin, price, recipe kit, and order receipt is an illustrative demonstration. No real purchase is completed and no payment data is collected.

## Creative Direction
Modern produce poster meets market signage. Use vibrant tomato \`#D94C32\`, fresh leaf green \`#3F7047\`, golden butter \`#F2C94D\`, warm cream \`#FDF5E7\`, blueberry \`#494D78\`, and crisp ink \`#24211D\`. Use Fraunces for oversized expressive display type, Outfit for friendly editorial body text, and Space Mono for market labels, prices, and receipt line items. Incorporate bold ink borders, solid offset shadows, and sticker badges.

## Page Architecture
1. **Market Signage Header:** Fixed/sticky navigation with brand mark, anchor jumps to all key sections, and a live basket summary button.
2. **Flat-Lay Market Stall Hero:** Floating produce stickers arranged like a curated storefront window, with headline **“Good things come into season.”** wrapping through the negative spaces. Includes a left-hand harvest category rail and primary CTA **“Fill your basket”**.
3. **Interactive Produce Shelf:** Live category filters (All / Vegetables / Fruit / Pantry) that reorder and filter eight produce products. Each card features sample price, origin details, seasonal notes, and interactive increment/decrement crate controls.
4. **Seasonal Recipe Crates:** Three seasonal recipe meal kits that add all required ingredients to the crate atomically in a single tap, accompanied by warm editorial kitchen photography.
5. **Producer Story & Delivery Loop:** Comic-style label strips detailing field harvest, packing shed, and electric van routes, paired with a smallholder grower portrait and an illustrated inline SVG delivery map.
6. **Sample Checkout / Grocery Receipt:** An itemized grocery receipt reflecting the live crate items, line totals, illustrative subtotal, and demonstration notice, alongside harvest table photography.
7. **Grocery-Receipt Footer:** Clear disclosure notice, brand credits, and quick jump back to top.
8. **Floating Basket Pill & Drawer:** Persistent bottom-right crate counter opening a full-featured accessible drawer dialog with keyboard navigation (Esc to close), line item quantity adjustments, clear crate action, and direct jump to the receipt review.`;

RAW_TEMPLATES.push(
  {
    slug: "mesamarket",
    createdAt: "2026-11-11",
    hasDownload: true,
    title: "MESA MARKET",
    description: "A farm-to-door grocery landing page with an interactive harvest stall, live crate builder, and sample receipt review.",
    category: "editorial" as TemplateCategory,
    categories: ["editorial" as TemplateCategory, "food"],
    industry: "Produce & Grocery",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Shelf", "Crate Builder", "Farm-to-Door"],
    previewImage: "/gallery/mesamarket.webp",
    promptMarkdown: MESAMARKET_PROMPT,
    model: "Gemini 4 Argon High",
  }
,
  {
    slug: "tessera",
    createdAt: "2026-11-12",
    hasDownload: true,
    title: "TESSERA",
    description: "Modular sculptural acoustic wall installations engineered for architectural interiors. Sound, shaped by design.",
    category: "studio" as TemplateCategory,
    categories: ["studio"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/tessera/preview-1600.webp",
    promptMarkdown: TESSERA_PROMPT,
    model: "Gemini 4 Argon High",
  }
,
  {
    slug: "surface08",
    createdAt: "2026-11-12",
    hasDownload: true,
    title: "SURFACE/08",
    description: "An interactive material study and hero-background laboratory featuring eight real-time GPU-driven Three.js surfaces: Chroma Fluid, Fluted Light, Silk Atmosphere, Glass Lens, Aurora Field, Chromatic Ribbons, Bokeh Reactor, and Refraction Field.",
    category: "gradient" as TemplateCategory,
    categories: ["gradient"],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/surface08/preview-1600.webp",
    promptMarkdown: SURFACE08_PROMPT,
    model: "Gemini 4 Carbon High",
  }
);

export const DATUM_PROMPT = `# DATUM — Spatial GPU Frame & Scene-Graph Debugger

Build an isolated Next.js 16 / React 19 / TypeScript landing page for **DATUM** at \`/templates/datum\` (with a permanent redirect from \`/datum\`). DATUM is a fictional browser-native 3D scene-graph debugger and GPU render-pass profiler engineered for WebGL2 and WebGPU graphics teams.

## Creative Direction & Media Policy
- **Swiss Drafting Instrument Aesthetic:** Precision crosshair reticles, 1px hairline drafting rules, crisp 4px-6px technical radii, and tabular millisecond readouts over an Alabaster drafting-grid canvas paired with a dark Graphite Ink architectural slab.
- **No Photographs:** Zero raster photographs (\`mediaExempt: true\`). Every visual is constructed from crisp inline vector schematics, custom CSS drafting surfaces, and an interactive procedural Three.js WebGL2 3D stack.
- **Folder Isolation & Prefix:** Prefix all component styles with \`dt-\`. Keep all template code self-contained inside \`src/app/(datum)/\` using only relative internal imports and npm dependencies (\`three\`, \`lenis\`).

## Palette & Typography
- **Paper (Alabaster Lab):** \`#F3F4F0\` — primary page canvas and hairline drafting-grid ground
- **Ceramic (Pure Ceramic):** \`#FFFFFF\` — stage enclosure, floating pass cards, simulator panel, form container
- **Ink (Graphite Ink):** \`#111418\` — primary display type, copy, hairline frames, overlapping Architecture slab, and Footer
- **Slate (Anodized Slate):** \`#4A525C\` — secondary copy, specification tables, metadata labels
- **Rule (Drafting Rule):** \`#D3D7CF\` — 1px structural rules and table seams
- **Emerald (Laser Emerald):** \`#007A4D\` — primary light-mode CTAs, accessible accents, focus rings
- **Phosphor (Phosphor Signal):** \`#10D98E\` — high-contrast signal accents, active pass telemetry on \`#111418\` dark surfaces, and 3D emissive edge highlights
- **Amber (Telemetry Amber):** \`#B35000\` — frame-budget overload indicator when estimated GPU time exceeds the refresh target
- **Typography (\`next/font/google\`):**
  - Display: \`Syne\` (\`600\`, \`700\`, \`800\`, \`--font-syne\`) for geometric architectural headlines sized with \`clamp()\`
  - Body: \`Instrument Sans\` (\`400\`, \`500\`, \`600\`, \`--font-instrument-sans\`) for crisp technical exposition and UI controls
  - Mono: \`Space Mono\` (\`400\`, \`700\`, \`--font-space-mono\`) with \`tabular-nums\` for millisecond telemetry, pass IDs, draw-call counts, and GLSL shader snippets

## Page Architecture
1. **Fixed Instrument Header (\`#dt-header\`):** Hairline glass bar with the DATUM stacked-slab vector mark, sliding spring-animated active section pill (\`Dissection\`, \`Budget Lab\`, \`Architecture\`, \`Access\`), live GPU frame-budget badge updating dynamically from the shared state, magnetic \`SDK Access\` CTA, and an accessible full-screen clip-path drawer on viewports \`<= 860px\` (\`Open menu\` / \`Close menu\`, \`Esc\` and focus-trap support).
2. **Drafting-Grid Hero (\`#top\`):** Split composition featuring the eyebrow (\`SPATIAL GPU PROFILER · WEBGL2 / WEBGPU\`), word-masked \`<h1>\` (*"Every frame, dissected."*), concise lede, dual CTAs (\`Dissect 3D Stack\`, \`Open Budget Lab\`), and three \`CountUp\` telemetry stats (\`5\` Z-Separated Passes, \`444\` Draw Batches, \`16.6 ms\` Frame Lock Target). The right column renders a compact isometric SVG blueprint preview of the five render passes with live budget indicator and clickable pass selector pills.
3. **02 // Z-Axis Pipeline Dissection (\`#dissection\`, Signature Mechanic):** Tall \`220svh\` asymmetric split layout pairing a sticky 3D stage (\`PipelineCanvas\` + always-SSR \`PipelineSvg\` vector fallback) and 5-step vertical rail (\`01 Geometry\`, \`02 Normals\`, \`03 Shadows\`, \`04 Bloom/FX\`, \`05 Composite\`) with five inspectable pass cards (\`#dt-pass-geometry\` through \`#dt-pass-composite\`). Scrolling through \`#dissection\` drives CSS variable \`--explode\` and a shared ref that separates the five 3D render-pass slabs along the Z-axis in real time. Includes interactive HUD toolbar buttons (\`Explode Z-Stack\` / \`Collapse Z-Stack\`, \`Wireframe\`, \`Pause Loop\` / \`Resume Loop\`, \`Reset View\`), drag-to-orbit camera damped with \`easeOutExpo\`, slab raycast clicking, and keyboard navigation (\`ArrowLeft\`/\`ArrowRight\`/\`ArrowUp\`/\`ArrowDown\`, \`e\`, \`w\`, \`r\`, \`Home\`).
4. **03 // Frame Budget & Bottleneck Lab (\`#budget\`):** Interactive GPU simulation workbench synchronized with global pipeline state. Features individual \`role="switch"\` toggles for all five passes, a \`Resolution scale\` slider (\`0.50x\` to \`2.00x\`), target refresh buttons (\`60 Hz (16.6 ms)\` vs \`120 Hz (8.3 ms)\`), animated meter bar scaling with Emerald/Amber budget-status pill (\`WITHIN ...\` vs \`OVER BUDGET ...\`), draw-call and VRAM totals, detected bottleneck pass, and a 5-tab GLSL shader kernel disassembly inspector (\`01\`..\`05\`).
5. **04 // Architecture & SDK (\`#architecture\`):** Overlapping \`#111418\` Graphite Ink architectural slab with \`Phosphor Signal\` accents. Contains a dual-track engineering telemetry marquee (pausing cleanly on hover/focus-within), four capture workflow stages with hairline draw rules, three pointer-reactive \`TiltCard\` pillars (\`Zero-Overhead Hook\`, \`Deterministic Snapshots\`, \`WebGL2 & WebGPU\`) with neighbor dimming on hover, and live \`CountUp\` runtime metrics.
6. **05 // Early Access & Local Brief (\`#access\`):** Split layout pairing the live Pinned Pipeline Snapshot summary card with an accessible client-validated \`AccessForm\` (\`WebGL2\` / \`WebGPU\` / \`Both\` API selector, floating-label fields for \`Engineer name\`, \`Work email\`, \`Target scene or bottleneck\`, invalid shake + inline \`grid-template-rows\` error expansion). Submitting transitions through a loading morph to a local SVG stamp-drawn receipt (\`DT-XXXXXX\`) with explicit browser-local disclosure (*"it has not been sent"*) and a working \`Download Brief (.txt)\` generator.
7. **06 // Architectural Footer:** Dark Graphite Ink closing band with local telemetry disclaimer, section links, DATUM mark, and full-width architectural wordmark lockup.

## Motion & Technical Standards
- **Clockwork Motion Identity:** Fast \`expo-out\` settles (\`cubic-bezier(0.16, 1, 0.3, 1)\`), tight spring pills, crisp **Snap** and **Separate** verbs, and strictly GPU-composited animations (\`transform\`, \`opacity\`, \`clip-path\`). Zero layout-property animations (\`width\`, \`height\`, \`top\`, \`left\`).
- **Continuous Scroll Coupling:** Smooth wheel scrolling via \`Lenis\` on fine-pointer non-reduced viewports alongside a single passive rAF scroll engine writing \`--page-progress\`, \`--hero-p\`, and \`--explode\` without per-scroll React re-renders.
- **Performance & Graceful Fallback:** Always server-render the \`PipelineSvg\` vector stack for immediate First Contentful Paint and zero-JS completeness. Load Three.js dynamically on desktop idle (or on first pointer entry into the stage), show an explicit \`Launch 3D Stack\` button on coarse touch viewports (\`pointer: coarse\`) before initializing WebGL2, cap DPR at \`1.5\`, pause WebGL when offscreen or hidden, handle \`webglcontextlost\`/\`webglcontextrestored\`, and never mount WebGL when \`prefers-reduced-motion: reduce\` is active.`;

RAW_TEMPLATES.push({
  slug: "datum",
  createdAt: "2026-11-13",
  hasDownload: true,
  title: "DATUM",
  description: "Spatial 3D scene-graph debugger and GPU render-pass profiler featuring a scroll-linked Z-axis pipeline dissection, live frame-budget lab, and schematic SVG fallback.",
  category: "3d" as TemplateCategory,
  categories: ["3d" as TemplateCategory, "saas" as TemplateCategory, "brutalist"],
  industry: "Developer Tools & 3D Graphics",
  stack: "Next.js 16 · React 19 · Three.js · Lenis · TypeScript",
  badges: ["3D Z-Stack", "GPU Profiler", "No-Photo Precision"],
  previewImage: "/templates/datum/preview-1600.webp",
  promptMarkdown: DATUM_PROMPT,
  model: "Gemini 4 Hydrogen xHigh",
});

export const AFTERWALK_PROMPT = "# AFTERWALK — a little more outside\n\nBuild an isolated Next.js 16 / React 19 / TypeScript landing page for a fictional neighborhood walking club. Use Motion for React (`motion/react`) and no 3D. The central idea is that a good walk is a line between small discoveries: use original two-dimensional route maps and photographs as the visual thread, with a filterable walk finder and a local walk-card preview.\n\nUse ink #1E3529, paper #F7F5EB, white #FBFAF3, lime #DAE870, sage #ABC6A2, peach #E9BA9F, butter #F3E7B6 and muted green #607168. Set Fraunces for display, DM Sans for reading and IBM Plex Mono for field notes. Create an original sunburst mark and a warm editorial art direction with five original, locally served walking photographs.\n\nBuild a split hero headed “Good things happen on foot.” with a photo, large typography and the primary “Find your kind of walk” anchor. Follow it with a plain green band, a draggable five-photo reel, a generous introduction, three sample routes with photographs and illustrated map details, filters for all walks, an hour or less, and after work, a photographic company section, a local walk-card form, a native FAQ and an oversized closing invitation. Selecting a route must preselect it in the form. The form validates a name and creates a local preview; it never claims to send a message or book a real meetup. Clearly label the club and routes as fictional.\n\nUse expressive 2D motion: on wide, tall screens the hero pins and recedes as the next sheet and plain green band cover it; the photo reel loops continuously in one direction, accepts drag gestures, and offers pause and previous/next buttons; photographs parallax gently, filters reflow their cards and the local receipt transitions into view. Use mask and wipe reveals, tactile hover/press feedback, and a responsive mobile menu. Pause ambient motion offscreen or in hidden tabs and provide a still, native-scroll reel when reduced motion is requested or JavaScript is absent. Use semantic controls, visible focus, responsive images, accessible labels, no horizontal overflow and no cross-template imports. Include an icon, Open Graph image, design notes, a gallery preview, and tests for route filtering, scroll/drag, validation and the principal browser flow.";

RAW_TEMPLATES.push({
  slug: "afterwalk",
  createdAt: "2026-11-13",
  hasDownload: true,
  title: "AFTERWALK",
  description: "A neighborhood walking club with original photography, a draggable postcard reel, and a local walk-card maker.",
  category: "editorial",
  categories: ["editorial"],
  industry: "Community & outdoors",
  stack: "Next.js 16 · React 19 · TypeScript · Motion",
  badges: ["Draggable photo reel", "Scroll storytelling", "Local demo"],
  previewImage: "/gallery/afterwalk.webp",
  promptMarkdown: AFTERWALK_PROMPT,
  model: "GPT-6.1 Terra Max",
});

RAW_TEMPLATES.push(
  {
    slug: "mizunowa",
    createdAt: "2026-11-13",
    hasDownload: true,
    title: "MIZUNOWA",
    description: "Explore an imagined Japanese garden through a living koi pond, a sakura grove, and a quiet shrine courtyard.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/mizunowa/preview-1600.webp",
    promptMarkdown: MIZUNOWA_PROMPT,
    model: "Gemini 4 Hydrogen xHigh",
  },
  {
    slug: "serraform",
    createdAt: "2026-11-13",
    hasDownload: true,
    title: "SERRAFORM",
    description: "Design Fold 16 in your browser: shape sixteen connected felt panels, mix custom colors with an interactive wheel, choose original prints or local artwork, and prepare a room brief.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/serraform/preview-1600.webp",
    promptMarkdown: SERRAFORM_PROMPT,
    model: "Gemini 4 Hydrogen xHigh",
  },
);

export const ELSEWHERE_PROMPT = "# Prompt: rebuild \"ELSEWHERE\" (a cabin landing page where scrolling is the walk in)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild an isolated Next.js 16 (App Router) / React 19 / TypeScript / Tailwind v4 landing page at `/elsewhere` for **ELSEWHERE**, a fictional one-room cabin at the end of a 1,900-metre footpath. The only extra package is `lenis`. Everything lives in `src/app/(elsewhere)/` and imports only npm packages or its own files (no `@/` aliases). CSS class prefix `ew-`. The cabin, its stays, dates and rates are illustrative, and the page says so.\n\n## Central idea\n\nElsewhere is measured in distance from everything else, **so the page is the walk in**. Scrolling walks the trail from the road's end to the door: a readout in the header counts down the metres left while a signal meter loses a bar at a time, and at the door the camera pushes through the glass into the room. Slogan: \"Past the last bar of signal.\" Mood: misty, routed-wood, quiet, cold outside, warm inside.\n\n## Photographs (eight, all used, served locally)\n\n`overlook` (16:9 misty valley, cabin small at the right), `cabin-green`, `cabin-amber`, `cabin-white` (the cabin exterior from one fixed camera position in spring, autumn and snow, its lit glass door at x 62.5–75.7%, y 45.8–71.2% of the frame), `interior` (shot from the doorway: pine room, sofa, stove, one square window), `room-detail` (3:4: wool blanket and stoneware mug), `trail` (3:4: mossy stone steps up to the cabin), and `boughs` (fir boughs from the left edge on a transparent ground) plus `boughs-soft`, the same cutout with a 5 px blur baked in. Process to 800w and 1600w AVIF and WebP and render through a `Picture` helper with width, height and `alt`. Only the hero plate is `priority`.\n\n## Palette (only these hex values; tints via `color-mix()`)\n\nmist `#E4E7E1` (page), fog `#F4F5F1` (sign boards, cards), char `#191B18` (ink, darkest slab), fir `#1F2D27` (forest sections), stone `#525C54` (muted text on light grounds), glow `#F0A64A` (the lit window and the painted trail blaze: the only accent, a fill under char text, never text on a light ground), pine `#E9D6B4` (the warm ground once inside). The page runs from cool fog, to fir in the forest, to pine through the door.\n\n## Type\n\nNational Park (variable; headlines, labels, buttons, numbers: it is drawn from routed trail signs), Spectral 400 and italic (body, logbook), Reddit Mono (distances and the small uppercase \"posts\" above each section), all through `next/font/google` with distinct CSS variables. Headlines are sentence case, weight 500, tracking −0.02em, line-height about 0.96, sized with `clamp()`, with authored line breaks. Geometry is a sign board: 4 px radii, 1 px rules, flat fields, no gradients except photo scrims.\n\n## Signature details\n\n1. The blaze: an amber rectangle that is the logo's door, every bullet, the waypoint markers, the ruler thumb and the stamp.\n2. The header readout: four signal bars and \"1,900 m to the door\", down to no bars and \"Inside\".\n3. Posts: every section opens with a monospace line (blaze, place, distance).\n4. Fog sign boards carry the header (with two screw heads), the cabin tag and every caption.\n\n## Sections\n\n1. **Header:** fixed fog plank: gable-and-lit-door mark with the wordmark, four links (The walk in, The room, Three seasons, Stay) with one amber indicator that slides and scales between them, the signal readout, \"Hold the cabin\", and a 2 px page-progress line on its bottom edge. It lifts and gains a shadow after 80 px, stays up for the whole walk, and hides on scroll-down only once past the door. Below 960 px the links become a full-screen fir menu that opens as a clip-path circle from the toggle, with staggered links, a focus trap and Escape to close.\n2. **Overlook (hero):** `overlook` full-bleed in a CSS cover box (`width: max(100%, heroHeight × 1.7917)`), so a tag (\"The cabin · 1,900 m\", a leader line, a pinging dot) sits on the door in plate percentages. `boughs-soft` is the layer nearest the lens. Headline \"Past the last bar / of signal.\", a lede ending \"Scroll to walk in.\", a magnetic amber \"Start walking\" button and a \"Hold the cabin\" link, and three facts (1,900 m on foot, 35 min, 0 bars at the door). The hero is sticky, so the next section slides over it. On portrait screens the copy moves up under the header and the tag's label is dropped.\n3. **The walk in** (fir): headline \"It takes thirty-five minutes to stop checking.\" A pinned `trail` photograph (a sticky band at the top on phones) zooms toward the door, a dotted amber line reveals up the steps and a \"Walked 880 m\" readout counts. Beside it, five posts on a rail whose amber fill grows: Road's end 0 m, The cedar gate 420 m, The plank bridge 880 m, The stone steps 1,340 m, The door 1,900 m, each with elevation, minutes in, the signal at that point, a note and a detail. Posts ahead are unlit until reached.\n4. **Threshold** (the signature moment): a section 400svh tall with a sticky 100svh stage. `cabin-green` dollies into its own door while `interior` fades in and grows inside the doorway, clipped to it, until it fills the stage; `boughs` scales up and slides off to the left in front. Three caption planks cross-fade: \"The light is already on.\" (h2), \"Leave the day outside.\", \"Now sit down.\"\n5. **The room** (pine): `room-detail` pinned beside \"One of everything.\" and a numbered inventory of eight things (stove, window, sofa, stool, blanket, two mugs, forty logs, a logbook); four count-up figures (23 m², 1 window, 40 logs, 2 people); \"Not in the room\" (a router, a television, a clock, a doorbell, a mirror bigger than your face), each struck through by a drawn line; and a drifting band: No road, No router, No clock, One window, One stove, One trail in.\n6. **Three seasons** (fir): \"The valley keeps three seasons.\" One frame stacks the three exterior plates. A panel has three season radio buttons (Green April to August, Amber September to November, White December to March), a 12-month range input styled as a ruler with a blaze thumb, and for the chosen month: daylight, low and high, time on the trail, wood per day, nightly rate, what the valley is doing and what to bring. Crossing a season boundary wipes the next plate over the last, from the right going forward in the year and from the left going back.\n7. **The logbook** (mist): \"Write the weather down.\" Three dated, signed entries as slightly tilted pages that straighten, lift and catch pointer-following lamplight on hover. Labelled as illustrative.\n8. **Stay** (fog): \"Hold the cabin.\" A pine panel (month select tied to the ruler, a nights stepper from 2 to 7, a one or two guests control, quote lines and a total that ticks) beside a floating-label form (name, email, optional note up to 280 characters). A bad submit shakes the fields once and focuses the first invalid one; a good one shows a 900 ms loading bar, then the form lifts away and a key tag drops in with a hashed reference like `EW-7K2M9Q` and a \"Held\" stamp. No request is made, and the tag says nothing was sent, stored or charged.\n9. **Footer** (char): the mark, \"The light is on.\", links, three practical notes, a giant SVG wordmark and the fiction disclaimer.\n\n## The mechanic (pure, tested modules)\n\n- `walk/trail.ts`: the waypoints; `metresAt(scrollY, anchors)`, piecewise-linear between anchors `{ y: postTop − 0.55 × viewportHeight, metres }` measured from the real posts and flat outside them; `metresToDoor` rounded to tens; `readoutLabel`; `signalBars` (4 from 0 m, 3 from 190, 2 from 420, 1 from 650, 0 from 880).\n- `walk/WalkEngine.tsx`: the only scroll listener. One rAF per scrolled frame writes the readout text, `data-bars`, each post's `data-reached`, the header's `data-state`, the active nav link, and the custom properties `--ew-page`, `--ew-hero`, `--ew-trail` and the threshold frame. It skips unchanged values, re-measures on resize, font load and body resize, and never touches React state. A second eased loop leans the hero layers toward a fine pointer.\n- `threshold/geometry.ts`: `coverBox` (object-fit: cover), `doorRect`, `doorFocal` (centred crop on landscape, door re-centred on portrait) and `thresholdFrame(p, stage, door)`. World scale `s = sEnd ^ easeInOutCubic(progress(p, 0.08, 0.84))` about the door's centre with a translation carrying the door to the stage centre, where `sEnd = 1.06 / min(door.w/W, door.h/H)`. The interior rides at `s / sLock` with `sLock = 1 / max(door.w/W, door.h/H)`, then holds at 1 and eases 4% further in; its `clip-path: inset()` tracks the door's on-stage rectangle; it fades in from `s = 1.1`. The boughs scale to 1.9× and travel `0.6 × W × scale` left, gone by `p = 0.4`. Beats change at 0.3 and 0.7. Test that the interior always covers the visible doorway on five stage sizes.\n- `seasons/seasons.ts`: `seasonForMonth`, `midMonth`, and `daylightHours(month, 48.6°) = 24/π × acos(−tan φ × tan δ)`, `δ = 23.44° × sin(2π(284 + N)/365)`.\n- `stay/quote.ts`: a reducer (month, season, nights, step-nights, guests) in a context shared by the season frame and the stay panel, and `quote = rate × nights + 45` with rates 240, 265, 285.\n- `forms/validation.ts`: `validateHold`, `firstInvalid`, and an FNV-based `holdReference`.\n\n## Motion\n\nCinematic and quiet. Verbs: **approach** and **settle**. Tokens in `@theme`: `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-out-expo`, `--ease-in-out` `cubic-bezier(0.65, 0, 0.35, 1)`, `--ease-spring` (press release only), durations 90 / 200 / 480 / 900 / 1400 ms, `--reveal-shift` 26 px, `--stagger` 80 ms. The hero plays from CSS keyframes before hydration: plate 1.09 → 1, plank drops, headline lines rise through masks, the lede lifts into place without fading (it is the largest text on a phone, so it must paint on the first frame), actions and facts settle, then the tag draws. Scroll reveals use `data-reveal` with six variants: `lines` (masked line rise), `wipe` (clip-path on the child, never on the observed element, with a picture settle), `approach`, `settle`, `slide`, `draw`. Buttons wipe a fill from the left, roll their label (a text-shadow copy waiting below the edge) and press to 0.97 with a spring release. Ambient motion is limited to drifting hero mist, the door's ping, the threshold hint and the band, never more than two in view. Animate only transform, opacity and clip-path.\n\nPut hidden pre-reveal states and the pinned layouts behind `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and add a `<noscript>` override. Under reduced motion nothing is hidden, pinned or looping: the hero is not sticky, the threshold is two captioned photographs, Lenis never loads, and the engine still updates the readout and posts but writes no scrubbed property.\n\n## Quality bar\n\nOne `h1`, landmarks, a skip link, real buttons, radios, a range input and a select, labelled and keyboard-operable, AA contrast, a focus ring that shows on every ground (a char line inside an amber ring). No horizontal overflow from 320 px. Unit tests for motion maths, trail, threshold geometry, seasons, quote, validation and content. A Playwright spec for the walk readout, the threshold, seasons, the ruler from the keyboard, the stepper, the form, reveals, the nav, hash links, the phone menu, reduced motion and no JavaScript. Add `icon.svg`, a 1200×630 `opengraph-image.tsx` in palette colours, `DESIGN.md` with the full motion map, and register the template in the gallery. Mobile Lighthouse: performance ≥ 90, accessibility ≥ 95, best practices 100.\n";

RAW_TEMPLATES.push({
  slug: "elsewhere",
  createdAt: "2026-11-15",
  hasDownload: true,
  title: "ELSEWHERE",
  description: "One cabin past the last bar of signal. Scrolling walks the 1,900 m trail while the header loses signal, then the camera pushes through the glass door into the room.",
  category: "editorial",
  categories: ["editorial"],
  industry: "Cabin Retreat & Hospitality",
  stack: "Next.js 16 · React 19 · Lenis · Tailwind v4",
  badges: ["Scroll-Walked Trail", "Through-the-Door Dolly", "Season Ruler"],
  previewImage: "/templates/elsewhere/preview-1600.webp",
  promptMarkdown: ELSEWHERE_PROMPT,
  model: "Claude Fable 5.2 High",
});

export const TOLVAR_PROMPT = "# Prompt: rebuild \"TOLVAR EARTHWORKS\" (an excavating contractor's site sorted by where the dirt goes)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild an isolated Next.js 16 (App Router) / React 19 / TypeScript / Tailwind v4 landing page at `/tolvar` for **Tolvar Earthworks**, a fictional family-run excavating, grading and hauling company in Aitkin, Minnesota (est. 2002, owner-operator Dale Tolvar). The only extra package is `lenis`. Everything lives in `src/app/(tolvar)/` and imports nothing from outside it.\n\n## The idea\n\nEvery job is dirt going somewhere, so the page sorts everything by the four ways dirt moves: **Cut, Fill, Pipe, Haul**. The services are four tabs, the photo job log filters by the same four, and the estimate form asks which of the four your job is. Slogan and h1: \"Dig it right. Move it once.\"\n\n## Brand\n\n- Palette (use only these; make tints with `color-mix()`): diesel `#1B1A17` (ink, dark slabs), limestone `#ECE7DC` (page), chalk `#F8F5EE` (cards), blade `#F2B31B` (the only accent: a fill behind diesel type, or type on dark; never text on limestone), topsoil `#2F261E` (job log, footer), clay `#9A4A2B` (form errors only), gravel `#6A645A` (muted text), locate blue `#1F5FA8` (pipe flags only).\n- Type via `next/font/google`: Sofia Sans Extra Condensed 800/900 uppercase for display and buttons, Work Sans for body, B612 Mono uppercase and tracked for eyebrows, tickets and readouts.\n- Logo: a slab of ground with a rectangular notch dug out, and the same-sized block set down on grade beside it in yellow. Wordmark TOLVAR with EARTHWORKS spaced out beneath.\n- Corners 2 px. Flat colour, no gradients. Voice: plainspoken, numbers first, says \"dirt\".\n- Signature details: a spirit-level bar across the top whose bubble is scroll progress; civil-drawing section hatches (earth, gravel, rock) as dividers; dashed mono \"load tickets\"; a white dashed marking-paint outline around the hero photo; blue locate flags on pipe work.\n\n## Sections\n\n1. **Header:** level bar, logo, nav (The work, Job log, The yard, About, Crew), phone chip `(218) 555-0142`, \"Free estimate\" button. Hides on scroll down, returns on scroll up. One marker slides to the section being read. Full-screen phone menu with a focus trap and scroll lock.\n2. **Hero:** diesel slab, two-line headline, lede, two buttons, two tickets (\"Free estimates\", \"Licensed & insured\"), a photo in the right half with a yellow job tag, a yellow grade line across the bottom.\n3. **Ticker:** a yellow band of all 20 service names, drifting.\n4. **The work:** \"Dirt only moves four ways.\" Four tabs with a sliding yellow marker; each panel has a photo, a verb headline (\"Dig it out.\", \"Build it up.\", \"Lay it in.\", \"Truck it.\"), a blurb, its services with one line each, and a \"Get ___ work quoted\" button that pre-selects that kind in the form. Services: Cut (Basements, Footers, Piers, Ponds & Waterfalls, Demolition, Clearing), Fill (Building Pads, Terraces, Yard Grades, Top Soil, Rock Walls, Excavating & Grading), Pipe (Water Lines, Storm Drains, Underground Utilities, Drainage Improvements), Haul (Hauling, Trucking Services, Dirt Work, Concrete).\n5. **Job log:** topsoil slab, filter chips (All, Cut, Fill, Pipe, Haul, Built on it) with counts, a multi-column grid of 22 photo tickets (job number, kind, title), and a native `<dialog>` viewer with previous, next, close and arrow keys.\n6. **The yard:** \"We own the iron.\" Three photos and a fleet table (quantity, unit, size, what it does), ten units.\n7. **About:** owner photo and story, three tickets, four count-up stats (25 years in the seat, 20 kinds of work, 10 machines, 3 counties).\n8. **Crew:** diesel slab, \"Three seats open.\" Accordion of Laborer, Operator, Foreman with requirements; terms; mailto button.\n9. **Estimate:** phones, email, address (4410 Tamarack Pit Road, Aitkin, MN 56431), hours, counties, an 811 note; a form with kind-of-work chips, first name, last name, email, mobile phone (all required), company and comments. Local validation, a short \"writing the ticket\" state, then a ticket confirmation. No network request.\n10. **Footer:** hatch strip, oversized \"Move it once.\", nav, contacts, a line saying the company is fictional.\n\n## Motion\n\nWeighted, like iron. Two verbs: **push** (things arrive sideways like a blade pass: clip-path photo wipes, button fills, tab panels, the phone menu) and **drop** (things land from above and settle slightly past level: cards, tickets, tiles). Tokens in `@theme`: `--ease-out: cubic-bezier(0.2, 0.9, 0.25, 1)`, `--ease-in-out: cubic-bezier(0.7, 0, 0.2, 1)`, a `linear()` settle curve that overshoots to 1.05, durations 90 / 160 / 380 / 700 / 1100 ms, stagger 60 ms.\n\n- Hero load sequence in CSS keyframes (runs before hydration): photo wipe, nav items drop, headline lines rise through masks, copy and buttons rise, tickets drop, grade line draws.\n- Reveals toggle `data-in` from one shared IntersectionObserver; variants `lines`, `push`, `drop`, `rise`, `slide`, `draw`, plus count-ups. Clip the children of a wiped element, not the observed element.\n- One rAF-throttled scroll listener writes `--tv-progress` (level bubble), `--tv-hero` (5% photo drift), the header's `data-state` and the nav marker position. No React state on scroll.\n- Tabs: all panels stay mounted in one grid cell; `data-state` of `active`, `before` or `after` slides them, so a change can reverse mid-flight.\n- Hover (fine pointers only): buttons fill from the left, tiles lift while the others dim, stat cards lift with a pointer-following glow, link underlines draw in from the left and leave to the right, the primary hero button is magnetic. Every press drops 2 to 3 px and springs back.\n- Accordion height animates through `grid-template-rows`. Invalid fields shake once. The sent form wipes out and the ticket drops in.\n- Lenis smooth scroll on fine pointers only, loaded on idle.\n\n## Guardrails\n\n- Hidden pre-reveal states exist only under `prefers-reduced-motion: no-preference`; add a `<noscript>` style that shows everything and lays out all four panels. With reduced motion Lenis never loads.\n- One `h1`, real buttons and links, a proper `tablist`, `aria-live` on the job count, AA contrast, visible focus rings (a diesel outline inside a yellow ring).\n- Pure logic in tested `.ts` files: tab keys and panel state, job filtering and index stepping, form validation, scroll maths.\n- Images through a responsive `<picture>` (AVIF and WebP, width and height set). Only the hero photo is eager. Keep photos at or below their native width.\n- Animate `transform`, `opacity` and `clip-path` only. No layout shift.";

RAW_TEMPLATES.push({
  slug: "tolvar",
  createdAt: "2026-11-16",
  hasDownload: true,
  title: "TOLVAR EARTHWORKS",
  description: "Dig it right. Move it once. A family excavating outfit's site sorted by where the dirt goes: cut, fill, pipe and haul, with a real job log and a spirit-level scroll bar.",
  category: "marketing",
  categories: ["marketing"],
  industry: "Excavation & Site Work",
  stack: "Next.js 16 · React 19 · Lenis · Tailwind v4",
  badges: ["Cut / Fill / Pipe / Haul", "Photo Job Log", "Spirit-Level Progress"],
  previewImage: "/templates/tolvar/preview-1600.webp",
  promptMarkdown: TOLVAR_PROMPT,
  model: "Claude Fable 5.2 High",
});

export const SNOOT_PROMPT = "# Prompt: rebuild \"Snoot\" (a vet clinic where scrolling walks a stethoscope along a dachshund, nose to tail)\n\nBuild a landing page for **Snoot**, a fictional neighbourhood vet clinic for dogs, cats, rabbits and small and scaly pets, at 12 Lantern Street, Easton. Slogan: **\"Every check-up, nose to tail.\"** Voice: warm, cheeky, specific (\"Treats before needles\", \"Bloods back in 40 minutes\", \"Cat-only hours, because cats have opinions\"). Prices in pounds, illustrative.\n\n**Stack:** Next.js 16 App Router, React 19, Tailwind v4 used for tokens only (`@import \"tailwindcss\" source(none)` + `@theme static`, then hand-written classes prefixed `sn-`), `lenis` for smooth scroll, `three` (`three/webgpu` + `three/tsl`) for one 3D object. The template must import nothing outside its own `src/app/(snoot)/` folder.\n\n## Central idea\n\nA vet's exam goes nose to tail, **so the page is one very long illustrated dachshund called Frank**. A tall section (620 vh, 560 vh on phones) pins a full-height stage; scrolling slides Frank's body past a stethoscope chest-piece fixed at 42 % of the stage width (50 % on phones). The chest-piece rests on each of six body parts in turn, each part is a chapter of care, Frank reacts as it reaches him, an ECG trace draws beneath him, and at the tail an \"All clear\" stamp lands.\n\n## Brand system\n\n**Palette (only these hex values may appear):**\n\n| name | hex | role |\n|---|---|---|\n| ink | `#1F1B3A` | text, every outline, dark slabs |\n| paper | `#FFF4E4` | page |\n| milk | `#FFFCF6` | cards, fields |\n| pink | `#FF6B8B` | the nose, primary CTA, plans slab (ink text only) |\n| blue | `#3550F0` | check-up and booking slabs, focus rings (milk text) |\n| yolk | `#FFC23D` | tags, pills, active states, ticker, visit slab |\n| mint | `#6FD3B0` | all clear, open now, booked |\n| frank | `#C9773F` | Frank's coat |\n\nTints via `color-mix()` only: frank-light (frank 42 % + milk), frank-dark (frank 60 % + ink), ink-soft (ink 74 % + paper; reset to ink on pink/yolk).\n\n**Type (next/font/google, distinct variable names):** Lilita One 400 (`--font-lilita`) for headlines, tag names, prices and the wordmark; Figtree (`--font-figtree`) for body and buttons; Ubuntu Sans Mono (`--font-ubuntu-sans-mono`, `preload: false`) for the patient chart, readouts and eyebrows. Fluid sizes: h1 `clamp(2.7rem, 1.1rem + 4.7vw, 6.2rem)` with authored `nowrap` lines, h2 `clamp(2.3rem, 1.4rem + 3.6vw, 4.6rem)`.\n\n**Logo:** a pink squircle \"snout\" with an ink outline and an ink heart-shaped nose with a milk glint (`M32 27c-3-8-17-7-15 4c1 7 9 11 15 15c6-4 14-8 15-15c2-11-12-12-15-4z` in a 64-unit box), next to a lowercase \"snoot\" wordmark in Lilita One. Ship `brand/Logo.tsx` (Mark, Logo, NoseBullet), `icon.svg` and a `next/og` `opengraph-image.tsx` (1200 × 630, palette only).\n\n**Geometry:** everything rounded (14 / 26 / 44 px, pills 999 px), 3–4 px ink borders, raised things sit on a solid ink block 5–8 px below (\"sticker\" build). Slabs stack with 44 px rounded tops overlapping by 40 px.\n\n**Signature details:** the heart nose everywhere (logo, bullets, collar tag, stamp centres); mono patient-chart readouts (`CHART No. 0412`, `Heart · 92 bpm · steady`, `03/06`); one collar-tag shape with a punched hole for plans, the booking confirmation and Frank's own tag; a pink \"leash\" scroll-progress line with a paw at its tip.\n\n## Sections\n\n1. **Header:** floating milk pill (logo, nav Check-up / Patients / Plans / Team / Your visit, phone in mono, pink \"Book\" button). Compresses after 80 px, hides on scroll-down, returns on scroll-up; the active section gets one sliding yolk pill (clip-path); phones get a pink full-screen menu that opens as a clip-path circle from the toggle, with staggered mask-rise links, scroll lock and a focus trap.\n2. **Hero:** eyebrow \"Neighbourhood vet · Easton · open seven days\"; h1 \"Every check-up, / nose to tail.\" with a pink squiggle drawn under \"nose\"; sub-copy; CTAs \"Fetch an appointment\" (pink, magnetic) and \"See the check-up\" (milk); three count-up stats (40 min bloods, 1,860 owners rate us 4.9, 2 theatres). Right: a breathing blue blob with a yolk sun, drifting bone/ball/heart props, a tilted patient-chart card (\"Frank · 7 y · dachshund · 7.4 kg · ✓ Very good boy\"), and **Frank's head** (the same SVG cropped to `viewBox=\"20 70 520 420\"`, body continuing off-frame). His nose is a real `<button aria-label=\"Boop me: Frank's nose\">`: each press squishes the nose, squeezes the eyes, flops the ear, pops a speech bubble (\"Boop!\", \"Hehe.\", \"Again?\", \"Snrrk.\") and rolls a \"1,284 boops today\" counter; every fifth boop he sneezes (head jolt + sparks, \"Achoo!\").\n3. **Waiting-room ticker:** a yolk band tilted −1.6°, marquee of milk patient pills (\"Biscuit · 4 · spaniel · ♥ jabs done\"), paused off-screen and on hover, with a screen-reader list beside it.\n4. **The check-up (the mechanic):** blue slab. Heading \"Nose to tail, in six stops.\", a `01/06` counter, a six-step rail with a sliding yolk pill (links jump to chapters), a chapter card that swaps per chapter, a dark readout pill with a polite live region, Frank on a sliding track, the chest-piece (disc + long ink/pink tube), the ECG and the stamp. Chapters (x, y in Frank's 2600 × 640 viewBox):\n   - Nose (96, 292): diagnostics and dental; Frank sniffs.\n   - Eyes & ears (330, 196): skin, ears, eyes; the ear flops.\n   - Heart (600, 340): wellness exams, ECG; a pink heart beats on his chest.\n   - Belly (1220, 418): nutrition, weigh-ins, worming; the belly breathes.\n   - Paws (1930, 560): surgery, claw trims, hydro; the back paw lifts.\n   - Tail (2330, 180): written plan, follow-up call; the tail wags, the tongue comes out, \"All clear\" stamp lands.\n5. **Who we see:** tabs Dogs / Cats / Rabbits / Small & scaly (sliding pink pill, arrow/Home/End keys). Each panel: a 2.5D stage (coloured blob, flat SVG pet in Frank's outline style, a polaroid patient photo) whose layers shift by depth toward the pointer, a headline, copy, a count-up \"seen this year\" and visit chips. Panels slide in the direction of travel.\n6. **Snoot plans:** pink slab. A monthly/yearly switch (sliding knob, \"2 months free\") and a 1–4 pets stepper. Three collar tags hanging from rings: Pup & Kit £16, Grown-up £21 (yolk, \"Most picked\"), Golden Years £29; each extra pet 15 % off; yearly = 10 months. Prices roll on change, tags swing on hover, \"What's in it\" flips a tag in 3D to its list.\n7. **The team:** four tilt cards (photo, \"with Pudding, retired greyhound\" sticker, name, role, one line): Dr Adaeze Okafor (clinical director), Dr Ruth Lindgren (surgeon), Dr Kenji Arai (exotics), Sol Medina RVN (head nurse). Tilt + yolk spotlight, lift, photo scale, sibling dimming.\n8. **Your visit:** yolk slab, four steps with wiping photos and numbered pink tags (two doors, treats before needles, the check on their level, out with a plan), a dotted paw trail drawn on scroll, and promise chips.\n9. **After hours:** ink slab, \"Something wrong at 3 a.m.? Ring the night vet.\", a live open/closed sign computed from the visitor's clock (Mon–Fri 08–20, Sat 09–17, Sun 10–14; \"Closing soon\" inside 45 minutes; \"Doors open 08:00 tomorrow\"), a pink emergency-call card with a rolling number, and an hours table.\n10. **Fetch an appointment:** blue slab. Form: pet's name (floating label), species chips, reason select, the next five open days as chips (computed after mount, Sundays skipped), owner name, email or phone. Validation on blur and submit; invalid fields shake and their message slides open; filled fields draw a check. Submit morphs to \"Fetching…\" with bouncing dots, then the form folds away and a mint dog tag drops in on a wag curve with the summary (\"Biscuit · Check-up · Thu 19 Nov\") and a pink \"Booked\" stamp; focus moves to it. No network request. Beside it, **a real-time 3D tennis ball**: `WebGPURenderer` (WebGL2 fallback), `MeshPhysicalNodeMaterial` with sheen, a procedural TSL seam `1 − smoothstep(0.045, 0.07, |n.z − 0.75(n.x² − n.y²)|)` mixing yolk and milk, a fading contact shadow; it bobs, spins on drag with inertia, and on booking success is thrown away and bounces back in. Loaded on idle when near on desktop, on tap on touch screens, never under reduced motion; an SVG poster is the default.\n11. **Footer:** ink slab, big logo, motto in yolk, link columns, address, night line, fictional-clinic note, paw prints walking across the bottom.\n\n## Motion\n\nPersonality **organic and expressive**; verbs **wag** (overshoot and settle) and **breathe** (slow swells). Tokens: `--ease-out cubic-bezier(.22,1,.36,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`, `--ease-spring linear(0, .35 8%, .82 20%, 1.06 30%, 1.02 42%, .99 58%, 1)`, `--ease-wag linear(0, .48 7%, 1.16 18%, .93 30%, 1.05 42%, .98 56%, 1.01 70%, 1)`, durations 90/180/420/760/1200 ms, stagger 70 ms plus a deterministic 0–50 ms jitter.\n\n- Hero load in CSS keyframes (runs before hydration): blob springs in at 0 ms, header drops at 150 ms, headline lines mask-rise from 250 ms, squiggle wipes, sub/CTAs/stats/chart follow, Frank pops up with a wag at 650 ms, ambient loops from ~900 ms.\n- Reveal variants (hidden only under `prefers-reduced-motion: no-preference`, `<noscript>` override): lines, rise, pop, grow, wipe, slide, draw, plus count-ups and chip cascades.\n- Buttons: a face on an ink block; hover lifts the face, wipes a fill in, rolls the label and swaps the arrow; press pushes the face onto the block; release springs.\n- Handoffs: hero and the patients/team sections scale to .94 and dim as they exit (`animation-timeline: view()`), the ticker swings into its tilt on entry, tags drop from their rings, the visit trail draws.\n- **Signature moment:** the stethoscope walk; at the tail the ECG's last spike, the double-time wag and the mint \"All clear\" stamp slamming in.\n- The check-up engine: one passive scroll listener → one rAF → transforms written straight onto the track, the chest-piece and the ECG clip; data attributes change only when the chapter changes. The scrub layout exists only under `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)`; otherwise Frank is shown full-length with numbered markers above a grid of all six cards.\n- Under reduced motion: everything visible, no loops, no smooth scroll, no tilt or magnet, the 3D never mounts.\n\n## Logic (pure functions, unit-tested)\n\n`stageProgress`, `bodyXAt` (`lerp(40, 2420, p)`), `trackOffset` (`anchor − x/2600 · trackWidth`), `pieceYAt` (piecewise-linear), `chapterIndexAt` (midpoint boundaries), `progressForChapter`, `ecgPath`, `isAllClear` (p ≥ .96); `boop` state (sneeze every 5th); `quote(plan, pets, billing)`; `clinicStatus(date)`; `validateBooking`, `nextDays`, `bookingSummary`; `throwArc(t)` and `idleBob(t)`; motion maths (`clamp`, `lerp`, `progress`, `staggerDelay`, `jitter`, `wag`, `damp`, `easeOutQuint`).\n\n## Quality bar\n\nFolder isolation; palette registered and guarded; 25–40 files split into `brand/`, `motion/`, `checkup/`, `boop/`, `species/`, `plans/`, `hours/`, `forms/`, `ball/`, `sections/`; one h1, landmarks, real buttons, AA contrast, visible focus; CLS 0; images through a `Picture` component with labelled placeholders until the twelve photographs (prompts in `docs/image-prompts/snoot.md`) arrive; an e2e spec covering the boop, the scrubbed chapters, the rail, tabs, plans, the booking success, phone layout and reduced motion; mobile Lighthouse performance ≥ 90, accessibility ≥ 95, best practices 100.";

RAW_TEMPLATES.push({
  slug: "snoot",
  createdAt: "2026-11-18",
  hasDownload: true,
  title: "Snoot",
  description: "Every check-up, nose to tail. A neighbourhood vet clinic where scrolling walks a stethoscope along Frank the dachshund, with a boopable nose, collar-tag plans and a 3D tennis ball that fetches your booking.",
  category: "marketing",
  categories: ["marketing", "3d"],
  industry: "Veterinary Care",
  stack: "Next.js 16 · React 19 · Three.js WebGPU + TSL · Lenis · Tailwind v4",
  badges: ["Nose-to-Tail Scroll Exam", "Boopable Mascot", "3D Fetch Ball"],
  previewImage: "/templates/snoot/preview-1600.webp",
  promptMarkdown: SNOOT_PROMPT,
  model: "Claude Opus 5.5 High",
});

RAW_TEMPLATES.push(
  {
    slug: "solstice",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "Solstice",
    description: "A full-bleed 2.5D interactive painted desert background environment with dry-brush canyon strata, atmospheric haze, pointer parallax, and scroll-reactive depth.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/solstice/preview-1600.webp",
    promptMarkdown: SOLSTICE_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "celestial-horizon",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "Celestial Horizon",
    description: "A reusable, cinematic 2.5D outer-space WebGL landing-page background scene built with React, TypeScript, Three.js, React Three Fiber, and Drei.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Three.js · R3F · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/celestial-horizon/preview-1600.webp",
    promptMarkdown: CELESTIAL_HORIZON_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "thelastlight",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "The Last Light",
    description: "Interactive real-time 3D coastal lighthouse environment with Gerstner ocean waves, dynamic weather, volumetric beacon, boat buoyancy physics, and cinematic storm sequence.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/thelastlight/preview-1600.webp",
    promptMarkdown: THELASTLIGHT_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "bloom-decay",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "BLOOM//DECAY",
    description: "An interactive 2D mixed-media botanical timelapse artwork combining procedural aged paper, ink diffusion, copperplate engravings, and layered organic floral blooming.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/bloom-decay/preview-1600.webp",
    promptMarkdown: BLOOM_DECAY_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "kirigami",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "KIRIGAMI",
    description: "An interactive 2.5D handcrafted Japanese paper-cut landscape with layered cardstock depth, scroll-controlled pop-up unfolding, living wind animation, and pointer parallax.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/kirigami/preview-1600.webp",
    promptMarkdown: KIRIGAMI_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "asagiri",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "Asagiri",
    description: "A serene, layered 2.5D Japanese-inspired scenic landing-page background built with React, TypeScript, Three.js, React Three Fiber, and Drei.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/asagiri/preview-1600.webp",
    promptMarkdown: ASAGIRI_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "dither-city",
    createdAt: "2026-11-20",
    hasDownload: true,
    title: "DITHER//CITY",
    description: "Interactive 2.5D sci-fi megacity background rendered with procedural Three.js brutalist architecture, a 3D ringed planet, and real-time GLSL Bayer dithering and halftone screening.",
    category: "hero-background" as TemplateCategory,
    categories: ["hero-background" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/dither-city/preview-1600.webp",
    promptMarkdown: DITHER_CITY_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
);

export const SONDE_PROMPT = `# Sonde — Your sharpest analyst never sleeps.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at \`/templates/sonde\` (\`/sonde\` redirects permanently) for **Sonde**, a fictional autonomous overnight operations analyst that monitors six live engineering channels and condenses operational noise into citation-locked \`04:00 UTC\` morning briefs. Use \`lenis\` for smooth scrolling on desktop fine pointers. Keep every file inside \`src/app/(sonde)/\` importing only npm packages or relative local modules (zero \`@/\` aliases). Prefix all CSS classes with \`snd-\`.

## Central idea and signature mechanic

Raw operational noise condenses into clarity like weather resolving through an atmospheric halftone grid, so a live procedural dot-matrix cloudscape runs beneath the page's framed obsidian windows — shifting dot pitch, cloud density, cobalt-ivory balance, and wind drift as the visitor scrolls, moves the pointer, or locks onto any of the six operational channels (\`Cloud\`, \`Code\`, \`Schemas\`, \`Mail\`, \`Chat\`, \`Graph\`).

## Visual system, palette, and typography

Use strictly these 8 hex colours (registered in \`scripts/templates.config.ts\`), deriving all tints, shadows, and translucencies via \`color-mix()\`:

- Paper (Alabaster): \`#F6F6F5\` (page canvas and sticky header)
- Surface (Pure White): \`#FFFFFF\` (cards, modality tiles, primary light CTA pill)
- Ink (Obsidian): \`#0A0B0E\` (framed dark windows, headings, primary dark pill CTA)
- Muted (Cool Slate): \`#5B606B\` (secondary prose on alabaster and white)
- Silver (Atmospheric Mist): \`#A4AAB8\` (secondary copy on obsidian, halftone cloud rims)
- Hairline (Rule Grey): \`#DFE1E6\` (1px structural borders and rails)
- Cloud (Warm Ivory): \`#EFECE0\` (bright cumulus halftone crests and dark-surface highlights)
- Atmosphere (Midnight Cobalt): \`#2B4168\` (halftone shadow undertones, AA light-mode focus and active accents)

Geometry uses soft modern rounding (\`12–16px\` structural windows and cards, \`10–11px\` square-rounded modality tiles, \`9999px\` full-pill CTAs and sliding active nav chip).

Load three Google Fonts via \`next/font/google\` in \`src/app/(sonde)/layout.tsx\` with distinct CSS variables:
- Display: \`Wix_Madefor_Display\` (\`400\`, \`500\`, \`600\`, \`700\`, \`--font-snd-display\`)
- Body: \`Golos_Text\` (\`400\`, \`500\`, \`600\`, \`--font-snd-body\`)
- Mono: \`Roboto_Mono\` (\`400\`, \`500\`, \`--font-snd-mono\`, \`preload: false\`)

Draw the original Sonde mark in \`brand/Logo.tsx\` and \`icon.svg\` as a 3×3 ordered halftone dot constellation, and render \`opengraph-image.tsx\` (1200×630) using only the registered palette.

## Sections and interactions

1. **Header (\`sections/Header.tsx\`):** Global scroll-progress hairline, sticky alabaster bar with \`Sonde\` lockup, centered nav links (\`Overview\`, \`Channels\`, \`Modalities\`, \`Watch\`, \`Plans\`) with a single \`clip-path\` sliding active pill, specular obsidian \`Book a Demo\` pill CTA, scroll hide/return behaviour, and an accessible clip-path full-screen mobile drawer with focus trap and \`Escape\` dismissal.
2. **Hero (\`#overview\`):** Rounded \`16px\` obsidian frame inset on the \`1120px\` rail. Upper half holds the masked display \`<h1>\` ("Your sharpest analyst never sleeps."), muted silver subtitle, magnetic solid white \`Start Free →\` pill, and frosted hairline \`Book a Demo\` pill. Lower ~58% blooms with the live WebGL2 halftone cloudscape and live telemetry readout (\`FIELD 01 · PITCH 6.0 PX · 04:00 UTC\`). Directly below sits a hairline-bordered \`12px\` partner strip with four fictional engineering teams (\`KESTREL\`, \`MERIDIAN\`, \`BOREAL\`, \`CARAVEL\`).
3. **Channel Rail (\`#channels\`):** Centered editorial intro above a \`1px\` hairline-bordered horizontal rail housing six pure-white interactive channel tiles (\`Cloud\`, \`Code\`, \`Schemas\`, \`Mail\`, \`Chat\`, \`Graph\`). Clicking any tile updates shared state and displays its triage-time savings below.
4. **Cross-Modal Aperture (\`#modalities\`, Signature Moment):** Centered headline ("Better understanding across modalities") directly above a framed dark halftone cloud band breaking edge-to-edge behind six floating pure-white modality tiles. Clicking tiles or pressing keys \`1\`–\`6\` / \`ArrowLeft\` / \`ArrowRight\` re-tunes the live halftone shader uniforms and directionally slides the connected **Raw Overnight Signals → 04:00 UTC Condensed Action Brief** deck below, complete with verified line citations and a pause/animate HUD control.
5. **Overnight Watch (\`#watch\`):** Interactive \`22:00 → 07:00 UTC\` timeline featuring a halftone horizon strip that shifts from midnight cobalt to warm ivory dawn as the user scrubs the native accessible range slider or clicks the four shift stops (\`22:00\`, \`01:30\`, \`04:00\`, \`07:00 UTC\`).
6. **Guardrails & Proof (\`#guardrails\`):** Three perspective \`TiltCard\` pillars (\`Zero-Retention Index\`, \`Citation-Locked Briefs\`, \`Human-Approved Actions\`) with pointer radial spotlights and sibling dimming, three \`CountUp\` reliability metrics (\`99.98%\`, \`14 ms\`, \`0\`), and a pause-on-hover/focus protocol marquee.
7. **Seat Plans (\`#plans\`):** Sliding Monthly / Annual billing pill switch with rolling tabular figures across three seat tiers (\`Watch\`, obsidian-highlighted \`Team\`, and \`Enterprise\`).
8. **Pilot Request (\`#demo\`):** Closing framed obsidian window with halftone cloud base pairing interactive channel toggle chips and computed daily triage savings with a client-side validated \`PilotForm\` (floating labels, shake-on-invalid, unfolding errors, loading state, and choreographed SVG stamp-check local receipt \`SD-XXXXXX\` with \`.txt\` brief download and explicit non-submission notice).
9. **Footer (\`sections/Footer.tsx\`):** Drawn hairline top divider, live halftone pitch readout, anchor columns, and masked oversized wordmark.

## Halftone engine, motion, and verification

Implement pure channel/watch logic in \`halftone/channels.ts\`, motion math in \`motion/math.ts\`, and pilot brief validation in \`forms/pilot.ts\` with Vitest unit tests beside each. Render the halftone cloudscape with a lightweight raw WebGL2 fragment shader (\`halftone/engine.ts\`) using 5-octave domain-warped fBm clouds, 4×4 ordered Bayer midtone transitions, circular halftone dots, fine-pointer cloud parting, DPR cap \`1.5\`, offscreen/hidden pause, and context-loss recovery. Always server-render the deterministic SVG halftone poster first; start WebGL2 lazily after idle on desktop fine pointers, keep touch on the SVG poster until explicit tap opt-in, and never mount WebGL2 under \`prefers-reduced-motion: reduce\`. Gate all hidden pre-reveal styles behind \`@media (prefers-reduced-motion: no-preference) and (scripting: enabled)\` with a \`<noscript>\` override. Verify with \`npm run check\`, \`npm test\`, \`npx tsc --noEmit\`, \`tests/e2e/sonde.spec.ts\`, screenshots, and mobile Lighthouse.`;

RAW_TEMPLATES.push({
  slug: "sonde",
  createdAt: "2026-11-30",
  hasDownload: true,
  title: "Sonde",
  description: "Your sharpest analyst never sleeps. An alabaster-framed AI operations workspace where a real-time halftone dot-matrix cloudscape threads through six interactive channel modalities.",
  category: "ai",
  categories: ["ai", "saas", "minimalistic"],
  industry: "Autonomous Engineering Operations",
  stack: "Next.js 16 · React 19 · WebGL2 GLSL · Lenis · Tailwind v4",
  badges: ["Halftone Shader", "Cross-Modal Aperture", "Overnight Watch"],
  previewImage: "/templates/sonde/preview-1600.webp",
  promptMarkdown: SONDE_PROMPT,
  model: "Gemini 4 Neon xHigh",
});

RAW_TEMPLATES.push(
  {
    slug: "talus",
    createdAt: "2026-11-30",
    hasDownload: true,
    title: "talus",
    description: "Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/talus/preview-1600.webp",
    promptMarkdown: TALUS_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "corbel",
    createdAt: "2026-11-30",
    hasDownload: true,
    title: "corbel",
    description: "Sovereign AI compute and direct-to-chip liquid-cooled infrastructure for finance, healthcare, and national research labs.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/corbel/preview-1600.webp",
    promptMarkdown: CORBEL_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "albedo",
    createdAt: "2026-11-30",
    hasDownload: true,
    title: "albedo",
    description: "Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/albedo/preview-1600.webp",
    promptMarkdown: ALBEDO_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "coursegrade",
    createdAt: "2026-11-30",
    hasDownload: true,
    title: "Course & Grade",
    description: "Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/coursegrade/preview-1600.webp",
    promptMarkdown: COURSEGRADE_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
);


export const CINDER_PROMPT = `# Cinder — Lit at six. Ash by ten.

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at \`/templates/cinder\` for **Cinder**, a fictional twelve-seat wood-fire tasting counter. One fire is lit at 18:00 and seven courses are cooked as it burns down. Dependencies: \`lenis\` for optional desktop smooth scroll, otherwise pure CSS plus lightweight client hooks.

## Central idea

**The fire burns down over one evening, so the page burns down as you scroll.** A heat gauge falls from 900 °C to 80 °C, the page's light shifts from flame to ember to ash, and each course appears at the temperature it's cooked at.

## Brand

- **Palette (seven colours, tints only via \`color-mix()\`):** char \`#15110E\` (night, text on ash), coal \`#2A221D\` (dark surfaces), ash \`#EDE6DB\` (paper), bone \`#F7F2EA\` (cards, text on char), smoke \`#615850\` (muted text, AA on ash/bone), ember \`#B9381E\` (primary accent, AA on ash/bone), flame \`#F2A33A\` (high heat, AAA on char). The live glow colour is \`color-mix(in oklab, flame calc(var(--heat) * 100%), ember)\`.
- **Type (\`next/font/google\`):** Gloock 400 for display (tight 0.92–0.95 leading); Hanken Grotesk 400/500/600 for body, 17px / 1.6; Martian Mono 400 for temperatures, times and labels, 11px uppercase, 0.08em tracking. Temperatures are written with a thin space: \`640 °C\`.
- **Logo:** lowercase "cinder" in Gloock, with the dot of the "i" replaced by an ember (a teardrop flame with an amber core). The favicon is the ember on a char rounded square.
- **Geometry:** 6px corners on cards and inputs, pill buttons, gutter \`clamp(20px, 5vw, 72px)\`, max width 1280px.

## Sections

1. **Header:** fixed; global 2px scroll-progress hairline driven by \`--scroll-progress\`; transparent, then a blurred char backdrop after 40px. Logo, anchor links (The fire, The menu, The wood, The cooks, Reserve) with a GPU-composited sliding active indicator, a **live heat chip** (glowing dot + current °C), a Reserve button, and a clip-path mobile drawer under 900px (locks scroll, closes on Escape).
2. **Hero (char):** full-bleed 16:9 hearth photograph behind an asymmetric directional char scrim (dark negative space on the left for AA/AAA legibility, warm open fire on the right, seamless bottom dissolve into \`#15110E\`). Foreground: "Lit at six. / Ash by ten." (second line in the glow colour, wide 780px column so it stays two crisp lines), lead copy, "Reserve a seat" (magnetic) and "Follow the fire" CTAs, and a translucent bottom-right mono stamp (\`18:00 · 900 °C · vine & oak\`). Load sequence is pure CSS keyframes: backdrop settles from \`scale(1.08)\`, eyebrow ember flickers, headline lines mask-rise, copy/CTAs settle, and header drops in. Scroll exit lifts copy and gently drifts the backdrop via \`--hero-drift\`.
3. **The fire (signature):** a section \`courses × 90svh\` tall with a sticky 100svh stage. A pure \`sectionTravel()\` turns cached section offsets (zero layout reads during scroll) into progress; \`heatAt(progress)\` interpolates °C between the seven course stops, and \`courseIndexAt(progress)\` gives each course an equal slice. A \`FireProvider\` writes \`--heat\` (0..1), \`--burn\` (0..1, in the last 18% of the track), \`--scroll-progress\`, and \`--hero-drift\` on the page root in one rAF loop and shares discrete \`{ temp, index, phase, activeSection }\` via context. The stage background is \`color-mix(ash calc(var(--burn)*100%), char)\`; text flips to char once progress > 0.92. The stage contains a vertical mercury gauge (horizontal on phones) with ticks and numeric readout, a **course card you can turn over** (CSS 3D flip: plate + thermal bar on the front; wood, heat, minutes on fire and serving time on the back), a 7-course desktop rail, and a 7-course mobile tap strip.
   Courses: Sardine, vine flame 900 °C · Flatbread, blistered 760 · Leeks, buried 620 · Duck heart, skewered 480 · Hake, slow grate 340 · Beetroot, ash-roasted 200 · Milk, smoked custard 80. Phases: ≥700 flame, ≥400 coals, ≥150 embers, otherwise ash.
4. **The menu (\`03 — The menu\`, ash):** pure scannable full-evening tasting index reusing the 7 \`COURSES\` (\`menu/selection.ts\` + \`MenuLedger.tsx\`). On desktop, a \`bone\` printed ledger lists 01→07 chronologically with time, wood/phase, and temperature beside a sticky live dish plate whose stacked \`<Picture>\` layers cross-fade + scale-settle (\`1.04 → 1\`) on hover/focus and lock on click, paired with specs, thermal bar, \`"See it on the fire ↑"\` jump back to \`#the-fire\`, and a sheet footer (\`7 courses · €145 per guest · One sitting at 18:00\` + \`"Reserve a seat →"\`). On mobile (\`< 900px\`), each row expands an inline \`grid-template-rows\` accordion with the dish photo and details (Course 01 open by default).
5. **The wood (\`04 — The wood\`, ash):** a continuously rotating infinite horizontal carousel (\`wood/carousel.ts\` + \`WoodCarousel.tsx\`) looping Grapevine, Sessile oak, and Wild cherry seamlessly via a single rAF \`translate3d\` modulo wrap (\`58 px/s\`, easing gently to \`14 px/s\` while hovering a card, auto-paused off-screen, on hidden tabs, and under reduced motion). Cards feature rAF tilt, flame spotlight, peak/burn badge, and 1.04× hover zoom; supports 1:1 pointer drag with momentum decay, Left/Right arrow keys, timber jump pills, prev/next nudges, and an explicit Pause/Play toggle.
6. **The cooks (\`05 — The cooks\`, coal):** an image clip-wipe reveal with inner scale settle and a three-line mask-rise quote, "We don't set the fire to the menu. We write the menu to the fire."
7. **The counter / Reserve (\`06 — The counter\`, ash):** facts (12 seats, 1 fire, 7 courses, 0 gas) animated with \`CountUp\` (tabular-nums + visually hidden final value), three off-screen-paused ambient ash flecks, and a reservation card: name, email, evening (date), and a **12-seat arc chart around the hearth** (seats booked per date come from a deterministic hash; max party 4). Validation is a pure function; invalid fields shake and focus the first error; on success, a drawn checkmark and "Your seat is warm." settle in. No network.
8. **Footer (char):** a huge wordmark, the address, links.

## Motion

Organic / analog, expressive. Verbs: *flicker* and *settle*. Tokens live in \`@theme\` (\`--ease-out\`, \`--ease-out-expo\`, \`--ease-in-out\`, \`--ease-spring\`, \`--dur-instant\` to \`--dur-hero\`, \`--reveal-shift\`, \`--stagger\`). Reveal variants: mask-rise lines, rise, settle, card (rise + scale + slight rotation), wipe (clip-path + inner scale), draw (rules), count-up. Only compositor-friendly properties (\`transform\`, \`opacity\`, \`clip-path\`) animate. All hidden states are scoped to \`prefers-reduced-motion: no-preference\`, with a \`noscript\` override; hover effects are scoped to \`(hover: hover) and (pointer: fine)\`. Ambient loops pause off-screen and on hidden tabs.

## Logic and tests

Pure modules with Vitest tests beside them: \`fire/heat.ts\`, \`menu/selection.ts\`, \`wood/carousel.ts\`, \`counter/seats.ts\`, \`forms/reserve.ts\`, \`motion/math.ts\`.

## Imagery

Labelled placeholders with firelit SVG marks until real photographs exist: \`hero-hearth\`, \`wood-vine\`, \`wood-oak\`, \`wood-cherry\`, \`cooks-hands\`, and the seven plated dishes in \`02 — The fire\` (\`course-sardine\`, \`course-flatbread\`, \`course-leeks\`, \`course-duck\`, \`course-hake\`, \`course-beetroot\`, \`course-custard\`). Firelit documentary photography, no blue light, no faces to camera, no text.`;

RAW_TEMPLATES.push({
  slug: "cinder",
  createdAt: "2026-12-01",
  hasDownload: true,
  title: "Cinder",
  description: "Lit at six. Ash by ten. A twelve-seat wood-fire tasting counter where scrolling burns the hearth down from 900 °C to ash, re-grading the whole page as each course arrives at its temperature.",
  category: "food",
  categories: ["food"],
  industry: "Restaurant & Hospitality",
  stack: "Next.js 16 · React 19 · Lenis · CSS scroll engine · Tailwind v4",
  badges: ["Heat-Driven Scroll", "Turnable Courses", "Seat Chart Booking"],
  previewImage: "/templates/cinder/preview-1600.webp",
  promptMarkdown: CINDER_PROMPT,
  model: "Gemini 4 Neon xHigh",
});

RAW_TEMPLATES.push(
  {
    slug: "solway",
    createdAt: "2026-12-01",
    hasDownload: true,
    title: "solway",
    description: "A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/solway/preview-1600.webp",
    promptMarkdown: SOLWAY_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "weft",
    createdAt: "2026-12-01",
    hasDownload: true,
    title: "weft",
    description: "AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/weft/preview-1600.webp",
    promptMarkdown: WEFT_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "tidewell",
    createdAt: "2026-12-08",
    hasDownload: true,
    title: "Tidewell",
    description: "A small crew of human strategists and AI agents who clean, wire, and run your HubSpot, Salesforce, or Pipedrive CRM every week.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/tidewell/preview-1600.webp",
    promptMarkdown: TIDEWELL_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
,
  {
    slug: "laalamosa",
    createdAt: "2026-12-08",
    hasDownload: true,
    title: "La Alamosa",
    description: "Historic John Gaw Meem adobe hacienda, 25-acre organic Grosso lavender farm, Campo dining, Hacienda Spa, and 1934 Dairy Barn Farm Shop in Los Ranchos de Albuquerque.",
    category: "studio" as TemplateCategory,
    categories: ["studio" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/laalamosa/preview-1600.webp",
    promptMarkdown: LAALAMOSA_PROMPT,
    model: "Gemini 4 Neon xHigh",
  }
);

const registeredTemplates: TemplateItem[] = RAW_TEMPLATES.map((template, registrationOrder) => ({
  ...template,
  registrationOrder,
  categories: [...new Set<TemplateCategory>([
    ...getTemplateCategories(template),
    ...(Object.keys(TECHNOLOGY_TAGS) as (keyof typeof TECHNOLOGY_TAGS)[])
      .filter(tag => (TECHNOLOGY_TAGS[tag] as readonly string[]).includes(template.slug)),
  ])],
}));
export const ARCHIVED_TEMPLATES = registeredTemplates.filter((template) => Boolean(template.archived));

// Latest creation date first; later appended registrations break same-day ties.
export const TEMPLATES: TemplateItem[] = registeredTemplates
  .filter((template) => !template.archived)
  .slice()
  .reverse()
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.registrationOrder - a.registrationOrder);
