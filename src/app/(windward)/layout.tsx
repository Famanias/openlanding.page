import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./windward/windward.css";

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
  title: "WINDWARD — Ligne Claire Cloud-Sea Citadel",
  description: "A living 2.5D Ligne Claire hero-background illustration of a sunlit sandstone windmill citadel rising above an endless sea of clouds.",
  openGraph: {
    title: "WINDWARD — Ligne Claire Cloud-Sea Citadel",
    description: "A living 2.5D Ligne Claire hero-background illustration of a sunlit sandstone windmill citadel rising above an endless sea of clouds.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF4E8",
};

export default function WindwardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plus_Jakarta_Sans.variable} ${jetBrains_Mono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FAF4E8] text-[#241E20] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
