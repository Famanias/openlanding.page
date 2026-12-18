import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#0B1220",
          color: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderTop: "10px solid #F07A1F",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#F07A1F",
            }}
          >
            <span>ALDERPORT METRO · 2026 SEASON</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#157A4F",
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            REGISTRATION OPEN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            MIDCOURT CIRCUIT
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#F2F4F7",
              maxWidth: "820px",
            }}
          >
            Built for Arena Hardwood. Youth, High School &amp; Adult Championship Brackets.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #131E33",
            paddingTop: "24px",
            fontSize: 20,
            color: "#F2F4F7",
          }}
        >
          <span>FOUNDRY FIELDHOUSE · HARBORLINE ANNEX · NORTHSPAN</span>
          <span style={{ color: "#F07A1F", fontWeight: 700 }}>CT-01 — CT-04 LIVE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
