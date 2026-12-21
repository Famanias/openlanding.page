import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./headland/headland.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const plus_Jakarta_Sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const space_Mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400","700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Headland",
  description: "Waterproof 18 oz waxed-canvas travel packs with RF-welded 420D TPU liners, hydrostatic storm bench, and lifetime seam repair in Portland, Maine and Aberdeen, Scotland.",
  openGraph: {
    title: "Headland",
    description: "Waterproof 18 oz waxed-canvas travel packs with RF-welded 420D TPU liners, hydrostatic storm bench, and lifetime seam repair in Portland, Maine and Aberdeen, Scotland.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F4",
};

export default function HeadlandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plus_Jakarta_Sans.variable} ${space_Mono.variable} scroll-smooth`}>
      <body className="bg-[#0b0b0b] text-[#f4f0e8] antialiased">
        {children}
      </body>
    </html>
  );
}
