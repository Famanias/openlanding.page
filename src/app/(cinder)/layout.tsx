import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk, Martian_Mono } from "next/font/google";
import "./cinder/cinder.css";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-cin-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cin-body", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-cin-mono", display: "swap" });

const TITLE = "Cinder — Twelve seats. One fire. Seven courses.";
const DESCRIPTION =
  "A twelve-seat wood-fire tasting counter. One fire is lit at six, and every course is cooked as it burns down from flame to ash.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15110E" };

export default function CinderLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="cin-body">
        <noscript>
          <style>{`[data-reveal],.cin-line>span,.cin-hero-item,.cin-hero-wipe{opacity:1!important;transform:none!important;clip-path:none!important;animation:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
