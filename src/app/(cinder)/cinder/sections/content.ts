import type { SectionId } from "../fire/FireContext";

export const NAV: readonly { id: SectionId; href: string; label: string }[] = [
  { id: "the-fire", href: "#the-fire", label: "The fire" },
  { id: "the-wood", href: "#the-wood", label: "The wood" },
  { id: "the-cooks", href: "#the-cooks", label: "The cooks" },
  { id: "reserve", href: "#reserve", label: "Reserve" },
];

export const WOODS = [
  { key: "wood-vine", name: "Grapevine", heat: "Fast, bright, gone in minutes", use: "The first flare. Sardines, flatbread.", alt: "Bundled grapevine cuttings catching flame" },
  { key: "wood-oak", name: "Sessile oak", heat: "Steady, long, the backbone", use: "Bread, the coal bed, everything buried.", alt: "Split oak logs stacked with their end grain lit by fire" },
  { key: "wood-cherry", name: "Wild cherry", heat: "Sweet smoke, gentle embers", use: "Duck, hake, anything that wants perfume.", alt: "Cherry wood logs glowing at the tip over embers" },
] as const;

export const FACTS = [
  { value: 12, label: "seats" },
  { value: 1, label: "fire, lit at 18:00" },
  { value: 7, label: "courses" },
  { value: 0, label: "gas, induction or electricity on the line" },
] as const;
