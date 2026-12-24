import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./larkmoor/larkmoor.css";

const cormorant_Garamond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
});

const plus_Jakarta_Sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const jetBrains_Mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "LARKMOOR — The whole course. Yours for the day.",
  description: "Larkmoor — an 18-hole private coastal links golf course on Northmere Coast available for full-day tournaments, private rounds, and casual twilight outings.",
  openGraph: {
    title: "LARKMOOR — The whole course. Yours for the day.",
    description: "Larkmoor — an 18-hole private coastal links golf course on Northmere Coast available for full-day tournaments, private rounds, and casual twilight outings.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F2EA",
};

export default function LarkmoorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant_Garamond.variable} ${plus_Jakarta_Sans.variable} ${jetBrains_Mono.variable} scroll-smooth`}>
      <body className="antialiased selection:bg-[#C99A3B]/25 selection:text-[#12231B]">
        {children}
      </body>
    </html>
  );
}
