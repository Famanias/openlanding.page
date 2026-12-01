export type TemplateSlug = "rooted" | "echolog" | "aerune" | "kinfield" | "grandstand" | "daymark" | "waypoint" | "lenus" | "savepoint" | "stillwater" | "mercer" | "landingx" | "avel" | "noiseclub" | "warpwander" | "ctrlroom" | "parallel" | "lumen" | "morta" | "orrery" | "keytu" | "koji" | "trace" | "calder" | "vector" | "loophouse" | "wowflutter" | "verane" | "noctiluca" | "iridia" | "bathys" | "aubade" | "satsuma" | "kinetic" | "volume-zero" | "openhouse" | "handoff" | "truecut" | "nomi" | "kazeko" | "alpine-reel" | "rill" | "hiyas" | "mio" | "satoyama" | "tally" | "aftercart" | "fixture" | "chinagraph" | "valence" | "pipkin" | "serein" | "nulo" | "flori" | "understudy" | "nightline" | "cullet" | "amaoto" | "assemblage" | "firstday" | "lowtide" | "loam" | "perigee" | "xibalba" | "synapxe" | "pello" | "halodesk" | "riff" | "inesvale" | "nicopark" | "poppypatch" | "razorline" | "nexus" | "starriot" | "zeno" | "penumbra" | "khora" | "pitchlane" | "strata" | "arcsignal" | "aurel" | "cirro" | "orova" | "vyra" | "auven" | "nema" | "velora" | "tourne" | "kairok" | "patchbay" | "radius" | "glyphwork" | "holloway" | "frameone" | "forum" | "orbitbeyond" | "postmark" | "mesamarket" | "tessera" | "surface08" | "datum" | "afterwalk" | "mizunowa" | "serraform" | "elsewhere" | "tolvar" | "snoot" | "solstice" | "celestial-horizon" | "thelastlight" | "bloom-decay" | "kirigami" | "asagiri" | "dither-city" | "sonde" | "talus" | "corbel" | "albedo" | "coursegrade" | "cinder" | "solway" | "weft";

import { TECHNOLOGY_TAGS } from "./technology-tags";

export type CategoryId =
  | "all"
  | "3d"
  | "editorial"
  | "commerce"
  | "deck"
  | "ai"
  | "saas"
  | "app"
  | "marketing"
  | "portfolio"
  | "gradient"
  | "glass"
  | "minimalistic"
  | "brutalist"
  | "studio"
  | "food"
  | "hero-background"
  | keyof typeof TECHNOLOGY_TAGS;

export type TemplateCategory = Exclude<CategoryId, "all">;

export interface Category {
  id: CategoryId;
  label: string;
}

export interface TemplateItem {
  slug: TemplateSlug;
  createdAt: string;
  /** Derived from append order; later registrations win same-day ties. */
  registrationOrder: number;
  hasDownload?: boolean;
  title: string;
  description: string;
  category: TemplateCategory;
  categories: TemplateCategory[];
  industry: string;
  stack: string;
  badges: string[];
  previewImage: string;
  promptMarkdown: string;
  model: string;
  archived?: boolean;
}

export function getTemplateCategories(template: Pick<TemplateItem, "category" | "categories">): TemplateCategory[] {
  if (template.categories && template.categories.length > 0) {
    return template.categories;
  }
  return [template.category];
}

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "3d", label: "3D" },
  { id: "hero-background", label: "Hero Background" },
  { id: "editorial", label: "Editorial" },
  { id: "commerce", label: "Commerce" },
  { id: "deck", label: "Deck" },
  { id: "ai", label: "AI" },
  { id: "saas", label: "SaaS" },
  { id: "app", label: "App" },
  { id: "marketing", label: "Marketing" },
  { id: "portfolio", label: "Portfolio" },
  { id: "gradient", label: "Gradient" },
  { id: "glass", label: "Glass" },
  { id: "minimalistic", label: "Minimalistic" },
  { id: "brutalist", label: "Brutalist" },
  { id: "studio", label: "Studio" },
  { id: "food", label: "Food & Drink" },
  { id: "threejs", label: "Three.js" },
  { id: "gsap", label: "GSAP" },
  { id: "motion", label: "Motion / Framer Motion" },
  { id: "shaders", label: "Shaders" },
  { id: "interactive-backgrounds", label: "Interactive Backgrounds" },
];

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

export const POPPYPATCH_PROMPT = `# Poppy Patch — At-Home Mushroom Growing Kits

Build a playful, tactile landing page for Poppy Patch, an at-home mushroom growing kit brand. Use a warm vanilla and terracotta palette (#F7ECD6, #FAF3E3, #FBF6EA, #E58267, #D96E52, #F7D4C8, #A8B96C, #E3B6E0, #4A2E25, #735449), Fraunces serif display with Plus Jakarta Sans and Caveat handwriting accents.

Lead with a warm story-first hero and mushroom sprout illustrations, followed by a purpose statement, an interactive kit catalog with bag drawer integration, interactive countertop growth condition estimator, tactile why-it-works cards, mushroom field journal articles with an article reader modal, community harvest reviews, FAQ accordion, and a newsletter signup with validation.

Ensure interactive cart management (add, update quantity, slide-over drawer), keyboard accessibility (Escape to dismiss drawers/modals), reduced-motion support, responsive layouts, and pure unit-tested store calculations.`;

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

export const TRACE_PROMPT = `# Prompt: rebuild "TRACE" (spatial-intelligence landing page)

Build a one-page landing site in Next.js App Router + React + TypeScript + Tailwind CSS v4 for TRACE, a spatial-intelligence studio that helps teams read what a city is becoming.

## Brand

- Palette: ink '#081115', paper '#E7ECE7', acid signal '#C9F458', muted steel '#849694'.
- Space Grotesk for display and DM Mono for labels, coordinates and interface metadata.
- The visual language is a dark observatory: precise hairlines, large coordinates, paper panels and one signal-green accent. Avoid gradients, glass cards and generic SaaS patterns.

## Scroll narrative

The hero opens with “Read what the city is becoming.” A fixed Three.js scene sits behind the page: a wireframe icosahedral signal orb, nested torus rings, three satellites and a sparse particle field. Scroll progress smoothly rotates the orb, shifts it vertically and changes the ring rotation. Pointer position gives the scene a small camera bias. Pause expensive motion when reduced motion is enabled.

Sections use ordinary document scrolling and anchor navigation:

1. Signal — “The invisible becomes legible.” Show a large '4.8m' readout and compact observed/resolved/latency metrics.
2. Shape — “A map is a choice about attention.” Show three numbered methods: Find the pulse, Model the friction, Make the next move.
3. System — “The future is a field.” Show Observe, Simulate and Align rows.
4. Contact — “Make the next move visible.” Use a mailto CTA and a small footer.

Oversized type, contour labels, coordinate marks and section copy move at different parallax depths via requestAnimationFrame and CSS custom properties. Reveal copy with IntersectionObserver. Keep keyboard focus visible, keep anchor links semantic and respect prefers-reduced-motion.
`;

/* __CALDER_PROMPT_START__ */
export const CALDER_PROMPT = "# Prompt: rebuild \"CALDER & ROWE\" (a law-firm landing page that drafts itself like a brief)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a one-page landing site in **Next.js (App Router) + React + TypeScript + Tailwind CSS v4** for a fictional small New York law firm, **Calder & Rowe LLP** (eleven attorneys, founded 1987, business law, disputes, employment, trusts & estates). Tagline: *\"Hard decisions, argued well.\"* The page must look premium and quiet, nothing like a navy-and-white corporate template.\n\n**The central idea: a law firm's product is a well-reasoned argument, so the page is a bound brief being drafted and filed.** A pinned section writes a memorandum word by word as you scroll; the form \"files a matter\" and a gold seal presses onto a docket number. Name everything in the brief's terms: practice areas are *Counts I–IV*, sections are *§ I–VI*, outcomes are *Authorities* written like citations, the address is *Chambers*.\n\n**Reference (look and feel only; build your own):** the live template at https://www.openlanding.page/calder.\n\n## Brand rules\n\n- **Eight colours, nothing else.** Make tints only with `color-mix()` of these:\n  - ink `#070C17` (ground, text on paper, footer)\n  - midnight `#0E1830` (dark slabs)\n  - ivory `#F5F0E4` (paper, text on slabs)\n  - gold `#C9A55A` (the one accent: hairlines, numerals, the seal, italic emphasis on slabs, the CTA)\n  - parchment `#E8DFCB` (paper tint)\n  - slate `#55607A` (muted text on paper)\n  - brass `#7D5F1F` (gold as *text* on paper; gold on ivory is only decorative)\n  - garnet `#9C3A2E` (errors only)\n- **Type (via `next/font/google`, distinct variable names):** **Fraunces** weight 300, roman and italic, for display (`--font-fraunces`; static weight, not the optical-size axis, which would add ~110 KB to the first paint), tracking −0.02em, word-spacing +0.08em, the italic is the voice of emphasis; **Instrument Sans** weight 400 for body and UI (`--font-instrument`); **Cutive Mono** for labels, docket numbers and page counters, uppercase, 0.12em tracking (`--font-cutive`). Use Fraunces for numerals in running text (the mono's 3 reads like a 5). Size fluidly with `clamp()`.\n- **Corners:** rounded. Pills for buttons, inputs, nav and chips; 24–32px for cards, sheets and photos.\n- **Logo:** a C and an R drawn as strokes inside a fine gold ring, with a small gold full stop between them, plus the wordmark \"CALDER & ROWE\" in Fraunces uppercase with wide tracking, the ampersand in gold italic, and \"ATTORNEYS AT LAW\" in small tracked caps. Provide `brand/Logo.tsx` (Mark and lockup), a **Seal** (the mark inside two rings, with \"CALDER & ROWE LLP · ATTORNEYS AT LAW · NEW YORK · EST. 1987 ·\" set on a circle with `textPath`), `icon.svg` and a 1200×630 `opengraph-image.tsx` using `next/og`.\n- **Voice:** composed, exact, plain. Specific numbers (\"eleven attorneys\", \"within one business day\", \"a status note every Friday\"). Never \"game-changing\", never exclamation marks, no stock-photo law clichés (no gavels, scales or handshakes).\n\n## Layout\n\n- Container `min(1240px, 100% − 2 × clamp(20px, 5vw, 72px))`.\n- **Slabs lap over each other:** every section has a rounded top (28–56px) and a negative top margin of the same size, so each slides over the last with the previous colour showing in the corners. Alternate midnight and ivory: hero (midnight), matters (ivory), the argument (midnight), counsel (ivory), authorities (midnight), questions (ivory), file a matter (midnight), footer (ink).\n- **Header** is a floating pill: logo, four links (Matters, The argument, Counsel, Questions), the direct line 212 555 0187 in mono, and a gold \"File a matter\" pill. Below 980px the links live in a full-screen panel that opens as a circle from the toggle.\n- Add a skip link, one `h1`, landmarks, `lang=\"en\"`, and visible focus rings (gold on slabs, brass on paper).\n\n## Sections\n\n1. **Hero** (midnight, min-height 100svh): gold-hairline colonnade line-art behind, eyebrow \"New York — Business law · Disputes · Estates\", h1 \"Hard decisions, *argued well.*\" (two masked lines, the second in gold italic), lead \"Calder & Rowe is a New York law firm of eleven attorneys. When the matter is consequential, you work directly with the partners who argue it.\", a magnetic gold pill \"File a matter\" and a text link \"Read how we argue\". On the right, a tilted ivory **memorandum sheet** (header \"MEMORANDUM OF COUNSEL · No. 87-0412\", \"In the matter of *your decision*\", two numbered clauses with ghost text lines, a gold chip \"Settle before discovery.\", a signature line) over a parchment back sheet, with the turning seal overlapping its corner. A four-up strip: Direct line, Offices (Manhattan · Brooklyn · Westchester), Since 1987, Reply within one business day.\n2. **Matters** (§ I, ivory): \"Four kinds of matter, *argued by partners.*\" and four cards, each a count: I Business formation & contracts, II Commercial disputes, III Employment & executive matters, IV Trusts & estates. Each has a ghost Roman numeral, a summary, three typical matters with gold diamond bullets, and an \"Ask about this\" link that pre-selects the matter in the form.\n3. **The argument** (§ II, midnight): the mechanic below. Four stages: Intake, Analysis, Position, Resolution, mapped to four clauses (Statement of facts, Questions presented, Recommended course, Disposition), each with a gold margin note (\"Your call is answered by a partner.\", \"Usually two or three issues, rarely more.\", \"Fixed-fee quote included.\", \"A status note every Friday.\").\n4. **Counsel** (§ III, ivory): \"The people who *answer the phone.*\", two partner cards (Mara Calder, founding partner, commercial disputes; Daniel Rowe, partner, corporate & estates) with 4:5 portrait slots, a short bio and credential pills, then four count-up facts: 38 years in practice, 11 attorneys in one office, 2 partners on every matter, 1 business day to reply.\n5. **Authorities** (§ IV, midnight): a large client quote (\"Mara gave us a plan we could understand and act on. We felt *represented from the first call.*\") with attribution, three anonymised matters written as citation cards (`No. 21-0388`, Founder buy-out, resolved in eleven weeks…), an advertising disclaimer, and a slow marquee of matter types.\n6. **Questions** (§ V, ivory): five questions in an accordion (first consultation, fees, individuals vs businesses, confidentiality, where we meet) beside a sticky heading.\n7. **File a matter** (§ VI, midnight): \"Bring us the *hard one.*\", the phone, email and Chambers (130 Madison Avenue, 12th Floor, New York, NY 10016), and an ivory form card: name, email, kind of matter (the four counts plus \"Not sure yet\"), message (10–600 characters). Pill inputs with floating labels. Client-side validation only, no network request.\n8. **Footer** (ink): logo, one line, explore links, chambers, an oversized outlined \"Calder & Rowe\" wordmark in gold at 38%, and the line \"Attorney advertising. Prior results do not guarantee a similar outcome.\"\n\n## The mechanic: the brief (pure maths, unit-tested)\n\nRender every clause as a finished document in a server component. A client leaf drives it from scroll with one rAF-throttled listener, writing `--p` on each clause, `transform` directly on the progress rail and `data-*` attributes (no React state), measuring on resize and font load. Never put a scroll value in a custom property on a parent such as `<html>` or the section: every descendant would recalculate styles each frame.\n\n```\nrunwayProgress(scrollY, top, height, vh) = progress(scrollY, top, top + max(height − vh, 1))\nspan = (1 − SEAL_TAIL) / n,  SEAL_TAIL = 0.12,  n = 4\nclauseProgress(p, i, n) = progress(p, i·span, i·span + 0.85·span)\nactiveClause(p, n) = clamp(floor(p / span), 0, n − 1)\nisSealed(p) = p ≥ 1 − 0.7·SEAL_TAIL\npageLabel(active, n) = \"p. {active + 1} of {n}\"\n```\n\n- At `(min-width: 960px) and (min-height: 620px)` with motion allowed, the section is `440vh` and its stage is `position: sticky; height: 100svh`. Use the same media query in CSS and in the driver.\n- Write `--p` (0–1) on each clause. Each word is a span with `--w` (its index) in a clause with `--n` (its word count): `opacity: clamp(.14, calc(var(--p, 1) * var(--n) − var(--w)), 1)`, so words resolve one after another. The margin note fades and slides in over p 0.55–0.97. The step list marks stages `past | active | next`, a gold rail fills with overall progress, the page counter updates, and `data-sealed` flips once the last clause is written, pressing the seal with a spring. Make the press a `transition` on transform and opacity keyed on `data-sealed` (hidden: scale 1.7, rotate −22°, opacity 0; pressed: rotate −8°), so scrubbing back reverses it mid-flight.\n- Defaults make the unscripted page finished: `--p` falls back to 1, the seal is in place, the page counter is hidden. Phones, short windows, reduced motion and no-JS all see a plain, fully written document.\n\n## Motion: soft and luxurious (verbs: settle, dissolve)\n\n- **Tokens in `@theme static`:** `--ease-out cubic-bezier(.22,1,.36,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`, `--ease-spring linear(0,.3 7%,.78 17%,1.05 28%,1.03 40%,.99 56%,1)`, durations 110 / 220 / 420 / 1000 / 1300 / 2000 ms, `--reveal-shift 26px`, `--stagger 70ms`. No raw cubic-beziers or millisecond values in components.\n- **Load sequence in CSS keyframes** (so it plays before hydration, no flash, CLS 0): the colonnade fades up and rises as one layer, the header drops in at 60 ms with links staggered, the headline lines rise through their masks from the first frame (130 ms apart, rising 68%: the h1 is the LCP element, so it never starts hidden), then the copy, CTAs, sheet and strip.\n- **Animate whole elements, not SVG children** (they repaint on the main thread every frame): build the seal as two stacked SVGs so the lettering ring turns as a compositor layer while the mark stays still.\n- **Six reveals, never opacity alone:** `mask` (display lines), `rise` (body), `cascade` (cards, rise + scale), `settle` (sheets and cards), `slide` (eyebrows, rule draws), `wipe` (photos: clip-path on the child, inner scale 1.16 → 1). One shared IntersectionObserver flips `data-in`, then `data-done` so hover transitions lose the stagger delay. Never put a clip-path on an element an observer watches.\n- **Scroll:** hairline progress bar; hero colonnade drifts and the hero scales to .95 and dims as the next slab laps over it; the header compresses after 80px, tucks away going down and returns going up; Lenis smooth scroll on desktop fine pointers only, dynamically imported, anchors glide.\n- **Interaction states everywhere** (rest, hover, focus-visible, pressed, disabled, loading, success), hover only behind `@media (hover: hover) and (pointer: fine)`: buttons roll their label, rise a fill from below, swap an arrow disc and scale to .97 on press, released on the spring; the primary CTA is magnetic (≤ 12px). Count cards tilt ≤ 4°, lift 8px, carry a gold spotlight that follows the pointer, fade in a pseudo-element shadow and dim their neighbours. Nav has one gold underline that slides between links and follows the active section. Accordion opens by animating `grid-template-rows 0fr → 1fr`. Inputs have floating labels and a brass focus ring that fades in; invalid fields shake once and slide their message down; submit rolls to three bouncing dots; on success the form dissolves and the seal presses onto a docket number (`CR-26-0000`, derived from the form so a re-send matches) with the name and email echoed.\n- **Ambient (three at most in view, paused off-screen):** the hero sheet floats (11 s), the seal ring turns (70 s), a gold glow drifts (22 s); a 70 s marquee in authorities pauses on hover and focus.\n- **Reduced motion and no JS:** hidden pre-reveal states exist only under `html[data-cr-motion=\"live\"]` inside `prefers-reduced-motion: no-preference` (an inline script sets the attribute before first paint; a `<noscript>` rule makes `[data-reveal]` visible). With reduced motion nothing is hidden, nothing pins, nothing loops, Lenis never mounts, transform and clip-path changes become instant, opacity and colour still ease over 120 ms, and the page looks finished.\n- Animate `transform`, `opacity` and `clip-path` only. Never `width`, `height`, `top` or `box-shadow`.\n\n## Structure, tests, delivery\n\n- Folders: `brand/`, `content/` (typed firm, partners, facts, authorities, FAQs, clauses), `brief/` (pure maths + driver), `forms/` (validation + form), `motion/` (math, mode, Reveals, SmoothScroll, Magnetic, TiltCard, CountUp, Marquee, ScrollVars), `sections/`, `assets.tsx` with a labelled placeholder `Picture` for the two portraits.\n- Unit tests for the progress maths (runway, clause order, active clause, seal threshold, label), form validation and docket number, content integrity and the motion maths. Playwright tests for the pinned scrub and seal press, reveals, header hide/return, nav, accordion, form validate → loading → success with no network request, the phone menu, reduced motion (no pin, no loops, nothing hidden) and JS-disabled readability.\n- Quality bar: mobile Lighthouse performance ≥ 90, accessibility ≥ 95, best practices 100; AA contrast; no horizontal overflow at 375px; the template imports only npm packages and files inside its own folder.\n";
/* __CALDER_PROMPT_END__ */

export const VECTOR_PROMPT = `# Prompt: rebuild "VECTOR/90" (retro 90s runtime-tool landing page)

Build a one-page landing site in Next.js App Router + React + TypeScript + Tailwind CSS v4 for VECTOR/90, a developer tool that maps live runtime systems.

Use a black and deep-green base with cyan wireframe lines and signal-green active states. The visual language should evoke early SGI workstations, Tron and 90s CAD: raw polygonal wireframes, flat Gouraud-like shading, terminal readouts, scanlines and a grid floor receding toward a dark horizon. Avoid glass cards, gradients, modern SaaS blobs and soft rounded UI.

Create a procedural Three.js canvas behind the page containing a grid floor, horizon rays, a flat-shaded icosahedron with cyan wireframe overlay, two torus rings, a small satellite and a sparse particle field. Scroll should move the camera and rotate the object; reduced motion should keep the scene still.

Sections: Hero — “Make the invisible stack visible.” with runtime readouts; System — terminal trace; Runtime — Map, Replay, Resolve; Signal — operational metrics; Access — private beta CTA. Use monospace labels, uppercase technical metadata, visible focus states, semantic anchor navigation, scanline texture and restrained opacity/translateY reveals.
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

export const OPENHOUSE_PROMPT = `# Prompt: rebuild "OPENHOUSE" (conversion landing page for small businesses)

Build a landing page in Next.js App Router + React + TypeScript for the fictional conversion studio OPENHOUSE. The page has one job: book a 20-minute growth call for an owner-led small business.

The central idea is a lit front door. The hero contains a compact threshold form. Visitors choose one goal — fill a calendar, capture enquiries, or sell one service — then enter only their name and email. A valid local submission makes the threshold light and status dot settle open. The template must state that no request was sent because the form has no endpoint yet.

Use one wordmark, one filled primary button recipe, no navigation menu, no invented testimonials, logos, metrics, quotes, or photos. Sections: hero and form, what the call clears up, fit for service businesses / local shops / specialist practices, the welcome-listen-invite process, and a final form with a sticky booking action.

Use warm paper, ink, cotton, desk, board green, and terracotta tokens. Motion is organic and analog: unfurl and settle. Use a staged hero, mask-rise headings, drawn rules, paper-settle cards, and a single requestAnimationFrame scroll progress line. Content must be visible with JavaScript disabled and with prefers-reduced-motion: reduce.`;

export const HANDOFF_PROMPT = `# Prompt: rebuild HANDOFF (conversion landing page)

Build a Next.js 16 conversion landing page for a fictional outsourcing company that helps small businesses route manageable client work. Use a warm dotted paper canvas, near-black ink, signal orange, route blue, pass green, DM Serif Display, Geist and Geist Mono. The signature mechanic is a scroll-driven pipeline: INQUIRY, QUALIFIED, MATCHED, MANAGED, DONE. The form is local-only and validates name, work email and service lane before showing a brief received success state. Keep the page modular and builder-friendly for Webflow or WordPress, with clear section labels, cards, a sticky header, service lanes, proof metrics, fit check, and a dark close form. No external media is required; draw the dispatch desk with CSS geometry.`;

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

export const ALPINE_REEL_PROMPT = `# Prompt: rebuild “Alpine Reel” (horizontal eight-thousander landing page)

Build a Next.js 16 App Router page for the fictional editorial brand Alpine Reel. The page is a full viewport horizontal reel of the fourteen eight-thousanders. Its central idea is: the peaks are a film reel, so lateral movement is the navigation.

Use abyss #040B16, navy #08162A, ice #6EA8D2 and snow #FFFFFF. Load Playfair Display for peak titles and dossier copy, Geist for body, and Geist Mono for metadata. Desktop uses 80vw slides with 5vw gaps, five loop copies and a three-second fast-forward from K2 to Everest. Wheel, drag, edge-zone taps, arrow keys and the 14-pip counter snap the deck. Explore opens a right-side dossier, tilts the frame as a door and keeps its own vertical scroll. Reduced motion leaves the deck still and readable.`;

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

export const NIGHTLINE_PROMPT = `# Prompt: rebuild "NIGHTLINE"

Build a raw WebGL2 sleeper-train landing page where scroll moves through Departure, Midnight, Border crossing, and Dawn. Use the NIGHTLINE palette (#081423, #0D2238, #F4E8C1, #F4B65E, #A7B4C7, #C97972), Instrument Serif, DM Sans, and IBM Plex Mono. The page is a rain-covered train window with accessible DOM content, station rail, cabin cards, local booking validation, reduced-motion fallback, and a cursor condensation wipe. Animate transform, opacity, and clip-path only; test the pure journey maths, validation, TypeScript, and Playwright.
`;

export const AMAOTO_PROMPT = "# Prompt: rebuild AMAOTO (wagasa atelier landing page)\n\nBuild an isolated Next.js 16 App Router + React 19 + TypeScript landing page at /amaoto for fictional wagasa atelier AMAOTO. Use WebGLRenderer and the procedural createWagasaModel factory to show a 40-rib umbrella that opens from pleats to a taut washi dome as the visitor scrolls. Sections: Hero, Structure, Light, Canopy, Making and Commission. Palette: #1A1613, #F4ECDD, #F2B8C6, #D9748F, #C8412B, #B8923A, #2B3A55. Fonts: Shippori Mincho, Zen Kaku Gothic New and DM Mono. Keep the canvas behind content, expose pure setOpen and setExplode, support clickable parts, live sun-angle and canopy controls, reduced motion, a poster fallback and client-only form validation.";

export const PELLO_PROMPT = "# Prompt: rebuild \"Pello\" — money for the life you want\n\nBuild a complete isolated Next.js 16 / React / TypeScript / Tailwind v4 template at /pello. Install next react react-dom @phosphor-icons/react. Use server sections and client leaves. All assets must be local responsive AVIF/WebP. The supplied references inform only visual quality: invent the layout independently.\n\n# Pello — money for the life you want\n\n## Requirements\nAn isolated Next.js 16 App Router / React / TypeScript gallery template at /pello. Original imagery via the built-in image generator. The approved brand board lives in .openlanding-page/pello/board/index.html. Install: npm i next react react-dom @phosphor-icons/react.\nThe user explicitly requires an original layout: references inform only photography quality, spaciousness and polish. Never reuse the supplied left-copy/right-phone hero, trust logo strip, two-card feature grid, side accordion/phone section, portrait/quote split, or rounded download banner.\n\n## Concept\nMoney becomes meaningful when it has somewhere to go, so visitors allocate a sample balance among everyday spending, a rainy day and a weekend away. The total is conserved in integer cents. Every primary action leads to the planner or carries the selected plan into the local signup.\n\n## Palette\nIvory #FFF9F1 is the page; blush #F2E7E4 is the quiet panel; plum ink #321C2D is text; aubergine #653453 is the action color; guava #EF9A9A is the goal marker; matcha #DCE5BA is the planner field; leaf #45624A signals confirmation; mauve #70616F is secondary text. Derive all tints with color-mix(). Mauve on blush is 4.78:1; ivory on aubergine is 9.25:1. Pastels always use plum text.\n\n## Type\nManrope 400/500/600/700 for display, body and interface, Geist Mono 400 for monetary values only; both via next/font/google with distinct --font-pel-manrope / --font-pel-mono variables. Display 48–104px, section titles 36–72px, body 16–18px, small labels 12px. Fixed line breaks and reserved image dimensions prevent layout shift.\n\n## Layout\n1. Quiet navigation with original P mark, in-page links, plan action and a native mobile dialog.\n2. Centered, two-line oversized statement and concise lead, followed by an edge-to-edge panoramic train photograph with one attached balance receipt.\n3. Full-width matcha allocation studio, with an open introduction above the plan controls and a wide account panel whose three destinations are visible together.\n4. An editorial three-image journal: everyday, rainy day and weekend, with staggered image heights and open captions.\n5. A full-width dark plum product theater: centered heading, one large generated phone, a diagonal goal receipt and three plain product facts. No card grid or accordion beside the phone.\n6. One large centered customer quote; compact text-only selectors change the quote, not a large portrait.\n7. FAQ accordion with an understated introductory line.\n8. Integrated closing invitation, local signup, oversized wordmark and functional legal dialogs. No separate download banner.\n\n## Balance mechanic\nallocator/model.ts owns a $2,400.00 balance (240000 cents), allowlisted plan IDs, preset rainy-day percentages, bounded goal contributions, exact conservation and query-safe signup links. The default balanced plan is $1,200 everyday / $720 rainy day / $480 weekend. A native range changes the weekend contribution, leaving the rainy-day allocation fixed; everyday receives the exact remainder. Presets are a native radio group. Plain output values remain accessible. The selected plan and goal are carried in the signup URL. Unknown query values fall back to the balanced plan.\n\n## Motion\nIdentity: soft, confident. Verbs: flow and settle.\nTokens: ease-out cubic-bezier(.22,1,.36,1); ease-in-out cubic-bezier(.65,0,.35,1); spring linear(0,.5 15%,1.03 50%,1); press 100ms, feedback 200ms, state 280ms, reveal 800ms, hero 1100ms; stagger 65ms; reveal shift 24px.\nSignature moment: choosing a plan sends the guava transfer dot from the balance into the goal track as the three monetary values settle together.\nNative scroll with CSS smooth anchors; one rAF-throttled controller measures cached section offsets and writes scroll variables only to the actual affected nodes. No continuous React scroll updates. No new animation dependency.\n\n| Element | Enter | Scroll-linked | Hover / focus | Press / state change | Exit / handoff |\n|---|---|---|---|---|---|\n| Header / menu | logo settles, links stagger | compact data-scrolled after 48px; progress rail | sliding active link indicator, visible focus | menu icon morph; native dialog focus containment and Escape | anchored navigation closes dialog |\n| Hero | two line masks, lead and CTA stagger, image wipe | image shifts at most 28px; receipt settles | CTA fill wipe, arrow moves | scale .97 | panorama hands off to matcha field |\n| Reveal | rise, mask, wipe, scale or rule draw | observer marks in once | child owns focus | no input blocking | unobserve after entry |\n| Buttons | follow parent hierarchy | native anchors | fill wipe and restrained magnetic pull on fine pointers | .97 press, reversible release | retain actual anchor action |\n| Allocation intro | mask and label slide | normal flow; account connector draws with scroll | in-page focus | demo controls always available | next section overlaps stage edge |\n| Plan controls | small scale cascade | stage path draws with section progress | native focus and selected indicator | direct radio/range updates with bounded values | selection persists to signup |\n| Balance outputs | draw tracks, values settle | path progress controlled by section | accessible text equivalent | animated output and transfer dot; interruption retargets | goal receipt becomes journal cue |\n| Journal | alternating image wipes and caption rises | image parallax capped at 18px on desktop | images scale slightly; links underline | choose story updates planner query | open spacing yields to plum theater |\n| Product theater | phone clip wipe and facts cascade | small phone rise in one shared scroll controller | CTA arrow and receipt lift | direct jump to signup | flat dark field carries into quote |\n| Customer stories | large quote mask and rule draw | normal flow, no pinning | selector underline and focus | interruptible short crossfade and meaningful live region | stable reserved quote height |\n| FAQ | rule draw and grouped rise | normal document flow | focused summary indicator | details expansion; plus rotates | keeps question focus and anchor access |\n| Signup | centered copy mask and form rise | normal flow | floating label / focus border | validation shake, preparing state, confirmation receipt | reset restores email focus |\n| Footer / legal | wordmark rise and rule draw | normal flow | drawn links | native dialog with close / Escape | restored trigger focus |\n\nReduced motion: all final content visible, immediate planner values, no parallax, no magnetic pull, no decorative loops. No JavaScript: full content and balanced example visible; signup has a clear local-demo note, menu and legal links retain accessible fallbacks. Hover never carries essential information. Ambient receipt float is paused by visibility observer, hidden document and a user pause toggle.\n\n## Signature details\nThe guava goal dot, receipt notches, generous number spacing, small section indexes, and softly arched photographic crops recur without copying any reference composition.\n\n## Do / Don't\nUse original photography and truthful demo labels. Keep the original section ordering. Do not claim real customers, banking licenses, returns, app-store availability, or actual payment processing. All forms are local demonstrations and send no requests. Do not add stock company logos or nonfunctional app-store badges.\n\n## Files\nbrand/Logo.tsx, sections/*, allocator/model.ts and tests, allocator/BalanceStudio.tsx, motion/math.ts and tests, motion/Runtime.tsx, motion/Reveal.tsx, motion/Button.tsx, forms/validation.ts and tests, forms/Signup.tsx, content/data.ts, assets.tsx and generated manifest, layout.tsx, pello.css, icon.svg, opengraph-image.tsx, DESIGN.md and PROMPT.md.\n\n## Imagery\nFive original production images: life-panorama, hero-phone-plum, everyday-market, rainy-morning, weekend-cove. Prompts and usage are documented in docs/image-prompts/pello.md. Raw files in assets/incoming/pello; responsive 800/1600 AVIF and WebP in public/templates/pello. Only the panorama is eager / high priority.\n\n\n## Verification and motion audit\nThe focused improve-animations audit found two runtime defects: SSR-safe reduced motion initialization prematurely completed reveals, and a CSS duration serialized as seconds was interpreted as milliseconds. Both were fixed with regressions. Transfers now belong to committed plan changes, retarget when interrupted and cancel on unmount or reduced motion. Range changes use CSS track transitions and currency-aware aria-valuetext rather than multiple live-region announcements. Navigation uses one sliding indicator; pointer writes use requestAnimationFrame.\n";

export const AVEL_PROMPT = "# Prompt: rebuild “Avel” — more room for good thinking\n\nCreate an isolated, responsive landing page for Avel, a fictional AI company with several models. Use a wide, original coastal hero photograph with soft pastel brown sky, quiet limestone cliffs and deep pine water. Layer a polished AI product window into the hero, following the editorial feel of the supplied reference without copying a real product. Use a companion coastal photograph across the closing signup and footer, with light and dark treatments that keep text readable. Make “Get started” the primary CTA.\n\nUse pastel clay #CDB3A3, ivory #F8F5EF, deep pine #243A32, white #FFFFFF, sand #E8DDD2 and muted pine #5A6A60. Pair Newsreader serif headlines with Manrope sans-serif body and DM Mono utility labels. The original Avel mark is a small four-point star and wordmark.\n\nCompose the page from a landscape hero and product preview, a fictional logo belt, four benefits, a selectable model family, three steps, a company-logo orbit with a fictional testimonial, FAQ, demo signup and footer. The models are Avel Core for everyday tasks, Avel Reason for deeper questions and Avel Spark for creative work. Selection must update the model description and example response. The orbit must continuously rotate counterclockwise, with each logo staying upright; pause it offscreen and under reduced motion. Keep the company names and testimonial explicitly fictional.\n\nUse calm, warm motion: drift and settle. Animate entrances with subtle position and scale, include button and focus feedback, pause loops offscreen, show all content when JavaScript is unavailable and honor reduced motion. Use semantic controls, accessible labels, keyboard support, responsive images and a local-only signup demonstration that sends or stores nothing. Do not use WebGL, Three.js, canvas or 3D. Include metadata, a favicon, accessible contrast, and desktop and mobile layouts.\n\nThe hero and closing image sources and exact generation prompts are documented in docs/image-prompts/avel.md. Use the processed local responsive image assets. Do not deploy or commit unless asked.\n";

export const LANDINGX_PROMPT = "# Rebuild Landing X — a creative skill for landing pages\n\nBuild a complete responsive landing page for Landing X, the public-facing name of the create-landing-template agent skill. The site should showcase a diverse collection of real landing-page templates as its main attraction. Use impeccable.style only as inspiration for its restrained editorial typography, precise interface details, and motion; do not reproduce its layout, artwork, words, or before-and-after component.\n\n## Identity\n\nUse #F1F0E8 chalk as the primary canvas, #FAF9F3 warm white for the project index, #222622 ink for type and the approach section, #B53E2B vermilion for actions and emphasis, with #E4E6DD fog and #899385 sage for supporting surfaces. Derive tints from these colors. Use Barlow Condensed for display, Manrope for body, and IBM Plex Mono for labels. Create an original crossed-X mark.\n\n## Composition\n\nBegin with a full-width typographic masthead and a small strip of three project previews, then move directly into a substantial project index and 16:9 gallery. Give the work enough space to be the focus. Show Avel, Pello, Satsuma, Firstday, Rill, and Hiyas as six projects, using the supplied 16:9 project screenshots. Include accessible category filters and links to the existing local examples. Follow with a concise explanation of the skill, a three-step brief-to-build sequence, a copyable starter brief, and a footer. Avoid the reference website's side-by-side hero and demo layout.\n\n## Interaction and quality\n\nUse the gallery filter and staggered project sheets as the signature interaction. Use subtle state changes, visible focus, restrained motion, and a scroll-progress indicator. All content must be visible without JavaScript and under reduced motion. The copy button should report success or failure honestly, while the brief remains selectable. Do not claim a fake install command or collect user data. Include metadata, a favicon, a standalone HTML version, responsive layouts, and meaningful browser tests.\n\n## Screenshots\n\nUse the six supplied project screenshots. Their filenames and processing instructions are in docs/image-prompts/landingx.md. Keep a labeled placeholder fallback for missing assets.\n";

export const MERCER_PROMPT = `# Jules Mercer // Creative Developer

Build an isolated Next.js portfolio hero at \`/mercer\`: a slate \`#0A0D10\` blueprint grid, Geist headline reading “I BUILD / WHAT YOU / IMAGINE.”, chartreuse \`#CCFF00\` final line and CTA, off-white \`#E8ECEF\` copy, Geist Mono navigation and telemetry. Include the JM. lockup, availability, email contact, project previews, and accessible project/about dialogs.

The hero object is a code-only (2,3) torus knot, using Three.js with custom antialiased barycentric lattice shaders, cyan \`#00E5FF\` and lime \`#CCFF00\` vertex colors, additive translucent membrane, longitudinal filaments and an undulating 1,200-point envelope. Use closed transported frames; cap membrane geometry at 200 × 24. Keep a clear central aperture. Hover parallax is clamped and damped. Start near frontal, then allow native OrbitControls drag rotation, bounded Shift+drag panning and reset to the original view. Arrow keys rotate, Shift+Arrow keys move, and R/Home reset the focused interaction region. Preserve native vertical scrolling for wheel and touch gestures, with horizontal touch dragging to turn the object. Resize with a bounding-sphere camera fit that preserves the chosen view, cap device pixel ratio at 1.5 and show measured FPS.

The canvas must clean up all listeners, geometries, materials and renderer context, survive context loss/restoration, pause offscreen and when the tab or a dialog hides it, and provide a playback control. Reduced motion, no JavaScript and WebGL failure show a lightweight procedural SVG with truthful status. Mobile places the stage below the copy with native vertical scrolling and a horizontally scrollable project strip. Do not use external 3D assets or a bitmap in place of the procedural model.
`;

export const STILLWATER_PROMPT = `# Prompt: rebuild Stillwater, private coastal sanctuaries

Create a complete, responsive, self-contained HTML landing page for Stillwater, a fictional collection of private coastal retreats. Use a full-bleed photograph of a limestone cliffside villa at dusk, an oversized ivory serif headline reading “Another pace of living.”, restrained navigation, and a compact booking strip. Keep the architecture photographic and use a portrait-friendly hero on mobile.

Continue with a philosophy, three fictional sanctuaries, a selectable villa gallery, slow experiences, a coastal journal, a local inquiry preview, a closing coastal image, and a quiet footer. Use oyster, warm stone, forest slate and muted sage; pair Cormorant Garamond with Inter. Embed optimized imagery and fonts so the HTML opens directly from disk. Keep navigation, selectors, dialog, dates and guest controls functional and keyboard accessible. Validate dates and contact information, respect reduced motion, and make clear that the demo neither checks availability nor sends an inquiry. Do not invent reviews or real addresses.
`;

export const ZENO_PROMPT = `# ZENO. — Independent Creative Practice — Landing Page

Build a complete, responsive, interaction-rich landing page for **ZENO.** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** ZENO. — Independent Creative Practice
- **Description:** ZENO is an independent creative practice building identities, campaigns, and digital experiences for brands ready to challenge convention.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const PENUMBRA_PROMPT = `# PENUMBRA — Architectural Lighting Practice — Landing Page

Build a complete, responsive, interaction-rich landing page for **PENUMBRA** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** PENUMBRA — Architectural Lighting Practice
- **Description:** Architecture, after dark. An independent architectural lighting design practice shaping how spaces are seen, felt, and remembered through light.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const KHORA_PROMPT = "# Prompt: rebuild \"Khora\" (subterranean thermal baths & biospheric architecture carved from volcanic basalt)\n\nPaste everything below the line into your AI coding agent.\n\n---\n\nBuild a landing page in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** at `/khora` for a fictional architectural sanctuary and geothermal bath complex called **KHORA**: subterranean thermal pools, mineral steam chambers, and biospheric retreats carved directly into volcanic basalt in the Reykjanes rift valley of Iceland. Slogan: *\"Sanctuary carved from the earth's heat.\"* / *\"The architecture of deep time.\"* Install `npm i next react react-dom lenis three @types/three`. Read the installed Next docs before using any API. Keep the whole copy unit inside `src/app/(khora)/`, importing only npm packages and files from that folder.\n\n**Reference (look, pacing, and motion vocabulary; build your own brand):** clearwater.london and learnwithzero.com: one held hero that pushes through a geometric geological aperture into subterranean basalt darkness, kinetic 3D typography that un-skews and de-blurs as fonts settle, an endless drifting horizontal ring of monolithic chamber cards with inertia compression, a pinned 280svh multi-step thermal descent with exploding isometric basalt geometry, an interactive 3D WebGL thermal mist canvas with 3D-to-2D projected raycast hot-spots, and a floating glass dock navigation bar. Every name, dimension, mineral profile, architectural blueprint, and copy line here is original.\n\n**The central idea: a vertical geological descent.** As the visitor scrolls, they descend through the volcanic strata: from the cold mossy surface (0m) through the porous basalt mist chambers (−14m), the mineral silica baths (−38m), down to the magma bedrock vaults (−84m). The page header and dock track real-time depth, water temperature, and mineral salinity.\n\nMood: monolithic, volcanic, serene, tactile, elemental, quiet luxury. Use geological and architectural vocabulary plainly: basalt, caldera, silica, geothermal baseline, bedrock, thermal strata, mist veil, aperture, monolith, fissure. Specific numbers only: 38.4°C baseline, −42m subterranean depth, pH 7.8 mineral spring, 450-year geothermal cycle, 14 suites, 840 hPa chamber pressure.\n\n---\n\n## Brand & Visual System\n\n- **Palette (eight colours; tints only via `color-mix()`, registered in `scripts/templates.config.ts`):** \n  - `moss` `#E8EAE3` (surface sky, pale lichen page background)\n  - `paper` `#F7F8F5` (cards, floating tags, glass highlights)\n  - `basalt` `#0F1012` (subterranean darkness, carved rock, primary ink)\n  - `obsidian` `#17181C` (monolith cards, deep pool containers)\n  - `ash` `#63666E` (technical readouts, secondary annotations)\n  - `magma` `#E25822` (geothermal heat indicator, active temperature accents, cursor fire)\n  - `silica` `#7FA4A6` (mineral water wash, cold plunge highlight, pool waterline)\n  - `steam` `#D2D9D9` (atmospheric mist, raycast button text, borders).\n- **Typography (`next/font/google`, distinct CSS variables):** \n  - Editorial Serif (`--font-kh-serif`, Cormorant Garamond or Ryhmes Display equivalent, weight 300/400) for contemplative headlines, Latin mineral names, and philosophical statements;\n  - Monolithic Sans (`--font-kh-sans`, Neue Montreal or Inter, weight 400/500, letter-spacing −0.035em) for titles, chamber names, and navigation;\n  - Technical Mono (`--font-kh-mono`, JetBrains Mono or Google Sans Code, 11–12px uppercase) for depth odometers, Celsius readouts, chamber coordinates, and architectural elevations.\n- **Logo:** A monolithic basalt prism cleaved by a diagonal geothermal fissure, SVG in a 48 viewBox (`M12 4L36 4L42 22L24 44L6 22Z` with an intersecting fissure path `M24 4L22 24L26 44`), accompanied by the tracked uppercase wordmark \"KHORA\" (weight 450, tracking 0.24em). Ship `brand/Logo.tsx`, `icon.svg`, and `opengraph-image.tsx`.\n- **Signature Details:** \n  - Dynamic Subterranean Depth Odometer (measures scroll progress mapped to `0m` down to `−84m`);\n  - Geothermal Status readout (`Reykjanes Rift · 63°52′N 22°26′W · 38.4°C`);\n  - Volcanic steam particulate canvas with cursor-reactive raymarching;\n  - Pinned isometric basalt blocks that deconstruct and scatter on scroll exit;\n  - Magnetic pill buttons with tactile label drag;\n  - Custom fluid cursor with scroll orientation arrow.\n\n---\n\n## Page Architecture & Sections\n\n### 1. Top Bar (Fixed)\n- Brand mark & lockup on left; live geothermal readout right: `DEPTH: -00M` · `38.4°C` · `CALDERA QUIET`.\n- Seamless color inversion: flips from `basalt` ink to `paper` when the subterranean stratum opens.\n- Right CTA: Magnetic button \"Request Bathing Sanctuary\" with arrow icon.\n\n### 2. Hero (`#surface`, held for 320svh, sticky surface floor)\n- Background: Pale moss-tinted atmosphere with faint volcanic dust noise (`canvas.gl`).\n- Eyebrow: `[ REYKJANES VOLCANIC RIFT · ICELAND ]` in mono tracking 0.2em.\n- Headline: 4 asymmetric rows staggered horizontally:\n  - Line 1: `Carved from`\n  - Line 2: `the earth's heat`\n  - Line 3: `into stone`\n  - Line 4: `and silence`\n- Headline reveal: Words enter with 3D perspective kinetic tilt:\n  `transformOrigin: \"50% 50%\", yPercent: 100 -> 0, skewY: -5deg -> 0deg, rotateY: 10deg -> 0deg, scale: 1.15 -> 1.0, filter: blur(8px) -> blur(0px), opacity: 0 -> 1` over 1.89s with `Expo.easeInOut`.\n- Subtitle: Lines split and revealed from bottom masks (`translateY(115%) -> 0%`).\n- Center Fissure Aperture: A geometric basalt crevasse in the center of the hero stage. As the user scrubs through 100svh to 240svh, the dark subterranean house clips outward via `clip-path: polygon(...)` from a narrow 2rem slit to cover 100% of the viewport, plunging the page from surface pale to basalt black.\n\n### 3. The Thermal Chambers (`#chambers`, basalt black, 100svh)\n- Header: *\"Five thermal sanctuaries carved along the geothermal fissure.\"*\n- Filter chips: `All Chambers`, `Porous Basalt`, `Silica Lagoon`, `Magma Vault`, `Cold Rift`. Active pill glides underneath with a smooth elastic spring.\n- **Endless Monolithic Drifting Ring:**\n  - 8 tall architectural monolith cards drifting continuously right to left (−32 px/s).\n  - Mathematical loop: `loopX(i, n, slot, offset) = wrap(i * slot + offset + slot, n * slot) - slot`.\n  - Perspective arc: each card lifts and turns toward the user: `y = 32 * d^2`, `rotateY = 6deg * d`, `scale = 1 - 0.04 * d^2`.\n  - Native scroll pulling: page scroll scrubs the ring forward (+0.35px per scroll px).\n  - Physics: 1:1 mouse drag with inertia fling and momentum card squashing (`scaleY: 0.95`, image counter-scale `scale: 1.05`).\n  - Hovering a card glides ring to a soft halt and sets its opacity to `1.0` while dimming sibling cards to `0.25`.\n  - Cards:\n    1. *The Obsidian Basin* (−18m · 39.2°C · Raw Black Glass)\n    2. *Silica Steam Cavern* (−26m · 41.5°C · High Mineral Density)\n    3. *The Basalt Labyrinth* (−34m · 37.8°C · Acoustic Isolation)\n    4. *Magma Rift Bath* (−52m · 43.0°C · Geothermal Bedrock)\n    5. *Glacial Plunge Vault* (−12m · 9.4°C · Ice Fissure Runoff)\n  - Card 3D tilt: cursor movement on each card calculates `rotateX`, `rotateY` with lerp smoothing factor `0.12`.\n\n### 4. The Descent: Three Depths of Heat (`#strata`, pinned for 280svh)\n- Pinned stage: `#strataSticky` pins to top of screen for 280svh.\n- Character-by-character scroll progress text reveal: *\"Human bodies immersed in mineral waters filtered through four hundred years of volcanic rock.\"* Characters fade from muted slate (`#63666E`) to bright steam white (`#FFFFFF`) driven directly by normalized scroll progress.\n- Three synchronized depth layers:\n  - **Phase 1 (0%–33%):** Porous Basalt Layer (−14m). Card 1 and depth readout fade in; thermal mist shader intensifies.\n  - **Phase 2 (33%–66%):** Mineral Silica Springs (−38m). Card 2 fades in; Card 1 dims to 0.2; water tone shifts to mineral cyan.\n  - **Phase 3 (66%–100%):** Magma Bedrock Vault (−84m). Card 3 fades in; Card 2 dims to 0.2; magma glow accents emerge.\n- **Deconstruction Exit:** As `#architecture` approaches, the pinned chamber container clips with `clip-path: inset(0% 6rem 50rem round 0 0 2rem 2rem)`, and 8 floating isometric basalt cubes (`.cube._1` through `.cube._8`) explode outward to calculated margin offsets.\n\n### 5. Architectural 3D Projection Canvas (`#architecture`, 120svh)\n- Dedicated Three.js WebGL canvas synchronized with page scroll and camera projection.\n- **Geothermal Mist Shader:** Raymarched signed distance field (SDF) procedural fog with mouse boolean blending (cursor pushes mist away).\n- **Subterranean Model:** Three.js GLTF architectural massing of the subterranean chambers.\n- **3D-to-2D Projected Hotspots:**\n  - 4 invisible 3D locator boxes in the scene (`chambers A, B, C, D`) projected via `loc.getWorldPosition(v).project(camera)` to set exact CSS translations `style=\"transform: translateX(...) translateY(...)\"` on HTML magnetic buttons.\n  - Three.js Raycaster detects mouse hovering over 3D hot-spots and highlights the matching DOM button with `.gl-raycast-active`.\n\n### 6. Geothermal Timeline (`#chronology`, 100svh)\n- Draggable timeline: *450-Year Rainwater Filtration Cycle*.\n- GSAP `Draggable` with inertia physics.\n- Custom Drag Cursor: circular `#dragCursor` follows mouse with smooth lerp (`0.17` ease), scales to `0.8` on mousedown, and reveals an SVG drag arrow with an inner label.\n- Scale inertia: cards compress horizontally in real time based on fling velocity.\n\n### 7. Private Bathing Residency & Inquiry (`#inquiry`, 120svh)\n- Background shifts to deep volcanic night (`#0F1012`).\n- Kinetic headline: *\"Enter the deep earth.\"*\n- Interactive Inquiry Call Sheet:\n  - Sanctuary suite selection (Obsidian Suite, Caldera Residence, Magma Vault).\n  - Real-time in-memory validation (full name, email, guest count 1–4, target lunar season).\n  - Shakes once on error; on valid submit, rolls into bouncing dots for 800ms, then slides up a signed architectural voucher with a unique reservation hash (`KH-XXXX-IS`) and a stamped wax seal. Zero network calls.\n\n### 8. Floating Glass Dock (Fixed, Bottom Center)\n- Minimalist glass pill with blurred backdrop (`backdrop-blur-md`).\n- Contains:\n  - Live Depth indicator (`-42m`);\n  - Chamber quick-jump drawer toggle;\n  - Private Inquiry button.\n- A 1px hairline across the top of the dock fills horizontally from 0% to 100% in exact synchronization with page scroll progress.\n\n---\n\n## Technical Motion & Physics Contract\n\n- **Scroll Engine:**\n  ```typescript\n  // Lenis instance bound to GSAP ticker — zero frame desync\n  const lenis = new Lenis({\n    orientation: 'vertical',\n    gestureOrientation: 'vertical',\n    syncTouch: true,\n    autoRaf: false\n  });\n  gsap.ticker.add((time) => {\n    lenis.raf(time * 1000);\n  });\n  ```\n- **Motion Easings (`CustomEase`):**\n  - `khoraSmooth`: `\"0.33, 0, 0, 1\"` (standard editorial deceleration)\n  - `khoraBounce`: `\"0.10, 0.69, 0.39, 1.03\"` (elastic navigation indicator pill)\n  - `khoraAperture`: `\"0.65, 0, 0, 1\"` (deep subterranean crevasse zoom)\n- **Magnetic Buttons:**\n  - Every `[data-magnetic]` element calculates distance vector `(dx, dy)` to cursor.\n  - Clamps displacement to a 12px radius; button moves to `(h, c)` while inner label dampens at `0.4 * h, 0.4 * c` with `scale: 0.96`.\n- **GPU Rules:**\n  - Animate strictly `transform`, `opacity`, `clip-path`, and SVG stroke offsets. Zero layout thrashing (`top`, `left`, `margin` inside scroll loops are strictly prohibited).\n  - Target 60fps on desktop, Cumulative Layout Shift (CLS) 0.\n- **Accessibility & Reduced Motion:**\n  - `@media (prefers-reduced-motion: reduce)` disables all WebGL mouse tracking, smooth scrolling, and aperture wipes. The page renders as an elegant, clean editorial layout with native scrolling and instant card visibility.\n  - Full keyboard accessibility: Esc dismisses modals, visible high-contrast focus rings, and full screen-reader label compliance.\n\n---\n\n## Deliverables & Directory Structure\n\nPlace all code cleanly inside `src/app/(khora)/khora/`:\n- `page.tsx`: The primary route and composition.\n- `layout.tsx`: Isolated layout with metadata and fonts.\n- `brand/`: `Logo.tsx`, `BasaltFloor.tsx`, `Symbols.tsx`.\n- `stage/`: `ScrollController.tsx`, `DepthOdometer.tsx`, `ApertureZoom.tsx`.\n- `chambers/`: `ChambersRing.tsx`, `ChamberCard.tsx`, `CardTilt.ts`.\n- `strata/`: `StrataSticky.tsx`, `FadeinText.tsx`, `IsometricCubes.tsx`.\n- `canvas/`: `ThreeScene.tsx`, `MistShader.ts`, `RaycastHotspots.ts`.\n- `dock/`: `GlassDock.tsx`, `InquiryDrawer.tsx`, `MenuDrawer.tsx`.\n- `forms/`: `InquiryForm.tsx`, `voucher.ts` (tested validation rules).\n- `PROMPT.md`: This exact specification.\n";

export const PITCHLANE_PROMPT = "# Prompt: rebuild Pitchlane, AI-powered presentation platform\n\nCreate a complete, responsive, self-contained HTML landing page for **Pitchlane** — an AI-powered presentation platform with the tagline *\"Make ideas land. From the first idea to the final slide.\"*\n\n## Brand & Visual System\n- Palette: Ink Indigo `#17182B`, Frost `#F7F8FF`, Brand Purple `#7654DF`, Soft Lilac `#E6DFFB`, Violet Accent `#7A66E9`, Coral Signal `#FF716C`, Sky Blue `#61BBFA`.\n- Typography: Clean neo-grotesque sans-serif (Inter / PitchInter) across display, body, and UI elements.\n- Embedded media: Inline base64 fonts and cover images to guarantee standalone offline usability.\n\n## Key Sections & Interactions\n1. **Hero:** High-impact value proposition *\"Present ideas that actually land\"*, call-to-action buttons, and an interactive slide preview deck.\n2. **Slide Deck Showcase:** Interactive carousel of modern presentation templates (Architectural Geometry, Iridescent Forms, Clear Structure, Momentum, Fresh Perspective, Design Studio).\n3. **Workflow & Features:** Intelligent slide layout, kinetic narrative structuring, real-time styling, and team collaboration tooling.\n4. **Interactive Studio Demonstration:** Tabbed interface demonstrating prompt-to-deck transformation, slide editing, and export workflows.\n5. **Social Proof & Testimonials:** Customer stories and quantitative performance metrics.\n6. **Pricing & Sign-up:** Transparent tier comparison and newsletter/trial signup form with client-side validation.\n7. **Footer:** Comprehensive site navigation links, social handles, and copyright information.\n\nKeep all navigation, carousel buttons, modal dialogs, and form controls fully interactive and accessible via keyboard. Respect `prefers-reduced-motion` and ensure CLS is 0.\n";

export const STRATA_PROMPT = "# Prompt: rebuild STRATA, contemporary ceramic vessels\n\nCreate a complete, responsive, self-contained HTML landing page for **STRATA** — contemporary ceramic vessels and sculptural studio with the title *\"Formed by Earth\"*.\n\n## Brand & Visual System\n- Palette: Basalt `#24221F`, Charcoal Ink `#292620`, Bone `#E9E1D6`, Clay Paper `#EFE9DF`, Raw Stone `#BDA78F`, Terracotta Clay `#AF765D`, Sandstone `#B89C81`, Ceramic Blush `#C58E6A`.\n- Typography: High-contrast architectural serif (Bodoni MT / Didot / EB Garamond) paired with clean geometric sans-serif (Inter).\n- Media: Self-contained base64 embedded imagery and procedural grain filters for zero external network dependency.\n\n## Key Sections & Interactions\n1. **Hero (Centered Gallery Composition):** Distinct vertical hierarchy featuring collection identifier `CONTEMPORARY CERAMICS / COLLECTION 001`, fully readable headline `FORMED BY EARTH.` in upper 17–28%, centered ceramic vessel (55–65svh) with warm spotlight bloom and atmospheric concentric rings, and lower italic subtitle *Defined by time.* Breathing scroll indicator and collection metadata.\n2. **Manifesto:** Editorial statement on architectural permanence and considered living.\n3. **Macro Immersion:** Scroll-driven circular zoom into raw clay mineral grain and surface texture.\n4. **Object Anatomy:** Dimensional specifications, batch numbers, firing temperatures, and silhouette study.\n5. **Craft Journey:** Step-by-step kiln, wheel, and hand-finishing processes with atmospheric background imagery.\n6. **Interior Living:** Architectural placement and interior scale exploration.\n7. **Collection Switcher:** Interactive finish selector (Limestone, Volcanic, Terracotta) updating vessel imagery, background tint, and technical notes in real time.\n8. **Consultation Dialog:** Accessible modal dialog for private commissions with client-side form validation.\n9. **Colophon Footer:** Massive sculptural wordmark, studio directory links, and legal colophon.\n\nEnsure complete accessibility: visible focus rings, Escape key modal closing, ARIA live regions, and comprehensive support for `prefers-reduced-motion`.\n";

export const ARCSIGNAL_PROMPT = `# Arc & Signal — Intelligence, in Sync. — Landing Page

Build a complete, responsive, interaction-rich landing page for **Arc & Signal** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** Arc & Signal — Intelligence, in Sync.
- **Description:** Connect models, agents, tools, and data in one orchestration layer built for clarity, control, and scale.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const AUREL_PROMPT = `# AUREL — Independent Luxury Horology — Landing Page

Build a complete, responsive, interaction-rich landing page for **AUREL** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** AUREL — Independent Luxury Horology
- **Description:** An exploration of precision, permanence, and the art of making time. Discover AUREL Collection 01 — The Origin.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const KAIROK_PROMPT = `# KAIRO K-01 — Concept Mirrorless Camera — Landing Page

Build a complete, responsive, interaction-rich landing page for **KAIRO K** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** KAIRO K-01 — Concept Mirrorless Camera
- **Description:** See beyond the expected. An interactive cinematic product experience and optical exploration for the fictional KAIRO K-01 mirrorless camera concept.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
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

export const GLYPHWORK_PROMPT = `# GLYPHWORK — Independent Type Foundry — Landing Page

Build a complete, responsive, interaction-rich landing page for **GLYPHWORK** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** GLYPHWORK — Independent Type Foundry
- **Description:** Experimental Swiss-modernist independent type foundry and live variable typography laboratory.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const HOLLOWAY_PROMPT = `# HOLLOWAY — Modular Living & Architectural Room Studio — Landing Page

Build a complete, responsive, interaction-rich landing page for **HOLLOWAY** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** HOLLOWAY — Modular Living & Architectural Room Studio
- **Description:** Objects for the spaces we live in. Explore the HOLLOWAY modular furniture collection and interactive architectural room-design studio.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const FORUM_PROMPT = `# FORUM — Revenue Intelligence System — Landing Page

Build a complete, responsive, interaction-rich landing page for **FORUM** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** FORUM — Revenue Intelligence System
- **Description:** One intelligent system for your contacts, conversations, pipeline, and next move. An OpenLanding interactive product concept.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const ORBITBEYOND_PROMPT = `# ORBIT & BEYOND — 2045 Lunar Weekend Concept — Landing Page

Build a complete, responsive, interaction-rich landing page for **ORBIT & BEYOND** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** ORBIT & BEYOND — 2045 Lunar Weekend Concept
- **Description:** Standalone cinematic concept experience for ORBIT &amp; BEYOND, a speculative 2045 lunar weekend expedition company in the OpenLanding collection.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const POSTMARK_PROMPT = `# POSTMARK — Collect Places. Keep Stories. — Landing Page

Build a complete, responsive, interaction-rich landing page for **POSTMARK** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** POSTMARK — Collect Places. Keep Stories.
- **Description:** A tactile travel-memory journal for saving photos, locations, handwritten memories, and creating collectible digital postcards.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const TESSERA_PROMPT = `# TESSERA — Architectural Acoustic Wall Systems — Landing Page

Build a complete, responsive, interaction-rich landing page for **TESSERA** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** TESSERA — Architectural Acoustic Wall Systems
- **Description:** Modular sculptural acoustic wall installations engineered for architectural interiors. Sound, shaped by design.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const SURFACE08_PROMPT = `# SURFACE/08 — Interactive WebGL Background Laboratory — Landing Page

Build a complete, responsive, interaction-rich landing page for **SURFACE/08** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** SURFACE/08 — Interactive WebGL Background Laboratory
- **Description:** An interactive material study and hero-background laboratory featuring eight real-time GPU-driven Three.js surfaces: Chroma Fluid, Fluted Light, Silk Atmosphere, Glass Lens, Aurora Field, Chromatic Ribbons, Bokeh Reactor, and Refraction Field.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const MIZUNOWA_PROMPT = `# MIZUNOWA — An imagined garden in motion — Landing Page

Build a complete, responsive, interaction-rich landing page for **MIZUNOWA** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** MIZUNOWA — An imagined garden in motion
- **Description:** Explore an imagined Japanese garden through a living koi pond, a sakura grove, and a quiet shrine courtyard.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const SERRAFORM_PROMPT = `# SERRAFORM — Fold 16 — Landing Page

Build a complete, responsive, interaction-rich landing page for **SERRAFORM** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** SERRAFORM — Fold 16
- **Description:** Design Fold 16 in your browser: shape sixteen connected felt panels, mix custom colors with an interactive wheel, choose original prints or local artwork, and prepare a room brief.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const SOLSTICE_PROMPT = `# Solstice — Interactive Painted Desert — Landing Page

Build a complete, responsive, interaction-rich landing page for **Solstice** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** Solstice — Interactive Painted Desert
- **Description:** A full-bleed 2.5D interactive painted desert background environment with dry-brush canyon strata, atmospheric haze, pointer parallax, and scroll-reactive depth.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const CELESTIAL_HORIZON_PROMPT = `# Celestial Horizon — 2.5D Space Hero Background — Landing Page

Build a complete, responsive, interaction-rich landing page for **Celestial Horizon** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** Celestial Horizon — 2.5D Space Hero Background
- **Description:** A reusable, cinematic 2.5D outer-space WebGL landing-page background scene built with React, TypeScript, Three.js, React Three Fiber, and Drei.
- **Stack:** Next.js 16 · React 19 · Three.js · R3F · Tailwind v4
`;

export const THELASTLIGHT_PROMPT = `# The Last Light — Landing Page

Build a complete, responsive, interaction-rich landing page for **The Last Light** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** The Last Light
- **Description:** Interactive real-time 3D coastal lighthouse environment with Gerstner ocean waves, dynamic weather, volumetric beacon, boat buoyancy physics, and cinematic storm sequence.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const BLOOM_DECAY_PROMPT = `# BLOOM//DECAY — The Living Botanical Canvas — Landing Page

Build a complete, responsive, interaction-rich landing page for **BLOOM//DECAY** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** BLOOM//DECAY — The Living Botanical Canvas
- **Description:** An interactive 2D mixed-media botanical timelapse artwork combining procedural aged paper, ink diffusion, copperplate engravings, and layered organic floral blooming.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const KIRIGAMI_PROMPT = `# KIRIGAMI — The Living Paper World — Landing Page

Build a complete, responsive, interaction-rich landing page for **KIRIGAMI** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** KIRIGAMI — The Living Paper World
- **Description:** An interactive 2.5D handcrafted Japanese paper-cut landscape with layered cardstock depth, scroll-controlled pop-up unfolding, living wind animation, and pointer parallax.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const ASAGIRI_PROMPT = `# Asagiri — Japanese Scenic Hero Background — Landing Page

Build a complete, responsive, interaction-rich landing page for **Asagiri** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** Asagiri — Japanese Scenic Hero Background
- **Description:** A serene, layered 2.5D Japanese-inspired scenic landing-page background built with React, TypeScript, Three.js, React Three Fiber, and Drei.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const DITHER_CITY_PROMPT = `# DITHER//CITY — Landing Page

Build a complete, responsive, interaction-rich landing page for **DITHER//CITY** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** DITHER//CITY
- **Description:** Interactive 2.5D sci-fi megacity background rendered with procedural Three.js brutalist architecture, a 3D ringed planet, and real-time GLSL Bayer dithering and halftone screening.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const TALUS_PROMPT = `# talus — On-Premise AI Model Foundry & Local Inference Appliances — Landing Page

Build a complete, responsive, interaction-rich landing page for **talus** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** talus — On-Premise AI Model Foundry & Local Inference Appliances
- **Description:** Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const CORBEL_PROMPT = `# corbel — Landing Page

Build a complete, responsive, interaction-rich landing page for **corbel** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** corbel
- **Description:** Sovereign AI compute and direct-to-chip liquid-cooled infrastructure for finance, healthcare, and national research labs.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const ALBEDO_PROMPT = `# albedo — Spatial World Models & Real-Time Physics — Landing Page

Build a complete, responsive, interaction-rich landing page for **albedo** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** albedo — Spatial World Models & Real-Time Physics
- **Description:** Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const COURSEGRADE_PROMPT = `# Course & Grade — Dry-Stone Masonry, Bluestone Terraces & Storm Grading — Landing Page

Build a complete, responsive, interaction-rich landing page for **Course & Grade** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** Course & Grade — Dry-Stone Masonry, Bluestone Terraces & Storm Grading
- **Description:** Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const SOLWAY_PROMPT = `# solway — Off-Grid Architectural Sanctuaries — Landing Page

Build a complete, responsive, interaction-rich landing page for **solway** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** solway — Off-Grid Architectural Sanctuaries
- **Description:** A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
`;

export const WEFT_PROMPT = `# weft — Deterministic AI Workflow Agents for Production Work — Landing Page

Build a complete, responsive, interaction-rich landing page for **weft** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** weft — Deterministic AI Workflow Agents for Production Work
- **Description:** AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates.
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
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

export const WAYPOINT_PROMPT = `# Waypoint Rebuild Prompt

Build a high-craft career outreach and pipeline tracking landing page for "Waypoint" based on an editorial aesthetic with warm pastel brown surfaces, crisp obsidian typography, and interactive client-side sandboxes.

## Key Features & Structure
1. **Brand Identity:** Waypoint ("Pitch with intention. Land the offer."). The calm, systematic direct-outreach pipeline for senior engineers and product designers.
2. **Color Palette:**
   - Background Canvas: Light Pastel Brown (\`#EDE6DF\` / \`#F5EFEB\`).
   - Cards & Elevated Surfaces: Crisp White (\`#FFFFFF\`).
   - Typography: Obsidian (\`#121417\`) and Dark Charcoal (\`#2B2F38\`). Strictly NO brown text for high contrast.
   - Pastel Accents: Soft Sage (\`#D8EADF\`), Pastel Sky (\`#DBE8FA\`), Pastel Apricot (\`#FCE8DC\`), Pastel Lavender (\`#ECE6F6\`).
   - Colophon Footer: Deep Obsidian Navy (\`#16181D\`).
3. **Sections:**
   - Floating glass header with brand lockup, section navigation, and sign-in controls.
   - Full-bleed atmospheric hero with half-shown pipeline board peeking at the fold, elevating smoothly on continuous scroll parallax.
   - 4-card feature bento grid with playable micro-widgets: interview round calendar, Kanban stage advancer, zero-knowledge encryption switch, and live simulated recruiter response toast.
   - Three-tier pricing grid with Monthly/Annual billing cadence switch animating prices with rolling vertical odometer numbers.
   - 4-question accessible accordion FAQ section.
   - Early access waitlist card with email validation and floating tech logo cluster.
   - Deep contrast colophon footer with 4 link columns and an embossed lowercase watermark "waypoint".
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

export const DAYMARK_PROMPT = `# DAYMARK — A brighter way to power home

Build a residential solar design landing page around an illustrative sun path over a fixed architectural photograph. Use a limestone, cobalt, copper, graphite and sunflower palette. Include a time dial, seasonal variations, roof zones, three architectural process strips, qualitative project factors, field photography and a local inquiry demonstration. Clearly disclose that all results are illustrative and that no inquiry is sent. Make every control keyboard accessible and provide reduced-motion and mobile layouts.`;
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
    hasDownload: false,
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
    hasDownload: false,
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
    hasDownload: false,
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
  hasDownload: false,
  title: "Cinder",
  description: "Lit at six. Ash by ten. A twelve-seat wood-fire tasting counter where scrolling burns the hearth down from 900 °C to ash, re-grading the whole page as each course arrives at its temperature.",
  category: "food",
  categories: ["food"],
  industry: "Restaurant & Hospitality",
  stack: "Next.js 16 · React 19 · Lenis · CSS scroll engine · Tailwind v4",
  badges: ["Heat-Driven Scroll", "Turnable Courses", "Seat Chart Booking"],
  previewImage: "/templates/cinder/preview-1600.webp",
  promptMarkdown: CINDER_PROMPT,
  model: "Claude Opus 5.5 Low",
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
    model: "Gemini 4 Argon High",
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
    model: "Gemini 4 Argon High",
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
