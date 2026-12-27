import type { Metadata, Viewport } from "next";
import { Roboto_Flex } from "next/font/google";
import { SILENT, STILL } from "./hoick/still";
import "./hoick/hoick.css";

const type = Roboto_Flex({ subsets: ["latin"], axes: ["YTAS", "YTUC", "wdth"], variable: "--font-hk", display: "swap" });

const TITLE = "Hoick: pull the roof";
const DESCRIPTION = "House design, 3D showroom and pricing for home builders. Pull the roof, change the walls, walk through the rooms, and watch the price follow.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#5597DA" };

export default function HoickLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={type.variable}>
      <body className="hk-body">
        <noscript>
          <style>{STILL + SILENT}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
