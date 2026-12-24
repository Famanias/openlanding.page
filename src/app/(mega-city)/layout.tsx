import type { Metadata, Viewport } from "next";
import "./mega-city/megacityhero.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Cyberpunk Megacity",
  description: "A living retro-futuristic illustrated cyberpunk cityscape with sweeping elevated railways, articulated trains, and atmospheric motion.",
  openGraph: {
    title: "Cyberpunk Megacity",
    description: "A living retro-futuristic illustrated cyberpunk cityscape with sweeping elevated railways, articulated trains, and atmospheric motion.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141312",
};

export default function MegacityheroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full w-full overflow-hidden bg-[#141312] scroll-smooth`}>
      <body className="h-full w-full overflow-hidden bg-[#141312] m-0 p-0 select-none">
        {children}
      </body>
    </html>
  );
}
