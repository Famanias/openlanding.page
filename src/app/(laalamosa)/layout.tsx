import type { Metadata, Viewport } from "next";
import "./laalamosa/laalamosa.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque",
  description: "Historic John Gaw Meem adobe hacienda, 25-acre organic Grosso lavender farm, Campo dining, Hacienda Spa, and 1934 Dairy Barn Farm Shop in Los Ranchos de Albuquerque.",
  openGraph: {
    title: "La Alamosa | Adobe hacienda and lavender farm, Los Ranchos de Albuquerque",
    description: "Historic John Gaw Meem adobe hacienda, 25-acre organic Grosso lavender farm, Campo dining, Hacienda Spa, and 1934 Dairy Barn Farm Shop in Los Ranchos de Albuquerque.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F0E8",
};

export default function LaalamosaLayout({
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
