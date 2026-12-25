import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./clearwater/clearwater.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cw-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cw-display",
  display: "swap",
});

const TITLE = "Clearwater Plumbing — Good people. Great plumbing.";
const DESCRIPTION = "Dependable plumbing, thoughtful service. Book an appointment with Clearwater Plumbing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#092a3a",
};

export default function ClearwaterLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body className="cw-body">{children}</body>
    </html>
  );
}
