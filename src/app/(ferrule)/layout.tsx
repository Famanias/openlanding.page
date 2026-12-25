import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./ferrule/ferrule.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fr-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fr-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fr-mono",
  display: "swap",
});

const TITLE = "FERRULE — Turned Brass Fountain Pens & Archival Inks";
const DESCRIPTION =
  "Precision fountain pens machined from solid brass, fluted obsidian ebonite, and hammered copper. Uncap, test four archival inks, and reserve a hand-tuned nib grind.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C0D10",
};

const NOSCRIPT_STILL = `
.fr-track{height:auto!important}
.fr-stage{position:static!important;height:auto!important;overflow:visible!important}
.fr-chapter{position:relative!important;opacity:1!important;transform:none!important;pointer-events:auto!important;min-height:90svh}
.fr-cap-rig{opacity:0!important}
.fr-copy{opacity:1!important;transform:none!important}
.fr-scroll-cue,.fr-progress-rail{display:none!important}
.fr-ink-ribbon path{stroke-dashoffset:0!important}
`;

export default function FerruleLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="fr-body">
        <noscript>
          <style>{NOSCRIPT_STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
