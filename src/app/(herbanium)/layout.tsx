import type { Metadata, Viewport } from "next";
import "./herbanium/herbanium.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Midnight Herbarium",
  description: "A living, continuously animated 19th-century cyanotype botanical photogram.",
  openGraph: {
    title: "Midnight Herbarium",
    description: "A living, continuously animated 19th-century cyanotype botanical photogram.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D2744",
};

export default function HerbaniumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full w-full overflow-hidden bg-[#0D2744] scroll-smooth`}>
      <body className="m-0 h-full w-full overflow-hidden bg-[#0D2744] p-0 select-none">
        {children}
      </body>
    </html>
  );
}
