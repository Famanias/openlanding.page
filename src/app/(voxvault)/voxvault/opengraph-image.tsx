import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "VoxVault — 100% Offline Biometric Vault";

export default function VoxVaultOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 80% 85%, #1E3B2F 0%, #0B1511 45%, #07090C 100%)",
          color: "#F3F7F5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            fontWeight: 600,
            color: "#34D399",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              background: "#34D399",
              transform: "rotate(45deg)",
            }}
          />
          <span>VoxVault · Offline · 0 Net</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 400, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
            <span>Your face, gesture,</span>
            <span style={{ color: "#34D399" }}>and voice only.</span>
          </div>
          <div style={{ fontSize: 26, color: "#94A3B8", maxWidth: 820 }}>
            Zero-network Android password and secrets vault with AES-256-GCM encryption and
            simultaneous 3-factor biometric unlock.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#A7F3D0",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>AES-256-GCM + AAD</span>
          <span>ON-DEVICE ENCLAVE</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
