import { ImageResponse } from "next/og";

export const alt = "Cinder — Twelve seats. One fire. Seven courses.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STOPS = [900, 760, 620, 480, 340, 200, 80];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, backgroundColor: "#15110E", color: "#F7F2EA" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 22, height: 30, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", backgroundColor: "#B9381E", display: "flex" }} />
            <span style={{ fontSize: 40 }}>cinder</span>
          </div>
          <span style={{ fontSize: 18, letterSpacing: 3, color: "#F2A33A" }}>LIT AT 18:00</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontSize: 96, lineHeight: 1 }}>Lit at six.</span>
          <span style={{ fontSize: 96, lineHeight: 1, color: "#F2A33A" }}>Ash by ten.</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {STOPS.map((t, i) => (
            <div key={t} style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
              <div style={{ height: 6, borderRadius: 3, backgroundColor: i < 2 ? "#F2A33A" : i < 5 ? "#B9381E" : "#615850", display: "flex" }} />
              <span style={{ fontSize: 16, color: "#EDE6DB" }}>{t} °C</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
