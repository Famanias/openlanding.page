import type { Metadata, Viewport } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./albedo/albedo.css";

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
  title: "albedo — Spatial World Models & Real-Time Physics",
  description: "Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz.",
  openGraph: {
    title: "albedo — Spatial World Models & Real-Time Physics",
    description: "Generate physically accurate 3D training environments for autonomous vehicles, robotic manipulation, and industrial digital twins at 120 Hz.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F6F9",
};

export default function AlbedoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="font-sans bg-[#F4F6F9] text-[#17191C] antialiased selection:bg-[#DCE8FD] selection:text-[#17191C]">
        {children}
      </body>
    </html>
  );
}
