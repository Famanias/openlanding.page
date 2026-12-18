import type { Metadata, Viewport } from "next";
import { Antonio, Epilogue, Kode_Mono } from "next/font/google";
import "./htown-jam/htown-jam.css";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hj-display",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hj-body",
  display: "swap",
});

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hj-mono",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "H-Town Jam — Built for Houston Hardwood",
  description:
    "Houston basketball tournament weekend: live 8-team championship bracket, court schedules, team registration, sponsorships, media gallery, and vendor concourse.",
  alternates: {
    canonical: "/templates/htown-jam",
  },
  openGraph: {
    title: "H-Town Jam — Built for Houston Hardwood",
    description:
      "Houston basketball tournament weekend: live 8-team championship bracket, court schedules, team registration, sponsorships, and media gallery.",
    url: "/templates/htown-jam",
    siteName: "H-Town Jam",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
};

export default function HTownJamLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${antonio.variable} ${epilogue.variable} ${kodeMono.variable}`}
    >
      <body className="hj-body">
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;clip-path:none !important;}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
