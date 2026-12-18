import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./elevate/elevate.css";

const plus_Jakarta_Sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const dM_Sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const jetBrains_Mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Elevate Web Studio Designs | Websites Built Directly With You",
  description: "Boutique web design studio building marketing websites, website redesigns, and conversion-focused landing pages with done-for-you launch and 100% client ownership.",
  openGraph: {
    title: "Elevate Web Studio Designs | Websites Built Directly With You",
    description: "Boutique web design studio building marketing websites, website redesigns, and conversion-focused landing pages with done-for-you launch and 100% client ownership.",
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

export default function ElevateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plus_Jakarta_Sans.variable} ${dM_Sans.variable} ${jetBrains_Mono.variable} scroll-smooth`}>
      <body className="bg-[#0b0b0b] text-[#f4f0e8] antialiased">
        {children}
      </body>
    </html>
  );
}
