import type { Metadata, Viewport } from "next";
import { Golos_Text, Roboto_Mono, Wix_Madefor_Display } from "next/font/google";
import "./sonde/sonde.css";

const display = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-snd-display",
  display: "swap",
});

const body = Golos_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-snd-body",
  display: "swap",
});

const mono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-snd-mono",
  preload: false,
  display: "swap",
});

const DESCRIPTION =
  "Autonomous overnight operations analyst that watches six live engineering channels and condenses operational noise into citation-locked 04:00 UTC briefs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Sonde — Autonomous Overnight Operations Analyst",
  description: DESCRIPTION,
  openGraph: {
    title: "Sonde — Autonomous Overnight Operations Analyst",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F6F5",
};

export default function SondeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="snd-body">
        <noscript>
          <style>{`[data-reveal],.snd-wipe-stage,.snd-line-inner,.snd-draw-rule,.snd-hero-item{opacity:1!important;transform:none!important;clip-path:none!important;animation:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
