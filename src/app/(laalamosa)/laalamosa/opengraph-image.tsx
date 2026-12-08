import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#F6F0E8",
          color: "#DFD2C0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: "0.08em" }}>
          <span>LA ALAMOSA | ADOBE HACIENDA AND LAVENDER FARM, LOS RANCHOS DE ALBUQUERQUE</span>
          <span style={{ color: "#1D1916" }}>/</span>
          <span style={{ fontSize: 18, opacity: 0.8 }}>LANDING TEMPLATE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 56, fontWeight: "bold", lineHeight: 1.1, maxWidth: 950 }}>
            La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque
          </div>
          <div style={{ display: "flex", fontSize: 22, opacity: 0.75, maxWidth: 850 }}>
            Historic John Gaw Meem adobe hacienda, 25-acre organic Grosso lavender farm, Campo dining, Hacienda Spa, and 1934 Dairy Barn Farm Shop in Los Ranchos de Albuquerque.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, opacity: 0.7 }}>
          <span>openlanding.page</span>
          <span style={{ color: "#1D1916" }}>Next.js 16 · React 19 · Tailwind v4</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
