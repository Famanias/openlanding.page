export type FilmStockId = "c41" | "bw" | "ecn2";
export type StopShift = -1 | 0 | 1 | 2;

export type StopSpec = {
  stop: StopShift;
  key: "m1" | "0" | "p1" | "p2";
  label: string;
  ratedIso: number;
  devTime: string;
  grain: string;
  contrast: string;
  note: string;
  surchargeUsd: number;
};

export type FilmStockSpec = {
  id: FilmStockId;
  name: string;
  process: string;
  baseIso: number;
  temp: string;
  sceneLabel: string;
  turnaroundDays: number;
  devFeeUsd: number;
  stops: Record<StopShift, StopSpec>;
};

export const STOP_ORDER: readonly StopShift[] = [-1, 0, 1, 2];

export const FILM_STOCKS: readonly FilmStockSpec[] = [
  {
    id: "c41",
    name: "C-41 Color",
    process: "Rotary Color Bath",
    baseIso: 400,
    temp: "38.0 °C",
    sceneLabel: "Late Diner · Tungsten",
    turnaroundDays: 2,
    devFeeUsd: 14,
    stops: {
      [-1]: {
        stop: -1,
        key: "m1",
        label: "-1 PULL",
        ratedIso: 200,
        devTime: "02:45",
        grain: "Micro-fine",
        contrast: "Pastel soft",
        note: "Open creamy shadows with muted tungsten warmth.",
        surchargeUsd: 2,
      },
      0: {
        stop: 0,
        key: "0",
        label: "0 BOX",
        ratedIso: 400,
        devTime: "03:15",
        grain: "Balanced",
        contrast: "Neutral",
        note: "Faithful midtones and true neutral charcoal blacks.",
        surchargeUsd: 0,
      },
      1: {
        stop: 1,
        key: "p1",
        label: "+1 PUSH",
        ratedIso: 800,
        devTime: "03:45",
        grain: "Crisp",
        contrast: "Punchy",
        note: "Deeper cool-slate shadows and saturated amber glass.",
        surchargeUsd: 2,
      },
      2: {
        stop: 2,
        key: "p2",
        label: "+2 PUSH",
        ratedIso: 1600,
        devTime: "04:30",
        grain: "Heavy grit",
        contrast: "Stark",
        note: "Raw crushed blacks and blooming incandescent glare.",
        surchargeUsd: 3,
      },
    },
  },
  {
    id: "bw",
    name: "HP5 B&W",
    process: "Hand-Tank Silver",
    baseIso: 400,
    temp: "20.0 °C",
    sceneLabel: "Brick Laundromat · Steam",
    turnaroundDays: 3,
    devFeeUsd: 16,
    stops: {
      [-1]: {
        stop: -1,
        key: "m1",
        label: "-1 PULL",
        ratedIso: 200,
        devTime: "05:30",
        grain: "Silky smooth",
        contrast: "Long grey",
        note: "Delicate silvery highlights and open deep folds.",
        surchargeUsd: 2,
      },
      0: {
        stop: 0,
        key: "0",
        label: "0 BOX",
        ratedIso: 400,
        devTime: "07:30",
        grain: "Cubic silver",
        contrast: "Classic",
        note: "Full tonal ladder from crisp white steam to velvet black.",
        surchargeUsd: 0,
      },
      1: {
        stop: 1,
        key: "p1",
        label: "+1 PUSH",
        ratedIso: 800,
        devTime: "10:00",
        grain: "Defined",
        contrast: "Bold",
        note: "Snappy documentary contrast and sparkling dust shafts.",
        surchargeUsd: 2,
      },
      2: {
        stop: 2,
        key: "p2",
        label: "+2 PUSH",
        ratedIso: 1600,
        devTime: "13:00",
        grain: "Raw salt",
        contrast: "Graphic",
        note: "Ink-black shadow pockets and electric backlit steam.",
        surchargeUsd: 3,
      },
    },
  },
  {
    id: "ecn2",
    name: "ECN-2 Cinema",
    process: "Remjet Wash + Bath",
    baseIso: 500,
    temp: "41.1 °C",
    sceneLabel: "Elevated Train · Rain",
    turnaroundDays: 4,
    devFeeUsd: 18,
    stops: {
      [-1]: {
        stop: -1,
        key: "m1",
        label: "-1 PULL",
        ratedIso: 250,
        devTime: "02:35",
        grain: "Silky fine",
        contrast: "Flat log",
        note: "Wide cinema latitude ideal for heavy color grading.",
        surchargeUsd: 2,
      },
      0: {
        stop: 0,
        key: "0",
        label: "0 BOX",
        ratedIso: 500,
        devTime: "03:00",
        grain: "Fine motion",
        contrast: "Filmic",
        note: "Teal-slate twilight skies with natural tungsten glow.",
        surchargeUsd: 0,
      },
      1: {
        stop: 1,
        key: "p1",
        label: "+1 PUSH",
        ratedIso: 1000,
        devTime: "03:30",
        grain: "Organic",
        contrast: "Rich dusk",
        note: "Midnight asphalt sheen and amber window bloom.",
        surchargeUsd: 2,
      },
      2: {
        stop: 2,
        key: "p2",
        label: "+2 PUSH",
        ratedIso: 2000,
        devTime: "04:05",
        grain: "Coarse raw",
        contrast: "Intense",
        note: "Obsidian steel girders and fierce crimson rain halation.",
        surchargeUsd: 3,
      },
    },
  },
];

export function getFilmStock(id: FilmStockId): FilmStockSpec {
  return FILM_STOCKS.find((s) => s.id === id) ?? FILM_STOCKS[0];
}

export function getExposureAsset(stockId: FilmStockId, stop: StopShift): string {
  const stock = getFilmStock(stockId);
  return `pp-${stock.id}-${stock.stops[stop].key}`;
}
