import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DOTS = [
  { x: 0, y: 0, r: 4, c: "#2B4168" },
  { x: 1, y: 0, r: 6, c: "#A4AAB8" },
  { x: 2, y: 0, r: 4, c: "#2B4168" },
  { x: 0, y: 1, r: 6, c: "#A4AAB8" },
  { x: 1, y: 1, r: 9, c: "#EFECE0" },
  { x: 2, y: 1, r: 6, c: "#A4AAB8" },
  { x: 0, y: 2, r: 4, c: "#2B4168" },
  { x: 1, y: 2, r: 6, c: "#A4AAB8" },
  { x: 2, y: 2, r: 4, c: "#2B4168" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F6F5",
          padding: 36,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#0A0B0E",
            borderRadius: 24,
            padding: "48px 56px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: "1px solid #2B4168",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 99,
                    backgroundColor: "#EFECE0",
                  }}
                />
              </div>
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                }}
              >
                Sonde
              </span>
            </div>
            <span
              style={{
                color: "#A4AAB8",
                fontSize: 16,
                letterSpacing: "0.08em",
              }}
            >
              FIELD 01 · 04:00 UTC
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 18,
              marginTop: 12,
            }}
          >
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 64,
                fontWeight: 500,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              Your sharpest analyst never sleeps.
            </div>
            <div
              style={{
                color: "#A4AAB8",
                fontSize: 22,
                maxWidth: 740,
                lineHeight: 1.45,
              }}
            >
              Six live engineering channels condensed into one citation-locked morning brief.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              paddingTop: 28,
              borderTop: "1px solid #2B4168",
            }}
          >
            <div style={{ display: "flex", gap: 16 }}>
              {DOTS.map((d, idx) => (
                <div
                  key={idx}
                  style={{
                    width: d.r * 2,
                    height: d.r * 2,
                    borderRadius: 99,
                    backgroundColor: d.c,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                gap: 12,
                color: "#EFECE0",
                fontSize: 16,
                letterSpacing: "0.04em",
              }}
            >
              <span>CLOUD</span>
              <span>·</span>
              <span>CODE</span>
              <span>·</span>
              <span>SCHEMA</span>
              <span>·</span>
              <span>MAIL</span>
              <span>·</span>
              <span>CHAT</span>
              <span>·</span>
              <span>GRAPH</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
