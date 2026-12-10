import type { PricingTierId } from './flyleaf-logic';

export type ScenicMood =
  | 'hero-morning'
  | 'footer-dusk'
  | 'showcase-canopy'
  | 'demo-flow'
  | 'demo-warmup'
  | 'demo-craft';

export interface FlowMediaAsset {
  id: string;
  videoSrc?: string;
  posterSrc: string;
  alt: string;
  caption: string;
  durationLabel: string;
  mood: ScenicMood;
}

/**
 * 1-to-1 asset contract matching GOOGLE_FLOW_PROMPTS.md.
 * Drop generated Google Flow .mp4 and .jpg files into /public/templates/flyleaf/
 * and every backdrop and demo player activates automatically.
 */
export const GOOGLE_FLOW_MEDIA = {
  heroBackdrop: {
    id: 'hero-backdrop',
    videoSrc: '/templates/flyleaf/aistudio/hero_pine_canopy_57d8844f.mp4',
    posterSrc: '/templates/flyleaf/aistudio/showcase_quiet_inbox_reel_poster_0d98e7af.jpg',
    alt: 'Misty pine canopy bathed in soft golden morning light',
    caption: 'Morning pine canopy',
    durationLabel: 'Ambient loop',
    mood: 'hero-morning',
  },
  footerBackdrop: {
    id: 'footer-backdrop',
    videoSrc: '/templates/flyleaf/aistudio/footer_pine_dusk_mist_b58b2fb5.mp4',
    posterSrc: '/templates/flyleaf/aistudio/footer_pine_dusk_mist_poster.jpg',
    alt: 'Deep forest pine canopy veiled in drifting morning mist',
    caption: 'Quiet pine mist',
    durationLabel: 'Ambient loop',
    mood: 'footer-dusk',
  },
  showcaseReel: {
    id: 'showcase-reel',
    videoSrc: '/templates/flyleaf/showcase_quiet_inbox_reel.mp4',
    posterSrc: '/templates/flyleaf/aistudio/showcase_quiet_inbox_reel_poster_0d98e7af.jpg',
    alt: 'Sunlit travertine studio desk overlooking a misty pine forest at golden morning light',
    caption: 'Correspondence, never campaigns',
    durationLabel: 'Studio showcase · 16:9',
    mood: 'showcase-canopy',
  },
  behavioralDemo: {
    id: 'behavioral-demo',
    videoSrc: '/templates/flyleaf/demo_behavioral_flow.mp4',
    posterSrc: '/templates/flyleaf/aistudio/demo_behavioral_flow_poster_f62a0922.jpg',
    alt: 'Three frosted glass workflow cards linked by fine brass rods on warm linen with a pine sprig',
    caption: 'Behavioral routing in motion',
    durationLabel: 'Visual study · Event branching',
    mood: 'demo-flow',
  },
  deliverabilityDemo: {
    id: 'deliverability-demo',
    videoSrc: '/templates/flyleaf/demo_deliverability_pulse.mp4',
    posterSrc: '/templates/flyleaf/aistudio/demo_deliverability_pulse_poster_09dee88b.jpg',
    alt: 'Five stepped frosted-sage glass monoliths casting warm morning caustics on limestone',
    caption: 'Domain warm-up cadence',
    durationLabel: 'Visual study · Warm-up curve',
    mood: 'demo-warmup',
  },
  templateCraftDemo: {
    id: 'template-craft-demo',
    videoSrc: '/templates/flyleaf/demo_editorial_craft.mp4',
    posterSrc: '/templates/flyleaf/aistudio/demo_editorial_craft_poster_ab0606bb.jpg',
    alt: 'Open linen-bound cotton journal on pale oak bathed in dappled morning pine shadows',
    caption: 'Letter-grade typography & craft',
    durationLabel: 'Visual study · Paper craft',
    mood: 'demo-craft',
  },
  prefooterStill: {
    id: 'prefooter-still',
    posterSrc: '/templates/flyleaf/aistudio/prefooter_morning_correspondence_21978779.jpg',
    fallbackPosterSrc: '/templates/flyleaf/template_milestone_header.jpg',
    alt: 'Ivory cotton envelopes tied with deep pine twine on a travertine sill overlooking a misty pine canopy',
    caption: 'Dedicated warm-up concierge',
    durationLabel: 'Still plate',
    mood: 'hero-morning' as ScenicMood,
  },
} as const;

export type HeroScenarioId = 'trial-day-3' | 'inactive-14d' | 'seat-expansion';

export interface HeroScenario {
  id: HeroScenarioId;
  tabLabel: string;
  triggerTitle: string;
  timestamp: string;
  audience: string;
  emailTitle: string;
  emailBody: string;
  smartSendLabel: string;
  inboxPlacement: string;
  openRate: string;
  retentionDelta: string;
  retentionLabel: string;
  sparklinePath: string;
  sparklineArea: string;
}

export const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'trial-day-3',
    tabLabel: 'Trial Day 3',
    triggerTitle: 'Trial Day 3 · High Intent',
    timestamp: 'Tuesday · 9:33 PM',
    audience: '1,420 active',
    emailTitle: 'Welcome to your quiet workspace',
    emailBody:
      'Your workspace is live. Invite teammates and launch your first quiet sequence in two minutes.',
    smartSendLabel: 'Smart Send · 09:15 Local',
    inboxPlacement: '99.4%',
    openRate: '48.2%',
    retentionDelta: '+19%',
    retentionLabel: 'Trial Retention',
    sparklinePath:
      'M 4 46 C 24 34, 44 35, 62 39 C 80 43, 98 25, 118 28 C 138 31, 152 16, 174 17 C 194 18, 212 24, 236 10',
    sparklineArea:
      'M 4 46 C 24 34, 44 35, 62 39 C 80 43, 98 25, 118 28 C 138 31, 152 16, 174 17 C 194 18, 212 24, 236 10 L 236 52 L 4 52 Z',
  },
  {
    id: 'inactive-14d',
    tabLabel: '14d Inactive',
    triggerTitle: '14d Inactive · Gentle Check-in',
    timestamp: 'Thursday · 10:12 AM',
    audience: '640 active',
    emailTitle: 'Still thinking through your workflow?',
    emailBody:
      'We paused routine digests to keep your inbox calm. Your saved segments are waiting whenever you return.',
    smartSendLabel: 'Smart Send · 10:30 Local',
    inboxPlacement: '99.6%',
    openRate: '53.8%',
    retentionDelta: '+27%',
    retentionLabel: 'Win-Back Lift',
    sparklinePath:
      'M 4 44 C 28 42, 46 30, 68 32 C 90 34, 108 20, 130 22 C 152 24, 172 14, 194 15 C 212 16, 224 10, 236 7',
    sparklineArea:
      'M 4 44 C 28 42, 46 30, 68 32 C 90 34, 108 20, 130 22 C 152 24, 172 14, 194 15 C 212 16, 224 10, 236 7 L 236 52 L 4 52 Z',
  },
  {
    id: 'seat-expansion',
    tabLabel: 'Seat Expansion',
    triggerTitle: 'Seat Expansion · 5+ Editors',
    timestamp: 'Monday · 8:45 AM',
    audience: '318 active',
    emailTitle: 'Your team is outgrowing its plan',
    emailBody:
      'Five new collaborators shipped journeys this week. Lock in annual seat pricing in one step.',
    smartSendLabel: 'Smart Send · 08:45 Local',
    inboxPlacement: '99.7%',
    openRate: '61.4%',
    retentionDelta: '+34%',
    retentionLabel: 'Expansion Rate',
    sparklinePath:
      'M 4 48 C 26 44, 42 38, 66 34 C 92 30, 110 26, 134 19 C 158 12, 180 14, 202 10 C 218 8, 226 6, 236 4',
    sparklineArea:
      'M 4 48 C 26 44, 42 38, 66 34 C 92 30, 110 26, 134 19 C 158 12, 180 14, 202 10 C 218 8, 226 6, 236 4 L 236 52 L 4 52 Z',
  },
];

export const PARTNER_LOGOS = [
  'KINFOLK LABS',
  'MONOCLE PRESS',
  'NORTHWOOD',
  'ALDER & CO',
  'TERRAIN',
  'ATELIER VERA',
] as const;

export type JourneyCapabilityId = 'branching' | 'timezone' | 'suppression';

export interface JourneyCapability {
  id: JourneyCapabilityId;
  title: string;
  summary: string;
  tag: string;
}

export const JOURNEY_CAPABILITIES: JourneyCapability[] = [
  {
    id: 'branching',
    title: 'Event-Driven Branching',
    summary: 'React to live product events from Postgres, Segment, or webhooks.',
    tag: 'Live state',
  },
  {
    id: 'timezone',
    title: 'Local Timezone Smart Send',
    summary: 'Hold every note until each recipient’s calmest local reading window.',
    tag: 'Local delivery',
  },
  {
    id: 'suppression',
    title: 'Automatic Suppression Gates',
    summary: 'Pause nudges the instant a customer upgrades, replies, or opens support.',
    tag: 'Zero noise',
  },
];

export interface TimezoneBatch {
  region: string;
  zone: string;
  localTime: string;
  contacts: number;
  sharePct: number;
  openLift: string;
}

export const TIMEZONE_WINDOWS: Record<
  'morning' | 'midday' | 'afternoon',
  { label: string; window: string; avgOpen: string; batches: TimezoneBatch[] }
> = {
  morning: {
    label: 'Morning · 09:15',
    window: '09:15 local',
    avgOpen: '51.4% avg open',
    batches: [
      { region: 'London & Europe', zone: 'GMT+0', localTime: '09:15 AM', contacts: 4280, sharePct: 84, openLift: '+18%' },
      { region: 'New York & East', zone: 'EST-5', localTime: '09:15 AM', contacts: 5190, sharePct: 96, openLift: '+22%' },
      { region: 'San Francisco & West', zone: 'PST-8', localTime: '09:15 AM', contacts: 3640, sharePct: 72, openLift: '+19%' },
      { region: 'Tokyo & APAC', zone: 'JST+9', localTime: '09:15 AM', contacts: 1890, sharePct: 44, openLift: '+15%' },
    ],
  },
  midday: {
    label: 'Midday · 11:30',
    window: '11:30 local',
    avgOpen: '46.8% avg open',
    batches: [
      { region: 'London & Europe', zone: 'GMT+0', localTime: '11:30 AM', contacts: 3920, sharePct: 76, openLift: '+12%' },
      { region: 'New York & East', zone: 'EST-5', localTime: '11:30 AM', contacts: 4840, sharePct: 89, openLift: '+15%' },
      { region: 'San Francisco & West', zone: 'PST-8', localTime: '11:30 AM', contacts: 3310, sharePct: 65, openLift: '+13%' },
      { region: 'Tokyo & APAC', zone: 'JST+9', localTime: '11:30 AM', contacts: 2140, sharePct: 51, openLift: '+14%' },
    ],
  },
  afternoon: {
    label: 'Afternoon · 16:00',
    window: '16:00 local',
    avgOpen: '44.2% avg open',
    batches: [
      { region: 'London & Europe', zone: 'GMT+0', localTime: '04:00 PM', contacts: 3180, sharePct: 62, openLift: '+9%' },
      { region: 'New York & East', zone: 'EST-5', localTime: '04:00 PM', contacts: 4120, sharePct: 79, openLift: '+11%' },
      { region: 'San Francisco & West', zone: 'PST-8', localTime: '04:00 PM', contacts: 2940, sharePct: 58, openLift: '+10%' },
      { region: 'Tokyo & APAC', zone: 'JST+9', localTime: '04:00 PM', contacts: 1620, sharePct: 38, openLift: '+8%' },
    ],
  },
};

export interface SuppressionGate {
  id: string;
  rule: string;
  source: string;
  protectedContacts: number;
  defaultEnabled: boolean;
}

export const INITIAL_SUPPRESSION_GATES: SuppressionGate[] = [
  {
    id: 'upgraded-paid',
    rule: 'Upgraded to paid plan',
    source: 'Stripe',
    protectedContacts: 148,
    defaultEnabled: true,
  },
  {
    id: 'open-ticket',
    rule: 'Open support ticket (< 48h)',
    source: 'Zendesk',
    protectedContacts: 94,
    defaultEnabled: true,
  },
  {
    id: 'founder-reply',
    rule: 'Replied to founder note',
    source: 'Inbound SMTP',
    protectedContacts: 62,
    defaultEnabled: true,
  },
  {
    id: 'soft-bounce-guard',
    rule: 'Temporary soft bounce',
    source: 'Flyleaf MTA',
    protectedContacts: 37,
    defaultEnabled: false,
  },
];

export type WarmupPhase = 'ramp' | 'steady';

export interface WarmupPhaseData {
  id: WarmupPhase;
  label: string;
  subtitle: string;
  dailySafeVolume: string;
  bounceRate: string;
  spamComplaints: string;
  reputationScore: string;
  xLabels: string[];
  volumePath: string;
  volumeArea: string;
  reputationPath: string;
  highlightPoint: { x: number; y: number; value: string };
}

export const WARMUP_PHASES: Record<WarmupPhase, WarmupPhaseData> = {
  ramp: {
    id: 'ramp',
    label: 'Day 1–14 Ramp',
    subtitle: 'Engaged cohorts warmed first',
    dailySafeVolume: '14,800',
    bounceRate: '0.09%',
    spamComplaints: '0.00%',
    reputationScore: '96.2 / 100',
    xLabels: ['Day 1', 'Day 4', 'Day 7', 'Day 10', 'Day 14'],
    volumePath:
      'M 20 156 C 85 152, 130 142, 185 124 C 245 104, 305 84, 365 62 C 415 44, 460 32, 500 26',
    volumeArea:
      'M 20 156 C 85 152, 130 142, 185 124 C 245 104, 305 84, 365 62 C 415 44, 460 32, 500 26 L 500 172 L 20 172 Z',
    reputationPath:
      'M 20 128 C 110 116, 200 94, 290 76 C 370 60, 440 48, 500 40',
    highlightPoint: { x: 500, y: 26, value: '14.8k/day' },
  },
  steady: {
    id: 'steady',
    label: 'Day 15–30 Steady',
    subtitle: 'Full throughput with auto-throttling',
    dailySafeVolume: '42,000',
    bounceRate: '0.08%',
    spamComplaints: '0.00%',
    reputationScore: '99.4 / 100',
    xLabels: ['Day 15', 'Day 19', 'Day 23', 'Day 27', 'Day 30'],
    volumePath:
      'M 20 96 C 95 72, 165 44, 250 38 C 335 32, 415 30, 500 28',
    volumeArea:
      'M 20 96 C 95 72, 165 44, 250 38 C 335 32, 415 30, 500 28 L 500 172 L 20 172 Z',
    reputationPath:
      'M 20 44 C 125 36, 235 28, 360 22 C 425 20, 465 18, 500 16',
    highlightPoint: { x: 500, y: 28, value: '42.0k/day' },
  },
};

export interface IspLedgerRow {
  id: string;
  provider: string;
  placementPct: number;
  primaryRate: string;
  promotionsRate: string;
  avgLatency: string;
  authStatus: string;
}

export const ISP_LEDGER_ROWS: IspLedgerRow[] = [
  {
    id: 'google',
    provider: 'Google Workspace / Gmail',
    placementPct: 99.6,
    primaryRate: '99.6% Primary',
    promotionsRate: '0.3% Promotions',
    avgLatency: '1.1s TLS 1.3',
    authStatus: 'DKIM 2048-bit · BIMI verified',
  },
  {
    id: 'microsoft',
    provider: 'Microsoft 365 / Outlook',
    placementPct: 98.9,
    primaryRate: '98.9% Focused',
    promotionsRate: '0.9% Other',
    avgLatency: '1.4s TLS 1.3',
    authStatus: 'SNDS green · Zero throttling',
  },
  {
    id: 'apple',
    provider: 'Apple iCloud Mail',
    placementPct: 99.8,
    primaryRate: '99.8% Primary',
    promotionsRate: '0.2% Filtered',
    avgLatency: '0.9s TLS 1.3',
    authStatus: 'DMARC p=reject aligned',
  },
  {
    id: 'fastmail',
    provider: 'Fastmail & Custom',
    placementPct: 99.9,
    primaryRate: '99.9% Primary',
    promotionsRate: '0.1% Filtered',
    avgLatency: '0.7s TLS 1.3',
    authStatus: 'MTA-STS · ARC sealed',
  },
];

export const DNS_RECORDS = [
  {
    type: 'SPF',
    host: 'mail.flyleaf.app',
    value: 'v=spf1 include:_spf.flyleaf.mail ~all',
    status: 'Verified',
  },
  {
    type: 'DKIM',
    host: 'fl2026._domainkey',
    value: 'v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A...',
    status: '2048-bit',
  },
  {
    type: 'DMARC',
    host: '_dmarc.flyleaf.app',
    value: 'v=DMARC1; p=reject; rua=mailto:dmarc@flyleaf.mail; adkim=s',
    status: 'p=reject',
  },
] as const;

export type TemplateStyleId = 'founder-note' | 'product-digest' | 'onboarding-milestone';

export interface EditorialTemplate {
  id: TemplateStyleId;
  tabLabel: string;
  senderName: string;
  senderEmail: string;
  senderAvatar?: string;
  headerImage?: string;
  headerAlt?: string;
  subject: string;
  kicker: string;
  heading: string;
  paragraphs: string[];
  calloutTitle?: string;
  calloutBody?: string;
  ctaLabel: string;
  signoffName: string;
  signoffRole: string;
  htmlWeight: string;
  readingTime: string;
}

export const EDITORIAL_TEMPLATES: EditorialTemplate[] = [
  {
    id: 'founder-note',
    tabLabel: 'Founder Note',
    senderName: 'Clara Sorensen',
    senderEmail: 'clara@northwood.io',
    senderAvatar: '/templates/flyleaf/portrait_claire_vance.jpg',
    subject: 'Quick check-in on your first week',
    kicker: 'DAY 4 · PERSONAL CHECK-IN',
    heading: 'Hi Maya — how is the workspace feeling?',
    paragraphs: [
      'Saw your team connect production data on Tuesday. If anything felt slow, hit reply — it lands straight in my inbox.',
    ],
    ctaLabel: 'Review live journey →',
    signoffName: 'Clara Sorensen',
    signoffRole: 'Co-founder, Northwood',
    htmlWeight: '6.2 KB',
    readingTime: '30 sec',
  },
  {
    id: 'product-digest',
    tabLabel: 'Product Digest',
    senderName: 'Terrain Journal',
    senderEmail: 'notes@terrain.studio',
    headerImage: '/templates/flyleaf/aistudio/demo_editorial_craft_poster_ab0606bb.jpg',
    headerAlt: 'Open linen-bound cotton journal on pale oak bathed in dappled morning pine shadows',
    subject: 'Issue 14: Quieter notifications & faster warm-up',
    kicker: 'MONTHLY DISPATCH · ISSUE 14',
    heading: 'Three quiet improvements for retention teams',
    paragraphs: [
      'Less inbox noise for subscribers, sharper deliverability visibility across Gmail and Outlook.',
    ],
    calloutTitle: 'Release · Suppression Gates',
    calloutBody: 'Pause lifecycle nudges automatically whenever a customer upgrades or opens support.',
    ctaLabel: 'Read release notes',
    signoffName: 'Terrain Team',
    signoffRole: 'First Tuesday dispatch',
    htmlWeight: '11.4 KB',
    readingTime: '1 min',
  },
  {
    id: 'onboarding-milestone',
    tabLabel: 'Milestone',
    senderName: 'Alder Workspace',
    senderEmail: 'workspace@alder.co',
    headerImage: '/templates/flyleaf/aistudio/prefooter_morning_correspondence_21978779.jpg',
    headerAlt: 'Ivory cotton envelopes tied with deep pine twine on a travertine sill overlooking a misty pine canopy',
    subject: 'Domain crossed 99.4% primary placement',
    kicker: 'WARM-UP COMPLETE',
    heading: 'Your sending domain is ready for scale',
    paragraphs: [
      'Fourteen days ramped to 14,800 daily sends with 0.00% complaints and 0.08% bounces.',
    ],
    calloutTitle: 'mail.alder.co',
    calloutBody: 'SPF, DKIM (2048-bit), and DMARC p=reject passing at 100%.',
    ctaLabel: 'Enable full throughput',
    signoffName: 'Alder Deliverability Desk',
    signoffRole: 'Automated milestone',
    htmlWeight: '9.8 KB',
    readingTime: '45 sec',
  },
];

export const CUSTOMER_OUTCOMES = [
  {
    metric: '+24% Trial-to-Paid',
    quote:
      'Behavioral notes lifted conversions immediately without a single unsubscribe spike.',
    author: 'Claire Vance',
    role: 'Head of Growth · Northwood',
    avatar: '/templates/flyleaf/portrait_claire_vance.jpg',
  },
  {
    metric: '99.6% Primary Inbox',
    quote:
      'Onboarding finally escaped Gmail Promotions—open rates jumped from 29% to 51%.',
    author: 'Daniel Okafor',
    role: 'Co-founder · Terrain',
    avatar: '/templates/flyleaf/portrait_daniel_okafor.jpg',
  },
  {
    metric: '4 hrs/wk Saved',
    quote:
      'Suppression gates stop awkward emails the second a customer upgrades or files a ticket.',
    author: 'Hanna Lindqvist',
    role: 'Lifecycle Lead · Alder & Co',
    avatar: '/templates/flyleaf/portrait_hanna_lindqvist.jpg',
  },
] as const;

export interface PricingTier {
  id: PricingTierId;
  name: string;
  tagline: string;
  contactsLimit: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'studio',
    name: 'Studio',
    tagline: 'Calm onboarding for early teams.',
    contactsLimit: 'Up to 5,000 active contacts',
    features: [
      'Unlimited behavioral journeys',
      'Editorial template studio',
      'SPF, DKIM & DMARC checks',
      'Webhook & REST ingestion',
    ],
    ctaLabel: 'Start Studio Trial',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Primary inbox precision at scale.',
    contactsLimit: 'Up to 25,000 active contacts',
    featured: true,
    features: [
      'Everything in Studio',
      'Local Timezone Smart Send',
      'Automated domain warm-up',
      'Automatic suppression gates',
      'Postgres & Segment sync',
    ],
    ctaLabel: 'Start Growth Trial',
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'Dedicated infrastructure and SLAs.',
    contactsLimit: 'Up to 100,000 active contacts',
    features: [
      'Everything in Growth',
      'Dedicated warm-up IP pool',
      'Deliverability engineer SLA',
      'Audit logs & SAML SSO',
    ],
    ctaLabel: 'Start Scale Trial',
  },
];
