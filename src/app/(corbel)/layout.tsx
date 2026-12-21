import type { Metadata, Viewport } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./corbel/corbel.css";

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
  title: "corbel — Sovereign AI Compute & Direct-to-Chip Infrastructure",
  description: "Dedicated, region-locked, direct-to-chip liquid-cooled AI infrastructure engineered for finance, healthcare, and national research laboratories.",
  openGraph: {
    title: "corbel — Sovereign AI Compute & Direct-to-Chip Infrastructure",
    description: "Dedicated, region-locked, direct-to-chip liquid-cooled AI infrastructure engineered for finance, healthcare, and national research laboratories.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function CorbelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FFFFFF] text-[#111315] antialiased selection:bg-[#111315] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
