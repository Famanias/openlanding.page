import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./aldercrumb/aldercrumb.css";

const dM_Sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Alder & Crumb — Neighborhood Artisan Bakery & Coffee Shop",
  description: "Neighborhood artisan bakery and coffee shop in Ballard, Seattle featuring today's fresh bake schedule, seasonal pastries, sourdough loaves, espresso drinks, hours, reviews, and catering inquiries.",
  openGraph: {
    title: "Alder & Crumb — Neighborhood Artisan Bakery & Coffee Shop",
    description: "Neighborhood artisan bakery and coffee shop in Ballard, Seattle featuring today's fresh bake schedule, seasonal pastries, sourdough loaves, espresso drinks, hours, reviews, and catering inquiries.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF8F3",
};

export default function AldercrumbLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dM_Sans.variable} ${fraunces.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
