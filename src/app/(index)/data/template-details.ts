import type { TemplateDetails } from "./categories";
import type { TemplateSlug } from "./templates";

/**
 * Editorial details for the 15 highest-search-intent template detail pages.
 * Every bestFor, section list, and visual note is grounded in the template's source and rebuild prompt.
 */
export const TEMPLATE_DETAILS: Partial<Record<TemplateSlug, TemplateDetails>> = {
  aldercrumb: {
    bestFor:
      "Neighborhood bakeries, sourdough micro-bakeries, coffee shops, and local cafes that want daily bake schedules, filterable menus, live hours, and local catering estimates without a PDF menu.",
    sections: [
      "Sticky editorial header with Bake Schedule, Seasonal Menu, Customer Reviews, Visit, and Catering action",
      "Full-bleed photographic hero paired with an interactive Weekday/Weekend live oven-pull schedule",
      "Filterable seasonal menu across pastries, sourdough, and espresso with dietary tags and allergen details",
      "Neighborhood customer reviews with ordered item and regular-since metadata",
      "Store hours and Ballard directions panel with client-computed live open/closed badge",
      "Interactive catering estimator with package picker, guest count, live price range, and client validation",
      "Dark ink footer with explore links, hours, contact details, and catering email",
    ],
    visualNotes:
      "Warm flour-and-hearth editorial palette (#FBF8F3 canvas, #F3ECE1 linen, #2F4A3C sage live status, #A6762D wheat, #8F3D2E rust) pairing Fraunces display headings with DM Sans UI copy and tabular times/prices.",
  },
  forum: {
    bestFor:
      "B2B CRM platforms, revenue-intelligence startups, and sales ops SaaS products looking for a dark, technical observatory aesthetic with an interactive pipeline demo.",
    sections: [
      "Sticky ruled top navigation bar (ForumHeader)",
      "Hero with real-time 2.5D Three.js Monolith and Solar Eclipse rendered through an 8x8 Bayer ordered-dither shader",
      "Scroll-scrubbed 72-node noise-to-constellation SVG manifesto (SignalManifesto)",
      "Three-plate FeatureGallery with interactive detail modals",
      "235vh scroll-scrubbed IntelligenceEngine chapter",
      "Interactive client-side CRM/inbox SignalBoardDemo simulator with ResizeObserver SVG connectors",
      "Panoramic WideFieldInterlude, rotating-aperture ForumFinale, and 4-column ruled footer",
    ],
    visualNotes:
      "Deep obsidian (#0E100C) and dark slate (#171814) chambers accented with archival khaki (#B9B28A), darkened olive (#8C876B), pale bone (#D7D1B8), and ivory (#F6F3EA), driven by Three.js, GSAP ScrollTrigger, and Motion.",
  },
  orrery: {
    bestFor:
      "Multi-agent AI startups, developer orchestration platforms, and technical product launches that want a keyboard- and wheel-driven keynote narrative instead of a conventional scrolling SaaS page.",
    sections: [
      "Fixed top bar with wordmark, Book a demo button, slide counter (01/10), and right-hand chapter rail",
      "Slide 01 Title hero with brass-orrery visual and scroll/keyboard prompt",
      "Slide 02 Problem breakdown highlighting three single-agent failure modes",
      "Slide 03 The orrery dark-ink slide with animated 600x600 SVG orbital hand-off diagram",
      "Slides 04–09 Orchestration architecture, use cases, security texture, and team workflow chapters",
      "Slide 10 Closing demo CTA with deep-linked slide hash support and stacked mobile/reduced-motion fallback",
    ],
    visualNotes:
      "Strict four-color editorial system (#0E0F13 ink, #F2EFE8 bone, #2F3BFF ultramarine, #FFB000 amber) with Instrument Serif italic turns, Inter Tight body copy, Geist Mono eyebrows, and 700ms clip-path slide wipes via GSAP Observer.",
  },
  meridian: {
    bestFor:
      "AI coding IDEs, developer tools, local-first CLI workspaces, and engineering platforms orchestrating parallel coding agents across git worktrees.",
    sections: [
      "Nocturnal alpine hero with blue-hour ridge parallax and floating glassmorphism 3-pane workspace mockup",
      "Interactive 6-card feature bento grid for local-first multi-model orchestration",
      "Live HTML5 canvas agent-swarm fork/merge visualizer",
      "5-stage scroll-linked workflow timeline",
      "Monthly/annual pricing section and 4-slide customer testimonial carousel",
      "Persistent live telemetry status bar with Download and Walkthrough modal dialogs",
    ],
    visualNotes:
      "Deep obsidian night-slate surfaces (#06090F, #0C121E, #0F1726) with cool-slate typography (#F1F5F9, #94A3B8) and glacier-cyan accents (#22D3EE, #06B6D4), layered SVG alpine fallbacks, and zero external API calls.",
  },
  weft: {
    bestFor:
      "AI agent workflow platforms, enterprise automation SaaS, and LLM governance tools that need to explain deterministic tool calls, guardrails, and human-in-the-loop approvals.",
    sections: [
      "Sticky backdrop-blurred navbar with workspace and walkthrough triggers",
      "Interactive 3-preset live workflow pipeline canvas (HeroCanvas) featuring human approval gates",
      "8-connector integration StackStrip",
      "3-tab ControlPlaneSection covering Model Routing, Guardrails, and Human Approvals",
      "Runtime ComparisonSection and filterable 6-card PlaybooksSection with detail/clone drawers",
      "Scroll-driven ReliabilitySection governance timeline, annual/monthly PricingSection, and parallax wordmark footer",
    ],
    visualNotes:
      "Crisp daylight engineering palette (#FFFFFF canvas, #F9FAFD / #F4F6FB tinted bands, #E6E9F2 hairlines, #11131A slate ink) accented with soft iris (#E0E7FF), pearl-apricot (#FFF7F2), and beveled indigo CTAs (#4F46E5).",
  },
  flyleaf: {
    bestFor:
      "Email marketing SaaS, lifecycle retention platforms, newsletter infrastructure tools, and deliverability products targeting product and growth teams.",
    sections: [
      "Editorial navbar with BrandLogo, trial modal trigger, serif hero, and customer BrandStrip",
      "Interactive JourneyOrchestrator for onboarding, activation, and win-back flows with live branch logic and conversion projections",
      "DeliverabilitySection detailing SPF/DKIM/DMARC alignment, automated IP warm-up schedules, and inbox placement telemetry",
      "TemplateStudio email layout previewer and EditorialInterlude scenic break",
      "Quantitative CustomerOutcomes, transparent volume-based PricingSection, client-validated TrialModal, and quiet footer",
    ],
    visualNotes:
      "Warm archival paper (#FBFBF8) and mist (#EEF3F0) surfaces with deep forest ink (#15362B) and botanical tint (#E6EFEA), pairing Newsreader editorial serif headlines with Manrope UI text and IBM Plex Mono DNS/metric readouts.",
  },
  calder: {
    bestFor:
      "Boutique law firms, litigation practices, M&A advisors, and corporate counsel wanting authoritative editorial craft without corporate stock clichés.",
    sections: [
      "Floating pill header with direct line and gold File a matter CTA (full-screen circle menu on mobile)",
      "Midnight hero with colonnade line-art, tilted ivory Memorandum of Counsel sheet, turning seal, and 4-up firm strip",
      "Matters (§ I) outlining four practice counts across business law, disputes, employment, and trusts & estates",
      "The Argument pinned scroll section that drafts a memorandum word by word with gold margin notes",
      "Counsel partner roster, Authorities case-citation outcomes, and client Questions",
      "Interactive File a matter form that presses a gold firm seal onto a generated docket number, plus ink footer",
    ],
    visualNotes:
      "Disciplined eight-color legal-brief palette (#070C17 ink, #0E1830 midnight, #F5F0E4 ivory, #C9A55A gold, #E8DFCB parchment, #7D5F1F brass) with overlapping rounded section slabs, Fraunces 300 display italics, Instrument Sans body, and Cutive Mono docket labels.",
  },
  elevate: {
    bestFor:
      "Boutique web design studios, freelance product designers, and conversion agencies selling custom websites and redesigns with full client code ownership.",
    sections: [
      "Luminous daylight hero with alpine sky horizon and 16-petal SVG 100% OWNED handover seal",
      "4-site tabbed showcase carousel with a full-page scrollable preview modal",
      "Draggable and keyboard-accessible Before | Split | After live structure comparison stage",
      "8-spoke SVG capability hub paired with a 4-slide interactive process deck",
      "Agency comparison cards contrasting direct studio work against retainers",
      "Dusk inquiry footer with a 5-field client-validated project intake form",
    ],
    visualNotes:
      "Bright white plaster (#FFFFFF) and frosted-sky cards (#F3F6FB, #E7F1FC) contrasted against architectural navy (#111F3C, #0B1426) and warm golden amber highlights (#E8A71A, #F4C14B), powered by Motion and Lenis.",
  },
  zeno: {
    bestFor:
      "Independent creative agencies, brand studios, art direction practices, and design portfolios showcasing flagship case studies and discipline capabilities.",
    sections: [
      "Editorial manifesto hero (#home) anchored by a continuous vertical Electric Violet SVG signal spine",
      "Disciplines and creative capabilities stage (#expertise) with ApproachDialog modal",
      "Selected client archive (#work) with cutout visuals and interactive ProjectDetailDialog case-study drawers",
      "Studio overview modal (StudioDialog) and Contact stage (#contact) with ContactDialog inquiry sheet",
    ],
    visualNotes:
      "Charcoal-obsidian canvas (#111117) with subtle archival print grain, warm ivory ink (#F2F0EB), Electric Violet (#A58AFF) italic accents and continuous signal line, Signal Cobalt (#5367F9) looping ribbons, and GSAP ScrollTrigger choreography.",
  },
  vector: {
    bestFor:
      "Observability platforms, distributed systems developer tools, runtime profilers, and technical infrastructure startups embracing a retro-workstation identity.",
    sections: [
      "Fixed 72px HUD top bar with geometric VectorMark, numbered chapter links, and Open console CTA",
      "Persistent fixed Three.js WebGL wireframe background (receding floor grid, icosahedron shell, orbital torus rings, 420-point field) with CRT scanlines",
      "Hero chapter (01 System) with live readout panel and Initialize view action",
      "Runtime trace split chapter (02 Runtime) with offset-shadow terminal view",
      "Signal telemetry chapter (03 Signal) with stat strip and right-hand interactive chapter rail",
      "Access console chapter (04 Contact) and monochrome workstation footer",
    ],
    visualNotes:
      "Void black (#030706) and deep terminal green (#071713) ground with phosphor cyan (#51F6D3) wireframes and signal-green (#B8FF57) active CTAs, 1px orthogonal borders, zero external font or animation libraries, and crisp system monospace typography.",
  },
  kinetic: {
    bestFor:
      "Autonomous freight networks, logistics tech platforms, rapid-fulfillment marketplaces, and 3D interactive product launches using scroll-driven WebGL storytelling.",
    sections: [
      "Chapter 01 Ingestion hero at the origin distribution yard with live market ticker and dispatch CTA",
      "Chapter 02 Sortation optical induction scanning archway with interactive item routing and weight check",
      "Chapter 03 Transit twilight highway bridge with live speedometer, battery, elevation grade, and countdown HUD",
      "Chapter 04 Megamarket Deals flash-drop cards connected to the 3D truck via live projected SVG bezier curves",
      "Chapter 05 Doorstep Arrival with interactive tamper-seal unboxing verification and VIP Express dispatch form",
    ],
    visualNotes:
      "Cream paper (#FAF7F2), velvet ink (#1B1522), plum carbon (#2A1E30), satsuma orange (#FF6B2B), and mint telemetry glow (#00D4B2) with Bricolage Grotesque, Inter, JetBrains Mono, a procedural Three.js electric truck along a 1,400m spline road, and static reduced-motion fallbacks.",
  },
  holloway: {
    bestFor:
      "Modular furniture brands, interior architecture studios, and direct-to-consumer home-goods storefronts offering interactive spatial room planning.",
    sections: [
      "Full-bleed sunlit room hero with drafting-ruler numerals and bottom 5-piece interactive instrument strip",
      "Collection Overview typology ledger (tablist across sofa, chair, table, shelf, and floor lamp with cell footprints)",
      "Interactive 12x8 collision-validated SVG RoomStudio with wall-kick rotation, presets, open-floor telemetry, and copyable schedule",
      "Featured Objects material studies, Design Philosophy editorial band, Final Transition, and warm stone footer",
    ],
    visualNotes:
      "Warm lime-plaster ivory (#F5F2EA) and stone (#EBE5D8) grounds with charcoal ink (#262824) drafting hairlines and five muted module accents (slate blue, burgundy, oak, steel, brass), pairing Cormorant Garamond, Plus Jakarta Sans, and IBM Plex Mono with zero third-party runtime dependencies.",
  },
  koji: {
    bestFor:
      "Fine-dining restaurants, chef-led tasting counters, omakase bars, and hospitality concepts wanting brutalist editorial impact paired with 3D dish presentation.",
    sections: [
      "Sticky 72px top bar with hanko seal wordmark and 5-panel hanging noren curtain navigation",
      "Sumi hero pairing a procedural Three.js WebGPU/TSL 3D sushi dish (drag-to-rotate with poster fallback) and shu signage strip",
      "Kitchen béton slab detailing three fermentation pillars (Kōji, Miso, Shio)",
      "Omakase section combining a 9-clip scroll-scrubbed food flight with the 11-course autumn tasting menu card",
      "Metabolist Tower architecture profile and Chef portrait with pull quote",
      "Client-validated 12-seat reservation card (date, seating window, 1–4 guests) and sumi footer",
    ],
    visualNotes:
      "Five-color 1970s Japanese brutalist palette (#1A1918 sumi, #4A4743 shadow, #8E8A83 béton, #EDEAE4 washi, #C8331F shu red) with CSS board-marked concrete texture, square 3px rules, Dela Gothic One display type, Zen Kaku Gothic New body, and DM Mono signage.",
  },
  openhouse: {
    bestFor:
      "Local service businesses, solo consultants, trade specialists, and small teams that want a distraction-free single-action lead capture page without nav clutter.",
    sections: [
      "Top scroll-progress hairline and quiet header with arched-door SVG mark (no navigation menu distractions)",
      "Hero banner and threshold desk with goal selector (Fill my calendar, Capture enquiries, Sell one service) and name/email booking form",
      "Fit band on board green explaining who the focused conversion flow suits",
      "Three-step process overview rendered as tactile paper stationery",
      "Closing dark-ink threshold band with repeated BookingForm and minimal footer",
    ],
    visualNotes:
      "Warm paper (#F7F2E9), desk linen (#EDE5DA), cotton card (#FFF9F0), board green (#344A3E), and terracotta accents (#D86B4A, #A9472E) with DM Sans and Geist Mono, built entirely on native React, CSS tokens, and IntersectionObserver with zero third-party UI libraries.",
  },
  baro: {
    bestFor:
      "Direct-to-consumer coffee hardware, specialty espresso machine makers, and industrial product launches requiring interactive spec simulators and a colorway configurator.",
    sections: [
      "Sticky minimal header with BaroLogo, section anchors, and live Bag Drawer trigger",
      "Flagship Model 01 hero highlighting 180-second warmup, 9-bar rotary pump, and magnetic configurator CTA",
      "Scroll-choreographed DualBoilerSection breaking down independent brew/steam boilers and PID stability",
      "Interactive ShotProfilerSection extraction curve simulator (pre-infusion, temperature, pressure, flow, and yield)",
      "Interactive Model 01 Configurator (colorway, trim, accessories) wired to a client-side BagDrawer with live subtotal",
      "Spec ComparisonSection matrix, owner ReviewsSection, CareFaqSection, and footer",
    ],
    visualNotes:
      "Warm crema (#F7F3EB), linen (#ECE6DA), and porcelain (#FAF6EE) contrasted with espresso burgundy (#2C0E16), roast ink (#171110), brass (#B98332), botanical green (#2A5E4B), and pressure-gauge crimson (#C23B2B), animated with Motion.",
  },
};
