import { DataArrayTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, SRGBColorSpace, UnsignedByteType } from "three";

/** Colours of the scrap bag: printed feed sacks of the 1930s, when Nile green was in every kitchen. */
export const DYE = {
  nile: "#A6D3BB", cherry: "#C13244", plum: "#4B1A45", pink: "#EFA9BC", butter: "#F0CF77", sky: "#8BB2DD", indigo: "#36437F",
  leaf: "#6B9F68", moss: "#3B6B50", tangerine: "#E58A4E", lavender: "#B3A0D1", muslin: "#F6EFE2", rose: "#D9658A", mint: "#D5EADB",
} as const;

type Draw = (g: CanvasRenderingContext2D, s: number) => void;

/** Draws something at each place of a repeat, and again across the borders so the print has no edge. */
const scatter = (places: [number, number, number][], draw: (g: CanvasRenderingContext2D, turn: number) => void): Draw => (g, s) => {
  for (const [x, y, turn] of places)
    for (const ox of [-1, 0, 1])
      for (const oy of [-1, 0, 1]) {
        g.save();
        g.translate((x + ox) * s, (y + oy) * s);
        g.scale(s, s);
        g.rotate(turn);
        draw(g, turn);
        g.restore();
      }
};
const disc = (g: CanvasRenderingContext2D, x: number, y: number, r: number, colour: string) => {
  g.fillStyle = colour;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
};
const flower = (petal: string, eye: string, size: number, petals = 5) => (g: CanvasRenderingContext2D) => {
  for (let i = 0; i < petals; i++) {
    g.save();
    g.rotate((i / petals) * Math.PI * 2);
    g.fillStyle = petal;
    g.beginPath();
    g.ellipse(0, -size * 0.62, size * 0.34, size * 0.5, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  disc(g, 0, 0, size * 0.27, eye);
};
const leaf = (colour: string, size: number) => (g: CanvasRenderingContext2D) => {
  g.fillStyle = colour;
  g.beginPath();
  g.moveTo(0, -size);
  g.quadraticCurveTo(size * 0.62, 0, 0, size);
  g.quadraticCurveTo(-size * 0.62, 0, 0, -size);
  g.fill();
};
const grid = (n: number, turn = 0, stagger = true): [number, number, number][] =>
  Array.from({ length: n * n }, (_, i) => {
    const y = Math.floor(i / n);
    return [((i % n) + 0.5 + (stagger && y % 2 ? 0.5 : 0)) / n, (y + 0.5) / n, turn * ((i * 7) % 5)];
  });
const LOOSE: [number, number, number][] = [[0.14, 0.18, 0.2], [0.62, 0.1, 1.4], [0.38, 0.42, 2.4], [0.86, 0.38, 0.8], [0.12, 0.68, 3.2], [0.6, 0.7, 4.1], [0.88, 0.88, 5.2], [0.36, 0.92, 2.9]];
const stripes = (colours: [number, string][]): Draw => (g, s) => {
  let x = 0;
  for (const [w, colour] of colours) {
    g.fillStyle = colour;
    g.fillRect(x * s, 0, w * s + 1, s);
    x += w;
  }
};
const gingham = (colour: string, n: number): Draw => (g, s) => {
  g.fillStyle = colour;
  g.globalAlpha = 0.5;
  for (let i = 0; i < n; i++) {
    g.fillRect((i / n) * s, 0, s / n / 2, s);
    g.fillRect(0, (i / n) * s, s, s / n / 2);
  }
  g.globalAlpha = 1;
};
const both = (...draws: Draw[]): Draw => (g, s) => draws.forEach((d) => d(g, s));

const PRINTS: Record<string, [string, Draw?]> = {
  mint: [DYE.mint, scatter(grid(6), (g) => disc(g, 0, 0, 0.012, DYE.leaf))],
  nile: [DYE.nile, scatter(LOOSE, flower(DYE.muslin, DYE.butter, 0.06))],
  leaf: [DYE.leaf, scatter(grid(5, 1.3), leaf("#86B27F", 0.055))],
  moss: [DYE.moss, both(scatter(grid(4, 1.9), leaf("#50836A", 0.09)), scatter(grid(4).map(([x, y]) => [x + 0.12, y + 0.12, 0]), (g) => disc(g, 0, 0, 0.014, DYE.butter)))],
  meadow: ["#A3C68D", both(scatter(LOOSE, flower(DYE.muslin, DYE.butter, 0.05)), scatter(LOOSE.map(([x, y]) => [x + 0.22, y + 0.12, 1]), flower(DYE.pink, DYE.cherry, 0.035)))],
  stripegreen: [DYE.leaf, stripes([[0.125, "#64975F"], [0.125, "#8DB984"], [0.125, "#64975F"], [0.125, "#8DB984"], [0.125, "#64975F"], [0.125, "#8DB984"], [0.125, "#64975F"], [0.125, "#8DB984"]])],
  butter: [DYE.butter, scatter(grid(5), (g) => { disc(g, 0, 0, 0.022, DYE.tangerine); disc(g, 0, 0, 0.009, DYE.butter); })],
  wheat: ["#E9C566", stripes([[0.1, "#F0D07A"], [0.1, "#E3BB5C"], [0.1, "#F0D07A"], [0.1, "#E3BB5C"], [0.1, "#F0D07A"], [0.1, "#E3BB5C"], [0.1, "#F0D07A"], [0.1, "#E3BB5C"], [0.1, "#F0D07A"], [0.1, "#E3BB5C"]])],
  pink: [DYE.pink, scatter(LOOSE, flower("#FBE3E8", DYE.rose, 0.075))],
  pinkcheck: ["#FBE0E6", gingham(DYE.rose, 6)],
  rose: [DYE.rose, scatter(grid(6), (g) => disc(g, 0, 0, 0.026, "#F9C9D4"))],
  cherry: [DYE.cherry, scatter(LOOSE, flower(DYE.muslin, DYE.butter, 0.055))],
  cherrydot: ["#BB2E40", scatter(grid(7), (g) => disc(g, 0, 0, 0.018, DYE.muslin))],
  sky: [DYE.sky, scatter(LOOSE, flower(DYE.muslin, DYE.butter, 0.06, 6))],
  skycheck: ["#E6F0FA", gingham("#6590CB", 6)],
  indigo: [DYE.indigo, scatter(grid(6), (g) => disc(g, 0, 0, 0.014, DYE.muslin))],
  indigovine: ["#3C4A88", both(scatter(grid(4, 2.1), leaf("#93A5D8", 0.06)), scatter(grid(4).map(([x, y]) => [x + 0.13, y, 0]), flower(DYE.pink, DYE.butter, 0.035)))],
  lavender: [DYE.lavender, scatter(LOOSE, flower("#EFE6FB", DYE.plum, 0.06))],
  tangerine: [DYE.tangerine, scatter(grid(5), (g) => disc(g, 0, 0, 0.026, "#F9C79B"))],
  plum: [DYE.plum, scatter(grid(6), (g) => disc(g, 0, 0, 0.012, DYE.pink))],
  muslin: [DYE.muslin],
  sprig: ["#FBF6EA", both(scatter(LOOSE, flower(DYE.cherry, DYE.butter, 0.034)), scatter(LOOSE.map(([x, y]) => [x + 0.05, y + 0.05, 2]), leaf(DYE.leaf, 0.03)))],
  felt: ["#FFFFFF"],
};
export type Fabric = keyof typeof PRINTS;
const NAMES = Object.keys(PRINTS);
export const fabric = (name: string) => {
  const i = NAMES.indexOf(name);
  if (i < 0) throw new Error(`No fabric called ${name}`);
  return i;
};

/** Prints and dyes every fabric. One texture, one layer each. */
export function weaveFabrics(size: number, anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d", { willReadFrequently: true })!;
  const data = new Uint8Array(size * size * 4 * NAMES.length);
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  NAMES.forEach((name, layer) => {
    const [ground, print] = PRINTS[name];
    g.fillStyle = ground;
    g.fillRect(0, 0, size, size);
    print?.(g, size);
    const image = g.getImageData(0, 0, size, size).data;
    // Uneven yarn: every row and every column takes the dye a little differently.
    const rows = Array.from({ length: size }, () => 1 + (random() - 0.5) * 0.055);
    const cols = Array.from({ length: size }, () => 1 + (random() - 0.5) * 0.055);
    const from = size * size * 4 * layer;
    for (let i = 0; i < size * size; i++) {
      const k = rows[Math.floor(i / size)] * cols[i % size];
      for (let c = 0; c < 3; c++) data[from + i * 4 + c] = Math.min(255, image[i * 4 + c] * k);
      data[from + i * 4 + 3] = 255;
    }
  });
  const texture = new DataArrayTexture(data, size, size, NAMES.length);
  texture.format = RGBAFormat;
  texture.type = UnsignedByteType;
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}
