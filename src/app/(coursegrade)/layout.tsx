import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Inter_Tight, Geist_Mono } from "next/font/google";
import "./coursegrade/coursegrade.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Course & Grade — Dry-Stone Masonry, Bluestone Terraces & Storm Grading",
  description: "Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA.",
  openGraph: {
    title: "Course & Grade — Dry-Stone Masonry, Bluestone Terraces & Storm Grading",
    description: "Design-build dry-stone retaining walls, thermal bluestone terraces, and permeable subgrade storm grading in Asheville, NC and Charlottesville, VA.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EE",
};

export default function CoursegradeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${interTight.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-[#131714] text-[#131714] font-sans antialiased overflow-x-clip selection:bg-[#B8532A] selection:text-[#F5F3EE]">
        {children}
      </body>
    </html>
  );
}
