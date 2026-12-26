import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./panchro/panchro.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-pn-display",
  display: "swap",
});

const ibmSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-pn-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-pn-mono",
  display: "swap",
});

const TITLE = "PANCHRO — Mail-In 35mm & 120 Analog Film Lab";
const DESCRIPTION =
  "Chicago mail-in film processing lab for C-41 color, hand-tank black-and-white, and ECN-2 cinema rolls. Watch a roll develop from ruby safelight to 5000K lightbox, test push/pull chemistry, and print your mailer slip.";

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
  themeColor: "#180605",
};

const NOSCRIPT_STILL = `
.pn-track{height:auto!important}
.pn-stage{position:static!important;height:auto!important;overflow:visible!important}
.pn-still-sequence{display:block!important}
.pn-canvas-frame{display:none!important}
.pn-beat-overlay{position:relative!important;opacity:1!important;transform:none!important;pointer-events:auto!important;min-height:68svh;background:#180605}
.pn-beat-overlay[data-beat-light="true"]{background:#F6F3EC;color:#120E0D}
.pn-scroll-cue,.pn-beat-rail{display:none!important}
.pn-reveal{opacity:1!important;transform:none!important}
`;

export default function PanchroLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${ibmSans.variable} ${ibmMono.variable}`}>
      <body className="pn-body">
        <noscript>
          <style>{NOSCRIPT_STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
