import type { Metadata, Viewport } from "next";
import { Bowlby_One, Gabarito } from "next/font/google";
import "./marvo/marvo.css";

const sign = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-mv-sign", display: "swap" });
const text = Gabarito({ subsets: ["latin"], variable: "--font-mv-text", display: "swap" });

const TITLE = "Marvo: wash me";
const DESCRIPTION = "A drive-through car wash in the desert. Pink foam, big red brushes, three prices. Put it in neutral and we do the rest.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#D3301D" };

/** Without JavaScript the page is the same still version that reduced motion gets. */
const STILL = `.mv-track{height:auto!important}.mv-stage{position:relative!important;height:auto!important;padding-top:100svh}.mv-still{height:100svh!important}.mv-stage>.mv-still--loading,.mv-glass,.mv-plate,.mv-foamed,.mv-hint{display:none!important}.mv-still--final{display:block!important}.mv-start{bottom:auto!important;top:68svh}.mv-out{position:relative!important;visibility:visible!important;pointer-events:auto!important;height:100svh}.mv-squeaky span:not(.mv-sr),.mv-out .mv-btn{opacity:1!important;transform:none!important}.mv-bay{margin-top:0!important}`;

export default function MarvoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sign.variable} ${text.variable}`}>
      <body className="mv-body">
        <noscript>
          <style>{STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
