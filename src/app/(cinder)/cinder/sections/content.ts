import type { SectionId } from "../fire/FireContext";

export const NAV: readonly { id: SectionId; href: string; label: string }[] = [
  { id: "the-fire", href: "#the-fire", label: "The fire" },
  { id: "the-menu", href: "#the-menu", label: "The menu" },
  { id: "the-wood", href: "#the-wood", label: "The wood" },
  { id: "the-cooks", href: "#the-cooks", label: "The cooks" },
  { id: "reserve", href: "#reserve", label: "Reserve" },
];

export type WoodSpec = {
  key: string;
  name: string;
  peak: string;
  burn: string;
  heat: string;
  use: string;
  alt: string;
};

export const WOODS: readonly WoodSpec[] = [
  {
    key: "wood-vine",
    name: "Grapevine",
    peak: "900 °C peak",
    burn: "4–8 min flare",
    heat: "Fast, bright, gone in minutes",
    use: "The first flare. Sardines, flatbread.",
    alt: "Bundled grapevine cuttings catching flame",
  },
  {
    key: "wood-oak",
    name: "Sessile oak",
    peak: "760 → 80 °C",
    burn: "4 hr coal bed",
    heat: "Steady, long, the backbone",
    use: "Bread, the coal bed, everything buried.",
    alt: "Split oak logs stacked with their end grain lit by fire",
  },
  {
    key: "wood-cherry",
    name: "Wild cherry",
    peak: "480 → 280 °C",
    burn: "90 min ember",
    heat: "Sweet smoke, gentle embers",
    use: "Duck, hake, anything that wants perfume.",
    alt: "Cherry wood logs glowing at the tip over embers",
  },
];

export const FACTS = [
  { value: 12, label: "seats" },
  { value: 1, label: "fire, lit at 18:00" },
  { value: 7, label: "courses" },
  { value: 0, label: "gas, induction or electricity on the line" },
] as const;
