export interface SponsorPartner {
  id: string;
  name: string;
  tier: string;
}

export interface SponsorTier {
  id: string;
  name: string;
  price: string;
  slots: string;
  perks: string[];
}

export interface MediaItem {
  id: string;
  kind: "photo" | "video";
  category: "highlights" | "champions" | "courts";
  title: string;
  eventLabel: string;
  durationOrShot: string;
  caption: string;
  assetKey: string;
}

export interface ArchiveRecord {
  id: string;
  season: string;
  title: string;
  champion17u: string;
  champion14u: string;
  mvp: string;
  teamsCount: number;
  summary: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  assetKey: string;
}

export interface VendorTier {
  id: string;
  name: string;
  price: string;
  footprint: string;
  perks: string[];
}

export const HERO_TICKER_ITEMS = [
  "FOUNDRY SPRING CLASSIC · APR 18–19 · FOUNDRY FIELDHOUSE",
  "3-GAME GUARANTEE · CERTIFIED VARSITY & COLLEGIATE OFFICIALS",
  "HARBORLINE SUMMER SHOWCASE · JUN 13–14 · HARBORLINE ANNEX",
  "4 HARDWOOD COURTS · LIVE BRACKET & SCOREBOARD UPDATES",
  "MULTI-TEAM DISCOUNT · SAVE $25 PER ADDITIONAL ENTRY",
];

export const CURRENT_SPONSORS: SponsorPartner[] = [
  { id: "sp-alder-ortho", name: "Alderport Sports Ortho", tier: "Title Partner" },
  { id: "sp-clearpeak-hydration", name: "Clearpeak Hydration Co.", tier: "Court Sponsor" },
  { id: "sp-foundry-print", name: "Foundry Print & Banner", tier: "Media Partner" },
  { id: "sp-midcourt-gear", name: "Midcourt Hoops Supply", tier: "Equipment Partner" },
  { id: "sp-harbor-pt", name: "Harborline Athletic PT", tier: "Health Partner" },
  { id: "sp-dockside-roasters", name: "Dockside Roasters", tier: "Community Partner" },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: "title-court",
    name: "Title Court Partner",
    price: "$2,500",
    slots: "2 of 4 courts available",
    perks: [
      "Naming rights on CT-01 or CT-02 baseline & scorer's table",
      "Logo lockup on digital bracket board & printed flyers",
      "4 VIP weekend passes + concourse activation table",
    ],
  },
  {
    id: "bracket-board",
    name: "Bracket Board Partner",
    price: "$1,400",
    slots: "3 slots available",
    perks: [
      "Featured crest on the championship bracket header",
      "PA announcements during Sunday semifinals & finals",
      "2 VIP weekend passes + social media spotlight",
    ],
  },
  {
    id: "bench-fuel",
    name: "Bench & Hydration Partner",
    price: "$850",
    slots: "4 slots available",
    perks: [
      "Branded cooler & towel station at all 4 courts",
      "Logo placement in coach welcome packets",
      "2 weekend passes",
    ],
  },
  {
    id: "community-supporter",
    name: "Community Supporter",
    price: "$400",
    slots: "Open",
    perks: [
      "Name & emblem listed on Midcourt Circuit partner wall",
      "Sponsor mention in post-tournament recap",
      "1 weekend pass",
    ],
  },
];

export const PAST_CHAMPIONS = [
  {
    division: "17U Gold",
    team: "Foundry Flight",
    record: "5–0 · +14.2 PPG Diff",
    mvp: "Toby Alvarez (22.4 PPG)",
  },
  {
    division: "14U Elite",
    team: "Harborline Cubs",
    record: "4–0 · 64–57 Final",
    mvp: "Kieran Brooks (18.8 PPG)",
  },
  {
    division: "Adult Open",
    team: "Civic Hall Alumni",
    record: "4–0 · OT Thriller",
    mvp: "Malik Henderson (26.0 PPG)",
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "media-1",
    kind: "video",
    category: "highlights",
    title: "17U Gold Championship Final — Last 2 Minutes",
    eventLabel: "Winter Invitational 2026",
    durationOrShot: "02:14 Reel",
    caption: "Foundry Flight seals the 68–61 win with a corner three and two transition stops on CT-01.",
    assetKey: "media-final-reel",
  },
  {
    id: "media-2",
    kind: "photo",
    category: "champions",
    title: "Foundry Flight Trophy Presentation",
    eventLabel: "Winter Invitational 2026",
    durationOrShot: "Photo · CT-01",
    caption: "17U Gold champions hoisting the Arena Hardwood trophy at center court.",
    assetKey: "media-trophy-17u",
  },
  {
    id: "media-3",
    kind: "photo",
    category: "courts",
    title: "Foundry Fieldhouse 4-Court Tip-Off Morning",
    eventLabel: "Fall Run 2025",
    durationOrShot: "Photo · Concourse",
    caption: "All four hardwood courts running simultaneously during Saturday morning pool play.",
    assetKey: "media-foundry-courts",
  },
  {
    id: "media-4",
    kind: "video",
    category: "highlights",
    title: "Adult Open Overtime Buzzer-Beater",
    eventLabel: "Summer Showcase 2025",
    durationOrShot: "01:08 Reel",
    caption: "Malik Henderson's step-back jumper at the horn to lift Civic Hall Alumni.",
    assetKey: "media-ot-buzzer",
  },
  {
    id: "media-5",
    kind: "photo",
    category: "champions",
    title: "Harborline Cubs 14U Elite Banner",
    eventLabel: "Winter Invitational 2026",
    durationOrShot: "Photo · CT-02",
    caption: "Undefeated weekend run capped by a 64–57 victory in the 14U Elite final.",
    assetKey: "media-cubs-14u",
  },
  {
    id: "media-6",
    kind: "photo",
    category: "courts",
    title: "Scorer's Table & Shot Clock Crew",
    eventLabel: "Fall Run 2025",
    durationOrShot: "Photo · CT-01",
    caption: "Certified table officials running digital shot clocks and live bracket updates.",
    assetKey: "media-table-crew",
  },
];

export const ARCHIVE_RECORDS: ArchiveRecord[] = [
  {
    id: "arch-winter-2026",
    season: "Jan 2026",
    title: "Midcourt Winter Invitational 2026",
    champion17u: "Foundry Flight",
    champion14u: "Harborline Cubs",
    mvp: "Toby Alvarez",
    teamsCount: 32,
    summary: "32 teams across 4 divisions at Railward Arena. Sold-out weekend with 54 officiated games.",
  },
  {
    id: "arch-fall-2025",
    season: "Sep 2025",
    title: "Northspan Fall Run 2025",
    champion17u: "Millwork Hardwood",
    champion14u: "Redspire Mustangs",
    mvp: "Caleb Monroe",
    teamsCount: 48,
    summary: "48 teams competed at Northspan Sports Pavilion with 14 regional college & prep scouts in attendance.",
  },
  {
    id: "arch-summer-2025",
    season: "Jun 2025",
    title: "Harborline Summer Showcase 2025",
    champion17u: "Kilnward Runners",
    champion14u: "Stonequay Wolves",
    mvp: "Malik Henderson",
    teamsCount: 64,
    summary: "64-team flagship summer event at Harborline Expo Annex featuring 4-game guarantees and live media reels.",
  },
];

export const ABOUT_STATS = [
  { label: "Teams Hosted", value: 340, suffix: "+" },
  { label: "Certified Games", value: 1120, suffix: "+" },
  { label: "Metro Districts", value: 28, suffix: "" },
  { label: "Hardwood Courts", value: 4, suffix: "" },
];

export const COMMUNITY_PILLARS = [
  {
    title: "On-Time Tip-Offs",
    description: "Every court runs on a strict 75-minute slot with certified varsity & collegiate officials and dedicated table crews.",
  },
  {
    title: "District Pride",
    description: "From Foundry District and Dockside to Northspan and Rivergate, teams represent their home turf under one roof.",
  },
  {
    title: "Transparent Brackets",
    description: "Live seeding, clear tie-breakers, and instant bracket updates so coaches and families never guess tip-off times.",
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: "lead-devon",
    name: "Devon Carter",
    role: "Tournament Director",
    bio: "14 years running Alderport Metro youth and prep showcases. Oversees venue ops, seeding, and scheduling.",
    assetKey: "leader-devon",
  },
  {
    id: "lead-nadia",
    name: "Nadia Solis",
    role: "Director of Officials & Rules",
    bio: "Former collegiate referee coordinating certified crews, clock operations, and sportsmanship standards.",
    assetKey: "leader-nadia",
  },
  {
    id: "lead-grant",
    name: "Grant Okafor",
    role: "Partnerships & Concourse Lead",
    bio: "Connects local Alderport businesses, trainers, and food vendors with tournament families.",
    assetKey: "leader-grant",
  },
];

export const VENDOR_TIERS: VendorTier[] = [
  {
    id: "food-beverage",
    name: "Food & Beverage Booth",
    price: "$325",
    footprint: "10×10 ft Concourse",
    perks: [
      "Prime main-lobby foot traffic near CT-01 & CT-02",
      "6-ft table, 2 chairs, and power drop included",
      "2 weekend vendor wristbands",
    ],
  },
  {
    id: "apparel-gear",
    name: "Apparel & Gear Pop-Up",
    price: "$275",
    footprint: "10×10 ft Concourse",
    perks: [
      "Dedicated space for sneakers, jerseys, and training gear",
      "6-ft table, 2 chairs, and overnight hall security",
      "2 weekend vendor wristbands",
    ],
  },
  {
    id: "recovery-community",
    name: "Recovery & Community Table",
    price: "$175",
    footprint: "8×6 ft Sideline",
    perks: [
      "Ideal for sports PT, trainers, and local youth programs",
      "6-ft table + 2 chairs near team check-in",
      "1 weekend vendor wristband",
    ],
  },
];

export const CONTACT_INFO = {
  email: "desk@midcourtcircuit.example",
  phone: "(555) 014-8290",
  headquarters: "410 Foundry Way, Suite 200, Alderport",
  hours: "Mon–Fri 9:00 AM – 6:00 PM Local · Tournament Weekends 7:00 AM – 9:00 PM Local",
};
