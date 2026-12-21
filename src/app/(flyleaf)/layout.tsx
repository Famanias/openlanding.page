import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope, Newsreader } from "next/font/google";
import "./flyleaf/flyleaf.css";

const iBM_Plex_Mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400","500"],
  variable: "--font-ibm-plex-mono",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "flyleaf — Lifecycle Email & Retention Automation",
  description: "Orchestrate behavioral journeys, automate domain warm-up, and ship editorial emails that consistently land in the primary inbox.",
  openGraph: {
    title: "flyleaf — Lifecycle Email & Retention Automation",
    description: "Orchestrate behavioral journeys, automate domain warm-up, and ship editorial emails that consistently land in the primary inbox.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBFBF8",
};

export default function FlyleafLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${iBM_Plex_Mono.variable} ${manrope.variable} ${newsreader.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FBFBF8] text-[#15362B] font-sans antialiased selection:bg-[#15362B] selection:text-[#FBFBF8]">
        {children}
      </body>
    </html>
  );
}
