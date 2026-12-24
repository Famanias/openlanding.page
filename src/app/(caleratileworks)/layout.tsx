import type { Metadata, Viewport } from "next";
import "./caleratileworks/caleratileworks.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Calera Tileworks",
  description: "Aromas, California architectural ceramic tile storefront, V1 to V4 glaze variation and square-footage specifier bench, kiln tolerance ledger, and free architectural trade studio.",
  openGraph: {
    title: "Calera Tileworks",
    description: "Aromas, California architectural ceramic tile storefront, V1 to V4 glaze variation and square-footage specifier bench, kiln tolerance ledger, and free architectural trade studio.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F2EB",
};

export default function CaleratileworksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth`} suppressHydrationWarning>
      <body className="bg-[#0b0b0b] text-[#f4f0e8] antialiased">
        {children}
      </body>
    </html>
  );
}
