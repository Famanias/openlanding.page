import type { StudioImageSlotId } from './studioImages';

export type InquiryScopeValue =
  | 'New website'
  | 'Website redesign'
  | 'Landing page';

export type ServiceId =
  | 'marketing-websites'
  | 'website-redesigns'
  | 'conversion-landing-pages';

export interface PreviewMilestone {
  id: string;
  step: string;
  label: string;
  detail: string;
  x: number;
  y: number;
}

export interface TransparencyNotice {
  id: string;
  tag: string;
  title: string;
  detail: string;
}

export interface OrbitalCapability {
  id: string;
  label: string;
  category: string;
  description: string;
  iconName:
    | 'Compass'
    | 'Smartphone'
    | 'Eye'
    | 'Code2'
    | 'Globe'
    | 'Server'
    | 'ShieldCheck'
    | 'KeyRound';
  angleDeg: number;
}

export interface LiveMockCopy {
  beforeBadge: string;
  beforeHeadline: string;
  beforeSub: string;
  beforeClutter: string[];
  afterNav: string[];
  afterHeadline: string;
  afterSub: string;
  afterCta: string;
  afterCards: { title: string; detail: string }[];
}

export interface ServiceScope {
  id: ServiceId;
  title: string;
  shortLabel: string;
  scopeMap: InquiryScopeValue;
  summary: string;
  bestFit: string;
  deliverables: string[];
  mock: LiveMockCopy;
}

export interface AudienceProfile {
  id: string;
  title: string;
  kicker: string;
  description: string;
  highlightTitle: string;
  highlightDetail: string;
  portraitSlotId: StudioImageSlotId;
  tint: 'sky' | 'amber' | 'slate';
  scopeMap: InquiryScopeValue;
}

export interface StudioAdvantageCard {
  id: string;
  title: string;
  body: string;
}

export interface ComparisonRow {
  criteria: string;
  alternatives: string;
  elevate: string;
}

export interface ProcessStage {
  index: string;
  pacing: string;
  shortTitle: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface ShowcaseProject {
  id: string;
  index: string;
  name: string;
  displayDomain: string;
  liveUrl: string;
  sector: string;
  projectType: string;
  scopeMap: InquiryScopeValue;
  tagline: string;
  summary: string;
  highlights: [string, string, string];
  heroPreviewSrc: string;
  fullPreviewSrc: string;
  fullWidth: number;
  fullHeight: number;
  imageAlt: string;
}

export const STUDIO_EMAIL = 'team@elevatewebstudio.design';
export const STUDIO_DOMAIN = 'elevatewebstudio.design';
export const STUDIO_NAME = 'Elevate Web Studio Designs';
export const STUDIO_LOCKUP = 'Elevate Web Studio';

export const NAV_LINKS = [
  { label: 'Craft', href: '#craft' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'rooted',
    index: '01',
    name: 'ROOTED',
    displayDomain: 'rooted-landing-e6a9be.webflow.io',
    liveUrl: 'https://rooted-landing-e6a9be.webflow.io/',
    sector: 'Consumer App',
    projectType: 'Landing Page',
    scopeMap: 'Landing page',
    tagline: 'A little greener, every day.',
    summary:
      'Editorial landing page for a daily plant-care companion—pairing calm botanical pacing with crisp mobile previews and an intuitive conversion path.',
    highlights: [
      'Ritual-led narrative hierarchy',
      'Interactive mobile UI spotlight',
      'Clear app exploration actions',
    ],
    heroPreviewSrc: '/templates/elevate/showcase/01-rooted-hero.jpg',
    fullPreviewSrc: '/templates/elevate/showcase/01-rooted-full.jpg',
    fullWidth: 1440,
    fullHeight: 9696,
    imageAlt:
      'Desktop screenshot of the ROOTED plant-care companion landing page showing botanical photography and a mobile app interface',
  },
  {
    id: 'tolvar-earthworks',
    index: '02',
    name: 'Tolvar Earthworks',
    displayDomain: 'tolvar-landing.webflow.io',
    liveUrl: 'https://tolvar-landing.webflow.io/',
    sector: 'Local Service',
    projectType: 'Marketing Site',
    scopeMap: 'New website',
    tagline: '20+ Years of Reliable Excavation.',
    summary:
      'Grounded marketing site for a family-run Minnesota excavation contractor—structured for fast service scanning, direct calls, and free estimate requests.',
    highlights: [
      'Plain-English service breakdown',
      'Direct phone and estimate path',
      'Real job proof and local credibility',
    ],
    heroPreviewSrc: '/templates/elevate/showcase/02-tolvar-hero.jpg',
    fullPreviewSrc: '/templates/elevate/showcase/02-tolvar-full.jpg',
    fullWidth: 1440,
    fullHeight: 10686,
    imageAlt:
      'Desktop screenshot of the Tolvar Earthworks excavation website showing heavy machinery hero imagery and direct estimate actions',
  },
  {
    id: 'radius',
    index: '03',
    name: 'RADIUS',
    displayDomain: 'radius-landing.webflow.io',
    liveUrl: 'https://radius-landing.webflow.io/',
    sector: 'Urban Mobility',
    projectType: 'Product Launch',
    scopeMap: 'Landing page',
    tagline: 'Every street is yours.',
    summary:
      'High-impact product launch site for an electric urban bicycle—combining bold athletic typography, diagonal color framing, and clear ride build steps.',
    highlights: [
      'Editorial product-first hero framing',
      'Structured spec and geometry story',
      'Direct build-your-ride conversion path',
    ],
    heroPreviewSrc: '/templates/elevate/showcase/03-radius-hero.jpg',
    fullPreviewSrc: '/templates/elevate/showcase/03-radius-full.jpg',
    fullWidth: 1440,
    fullHeight: 9810,
    imageAlt:
      'Desktop screenshot of the RADIUS electric urban bicycle website featuring bold diagonal framing and product showcase',
  },
  {
    id: 'understudy',
    index: '04',
    name: 'Understudy',
    displayDomain: 'understudy-landing.webflow.io',
    liveUrl: 'https://understudy-landing.webflow.io/',
    sector: 'Career Studio',
    projectType: 'Flagship Site',
    scopeMap: 'New website',
    tagline: 'Your first job, rehearsed.',
    summary:
      'Flagship website for a simulated-studio career rehearsal platform—pairing crisp stage-inspired layout with transparent outcomes and hiring-partner proof.',
    highlights: [
      'Clear repertory and cohort structure',
      'Immediate outcomes and partner proof',
      'Streamlined audition and inquiry flow',
    ],
    heroPreviewSrc: '/templates/elevate/showcase/04-understudy-hero.jpg',
    fullPreviewSrc: '/templates/elevate/showcase/04-understudy-full.jpg',
    fullWidth: 1440,
    fullHeight: 13728,
    imageAlt:
      'Desktop screenshot of the Understudy career studio flagship website featuring clean editorial typography and cohort metrics',
  },
];

export const HERO_TRUST_PILLARS = [
  'Done-for-you launch',
  '100% client ownership',
  'Direct with builders',
] as const;

export const STUDIO_FOCUS_PILLARS = [
  'Marketing Websites',
  'Website Redesigns',
  'Landing Pages',
  'Early Live Previews',
  'Done-For-You Launch',
  'Full Ownership',
] as const;

export const BENTO_PREVIEW_MILESTONES: PreviewMilestone[] = [
  {
    id: 'discovery',
    step: '01',
    label: 'Discovery',
    detail: 'Scope and hierarchy locked in one call.',
    x: 12,
    y: 72,
  },
  {
    id: 'live-preview',
    step: '02',
    label: 'Live preview',
    detail: 'Working browser link shared early on phone and desktop.',
    x: 42,
    y: 44,
  },
  {
    id: 'polish',
    step: '03',
    label: 'Build & QA',
    detail: 'Spacing, speed, and SEO verified across devices.',
    x: 68,
    y: 28,
  },
  {
    id: 'launch',
    step: '04',
    label: 'Launch',
    detail: 'Domain, hosting, SSL, and full ownership handed over.',
    x: 90,
    y: 16,
  },
];

export const BENTO_LAUNCH_CHECKLIST = [
  { label: 'Domain & DNS', detail: 'In your own registrar' },
  { label: 'Hosting & SSL', detail: 'Under your account' },
  { label: 'Device QA', detail: 'Desktop & mobile checked' },
] as const;

export const BENTO_TRANSPARENCY_NOTICES: TransparencyNotice[] = [
  {
    id: 'milestone-scope',
    tag: 'Milestone 01',
    title: 'Fixed scope upfront',
    detail: 'Every milestone agreed before design starts.',
  },
  {
    id: 'milestone-preview',
    tag: 'Milestone 02',
    title: 'Early browser link',
    detail: 'Review real pages, not static PDFs.',
  },
  {
    id: 'milestone-handoff',
    tag: 'Milestone 04',
    title: '100% yours at handoff',
    detail: 'Domain, hosting, design, and source code.',
  },
];

export const SPLIT_PRESETS = [
  { label: 'Before', value: 16 },
  { label: 'Split', value: 50 },
  { label: 'After', value: 84 },
] as const;

export const SERVICE_SCOPES: ServiceScope[] = [
  {
    id: 'marketing-websites',
    title: 'Marketing websites',
    shortLabel: 'Marketing site',
    scopeMap: 'New website',
    summary:
      'Multi-page websites structured so prospects grasp your offer and reach out effortlessly.',
    bestFit: 'Service businesses & growing teams',
    deliverables: [
      'Custom mobile-first architecture around your offer',
      'Early live browser preview for direct feedback',
      'Done-for-you domain, hosting & SSL launch',
      '100% ownership of design & code at handoff',
    ],
    mock: {
      beforeBadge: 'Cluttered template',
      beforeHeadline: 'Welcome to Our Official Company Home Page Since 2012',
      beforeSub:
        'Comprehensive residential and commercial solutions with full-service dedication. Browse our menus to learn more.',
      beforeClutter: [
        'Dense intro wall',
        '3 competing dropdowns',
        'Contact buried in footer',
      ],
      afterNav: ['Services', 'Approach', 'FAQ'],
      afterHeadline: 'Licensed electrical & panel upgrades done right',
      afterSub:
        'Clear service scope, transparent scheduling, and a direct quote form for homeowners and facilities.',
      afterCta: 'Request an estimate',
      afterCards: [
        { title: 'Clear service scope', detail: 'Plain-English services scanned fast' },
        { title: 'Direct inquiry path', detail: 'Coverage & quote form above the fold' },
      ],
    },
  },
  {
    id: 'website-redesigns',
    title: 'Website redesigns',
    shortLabel: 'Redesign',
    scopeMap: 'Website redesign',
    summary:
      'Complete structural overhauls for businesses outgrowing an outdated DIY or agency site.',
    bestFit: 'Established businesses, clinics & practices',
    deliverables: [
      'Content audit for immediate offer clarity',
      'Early live browser preview before switch-over',
      'Brand recognition & search URLs preserved',
      'Done-for-you DNS transition & 100% ownership',
    ],
    mock: {
      beforeBadge: 'Outdated clinic template',
      beforeHeadline: 'Modern Care For Every Patient Every Day',
      beforeSub:
        'Click for forms, read our newsletter archive, or call the front desk for treatments and hours.',
      beforeClutter: [
        'Scattered treatment links',
        'Tiny mobile tap targets',
        'No first-visit guidance',
      ],
      afterNav: ['Treatments', 'First Visit', 'FAQ'],
      afterHeadline: 'Calm, structured care from your first visit',
      afterSub:
        'Treatments, visit expectations, and patient answers organized before anyone picks up the phone.',
      afterCta: 'Book a first visit',
      afterCards: [
        { title: 'Structured treatments', detail: 'Plain guidance with zero jargon' },
        { title: 'Upfront visit answers', detail: 'Expectations clear before booking' },
      ],
    },
  },
  {
    id: 'conversion-landing-pages',
    title: 'Conversion landing pages',
    shortLabel: 'Landing page',
    scopeMap: 'Landing page',
    summary:
      'Focused single-goal pages that explain one offer clearly and drive qualified inquiries.',
    bestFit: 'Startups, founders & focused campaigns',
    deliverables: [
      'Single-goal narrative with clear visual priority',
      'Early live preview to refine copy in context',
      'Lean semantic code without builder bloat',
      'Done-for-you launch & 100% code ownership',
    ],
    mock: {
      beforeBadge: 'Fragmented launch draft',
      beforeHeadline: 'Next-Gen Cloud Synergies For Modern Teams',
      beforeSub:
        'Empowering your workflow ecosystem with modular innovation across every operational touchpoint.',
      beforeClutter: [
        'Vague buzzword headline',
        'No concrete workflow',
        'Competing CTAs',
      ],
      afterNav: ['How it works', 'Security', 'Contact'],
      afterHeadline: 'Reconcile supplier invoices in one shared view',
      afterSub:
        'Built for finance leads and founders turning visits straight into qualified demos.',
      afterCta: 'Talk with the founders',
      afterCards: [
        { title: '3-step workflow', detail: 'Shows exactly what the product does' },
        { title: 'One conversion path', detail: 'Zero distracting navigation detours' },
      ],
    },
  },
];

export const ORBITAL_CAPABILITIES: OrbitalCapability[] = [
  {
    id: 'custom-design',
    label: 'Custom design',
    category: 'Craft',
    description:
      'Structured around your real offer—never squeezed into a generic theme.',
    iconName: 'Compass',
    angleDeg: 162,
  },
  {
    id: 'mobile-first',
    label: 'Mobile-first layout',
    category: 'Craft',
    description:
      'Clean typography, comfortable tap targets, and calm reading order on every screen.',
    iconName: 'Smartphone',
    angleDeg: -164,
  },
  {
    id: 'live-previews',
    label: 'Early live previews',
    category: 'Visibility',
    description:
      'Test working browser links early instead of guessing from static files.',
    iconName: 'Eye',
    angleDeg: -134,
  },
  {
    id: 'clean-code',
    label: 'Clean semantic build',
    category: 'Engineering',
    description:
      'Lean, accessible, search-ready code free of bloated drag-and-drop plugins.',
    iconName: 'Code2',
    angleDeg: -104,
  },
  {
    id: 'domain-dns',
    label: 'Domain & DNS',
    category: 'Launch',
    description:
      'We connect your domain and verify every DNS record so you never touch a registrar.',
    iconName: 'Globe',
    angleDeg: -76,
  },
  {
    id: 'hosting-setup',
    label: 'Hosting setup',
    category: 'Launch',
    description:
      'Fast production hosting configured in your own account with zero markups.',
    iconName: 'Server',
    angleDeg: -46,
  },
  {
    id: 'ssl-security',
    label: 'SSL & launch QA',
    category: 'Launch',
    description:
      'HTTPS, forms, metadata, and cross-device QA verified before go-live.',
    iconName: 'ShieldCheck',
    angleDeg: -16,
  },
  {
    id: 'full-ownership',
    label: '100% ownership',
    category: 'Guarantee',
    description:
      'Domain, hosting, design, and full source code belong completely to you.',
    iconName: 'KeyRound',
    angleDeg: 18,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    pacing: 'Day 1',
    shortTitle: 'Discovery & scope',
    title: 'Discovery & scope',
    description:
      'One focused call to align on your offer, audience, and site goal—no bloated questionnaires.',
    deliverable: 'Fixed milestone plan',
  },
  {
    index: '02',
    pacing: 'Week 1',
    shortTitle: 'Design & preview',
    title: 'Design & live preview',
    description:
      'We share a live browser preview early so you review real pages on your phone and laptop.',
    deliverable: 'Live staging link',
  },
  {
    index: '03',
    pacing: 'Week 2',
    shortTitle: 'Build & QA',
    title: 'Build & QA polish',
    description:
      'Approved layouts become fast, accessible, search-ready code verified across devices.',
    deliverable: 'Verified responsive build',
  },
  {
    index: '04',
    pacing: 'Launch Day',
    shortTitle: 'Launch & ownership',
    title: 'Launch & ownership',
    description:
      'We connect domain, hosting, and SSL in your accounts and hand over 100% ownership.',
    deliverable: 'Live, client-owned site',
  },
];

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'service-businesses',
    title: 'Local service businesses',
    kicker: 'Contractors, trades & local teams',
    description:
      'Replace outdated templates with a mobile-first site that shows what you do and how to reach you.',
    highlightTitle: 'Done-for-you launch',
    highlightDetail: 'Domain, DNS, hosting & SSL handled',
    portraitSlotId: 'audience-service-owner',
    tint: 'sky',
    scopeMap: 'Website redesign',
  },
  {
    id: 'boutique-clinics',
    title: 'Boutique clinics & practices',
    kicker: 'Healthcare, hospitality & advisory',
    description:
      'Earn trust before the first appointment with calm hierarchy, clear service pages, and upfront answers.',
    highlightTitle: 'Early live previews',
    highlightDetail: 'Review real pages directly with us',
    portraitSlotId: 'audience-clinic-director',
    tint: 'amber',
    scopeMap: 'New website',
  },
  {
    id: 'startups-founders',
    title: 'Startups & founders',
    kicker: 'Early-stage teams launching fast',
    description:
      'Ship a sharp flagship site or landing page straight with the builders—zero agency bureaucracy.',
    highlightTitle: '100% ownership',
    highlightDetail: 'Domain, hosting & source code yours',
    portraitSlotId: 'audience-startup-founder',
    tint: 'slate',
    scopeMap: 'Landing page',
  },
];

export const STUDIO_ADVANTAGE_CARDS: StudioAdvantageCard[] = [
  {
    id: 'direct-builders',
    title: 'Direct with the builders',
    body: 'No sales middlemen, account managers, or junior handoffs. Every review happens straight with the people coding your site.',
  },
  {
    id: 'live-links-early',
    title: 'Early live browser links',
    body: 'Inspect working links on your own phone and laptop early, guided by clear milestones and zero surprise fees.',
  },
  {
    id: 'complete-ownership',
    title: 'Done-for-you, 100% owned',
    body: 'Domain, hosting, SSL, and QA are set up inside your own accounts—complete ownership of design and code at handoff.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criteria: 'Who builds it',
    alternatives: 'Solo trial-and-error or junior handoff',
    elevate: 'Direct with the designers & engineers',
  },
  {
    criteria: 'Visibility',
    alternatives: 'Static PDFs or late surprises',
    elevate: 'Live browser previews shared early',
  },
  {
    criteria: 'Scope & fees',
    alternatives: 'Unclear retainers & surprise add-ons',
    elevate: 'Fixed milestones, zero surprise fees',
  },
  {
    criteria: 'Launch setup',
    alternatives: 'Confusing DNS or agency-locked accounts',
    elevate: 'Done-for-you inside your own accounts',
  },
  {
    criteria: 'Ownership',
    alternatives: 'Platform lock-in or required retainers',
    elevate: '100% client ownership at handoff',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-timeline',
    question: 'How long does a project take?',
    answer:
      'We map clear milestones during discovery based on whether you need a landing page, redesign, or multi-page site, sharing live preview links throughout.',
  },
  {
    id: 'faq-ownership',
    question: 'Do I own 100% of my domain, hosting, and code?',
    answer:
      'Yes. Your domain and hosting live in your own accounts, and the finished design and source code belong completely to you—zero lock-in.',
  },
  {
    id: 'faq-dns-hosting',
    question: 'Do I have to handle domains, DNS, or hosting?',
    answer:
      'No. We connect your domain, configure DNS, set up hosting and SSL, and run launch checks inside accounts registered to you.',
  },
  {
    id: 'faq-who-builds',
    question: 'Who will I work with during the build?',
    answer:
      'Directly with the people designing and coding your website—no account managers or silent handoffs to junior teams.',
  },
  {
    id: 'faq-previews',
    question: 'How do previews and feedback work?',
    answer:
      'We share working browser links early so you review real pages on your phone and laptop instead of static PDFs.',
  },
  {
    id: 'faq-redesign-seo',
    question: 'Will a redesign protect my brand and search rankings?',
    answer:
      'Yes. We map existing pages, brand identity, and key URLs carefully to preserve recognition while upgrading clarity and mobile flow.',
  },
];

export const INQUIRY_SCOPE_OPTIONS: InquiryScopeValue[] = [
  'New website',
  'Website redesign',
  'Landing page',
];
