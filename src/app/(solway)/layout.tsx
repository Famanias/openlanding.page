import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./solway/solway.css";

const cormorant_Garamond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const iBM_Plex_Mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400","500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "solway — Off-Grid Architectural Sanctuaries",
  description: "A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway.",
  openGraph: {
    title: "solway — Off-Grid Architectural Sanctuaries",
    description: "A curated collection of off-grid architectural sanctuaries and seasonal creative residencies across the Scottish Highlands, Faroe Islands, Outer Hebrides, and Western Norway.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0B0A",
};

export default function SolwayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${cormorant_Garamond.variable} ${manrope.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="bg-[#0A0B0A] text-[#F4F2EC] font-sans antialiased selection:bg-[#5C6350]/45 selection:text-[#F4F2EC] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
