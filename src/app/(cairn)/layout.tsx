import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope, Newsreader } from "next/font/google";
import "./cairn/cairn.css";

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
  title: "cairn — Physical AI & Autonomous Field Robotics",
  description: "Autonomous legged and wheeled inspection fleets patrolling energy substations, hydroelectric dams, and remote coastal corridors.",
  openGraph: {
    title: "cairn — Physical AI & Autonomous Field Robotics",
    description: "Autonomous legged and wheeled inspection fleets patrolling energy substations, hydroelectric dams, and remote coastal corridors.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111827",
};

export default function CairnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${iBM_Plex_Mono.variable} ${manrope.variable} ${newsreader.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#111827] selection:bg-[#1D5BBF]/15 selection:text-[#132D54]">
        {children}
      </body>
    </html>
  );
}
