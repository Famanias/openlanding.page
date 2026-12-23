import { ImageResponse } from "next/og";

export const alt = "Credence: stop paying extra interest for credit report errors";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SHEETS = [
  { left: 846, top: 96, background: "#4B5B6D" },
  { left: 806, top: 132, background: "#D3DBE2" },
  { left: 766, top: 168, background: "#FFFFFF" },
];
const ROWS = [230, 170, 250, 200, 230, 150];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0F1C2E", color: "#FFFFFF", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700, padding: "72px 0 72px 72px" }}>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>Credence</div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5 }}>
            Stop paying extra interest for credit report errors.
          </div>
        </div>
        {SHEETS.map((s) => (
          <div key={s.left} style={{ display: "flex", position: "absolute", left: s.left, top: s.top, width: 330, height: 400, borderRadius: 14, background: s.background }} />
        ))}
        {ROWS.map((w, i) => (
          <div key={i} style={{ display: "flex", position: "absolute", left: 800, top: 212 + i * 56, width: i === 2 ? 262 : w, height: i === 2 ? 34 : 14, borderRadius: 5, background: i === 2 ? "#62D6A8" : "#D3DBE2" }} />
        ))}
      </div>
    ),
    size,
  );
}
