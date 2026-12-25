import type { Metadata, Viewport } from "next";
import { Crimson_Pro, Inconsolata } from "next/font/google";
import "./loyly-and-alder/lylyalder.css";

const crimson_Pro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson-pro",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Löyly & Alder — Architectural Saunas & Contrast-Therapy Suites",
  description: "Panoramic thermowood saunas, cast-stone steam stoves, and cold-plunge contrast-therapy suites crafted in Duluth, MN and Helsinki.",
  openGraph: {
    title: "Löyly & Alder — Architectural Saunas & Contrast-Therapy Suites",
    description: "Panoramic thermowood saunas, cast-stone steam stoves, and cold-plunge contrast-therapy suites crafted in Duluth, MN and Helsinki.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121110",
};

export default function LylyalderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${crimson_Pro.variable} ${inconsolata.variable} scroll-smooth`}>
      <body className="bg-[#121110] text-[#F6F2EB] antialiased selection:bg-[#D45B2A]/30 selection:text-[#F6F2EB]">
        {children}
      </body>
    </html>
  );
}
