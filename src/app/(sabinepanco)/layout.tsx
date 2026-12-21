import type { Metadata, Viewport } from "next";
import "./sabinepanco/sabinepanco.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Sabine Pan Co. — Gilmer, Texas Carbon Steel Cookware",
  description: "12-Gauge Domestic Carbon Steel Skillets, Hand-Set Copper Rivets & 500 °F Grapeseed Seasoning · Individually Serialized Lifetime Guarantee from Gilmer, East Texas.",
  openGraph: {
    title: "Sabine Pan Co. — Gilmer, Texas Carbon Steel Cookware",
    description: "12-Gauge Domestic Carbon Steel Skillets, Hand-Set Copper Rivets & 500 °F Grapeseed Seasoning · Individually Serialized Lifetime Guarantee from Gilmer, East Texas.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F1E9",
};

export default function SabinepancoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth`}>
      <body className="bg-[#121113] text-[#121113] antialiased selection:bg-[#9E3321] selection:text-[#F5F1E9] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
