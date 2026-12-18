export type RegistrationStatus = "open" | "closing-soon" | "closed";
export type TournamentCategory = "youth" | "high-school" | "adult";
export type DivisionId = "17u-gold" | "14u-elite" | "adult-open";

export interface TournamentEvent {
  id: string;
  name: string;
  dates: string;
  deadline: string;
  deadlineLabel: string;
  venue: string;
  venueAddress: string;
  entryFee: number;
  guaranteedGames: number;
  status: RegistrationStatus;
  categories: TournamentCategory[];
  ageGroupsLabel: string;
  spotsFilled: number;
  spotsTotal: number;
  assetKey: string;
  highlights: string[];
}

export interface AddOnOption {
  id: "media-pack" | "coach-passes" | "sunday-late";
  label: string;
  description: string;
  price: number;
}

export interface BracketTeam {
  id: string;
  seed: number;
  name: string;
  neighborhood: string;
}

export interface ScheduleGame {
  id: string;
  day: "saturday" | "sunday";
  court: "CT-01" | "CT-02" | "CT-03" | "CT-04";
  tipOff: string;
  division: DivisionId;
  homeTeam: string;
  awayTeam: string;
  stage: string;
  statusLabel: string;
}

export const TOURNAMENTS: TournamentEvent[] = [
  {
    id: "bayou-spring-classic",
    name: "Bayou City Spring Classic",
    dates: "Apr 18–19, 2026",
    deadline: "2026-04-12",
    deadlineLabel: "Apr 12, 2026 · 11:59 PM CT",
    venue: "Mi3 Center",
    venueAddress: "11355 Westpark Dr, Houston, TX 77042",
    entryFee: 375,
    guaranteedGames: 3,
    status: "open",
    categories: ["youth", "high-school"],
    ageGroupsLabel: "9U–17U Boys & Girls",
    spotsFilled: 34,
    spotsTotal: 48,
    assetKey: "event-bayou-spring",
    highlights: [
      "3-game guarantee with stop-clock UIL/NCAA certified officials",
      "4 hardwood courts under one roof at Mi3 Center",
      "Live bracket updates & championship rings for Gold winners",
    ],
  },
  {
    id: "space-city-summer",
    name: "Space City Summer Showcase",
    dates: "Jun 13–14, 2026",
    deadline: "2026-06-07",
    deadlineLabel: "Jun 7, 2026 · 11:59 PM CT",
    venue: "NRG Arena Annex",
    venueAddress: "1 NRG Pkwy, Houston, TX 77054",
    entryFee: 425,
    guaranteedGames: 4,
    status: "open",
    categories: ["high-school", "adult"],
    ageGroupsLabel: "15U–17U & Adult Open",
    spotsFilled: 52,
    spotsTotal: 64,
    assetKey: "event-space-city",
    highlights: [
      "4-game showcase format with regional scouting coverage",
      "Full court-side media reel & player stat tracking",
      "Championship trophies and MVP hardwood plaques",
    ],
  },
  {
    id: "gulf-coast-fall",
    name: "Gulf Coast Fall Run",
    dates: "Sep 19–20, 2026",
    deadline: "2026-09-13",
    deadlineLabel: "Sep 13, 2026 · 11:59 PM CT",
    venue: "Legends Sports Complex",
    venueAddress: "602 Pruitt Rd, The Woodlands, TX 77380",
    entryFee: 395,
    guaranteedGames: 3,
    status: "closing-soon",
    categories: ["youth", "high-school"],
    ageGroupsLabel: "10U–17U Boys & Girls",
    spotsFilled: 43,
    spotsTotal: 48,
    assetKey: "event-gulf-coast",
    highlights: [
      "Final 5 team slots remaining across Gold & Silver brackets",
      "Certified table crew & digital shot-clock courts",
      "Coach hospitality lounge & trainer station on-site",
    ],
  },
  {
    id: "htown-winter-invite",
    name: "H-Town Winter Invitational",
    dates: "Jan 24–25, 2026",
    deadline: "2026-01-18",
    deadlineLabel: "Jan 18, 2026 · Closed",
    venue: "Campbell Center",
    venueAddress: "1865 Aldine Bender Rd, Houston, TX 77032",
    entryFee: 350,
    guaranteedGames: 3,
    status: "closed",
    categories: ["youth", "adult"],
    ageGroupsLabel: "12U–17U & Men's Open",
    spotsFilled: 32,
    spotsTotal: 32,
    assetKey: "event-winter-invite",
    highlights: [
      "Sold-out 32-team winter bracket",
      "Full weekend archive & box scores available",
      "Next open event: Bayou City Spring Classic",
    ],
  },
];

export const ADD_ONS: AddOnOption[] = [
  {
    id: "media-pack",
    label: "Media Highlight Pack",
    description: "4K court-side game reel + 15 edited team action stills",
    price: 85,
  },
  {
    id: "coach-passes",
    label: "Extra Coach Wristbands (2)",
    description: "Two additional bench & hospitality passes beyond 2 included",
    price: 40,
  },
  {
    id: "sunday-late",
    label: "Sunday Late Tip-Off Request",
    description: "Priority scheduling for 11:00 AM or later Sunday bracket games",
    price: 50,
  },
];

export const AGE_GROUPS = [
  "10U Boys",
  "12U Boys",
  "14U Boys",
  "15U Girls",
  "17U Boys",
  "Adult Men's Open",
] as const;

export const DIVISION_TIERS = ["Gold Elite", "Silver Competitive", "Open"] as const;

export const BRACKET_DIVISIONS: { id: DivisionId; label: string }[] = [
  { id: "17u-gold", label: "17U Gold" },
  { id: "14u-elite", label: "14U Elite" },
  { id: "adult-open", label: "Adult Open" },
];

export const INITIAL_BRACKET_TEAMS: Record<DivisionId, [BracketTeam, BracketTeam][]> = {
  "17u-gold": [
    [
      { id: "17u-1", seed: 1, name: "Third Ward Flight", neighborhood: "Third Ward" },
      { id: "17u-8", seed: 8, name: "Alief Surge", neighborhood: "Alief" },
    ],
    [
      { id: "17u-4", seed: 4, name: "Katy Rim Runners", neighborhood: "Katy" },
      { id: "17u-5", seed: 5, name: "Pearland Press", neighborhood: "Pearland" },
    ],
    [
      { id: "17u-2", seed: 2, name: "Heights Hardwood", neighborhood: "The Heights" },
      { id: "17u-7", seed: 7, name: "Spring Branch Elite", neighborhood: "Spring Branch" },
    ],
    [
      { id: "17u-3", seed: 3, name: "Sugar Land Spartans", neighborhood: "Sugar Land" },
      { id: "17u-6", seed: 6, name: "Cypress Fastbreak", neighborhood: "Cypress" },
    ],
  ],
  "14u-elite": [
    [
      { id: "14u-1", seed: 1, name: "Bayou City Cubs", neighborhood: "Midtown" },
      { id: "14u-8", seed: 8, name: "Humble Heat", neighborhood: "Humble" },
    ],
    [
      { id: "14u-4", seed: 4, name: "Bellaire Ballers", neighborhood: "Bellaire" },
      { id: "14u-5", seed: 5, name: "Clear Lake Crew", neighborhood: "Clear Lake" },
    ],
    [
      { id: "14u-2", seed: 2, name: "Memorial Mustangs", neighborhood: "Memorial" },
      { id: "14u-7", seed: 7, name: "Pasadena Pioneers", neighborhood: "Pasadena" },
    ],
    [
      { id: "14u-3", seed: 3, name: "Woodlands Wolves", neighborhood: "The Woodlands" },
      { id: "14u-6", seed: 6, name: "Galleria Guard", neighborhood: "Galleria" },
    ],
  ],
  "adult-open": [
    [
      { id: "adu-1", seed: 1, name: "Astrodome Alumni", neighborhood: "South Main" },
      { id: "adu-8", seed: 8, name: "East End Kings", neighborhood: "EaDo" },
    ],
    [
      { id: "adu-4", seed: 4, name: "Energy Corridor Pro", neighborhood: "Westchase" },
      { id: "adu-5", seed: 5, name: "Montrose Mavericks", neighborhood: "Montrose" },
    ],
    [
      { id: "adu-2", seed: 2, name: "Ship Channel Sharks", neighborhood: "Gulfgate" },
      { id: "adu-7", seed: 7, name: "Downtown Hustle", neighborhood: "Downtown" },
    ],
    [
      { id: "adu-3", seed: 3, name: "Westpark Warriors", neighborhood: "Westpark" },
      { id: "adu-6", seed: 6, name: "Baytown Bruisers", neighborhood: "Baytown" },
    ],
  ],
};

export const COURT_SCHEDULE: ScheduleGame[] = [
  {
    id: "game-101",
    day: "saturday",
    court: "CT-01",
    tipOff: "09:00 AM",
    division: "17u-gold",
    homeTeam: "Third Ward Flight",
    awayTeam: "Alief Surge",
    stage: "Quarterfinal 1",
    statusLabel: "Final 68–61",
  },
  {
    id: "game-102",
    day: "saturday",
    court: "CT-02",
    tipOff: "10:15 AM",
    division: "17u-gold",
    homeTeam: "Katy Rim Runners",
    awayTeam: "Pearland Press",
    stage: "Quarterfinal 2",
    statusLabel: "Final 59–54",
  },
  {
    id: "game-103",
    day: "saturday",
    court: "CT-03",
    tipOff: "11:30 AM",
    division: "14u-elite",
    homeTeam: "Bayou City Cubs",
    awayTeam: "Humble Heat",
    stage: "Pool A",
    statusLabel: "Tip-Off Scheduled",
  },
  {
    id: "game-104",
    day: "saturday",
    court: "CT-04",
    tipOff: "01:00 PM",
    division: "adult-open",
    homeTeam: "Astrodome Alumni",
    awayTeam: "East End Kings",
    stage: "Quarterfinal 1",
    statusLabel: "Tip-Off Scheduled",
  },
  {
    id: "game-201",
    day: "sunday",
    court: "CT-01",
    tipOff: "10:00 AM",
    division: "17u-gold",
    homeTeam: "Heights Hardwood",
    awayTeam: "Sugar Land Spartans",
    stage: "Semifinal 2",
    statusLabel: "Tip-Off Scheduled",
  },
  {
    id: "game-202",
    day: "sunday",
    court: "CT-02",
    tipOff: "12:30 PM",
    division: "14u-elite",
    homeTeam: "Memorial Mustangs",
    awayTeam: "Woodlands Wolves",
    stage: "Semifinal 2",
    statusLabel: "Tip-Off Scheduled",
  },
  {
    id: "game-203",
    day: "sunday",
    court: "CT-01",
    tipOff: "03:30 PM",
    division: "17u-gold",
    homeTeam: "TBD Semifinal 1",
    awayTeam: "TBD Semifinal 2",
    stage: "Championship Final",
    statusLabel: "Broadcast Court",
  },
];
