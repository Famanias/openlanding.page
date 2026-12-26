import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import "./crux/crux.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-cx-sans",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cx-mono",
  display: "swap",
});

const TITLE = "CRUX — Find your crux.";
const DESCRIPTION =
  "Sunlit Baltic birch bouldering gym. Fifty-two fresh boulder problems set every Thursday across four color-coded circuits.";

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
  themeColor: "#DFD4C3",
};

/** Without JavaScript the climbing wall displays completely unpinned with the full route visible. */
const NOSCRIPT_STILL = `.cx-track{height:auto!important}.cx-stage{position:static!important;height:auto!important;min-height:100svh;overflow:visible!important}.cx-wall-canvas{transform:none!important}.cx-route-progress{stroke-dashoffset:0!important}.cx-scroll-cue{display:none!important}`;

export default function CruxLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${mono.variable}`}>
      <body className="cx-body">
        <noscript>
          <style>{NOSCRIPT_STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
