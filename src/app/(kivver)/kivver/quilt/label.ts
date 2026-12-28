import { CanvasTexture, SRGBColorSpace } from "three";
import { KINDS, type Home } from "../homes";

const W = 1024;
const H = 860;

/** The record, sewn in thread on a cloth label, the way a quilter signs the back. */
export function drawLabel(display: string, text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const bump = document.createElement("canvas");
  bump.width = W;
  bump.height = H;
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new CanvasTexture(bump);
  bumpMap.anisotropy = 8;

  const sew = (home: Home) => {
    const c = canvas.getContext("2d")!;
    const b = bump.getContext("2d")!;
    c.fillStyle = "#FFFDF6";
    c.fillRect(0, 0, W, H);
    b.fillStyle = "#808080";
    b.fillRect(0, 0, W, H);
    // The weave of the label.
    for (const [g, dark, light] of [[c, "rgba(150,130,90,.10)", "rgba(255,255,255,.4)"], [b, "rgba(0,0,0,.16)", "rgba(255,255,255,.16)"]] as const) {
      for (let i = 0; i < W; i += 6) { g.fillStyle = i % 12 ? dark : light; g.fillRect(i, 0, 3, H); }
      for (let i = 0; i < H; i += 6) { g.fillStyle = i % 12 ? dark : light; g.fillRect(0, i, W, 3); }
    }
    const write = (line: string, x: number, y: number, size: number, tone: string, family: string, right = false) => {
      const layer = document.createElement("canvas");
      layer.width = W;
      layer.height = Math.ceil(size * 1.6);
      const g = layer.getContext("2d")!;
      g.font = `${family === display ? 400 : 600} ${size}px ${family}`;
      g.textAlign = right ? "right" : "left";
      g.textBaseline = "alphabetic";
      const base = size * 1.15;
      let fit = size;
      while (g.measureText(line).width > (right ? 560 : W - 150) && fit > 24) { fit -= 2; g.font = `${family === display ? 400 : 600} ${fit}px ${family}`; }
      g.fillStyle = tone;
      g.fillText(line, x, base);
      g.lineWidth = 2;
      g.strokeStyle = tone;
      g.strokeText(line, x, base);
      // Satin stitch: slanting threads, light on one side and dark on the other.
      g.globalCompositeOperation = "source-atop";
      for (let i = -layer.height; i < W; i += 7) {
        g.lineWidth = 2.2;
        g.strokeStyle = "rgba(255,255,255,.26)";
        g.beginPath(); g.moveTo(i, layer.height); g.lineTo(i + layer.height * 0.45, 0); g.stroke();
        g.strokeStyle = "rgba(20,0,30,.26)";
        g.beginPath(); g.moveTo(i + 3.5, layer.height); g.lineTo(i + 3.5 + layer.height * 0.45, 0); g.stroke();
      }
      c.save();
      c.shadowColor = "rgba(70,40,20,.45)";
      c.shadowBlur = 4;
      c.shadowOffsetY = 3;
      c.drawImage(layer, 0, y - base);
      c.restore();
      g.globalCompositeOperation = "source-in";
      g.fillStyle = "#fff";
      g.fillRect(0, 0, W, layer.height);
      g.globalCompositeOperation = "source-atop";
      for (let i = -layer.height; i < W; i += 7) { g.lineWidth = 2.4; g.strokeStyle = "rgba(0,0,0,.4)"; g.beginPath(); g.moveTo(i, layer.height); g.lineTo(i + layer.height * 0.45, 0); g.stroke(); }
      b.drawImage(layer, 0, y - base);
    };
    write("On the record", 74, 142, 92, "#2F3F97", display);
    const rows: [string, string][] = [["Licence", home.licence], ["Kind", KINDS[home.kind]], ["Beds allowed", String(home.beds)], ["Last visit", home.visit], ["Problems found", home.findings]];
    rows.forEach(([name, value], i) => {
      const y = 270 + i * 104;
      write(name, 74, y, 46, "#7A5A76", text);
      write(value, W - 74, y, 50, i === 4 && value.includes("open") ? "#CF2B3F" : "#3A1236", text, true);
      for (const g of [c, b]) {
        g.strokeStyle = g === c ? "rgba(228,87,127,.75)" : "#d0d0d0";
        g.lineWidth = 4;
        g.lineCap = "round";
        g.setLineDash([15, 11]);
        g.beginPath(); g.moveTo(76, y + 32); g.lineTo(W - 76, y + 32); g.stroke();
        g.setLineDash([]);
      }
    });
    write("Invented for this demo", 74, H - 44, 34, "#A9714A", text);
    map.needsUpdate = true;
    bumpMap.needsUpdate = true;
  };
  return { map, bumpMap, sew, dispose() { map.dispose(); bumpMap.dispose(); } };
}
