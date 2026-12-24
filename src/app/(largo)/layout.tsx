import type { Metadata, Viewport } from "next";
import { Roboto_Serif } from "next/font/google";
import "./largo/largo.css";

const serif = Roboto_Serif({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-lg-serif", display: "swap" });

const TITLE = "Largo: we move pianos. Slowly.";
const DESCRIPTION = "London piano movers. Uprights, grands, harps and harpsichords, carried or craned in through the window, and tuned a week later.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#DE9A97" };

/** Without JavaScript the page is the same still version that reduced motion gets. */
const STILL = `.lg-track{--below:100svh;position:relative;overflow:hidden;height:auto!important}.lg-room::after{display:none}.lg-stage{position:static!important;height:auto!important;overflow:visible!important}.lg-outside{position:relative!important;height:100svh}.lg-room{position:relative!important;visibility:visible!important;height:100svh}.lg-still{display:block!important}.lg-tempo{display:none!important}.lg-down span,.lg-tea{opacity:1!important;transform:none!important}.lg-quote{margin-top:0!important;--in:1}.lg-lid{display:none}`;

export default function LargoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body className="lg-body">
        <noscript>
          <style>{STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
