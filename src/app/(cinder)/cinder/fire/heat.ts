export type Phase = "flame" | "coals" | "embers" | "ash";
export type Wood = "vine" | "oak" | "cherry";

export type Course = {
  id: string;
  name: string;
  detail: string;
  temp: number;
  wood: Wood;
  time: string;
  minutes: number;
  imageKey: string;
  imageAlt: string;
};

export const MAX_HEAT = 900;
export const MIN_HEAT = 80;

export const COURSES: readonly Course[] = [
  {
    id: "sardine",
    name: "Sardine, vine flame",
    detail: "Seared for forty seconds over flaring vine cuttings. Lemon, salt, nothing else.",
    temp: 900,
    wood: "vine",
    time: "18:24",
    minutes: 1,
    imageKey: "course-sardine",
    imageAlt: "Blistered sardine seared over vine flame on dark stoneware with charred lemon and sea salt",
  },
  {
    id: "flatbread",
    name: "Flatbread, blistered",
    detail: "Slapped onto the hearth floor while the oak still roars. Cultured butter, burnt honey.",
    temp: 760,
    wood: "oak",
    time: "18:51",
    minutes: 2,
    imageKey: "course-flatbread",
    imageAlt: "Char-blistered hearth flatbread served warm with whipped cultured butter and dark burnt honey",
  },
  {
    id: "leeks",
    name: "Leeks, buried",
    detail: "Pushed whole into the coals until black, then peeled at the counter. Hazelnut, brown butter.",
    temp: 620,
    wood: "oak",
    time: "19:18",
    minutes: 25,
    imageKey: "course-leeks",
    imageAlt: "Tender hearts of coal-roasted leeks glossed in brown butter and crushed toasted hazelnuts",
  },
  {
    id: "duck",
    name: "Duck heart, skewered",
    detail: "Held over glowing cherry on steel. Plum, pepper leaf.",
    temp: 480,
    wood: "cherry",
    time: "19:46",
    minutes: 6,
    imageKey: "course-duck",
    imageAlt: "Glazed duck heart on a forged steel skewer with roasted dark plum and pepper leaf",
  },
  {
    id: "hake",
    name: "Hake, slow grate",
    detail: "Skin-down on a high grate while the embers settle. Mussel broth, sea herbs.",
    temp: 340,
    wood: "cherry",
    time: "20:22",
    minutes: 14,
    imageKey: "course-hake",
    imageAlt: "Crisp-skinned hake fillet resting in shallow mussel broth garnished with wild sea herbs",
  },
  {
    id: "beetroot",
    name: "Beetroot, ash-roasted",
    detail: "A night in the cooling bed. Smoked curd, rye crumb.",
    temp: 200,
    wood: "oak",
    time: "21:05",
    minutes: 90,
    imageKey: "course-beetroot",
    imageAlt: "Ash-roasted ruby beetroot split over smoked milk curd and dark toasted rye crumbs",
  },
  {
    id: "custard",
    name: "Milk, smoked custard",
    detail: "Set in the last warmth of the hearth. Ash salt, wild fennel.",
    temp: 80,
    wood: "oak",
    time: "21:48",
    minutes: 40,
    imageKey: "course-custard",
    imageAlt: "Velvety smoked milk custard in a dark clay bowl finished with grey ash salt and wild fennel",
  },
];

function clamp01(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value > 1 ? 1 : value;
}

/** Heat in °C at a point in the night, interpolated between course stops. */
export function heatAt(progress: number): number {
  const p = clamp01(progress);
  const span = COURSES.length - 1;
  const position = p * span;
  const index = Math.min(Math.floor(position), span - 1);
  const t = position - index;
  const from = COURSES[index].temp;
  const to = COURSES[index + 1].temp;
  return Math.round(from + (to - from) * t);
}

/** Each course owns an equal slice of the scroll. */
export function courseIndexAt(progress: number): number {
  return Math.min(COURSES.length - 1, Math.floor(clamp01(progress) * COURSES.length));
}

export function phaseOf(temp: number): Phase {
  if (temp >= 700) return "flame";
  if (temp >= 400) return "coals";
  if (temp >= 150) return "embers";
  return "ash";
}

export function heatNorm(temp: number): number {
  return clamp01((temp - MIN_HEAT) / (MAX_HEAT - MIN_HEAT));
}
