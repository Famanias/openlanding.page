import type { Metadata, Viewport } from "next";
import "./latahbootworks/latahbootworks.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Latah Bootworks | Pacific Northwest Stitchdown Boots, Spokane Valley",
  description: "Hand-lasted Pacific Northwest stitchdown boots, five-layer leather monograph, and Spokane factory rebuild workshop at 6510 E Sprague Ave since 1964.",
  openGraph: {
    title: "Latah Bootworks | Pacific Northwest Stitchdown Boots, Spokane Valley",
    description: "Hand-lasted Pacific Northwest stitchdown boots, five-layer leather monograph, and Spokane factory rebuild workshop at 6510 E Sprague Ave since 1964.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C9B59B",
};

export default function LatahbootworksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth`}>
      <body className="bg-[#0b0b0b] text-[#f4f0e8] antialiased">
        {children}
      </body>
    </html>
  );
}
