import type { Metadata, Viewport } from "next";
import { Anybody } from "next/font/google";
import { STILL, UNFOLDED } from "./metal-tv/still";
import "./metal-tv/metal-tv.css";

const type = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mt", display: "swap" });

const TITLE = "Metal TV: you had to be there. Not anymore.";
const DESCRIPTION = "A free, open-source clip recorder for Windows games. Press F8 after the good part, or let Auto Clips save your best kills. Sends clips to your own Google Drive and Discord channel.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F5820B" };

export default function MetalTvLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={type.variable}>
      <body className="mt-body">
        <noscript>
          <style>{STILL + UNFOLDED}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
