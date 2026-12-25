import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./breaker/breaker.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-bk-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-bk-mono",
  display: "swap",
});

const TITLE = "Breaker — Sleep through the incident.";
const DESCRIPTION =
  "Autonomous on-call coding agent. Isolates the bad commit, verifies the patch in an ephemeral sandbox, and throws production back live before a pager rings.";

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
  themeColor: "#E9E7E1",
};

/** Without JavaScript the page shows the open cabinet and all interactive controls cleanly unpinned. */
const NOSCRIPT_STILL = `.bk-track{height:auto!important}.bk-stage{position:static!important;height:auto!important;min-height:100svh;overflow:visible!important}.bk-door-leaf{transform:rotateY(-102deg)!important}.bk-diff-plate,.bk-fuse-seat,.bk-restored-seal{opacity:1!important;transform:none!important}.bk-scroll-cue{display:none!important}`;

export default function BreakerLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body className="bk-body">
        <noscript>
          <style>{NOSCRIPT_STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
