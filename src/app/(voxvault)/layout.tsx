import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./voxvault/voxvault.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-vv-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vv-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-vv-mono",
  display: "swap",
});

const TITLE = "VoxVault — 100% Offline Biometric Vault";
const DESCRIPTION =
  "Zero-network Android password and secrets vault unlocked by your face, hand gesture, and voice simultaneously.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090C",
};

const NOSCRIPT_STYLE = `
.vv-reveal{opacity:1!important;transform:none!important}
.vv-hero-title .vv-line-inner{opacity:1!important;transform:none!important}
.vv-hero-fade{opacity:1!important;transform:none!important}
.vv-media-bg img{opacity:1!important;transform:none!important}
.vv-slot-tag{opacity:0!important}
`;

export default function VoxVaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} lenis`}
    >
      <body className="vv-body">
        <noscript>
          <style>{NOSCRIPT_STYLE}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
