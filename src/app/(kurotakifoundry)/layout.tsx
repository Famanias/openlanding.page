import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./kurotakifoundry/kurotakifoundry.css";

const cormorant_Garamond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
});

const plus_Jakarta_Sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const iBM_Plex_Mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400","500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Kurotaki Foundry — Architectural Bronze & Daylight Shutters",
  description: "Fourth-generation Kanazawa architectural bronze and kinetic daylight-shutter foundry crafting sand-cast louvers, acoustic bells, and living facades.",
  openGraph: {
    title: "Kurotaki Foundry — Architectural Bronze & Daylight Shutters",
    description: "Fourth-generation Kanazawa architectural bronze and kinetic daylight-shutter foundry crafting sand-cast louvers, acoustic bells, and living facades.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C0B0A",
};

export default function KurotakifoundryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant_Garamond.variable} ${plus_Jakarta_Sans.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="bg-[#0c0b0a] font-sans text-[#f2ede4] antialiased">
        {children}
      </body>
    </html>
  );
}
