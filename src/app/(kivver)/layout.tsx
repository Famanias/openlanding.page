import type { Metadata, Viewport } from "next";
import { Caprasimo, Lexend } from "next/font/google";
import "./kivver/kivver.css";

const display = Caprasimo({ subsets: ["latin"], weight: "400", variable: "--font-kv-display", display: "swap" });
const text = Lexend({ subsets: ["latin"], variable: "--font-kv-text", display: "swap" });

const TITLE = "Kivver: see both sides of a care home";
const DESCRIPTION = "Licensed care homes in Kentucky, sewn into one quilt. Pick a home, read its own words on the front, then turn it over for the record on the back.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#A6D3BB" };

export default function KivverLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body className="kv-body">{children}</body>
    </html>
  );
}
