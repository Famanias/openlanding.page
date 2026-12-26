export type SheetPlate = {
  id: string;
  asset: string;
  frame: string;
  title: string;
  stock: string;
  exposure: string;
  lens: string;
  printUsd: number;
  alt: string;
};

export const SHEET_PLATES: readonly SheetPlate[] = [
  {
    id: "el-twilight",
    asset: "sheet-01",
    frame: "04A",
    title: "Loop Underpass",
    stock: "Vision3 500T · ECN-2",
    exposure: "1/60 s · f/2.0",
    lens: "35 mm",
    printUsd: 18,
    alt: "Rainy Chicago elevated steel train tracks with glowing amber windows at twilight.",
  },
  {
    id: "corner-diner",
    asset: "sheet-02",
    frame: "09A",
    title: "Western Ave Diner",
    stock: "Color 800T · C-41 +1",
    exposure: "1/30 s · f/1.4",
    lens: "50 mm",
    printUsd: 18,
    alt: "Corner neighborhood diner window glowing warm amber against wet night pavement.",
  },
  {
    id: "lakefront-pier",
    asset: "sheet-03",
    frame: "14A",
    title: "North Pier, 07:02",
    stock: "Gold 200 · C-41 Box",
    exposure: "1/500 s · f/8.0",
    lens: "28 mm",
    printUsd: 16,
    alt: "Sunlit concrete Lake Michigan pier at early morning with a lone walker in a dark coat.",
  },
  {
    id: "steam-laundromat",
    asset: "sheet-04",
    frame: "19A",
    title: "Kedzie Wash",
    stock: "HP5 Plus 400 · Silver",
    exposure: "1/125 s · f/4.0",
    lens: "40 mm",
    printUsd: 22,
    alt: "Black-and-white morning sunbeams streaming through steam across stainless front-load washers.",
  },
  {
    id: "brick-alley",
    asset: "sheet-05",
    frame: "26A",
    title: "Logan Alley",
    stock: "Portra 800 · C-41 Box",
    exposure: "1/250 s · f/5.6",
    lens: "50 mm",
    printUsd: 16,
    alt: "Golden-hour shadows across weathered brick alley walls and a parked dark green road bicycle.",
  },
  {
    id: "marquee-dusk",
    asset: "sheet-06",
    frame: "33A",
    title: "Dusk Canopy",
    stock: "Vision3 500T · ECN-2",
    exposure: "1/60 s · f/2.8",
    lens: "35 mm",
    printUsd: 20,
    alt: "Classic neighborhood cinema corner canopy lit with warm incandescent bulbs at blue dusk.",
  },
];
