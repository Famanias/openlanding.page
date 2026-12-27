import type { TemplateDetails } from "./categories";
import type { TemplateSlug } from "./templates";

/**
 * Editorial details for the 44 highest-search-intent and cluster-eliminating template detail pages.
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
  pello: {
    bestFor:
      "Consumer fintech apps, personal budgeting tools, and calm savings products that want an interactive goal-allocation calculator and warm editorial storytelling instead of noisy dashboard mockups.",
    sections: [
      "Sticky header with original P-mark Logo, sliding section indicator, scroll progress rail, and native <dialog> mobile menu",
      "Centered masked headline above an edge-to-edge coastal train panorama with an attached notched goal-progress receipt",
      "Interactive matcha BalanceStudio conserving a $2,400.00 sample balance across Everyday living, A rainy day, and Weekend away via radio presets, a $0–$1,200 range slider, and a guava transfer dot",
      "Staggered three-story editorial Journal linking everyday, rainy-day, and weekend presets directly into the signup query state",
      "Dark plum Product theater pairing a generated phone showcase, tilted $1,280 milestone note, and three product facts",
      "Text-switched Stories quote stage and two-column native <details> Questions FAQ accordion",
      "Plan-aware local Signup form, oversized pello· wordmark footer with native Privacy/Terms dialogs, and a decorative-motion pause control",
    ],
    visualNotes:
      "Warm editorial palette (#FFF9F1 ivory paper, #F2E7E4 blush, #321C2D plum ink, #653453 aubergine, #EF9A9A guava, #DCE5BA matcha, #45624A leaf, #70616F mauve) pairing Manrope display/UI type with Geist Mono monetary figures, notched receipt cards, arched photo crops, and native rAF scroll, IntersectionObserver, and Web Animations API motion with zero animation libraries.",
  },
  aftercart: {
    bestFor:
      "Shopify care retainers, ecommerce optimization partners, and boutique storefront agencies serving owner-led shops that need an interactive store-health diagnostic console and care-call intake flow.",
    sections: [
      "Top scroll-progress line and sticky backdrop-blurred Header with Logo, section anchors, status note, Book a care call CTA, and mobile panel",
      "Two-column Hero pairing 'Keep your shop ready.' copy with a tilted Store health preview console, conic score ring, and Case 026 signal bars",
      "Interactive HealthConsole section where selecting Conversion, Merchandising, Speed, or Retention rebalances the care score ring, four signal bars, active ticket, and aria-live status",
      "Asymmetric pastel CareTracks grid and hairline-ruled WorkLog table displaying dated care tickets with In care, Ready, and Shipped badges",
      "Dark-ink Rhythm three-step cadence band (Listen, Tune, Keep) leading into a peach Booking section with track-radio selection and client-validated local BookingForm",
      "Two-column native <details> FAQ accordion and concise colophon footer",
    ],
    visualNotes:
      "Warm pastel workbench palette (#FFF7F3 paper over a 22px dot grid, #4C4668 ink, #DCCFF4 lilac, #BFE7D3 mint, #FFCCB8 peach, #F5E8A7 butter, #BFD8F0 sky) pairing Manrope 700/800 display headings, Inter Tight body copy, and JetBrains Mono labels with pure SVG/CSS interface art, hard offset shadows, and zero-dependency native IntersectionObserver and rAF scroll variables.",
  },
  fixture: {
    bestFor:
      "Shopify agencies, ecommerce development studios, and productized web-build teams selling fixed-price store setups, theme builds, app integrations, and monthly care plans with transparent stage pricing.",
    sections: [
      "Fixed auto-hiding Header with sliding crimson link indicator, scroll progress hairline, live Europe/Amsterdam StudioStatus open/closed chip, and clip-path mobile menu",
      "Pinned 600svh Scene assembling the coded Fennel & Clay storefront across 5 scroll stages (Shell, Fixtures, Wiring, Signage, Open) with a clickable FitSheet, live performance Readout, and flipping CLOSED/OPEN sign",
      "PriceList hanging six flat-rate services (FX-01 to FX-06) as punched shelf tags with AddToBrief buttons synced to the booking form",
      "Dark-ink Work case-study slab with vertical keyboard tabs (Fennel & Clay, Ritual Roast, Spokesmith), Before/After toggle, and animated metric bars",
      "Five-column Schedule Gantt chart with a scroll-driven crimson Today marker and CarePlans pricing cards (Counter, Shopfloor, Flagship) with Monthly/Annual rolling totals",
      "Sticky-heading single-open Faq accordion and client-validated WalkthroughForm that wipes into a printed FitSlip confirmation with a deterministic reference and BOOKED stamp",
      "Ink Footer featuring a pausing stage marquee, live studio hours column, and oversized FIXTURE wordmark",
    ],
    visualNotes:
      "Seven-color Swiss utilitarian palette (#F3F2EE paper, #FFFFFF cards/storefront, #121316 ink slabs, #CF1F35 crimson accent, #5E6168 graphite, #D9D7D0 12-column hairline grid, #1E7A4C till green for OPEN/orders) pairing Familjen Grotesk, Rethink Sans, and Martian Mono with all-coded SVG/DOM storefront visuals, a single rAF SceneController, CSS view timelines, and dynamically loaded Lenis on fine pointers.",
  },
  pipkin: {
    bestFor:
      "Small-batch food makers, direct-to-consumer pantry brands, and artisanal subscription shops wanting a playful build-a-box cart, tiered bundle pricing, and a scroll-driven order-to-doorstep story.",
    sections: [
      "Fixed pill Header with sliding blush nav indicator, live jar-count cart pill, magnetic Order button, and circular clip-path mobile menu",
      "Split-word Hero featuring an Order #0412 pill, three-jar SVG sky medallion, and tilted bubblegum FlavorBand marquee",
      "Pinned 520vh TripStage scrubbing one SVG Traveler jar across five parallax scenes (Order placed, Cooking, Packed, Out for delivery, Delivered) with route tracker and #trip-1–#trip-5 jump rail",
      "Filterable Shelf of six hand-drawn jam flavours (All six, Fruity, Floral, Tangy) with 3D TiltCard hover synced to shared OrderContext state",
      "Interactive BoxBuilder with 3/6/12-jar slot visualization, per-flavour steppers, automatic volume discounts, free-shipping threshold, and unfurling order ticket stub",
      "BatchDay count-up metrics and Mon–Fri timeline, dual opposing Doorstep Notes marquees, and single-open Faq accordion",
      "Client-validated Friday List signup form with flavour-preference radios and circle-wipe success card above an overlapping plum Footer with giant pipkin wordmark",
    ],
    visualNotes:
      "Eight-color outlined pastel system (#FFF8EC cream, #3B2A47 plum ink/outlines, #FFD6E2 blush, #FF9DBB bubblegum CTAs/highlights, #FFEBA6 butter, #CBEBDA mint, #CDE5F8 sky, #E3D8F6 lilac) with 56px overlapping rounded slabs, Bagel Fat One, Nunito, and Sometype Mono, 100% hand-drawn SVG art, CSS view timelines, a single rAF TripStage loop, and dynamically loaded Lenis on fine pointers.",
  },
  keytu: {
    bestFor:
      "Technical outdoor apparel brands, alpine gear makers, and performance equipment launches looking for an expedition-narrative product showcase with interactive colourway swaps, fabric zoom, and spec sheets.",
    sections: [
      "Fixed 68px solid-black top bar with stacked-stones Logo, section anchors, and Expedition list CTA above a full-viewport tritone K2 Hero",
      "Sticky two-column AscentStage (36svh top strip on phones) pairing a live SVG K2Silhouette Abruzzi Spur route tracker with a real-altitude 5,000 M–8,611 M AltitudeMeter",
      "Base Camp (5,000 m) 6-product FW26 hairline grid, Camp 1 (6,050 m) Merino 200 Half-Zip spec panel, and Camp 2 (6,700 m) scroll-spreading 3-layer LayerDiagram",
      "Camp 3 (7,350 m) Summit Shell 3L showcase featuring native-radio ColourwaySwap (Black/Navy/White), stitched gear-label SpecSheet (FW26-SH-01), and 2.5× mouse/tap FabricZoom",
      "Camp 4 (7,900 m) 8000 Down Suit with fabric zoom and Bottleneck (8,200 m) side-by-side Summit Mitt and Alpine Gaiter spec cards",
      "Summit (8,611 m) horizontal drag/snap Lookbook with clickable product hotspots, local expedition-list Signup form, and minimal monochrome footer",
    ],
    visualNotes:
      "Zero-accent tritone palette (#0B0C0E black, #0F1E33 navy, #F5F6F7 white, plus navy tints #16294A, #2A3D5E, #56657F, #A5AEBD, #DDE1E7) with tritone-mapped photography, square 1px hairlines, stitched gear-label cards, Barlow Condensed, Barlow, and IBM Plex Mono, powered by GSAP ScrollTrigger synced to Lenis and Motion AnimatePresence.",
  },
  satsuma: {
    bestFor:
      "Short-form video marketplaces, UGC creator collectives, and boutique social-video studios booking vertical product-reel packs with interactive reel previews, maker portfolios, and client-side brief intake.",
    sections: [
      "Fixed adaptive header with satsuma wordmark, gliding link indicator, scroll-progress hairline, Log in/Sign up pills, and circular clip-path mobile menu",
      "1440×1080-framed sticky hero with spinning handpicked seal, self-drawing leaf sprig, magnetic Make a Reel pill on a satsuma plate, and interactive cylindrical ReelWheel (drag-to-fling, coasting momentum, and 10 looping SVG reel scenes)",
      "Overlapping aubergine Categories marquee band sliding over the pinned hero across 10 product verticals",
      "Three-step HowItWorks section (#how) with count-up turnaround figures (60 sec, 24 h, 5 days) and self-drawing connector arrows",
      "Six-card Makers roster (#makers) with 3D spotlight TiltCard hover, per-reel pricing, maker stats, and one-click Brief pre-fill links",
      "Segment-priced Packs section (#packs) with animated wedge rings for Quarter (6 reels), Half (12 reels, Most picked), and Whole (24 reels)",
      "Client-validated BriefForm (#brief) with pack radio pills, shake-on-error feedback, and wedge-filling confirmation reference (SA-XXXX), plus dark-ink footer",
    ],
    visualNotes:
      "Six-color citrus palette (#FFF6EA paper, #1F1520 ink, #3A1D4A aubergine, #FF7A2F satsuma fills/swashes, #FFD9B0 apricot, #2F5D3A leaf) pairing Bricolage Grotesque display headings with Inter UI copy, rounded pill and 28–32px surfaces, custom rAF cylinder physics, IntersectionObserver reveals, and desktop Lenis smooth scrolling.",
  },
  nomi: {
    bestFor:
      "Independent tutoring studios, solo educators, and small learning practices showcasing a calm mobile workspace across inbox, scheduling, progress tracking, and invoicing with walkthrough lead capture.",
    sections: [
      "Auto-hiding frosted slab header with NOMI wordmark, sliding active-section underline, scroll-timeline progress hairline, and Book a demo action",
      "Daylit Hero pairing masked headline reveal with a 4-card translucent plastic stack (Inbox, Schedule, Progress, Payments) and landing Settled stamp",
      "Scroll-pinned LaunchPhone stage (#launch) mapping a 4-moment rail and drawn connector wire to a live phone screen with smooth tint transitions across Inbox, Schedule, Progress, and Payments",
      "Three-row Studios capability list (#studios) pairing hairline-divided promises with built mini sample panels for schedule slots, progress bars, and paid invoices",
      "Tear-off Plans ticket (#plans) presenting NOMI Studio ($39/month, up to 4 tutors) with self-drawing check marks and a perforated CTA stub",
      "Walkthrough Demo section (#demo) featuring a live-updating tilted paper tag above a client-validated sunken tray form (NomiForm), followed by a giant wordmark mast footer",
    ],
    visualNotes:
      "Warm paper and translucent-plastic OKLCH system (#FAF7EF warm paper, #E9F8EF mint paper, #0C1C16 deep forest ink, #007948 pharmacy green, plus cyan, amber, mint, and lilac moment tints) with SVG fiber grain, GlassBackdrop daylight planes, Schibsted Grotesk, Instrument Sans, DM Mono, @property --nm-t color transitions, and zero third-party animation libraries.",
  },
  kazeko: {
    bestFor:
      "Independent 2D animation studios, boutique motion directors, and film collectives presenting original shorts, hand-drawn craft workflows, and project brief intake in an editorial countryside aesthetic.",
    sections: [
      "Sticky cream header with folded-bird logo, sliding section indicator, Let's make something CTA, top reading-progress bar, and native modal mobile menu",
      "Pale-sky Hero above a panoramic inline SVG countryside landscape (layered hills, clay-roofed house, wildflowers, drifting clouds, paper bird) with deckled paper silhouette edge",
      "Asymmetric two-column Films showcase (#films) featuring The Last Light, Where the River Goes, and A Pocketful of Spring, each opening an accessible native details dialog",
      "190vh scroll-pinned Process stage (ScenePlayer) wiping a pencil line-art countryside SVG into full color with Pencil/Colour/Life stage buttons, range scrubber, and Resume scroll control",
      "Two-column Studio essay (#studio) pairing an illustrated countryside drawing desk (StudioWindow) with studio philosophy and service disciplines",
      "Dark-green Contact chapter (#contact) housing a client-validated ProjectForm that produces a local confirmation panel with a folded-bird mark and downloadable text brief",
      "Cream footer with studio motto, back-to-top anchor, and fictional-studio disclosure, paired with a global MotionDirector ambient-motion pause toggle",
    ],
    visualNotes:
      "Eight-color painterly countryside palette (#F8F5E9 paper, #243C35 ink, #64856A meadow, #C7D6A7 leaf, #D6E7EB sky, #EED998 butter, #B96C51 clay, #596C63 muted ink) pairing Shippori Mincho 400 display serifs with DM Sans body and IBM Plex Mono frame labels, original inline SVG scenery, CSS clip-path reveals, and fine-pointer Lenis smooth scrolling.",
  },
  mio: {
    bestFor:
      "Independent digital illustrators, character artists, and freelance visual storytellers showcasing original artwork portfolios, transparent commission tiers, and brief intake without external raster media.",
    sections: [
      "Fixed sky-to-paper header with lantern-and-wave logo, active section underlines, Let's make something pill CTA, top reading-progress hairline, and native details mobile menu",
      "Full-bleed twilight Harbor SVG hero with availability indicator, left-set serif headline, SceneControl ambient pause toggle, scalloped shoreline edge, and a scroll-driven rising paper lantern",
      "Filterable staggered Works gallery (#work) across Worlds and Characters featuring 4 original inline SVG illustrations opening accessible native detail dialogs",
      "Sketchbook About spread (#about) with illustrated ArtistPortrait and signed note, followed by 3 sample commission Pricing tiers ($120, $280, $560) that preselect the inquiry package",
      "Four-stage Process guide (#process) covering daydream brief, 50% deposit and sketch, revisions and color, and final high-resolution delivery",
      "Dark harbor Contact section (#inquiry) with client-validated CommissionForm producing a copyable brief and lantern-release confirmation, plus 4 native FAQ disclosures (#faq)",
      "Closing footer with Explore and Commissions link columns fading into a full-width animated seaside village and lighthouse SVG panorama (FooterScene)",
    ],
    visualNotes:
      "Eight-color twilight coastal palette (#232C49 ink, #F5EFE4 paper, #A8B1D1 hydrangea, #526D89 sea, #EDAD83 apricot, #BC6268 coral, #654C65 plum, #D8CAD9 cloud) pairing Kaisei Decol display serifs with Karla body copy and Inconsolata prices/dates, 100% coded inline SVG scenery, scroll-driven lantern math, and fine-pointer Lenis smooth scrolling.",
  },
  mercer: {
    bestFor:
      "Independent creative developers, WebGL engineers, and interactive design technologists showcasing procedural 3D graphics, generative Canvas 2D studies, and technical case notes in a dark blueprint portfolio.",
    sections: [
      "Blueprint MercerHeader with JM. mark, four navigation links, live availability indicator, LET'S TALK email action, and native details mobile menu",
      "Left-aligned MercerHeroCopy over a 6-column drafting grid with edge rulers, coordinates, crosshairs, three-line masked headline (I BUILD WHAT YOU IMAGINE.), and modal-triggering CTAs",
      "Interactive Three.js MercerTorusKnotCanvas rendering a procedural (2,3) torus knot with custom GLSL Fresnel/barycentric shaders, OrbitControls drag/Shift+drag/keyboard orbit, live FPS badge, clickable applet.ts terminal, playback/reset bar, and 640×640 SVG fallback",
      "Horizontal ProjectTicker strip (01 / MONOCHROME, 02 / SHIFT SYSTEM, 03 / FORM STUDY) wired to a focus-trapped native detail dialog for projects, developer bio, and ExperimentDetails study",
      "MercerContinuation Selected Work showcase (#jm-work) pairing inline expandable study accordions with three cursor-reactive, pausable Canvas 2D generative artworks and a live right-edge scroll bar",
      "Pointer-lit magnetic contact CTA (#jm-contact) with one-click email copy feedback, followed by a four-link blueprint portfolio footer (#jm-footer)",
    ],
    visualNotes:
      "Dark blueprint palette (#0A0D10 hero ink / #090D10 continuation ground, #E8ECEF off-white, #00E5FF electric cyan, #1E88E5 secondary blue, #CCFF00 / #D5FF37 lime accents, #6F85FF continuation blue) pairing Geist display/body type with Geist Mono telemetry, drafting rules and crosshairs, procedural Three.js WebGL shaders + OrbitControls, and native Canvas 2D with zero external 3D models or animation libraries.",
  },
  avel: {
    bestFor:
      "AI model labs, human-centered assistant startups, and consumer intelligence products wanting a calm editorial showcase with an interactive multi-model family switcher and zero-WebGL simplicity.",
    sections: [
      "Top scroll-progress hairline and full-bleed coastal limestone hero framing the header navigation, four-point star Logo, fictional company belt, and layered AI workspace preview window",
      "Introduction band (Intro) presenting four numbered benefit cards (Think clearly, Make freely, Go deeper, Move forward)",
      "Interactive ModelSwitcher toggling between Avel Core, Avel Reason, and Avel Spark with live prompt and response examples",
      "Three-step workflow band (How) on warm sand with animated top rules covering Bring your idea, Find your model, and Make it yours",
      "Community section pairing a fictional creative-lead testimonial with a counter-rotating company-logo orbit and accessible pause checkbox",
      "Native details/summary FAQ accordion (Questions), client-validated local-only email Signup over a companion coastal photograph, and deep pine footer",
    ],
    visualNotes:
      "Warm coastal editorial palette (#CDB3A3 pastel clay, #F8F5EF ivory paper, #243A32 deep pine ink, #E8DDD2 sand, #5A6A60 muted pine, #FFFFFF white) pairing Newsreader display serifs, Manrope body copy, and DM Mono labels with pure CSS keyframes, IntersectionObserver reveals, and zero WebGL or third-party animation dependencies.",
  },
  lumen: {
    bestFor:
      "AI workflow consultancies, automation playbooks, and B2B lead-magnet campaigns offering gated technical guides with an interactive workflow demo, sample page previews, and live optical glass backdrops.",
    sections: [
      "Sticky frosted MinimalHeader with scroll-progress bar, anchor navigation, mobile dialog drawer, and Glass Studio launcher (?studio=1)",
      "Sticky optical hero pairing a client-validated DownloadForm, 6-preset WebGL2 glass switcher (Opal Ribbon through Caustic Window), and interactive 2.5D GlassWorkspace across 4 workflow sources",
      "Looping WorkflowRibbon marquee, TrustedBySection marks, scroll-lit WorkflowStatement, and ProblemSection toggling 5 task fragments from scattered to structured",
      "Three-pillar BenefitsSection and interactive PlaybookPreviewSection with a 3-tab 2.5D document stack, cover artwork, and expandable 16-page table of contents",
      "Three-stage HowItWorksSection tablist (Map, Automate, Review) and CredibilitySection comparing Manual Triage against AI-Assisted + Review workflows",
      "Sticky two-column FaqSection accordion and FinalCtaSection lead-capture band",
      "Oversized LUMEN wordmark Footer backed by FooterGlassScene, a Three.js 3D glass relief mesh with pointer-reactive light particles and ripple droplets",
    ],
    visualNotes:
      "Luminous optical light palette (#F8F9FC / #F0F3FA grounds, #1E2432 / #252C43 deep navy ink and controls, #657187 muted slate, #D8D0F7 lavender, #C9DAFA ice blue, #F6DCCA peach, #8E7CE8 iris, #5BA59A mint) pairing Plus Jakarta Sans and JetBrains Mono over procedural Three.js WebGL2 refractive glass shaders, GSAP ScrollTrigger, and Lenis smooth scroll.",
  },
  parallel: {
    bestFor:
      "Decision-intelligence platforms, digital-twin software, and urban infrastructure analytics startups demonstrating multi-system disruption modeling and side-by-side scenario simulation directly in the browser.",
    sections: [
      "Adaptive sticky telemetry navbar that transitions from dark over the WebGL stage to warm paper across the editorial curtain",
      "Full-bleed Three.js 3D architectural digital twin hero (ParallelWorldCanvas) with a 6-mode dock (Explore, Systems, Disrupt, Simulate, Explain, Outcome), 16-hour timeline scrubber, and demand/transit sliders",
      "Manifesto (#manifesto) and How PARALLEL Works (#how-it-works) featuring a second interactive 3D WorkflowTwinCanvas across Understand, Simulate, and Decide with hub inspection and layer filters",
      "Platform Capabilities (#capabilities) detailing coupled mobility, energy, and logistics infrastructure layers",
      "ParallelFuturesSection side-by-side 2.5D SVG city exhibit comparing Future A (Baseline) vs. Future B (Coordinated) across a 07:00–10:00 timeline with a 07:30 Central Bridge closure and intervention toggles",
      "Industry Solutions (#solutions) across Mobility, Energy, Logistics, and Infrastructure paired with the 5-stage causal Explainability ledger (#explainability)",
      "Client-validated 5-field Demo Request intake form (#request-demo) with confirmation card and warm-paper technical footer",
    ],
    visualNotes:
      "Technical obsidian-to-paper contrast (#101315 dark stage, #F6F5F1 warm light editorial curtain, #E85D36 / #FF5522 ember actions, #D94E3E baseline alert, #2D8A61 / #38BDF8 coordinated intervention, #666D70 slate) combining Outfit display, Plus Jakarta Sans body, and IBM Plex Mono telemetry, powered by Three.js, Zustand, GSAP ScrollTrigger, Lenis, and WebGLFallbackView.",
  },
  landingx: {
    bestFor:
      "AI agent skills, design-engineering studios, and curated web-template showcases that lead immediately with a filterable portfolio index and a copyable starter brief.",
    sections: [
      "Top vermilion scroll-progress hairline, ruled header with crossed-X Logo, and full-width typographic masthead over a horizontal strip of three 16:9 project previews",
      "Work index and staggered two-column 16:9 Gallery showcasing six templates (Avel, Pello, Satsuma, Firstday, Rill, Hiyas) with live All/Product/Culture/Place filters and count readout",
      "Dark-ink Approach section detailing the brief-to-world creative process alongside a scroll-shifting crossed-X field mark",
      "Warm-fog Process band breaking the workflow into three animated-rule steps (Find the idea, Give it a world, Make it real)",
      "Dark-ink Start section featuring the selectable CopyBrief starter prompt with Clipboard API status feedback",
      "Photographic dark-ink footer with navigation links, vermilion XMark emblem, and back-to-top anchor",
    ],
    visualNotes:
      "Editorial specimen palette (#F1F0E8 chalk canvas, #FAF9F3 warm paper index, #222622 deep ink, #B53E2B vermilion accents, #E4E6DD fog, #899385 sage) pairing tall Barlow Condensed display headlines, Manrope body text, and IBM Plex Mono indexes with crop-marked 16:9 frames, native CSS keyframes, and IntersectionObserver with zero third-party animation or 3D libraries.",
  },
  synapxe: {
    bestFor:
      "Technical apparel brands, modular techwear storefronts, and direct-to-consumer hardware drops needing interactive 3D fabric inspection, bundle loadout builders, biometric sizing, and a multi-currency cart.",
    sections: [
      "Sticky telemetry Header with live UTC/JST clock, Tokyo coordinates, USD/JPY/EUR currency switcher, and live loadout bag weight/count trigger",
      "Flagship HeroSection combining HTML5 canvas 15-degree DWR rain-shatter physics, 4 pinned SVG garment reticle hotspots, and Optical/Thermal/UV-Lumen shader switches",
      "Sewn bone-white Tyvek care-label divider, drop countdown filter/sort bar, and 10-item Modular Loadout product grid with quick-size matrices, tri-tone colorway swatches, and spec telemetry bars",
      "Interactive Three.js 3D FabricLabSection with a 0–100% membrane explode slider separating Cordura, ePTFE, and Tricot layers under simulated rain and vapor flux",
      "Two-column LoadoutBuilderSection combining a volumetric Three.js HologramRig3D viewer with a 3-slot bundle configurator applying an automatic 15% full-system discount",
      "Interactive BiometricFitSection calculator (height, mass, chest, fit preference) applying recommended sizing across all product cards, plus slide-out CartDrawer with promo codes and simulated encrypted checkout",
      "Woven TyvekFooter with an interactive 1.5s NFC garment authenticity verifier, care FAQs, dispatch signup, and rain-streaked ScenicFooter closing canvas",
    ],
    visualNotes:
      "Brutalist neon-noir palette (#090B0E obsidian, #11161D slate, #F1F5F9 woven Tyvek white, #F8FAFC primary text, #94A3B8 muted slate, #00F0FF neon cyan, #FF007F magenta, #FF7A00 hazard amber, #D4FF00 acid volt) with chamfered clip-path corners, 1px structural hairlines, Oswald/Manrope/JetBrains Mono typography, Three.js custom GLSL shaders, HTML5 2D canvas rain, and LED power-on CSS reveals.",
  },
  understudy: {
    bestFor:
      "Career accelerators, cohort learning studios, job-simulation platforms, and apprenticeship programs that pair interactive role catalogs, multi-act workflow previews, and client-side audition booking.",
    sections: [
      "Fixed frosted masthead (TopBar) with arch lockup, Season 2026 badge, multi-page route navigation, live Rehearsing now counter, and Audition trigger",
      "Scroll-pinned proscenium Hero over pale SVG StageFloor with studio parameters ledger, opening through parted curtains into the dark CompanyWeKeep 3,400+ proof stage and orbiting SVG company network",
      "Interactive PartsBoard with gliding clip-path field chips and an endless arced, draggable ring of 10 3D-flippable part cards revealing briefs and deliverables",
      "Rehearsal section with flattening dark bowl, scroll-driven WaveLine cue headline, and 4-act keyboard/swipeable RehearsalCarousel (Lot, Cast, Notes, and Reel simulated workspaces)",
      "Scroll-scrubbed Casting pipeline pairing an elliptical 10-company SVG orbit with firing signal beams, tilting 3D certified reel card, and rolling 00–10 callbacks odometer",
      "Held Contract tuition card ($89/month after free opening night) with signing/sealing Offer miniature, magnetic CTA, and facts strip",
      "Ghost-light-lit Finale floor with rotating circular Start ring and 3-column directory, plus fixed bottom glass Dock opening Menu, AuditionSheet call-sheet, and AskSheet keyword-FAQ sheets",
    ],
    visualNotes:
      "Eight-color theatrical palette (#F4F4F1 house, #FFFFFF white, #0D0D10 ink, #1A1A1F night, #66666E graphite, #5B3CF0 cue, #AE9CFF cue light, #FFC547 spike tape) with color-mix(in oklab) tints, pairing Google Sans Flex (ROND axis 70), Google Sans Code, and Literata italic, driven by native ScrollDirector rAF loops, custom SVG diagrams, and Lenis smooth scroll.",
  },
  chinagraph: {
    bestFor:
      "Independent fashion labels, seasonal lookbooks, deadstock menswear ateliers, and editorial e-commerce drops combining contact-sheet storytelling, size-validated shopping bags, and physical print requests.",
    sections: [
      "Auto-hiding Header with live Frame 01/12 counter, sliding yellow section indicator, light-tone inversion over the shop, and in-memory BagButton popover",
      "Scroll-pinned ContactSheet hero (SheetController) where a crosshair loupe sweeps 12 medium-format frames, draws 6 yellow GreaseLoop selects, and enlarges frame 02 via strobe flash into Look 01",
      "Full-bleed sticky LookStack cycling six AW26 looks with mini 12-frame rails, fabric/price metadata, close-crop detail cards, and shop anchors",
      "Cloth provenance section with 1,140 m CountUp counter and draggable, arrow-controlled snap strip of four deadstock fabric macros",
      "Flash-white Shop room featuring six ProductCard items with flat-lay-to-on-model wipes, native radio size chips (struck sold-out sizes), and stateful Add-to-bag controls",
      "Client-validated SheetRequestForm for a printed A2 contact sheet (run of 400) that develops an animated KEEP print slip with hashed run number",
      "Film-edge Marquee footer listing London, Antwerp, Copenhagen, and Tokyo stockists alongside a masked oversized Chinagraph wordmark",
    ],
    visualNotes:
      "Strict three-color darkroom palette (#0C0C0B film black, #F4F3EF flash white, #F3C318 chinagraph yellow) with color-mix() tints, fixed stepped SVG feTurbulence film grain, Big Shoulders 800/900 uppercase display type, Public Sans body, Overpass Mono edge print, CSS animation-timeline wipes, and Lenis smooth scroll.",
  },
  loophouse: {
    bestFor:
      "Community tool libraries, neighborhood makerspaces, shared fabrication co-ops, and equipment-lending collectives showcasing calibrated inventory, interactive kit staging, and local bench reservations.",
    sections: [
      "Floating machined Header with stamped-plate Lockup, live circulation telemetry chip (428 tools, 98.4% return rate), numbered anchor links, and Requisition Kit CTA",
      "Pegboard-grid Hero featuring a split-line mask headline, SVG Bench Bay 01 inspection schematic, and 4-stat circulation telemetry strip",
      "Interactive PegboardStation tool wall with 5 discipline tabs, 12 magnetic unlatching ToolDock cards over dashed pine shadows, live millimeter caliper spec panel, and RequisitionTray sidebar",
      "Four-stop CirculationRoute workflow detailing Requisition & Hold, Locker or Bench Pickup, Active Loan, and Calibrated Check & Return",
      "ProjectKitsSection highlighting four Systainer field packs with exploded tool manifests, spec notes, and standard loan durations",
      "WorkshopLedgerSection with CountUp inventory/calibration meters, three neighborhood host depot cards, and guild member testimonials",
      "Client-validated RequisitionSection intake form generating an instant smart-locker Hold Voucher ID, followed by a 4-column cooperative Footer",
    ],
    visualNotes:
      "Five-color industrial guild palette (#111618 cast-iron, #F4EFE6 birch paper, #1E51EB safety cobalt, #7E8A90 galvanized steel, #DED7C5 workshop pine) with CSS radial-gradient pegboard dots, machined 3–6px corners, Chivo display, Plus Jakarta Sans body, and Chivo Mono specs, built on native React, custom SVGs, and IntersectionObserver with zero third-party animation libraries.",
  },
  wowflutter: {
    bestFor:
      "Independent record labels, print-and-vinyl zine publishers, music collectives, and editorial releases wanting a tactile two-page spread reader instead of a conventional scrolling page.",
    sections: [
      "Fixed 64px tape-black top bar with wobbling off-register wordmark, page-anchor navigation (Contents, Feature, Roster, Catalogue, Subscribe), and riso-pink CTA",
      "Interactive 14-page BookReader (7 3D-hinged leaves / 8 spreads) with drag-and-flick corner turns, arrow-key navigation, deep-linked #pN hashes, bottom tape counter (000–999), and stacked mobile flow layout",
      "Pages 01–03: Issue 07 Cover (The Sound of Rooms) with off-register numeral, Editor's Letter with masthead, and linked five-row Contents directory",
      "Pages 04–06: Black-page FeatureOpener (The stairwell sessions), two-part Victorian baths liner notes, and full riso-pink pull-quote and recording-spec sheet",
      "Pages 07–11: Three artist RosterPage Q&As (Marl Quartet, Ines Haverford, Dunmore & Ash) and two-side vinyl CataloguePage ledger (WF-001 to WF-008) with availability chips",
      "Pages 12–14: PressingPlant colophon, client-validated SubscribePage (email plus Side A print / Side B digital radio group), and pink BackCover with CSS barcode",
    ],
    visualNotes:
      "Five-color risograph palette (#14110F tape black, #EFE6D4 warm stock, #FF3D8B riso pink, #DCCFB8 worn stock, #5E564D faded ink) with inline SVG paper grain, off-register pink image plates, container-query printed units (1cqi), Young Serif, Newsreader, and Courier Prime, powered by a zero-dependency custom TurnEngine and CSS 3D rotateY leaves.",
  },
  cullet: {
    bestFor:
      "Real-time 3D shader tools, PBR material studios, WebGL/glTF authoring apps, and graphics engineering products needing interactive optical previews and live spec exports.",
    sections: [
      "Scroll-pinned Hero slab of 11 extruded frosted-quartz shards (Three.js MeshPhysicalMaterial with SVG poster fallback and 8-DOF homography DOM projection) that cleaves on scroll or shatters into Technical Note 07 on Read paper",
      "Auto-hiding frosted glass Header arriving post-cleave with sliding cobalt section indicator, progress hairline, and clip-path mobile sheet",
      "Held Chapter 01 Terms rail cycling five optical properties (Iridescence, IOR, Dispersion, Transmission, Roughness) with animated SVG ray diagrams",
      "Chapter 02 Studio live Sampler pairing a draggable WebGL 10-face transmissive gem (and reactive SVG poster) with 6 presets, 5 optical dials, Abbe readout, and copyable flashing glTF KHR JSON",
      "Chapter 03 Workflow 3-step pipeline and Chapter 04 Materials cut-edge sheet with six CU-coded glass swatch cards that load directly into the studio",
      "Chapter 05 Proof counted metrics and renderer marquee, plus Chapter 06 Pricing cuts (Sketch $0, Studio $24/seat, Foundry custom) with sliding monthly/yearly toggle",
      "Dark-ink Chapter 07 Open seat-request form (client-validated, cleaving into an emerald-ticked shard confirmation) and cut-wordmark Footer",
    ],
    visualNotes:
      "High-key eight-color optical palette (#0F1117 ink, #F4F5F8 paper, #FFFFFF white, #525866 slate, #9AA1B2 mist, #DCE8FF haze, #2563EB cobalt, #10B981 emerald) plus six spectral dispersion stops, pairing Inter Tight, Inter, and Geist Mono, driven by Three.js WebGL shaders, native ScrollDirector rAF progress, and Lenis smooth scroll.",
  },
  aurel: {
    bestFor:
      "Independent luxury watchmakers, haute horology ateliers, and flagship mechanical timepiece launches showcasing exploded calibre anatomy, macro material studies, and private-viewing inquiries.",
    sections: [
      "Fixed 72px–82px translucent header with AUREL wordmark, 4 chapter links (Collections, Savoir-Faire, Manifesto, Atelier), and an accessible chapter index drawer",
      "Full-viewport Calibration Hero framed by 180-tick SVG calibration rings (CalibrationField), a 3D pointer-tilting floating watch stage (WatchStage), and Calibre AU-01 reserve/edition callouts",
      "Asymmetric Collection Introduction (#collections) pairing a 6-row ORIGIN_SPECS definition list with a scroll-scrubbed circular clip-path still-life reveal",
      "Exploded Calibre Anatomy inspector (#anatomy) overlaying an SVG metrology reticle and 4 interactive numbered pins (Escapement, Balance, Gear Train, Bridges) synced to a keyboard-navigable tablist",
      "Material & Study Gallery (#gallery) with 3 cross-fading macro slides (Dial, Case, Movement), swipe and arrow-key navigation, progress bar, and a 4-column specification rail",
      "Full-bleed GSAP-parallax Atelier chapter (#savoir-faire) and Manifesto statement (#manifesto) with rotating calibration rings and staggered word reveal",
      "Private Viewing section and local-validated inquiry dialog (#private-viewing) returning a demo confirmation summary, plus an editorial footer with back-to-top anchor",
    ],
    visualNotes:
      "Architectural Swiss-atelier obsidian palette (#0A0B0D obsidian stage, #111317 soft graphite, #23272B dark metal, #F0ECE5 ivory ink, #C7CDD2 silver, #89919A muted slate, #9DB8C9 steel ice, #374047 hairlines) pairing Cormorant Garamond, Manrope, and IBM Plex Mono with GSAP ScrollTrigger choreography and reduced-motion fallbacks.",
  },
  "dither-city": {
    bestFor:
      "Creative studios, sci-fi game launches, developer platforms, and WebGL showcases wanting a full-viewport Bayer-dithered brutalist megacity hero background with live shader inspection.",
    sections: [
      "Top dark-gradient bar with OpenLanding / Sector 09 label and an accessible Hide/Show Overlay toggle",
      "Left-zone HeroOverlay preserving 35–40% dark negative space for the Doto display headline (DITHER//CITY), descriptive copy, and Inspect Shader Controls trigger",
      "Deterministic procedural Three.js / React Three Fiber megacity (BuildingGenerator seed 204907) across 6 architectural tower classes merged into 5 buffers behind a tilted 3D ringed planet and atmospheric haze",
      "Single-pass fullscreen GLSL lithograph post-processor combining 5-stop 8×8 ordered Bayer dithering, rotated 45° dual-polarity halftone screening, paper grain, and 30° acid-green architectural seam glows",
      "Collapsible bottom-right SceneDebugPanel inspector showing live FPS, draw calls, and triangle telemetry alongside Reset Camera, 6 feature toggles, 8 shader sliders, and 4 render-quality tiers",
    ],
    visualNotes:
      "Five-stop monochrome lithograph print ramp (#0A0B09 near-black, #232520 charcoal, #50524A dark gray, #D3D0BA aged paper, #EEEBD8 bone white) punctuated by selective #A8F23A acid-green architectural seams, pairing Doto display type with IBM Plex Mono, React Three Fiber, Motion, and DPR-capped visibility pausing.",
  },
  elsewhere: {
    bestFor:
      "Off-grid cabin retreats, eco-hospitality lodges, and slow-travel properties wanting an atmospheric scroll-driven arrival sequence with seasonal daylight calculators and stay estimators.",
    sections: [
      "Fixed fog-plank Header with gable-and-lit-door mark, sliding amber nav indicator, live distance-to-door and 4-to-0 bar signal readout, Hold the cabin CTA, and clip-path mobile menu",
      "Sticky Overlook Hero framing a full-bleed misty valley photograph with percentage-anchored cabin tag, drifting foreground fir boughs, magnetic Start walking button, and 3 trail facts (1,900 m, 35 min, 0 bars)",
      "The Walk In forest chapter pairing a zooming pinned mossy-steps photograph and dotted amber progress line with 5 waypoint posts (0 m Road's end to 1,900 m The door)",
      "400svh Threshold signature stage zooming through the cabin's lit glass doorway into the warm pine interior while foreground boughs part and three caption planks cross-fade",
      "The Room pine inventory listing 8 essentials, 4 count-up figures, struck-through absences (No router, No television, No clock), and a drifting amenities band",
      "Three Seasons switcher combining Green/Amber/White radio plates with a 12-month ruler computing astronomical daylight hours, temperatures, firewood needs, and nightly rates",
      "Tilted lamplight Logbook entries, Stay quote panel (2–7 nights, 1–2 guests) paired with a client-validated Hold form issuing a local EW-XXXXXX key tag, and charcoal footer",
    ],
    visualNotes:
      "Cool-to-warm trail progression (#E4E7E1 mist, #F4F5F1 fog sign boards, #1F2D27 fir forest, #E9D6B4 warm pine interior, #191B18 char ink, #525C54 stone, #F0A64A amber trail blaze) pairing National Park routed-sign headings with Spectral serif body and Reddit Mono distances, driven by a single-rAF WalkEngine and Lenis.",
  },
  midcourt: {
    bestFor:
      "Youth, high school, and adult basketball tournament circuits, regional sports leagues, and athletic event organizers needing live brackets, court schedules, team registration, and sponsor/vendor intake.",
    sections: [
      "Dark-arena Hero & Upcoming Spotlight with MaskedLines headline, magnetic Register CTA, court-blueprint visual, 3 event spotlight cards pre-selecting registration, and a scroll-driven Quarter Rail (Q1–Q4 + OT)",
      "Filterable 2026 Alderport Metro tournament calendar (All, Youth, High School, Adult Open), native Printable Tournament Flyer dialog with .txt download, and Dark Tunnel Command Board with an interactive 8-team cascade-clearing Championship Bracket and CT-01–CT-04 Court Schedule",
      "Team & Coach Registration form with live Open/Closing-Soon/Closed status switcher, sticky fee calculator applying automatic $25 multi-team discounts, and deterministic MCT-2026-XXXX downloadable .txt receipt",
      "Sponsorship showcase featuring 6 Alderport Metro partner crests, 4 TiltCard sponsorship tiers (Title Court through Community Supporter), and a synced Sponsorship Application form",
      "Past Tournaments & Media Gallery with champions strip, filterable photo/video storyboard, keyboard-accessible native Media Lightbox, and Past Tournament Archives accordion",
      "About Midcourt Circuit metrics (340+ teams, 1,120+ games, 28 districts, 4 courts), leadership grid, 3 concourse Vendor Booth packages with application form, and Contact/Arena footer",
    ],
    visualNotes:
      "Strict eight-color arena scoreboard system (#0B1220 arena, #131E33 tunnel, #F2F4F7 chalk, #FFFFFF white, #4E5D75 steel, #F07A1F hardwood orange, #157A4F open green, #C92A2A validation/closed red) pairing Antonio uppercase display type, Epilogue body copy, and Kode Mono tabular clocks with native <dialog> overlays and Lenis.",
  },
  nicopark: {
    bestFor:
      "Independent industrial designers, hardware-software product designers, and creative technologists presenting physical device schematics, interactive companion demos, and tactile case studies.",
    sections: [
      "Sticky Header with spinning 8-spoke asterisk mark, section links (Work, Playground, About, Notes), magnetic Connect CTA, and mobile menu drawer",
      "Interactive Hero ('DESIGN SHOULD FEEL GOOD') combining a 3D pointer-tilt stage, working mini music player, modular tactile switches, and quick inspection anchors",
      "Selected Work (01–03) featuring LOOP audio hardware, FORMA workspace, and KINDRED brand system, each opening a full-screen interactive case study modal",
      "LOOP Anatomy exploded-assembly stage with a 0–100% explode slider and 5-layer inspector (Cover, Dial, PCB, Buttons, USB-C)",
      "Interactive LOOP App companion preview with live waveform visualizer, playback controls, and track switcher",
      "Four-phase tactile Process methodology, interactive Playground (parametric 8-pointed asterisk geometry generator and dial lab), studio About & editorial Notes, and scope-selected validated inquiry form/footer",
    ],
    visualNotes:
      "Machined tactile stationery palette (#F8F7F2 warm canvas, #191919 ink, #222222 2px outlines, #3049F0 signature cobalt, #FF735D signal coral, #F7E36B butter yellow, #D5C8FC lavender mist, #515151 slate) pairing Anton and Barlow Condensed display labels with Plus Jakarta Sans body and JetBrains Mono specs, animated with Motion spring easing.",
  },
  voxvault: {
    bestFor:
      "Privacy-first security apps, offline password managers, mobile cryptographic vaults, and zero-trust developer tools demonstrating local-only biometric and encryption guarantees.",
    sections: [
      "Floating frosted-glass navbar with shield mark, pulsing OFFLINE · 0 NET status pill, numbered scroll-spy anchors (01 Architecture, 02 Air-Gap, 03 Lifecycle), and Air-Gap Check / Get VoxVault CTAs",
      "Hero ('Your face, gesture, and voice only.') staged above a Three.js 3D geodesic vault core wrapped in twin gyroscopic rings and emerald embers responding to mouse tilt and scroll velocity",
      "Hover-pausing infinite security ticker marquee followed by a 5-card forest asymmetric bento studio (Simultaneous 3-Factor Gate, Instant Local Scoring, Zero-Permission Import cycler, Web Crypto Password Forge with clipboard toast, and AES-256-GCM Cipher Strip toggle)",
      "Air-Gap audit band (#airgap) featuring an interactive verifyReleaseMergedManifest 6-row terminal checker with progress bar and verdict badge alongside obsidian login-peek and .env / BIP-39 recovery cards",
      "Scroll-scrubbed 4-step lifecycle timeline (#steps) with topographic contour SVG, rotating reticle, live step counter, and emerald progress rail leading into a cinematic download footer",
    ],
    visualNotes:
      "Deep obsidian (#07090C) and architectural forest emerald (#1E3B2F, #10211A) illuminated by luminous emerald accents (#34D399, #10B981, #A7F3D0), pairing Instrument Serif headlines with Plus Jakarta Sans UI copy and JetBrains Mono cryptographic readouts over 48px blueprint grids, Three.js, GSAP ScrollTrigger, and Lenis.",
  },
  orbitbeyond: {
    bestFor:
      "Speculative space tourism concepts, aerospace hospitality launches, sci-fi product reveals, and luxury expedition brands combining looping hero video, coordinate hotspot explorers, and trip configurators.",
    sections: [
      "Fixed frosted HUD header with orbiting-ring SVG emblem, 4 chapter links (The Journey, The Stay, Experience, Mission Preview), Reserve pill, and mobile drawer",
      "Full-viewport Lunar Arrival hero (#lunar-arrival) layering a muted looping MP4 over clean poster art with EST. 2045 HUD pills, scroll-scrubbed headline, and an accessible Watch Teaser video dialog",
      "Scroll-synced 3-stage Cislunar Departure Ledger (#the-journey) tracking Launch, Transfer, and Arrival alongside an SVG trajectory overlay",
      "Panoramic Habitat Explorer (#the-habitat) with pill tabs and coordinate pins inspecting Earthrise Lounge, Sleep Pod, and Observation Deck over a scroll-scaling interior viewport",
      "72-Hour 3-day itinerary tablist (#seventy-two-hours) with animated progress rail and clip-path photo transitions, plus two alternating Beyond the Dome excursion plates with detail modals",
      "Interactive Mission Configurator (#mission-configurator) toggling style, party size, nights, and rover walk to generate a copyable and .txt-downloadable illustrative concept dossier, closing on a parallax Final Horizon Earthrise footer",
    ],
    visualNotes:
      "Deep-space obsidian palette (#030812 void, #091525 midnight navy, #1E2A36 lunar shadow, #EDF6FD frost white, #AAB7C4 regolith silver) lit by Earthlight Cyan (#8DE9FF), Mission Blue (#178CFA), and 2700K Habitat Warmth (#F6C98C) inside frosted .liquid-glass HUD capsules, pairing Plus Jakarta Sans, Instrument Serif italic, and IBM Plex Mono with GSAP ScrollTrigger and Motion.",
  },
  tidewell: {
    bestFor:
      "RevOps consultancies, managed HubSpot/Salesforce/Pipedrive CRM agencies, and B2B operations retainers showcasing interactive pipeline cleanup, ROI calculators, and transparent retainer pricing.",
    sections: [
      "Pastoral Valley Hero & frosted navbar layered over a pointer-reactive HTML5 canvas halftone fog field, animated SVG winding river deal dots, and Clean Records / Pipeline Synced hillside telemetry cards",
      "Trust emblem strip leading into the scroll-driven Chaos-to-Clarity spatial board where 12 tilted CRM record cards glide into 3 clean pipeline columns while 3 duplicates dissolve and increment a 0–1,204 merged counter",
      "3×2 animated risograph Services gallery (Setup, Migration, Automation, Reporting, Training, Data hygiene) and 4-stage Watershed Process cadence (Audit, Rebuild, Run, Optimize) along a scroll-lit river",
      "Humans + AI Handoff Loop section contrasting strategist sign-off against quiet background agents, paired with 3 CountUpStat 90-day Field Notes case studies",
      "Monthly/Quarterly Retainer tiers (Tidy, Handled, Embedded) paired with a live 3-slider CRM Leak & ROI Calculator projecting recovered pipeline, returned rep hours, and a 5-month trajectory chart",
      "Four-step local-validated 20-minute CRM Audit booking card, 5-plane 2.5D SVG Studio Windowsill footer with toggleable brass desk lamp, and a sticky live operations status bar",
    ],
    visualNotes:
      "Warm risograph stationery palette (#F3EBDD / #F6EEDB cream rag paper, #EAE0CE surface, #DDE4D8 tint, #1F3D2B / #152B1E forest green ink, #E8B27A / #F0C287 peach-gold highlights) with CSS halftone dot bands and SVG paper grain, pairing Fraunces editorial headings, Plus Jakarta Sans body, and JetBrains Mono metrics, animated with Motion springs.",
  },
  windward: {
    bestFor:
      "Creative studios, indie game worlds, illustration-led brands, and atmospheric product headers seeking a full-viewport procedural 2.5D Ligne Claire architectural hero background with live environment controls.",
    sections: [
      "Full-viewport 2.5D canvas stage (WindwardBackground) orchestrating a staged intro reveal timeline, pointer parallax, and scroll-depth layering above a 240vh scroll container",
      "Procedural Franco-Belgian Ligne Claire architecture (spireGeometry and inkRenderer) drawing sunlit sandstone citadel towers, arched viaducts, balconies, and stepped terraces with uniform ink outlines over fine cotton paper texture",
      "Coherent WindField simulation driving slatted rotating windmill sails with angular inertia, fluttering terracotta pennants and catenary bridges, multi-layer drifting cloud banks, soaring paper-wing gliders, and swaying cliffside vegetation",
      "Collapsible bottom-right ControlsDock displaying live FPS telemetry, an interactive intro reveal scrubber (Replay Intro / Skip to Loop), 0.2x–2.0x Wind Strength slider, Pause/Resume toggle, 3 Atmosphere presets (Morning, Noon, Dusk), Scroll Depth override, and Parallax switch",
    ],
    visualNotes:
      "Franco-Belgian Ligne Claire daylight palette (#FAF4E8 sunlit parchment, #241E20 crisp ink, #CA5A38 terracotta roofs, #DF673C vermilion pennants, plus interpolated Golden Morning, High Noon, and Alpenglow Dusk atmospheres) over procedural cotton-paper grain, pairing Plus Jakarta Sans and JetBrains Mono with Motion-animated controls and instant static reduced-motion fallbacks.",
  },
};
