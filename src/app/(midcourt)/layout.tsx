import type { Metadata, Viewport } from "next";
import { Antonio, Epilogue, Kode_Mono } from "next/font/google";
import "./midcourt/midcourt.css";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mc-display",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mc-body",
  display: "swap",
});

const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mc-mono",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Midcourt Circuit — Built for Arena Hardwood",
  description:
    "Alderport Metro basketball tournament weekend: live 8-team championship bracket, court schedules, team registration, sponsorships, media gallery, and vendor concourse.",
  alternates: {
    canonical: "/templates/midcourt",
  },
  openGraph: {
    title: "Midcourt Circuit — Built for Arena Hardwood",
    description:
      "Alderport Metro basketball tournament weekend: live 8-team championship bracket, court schedules, team registration, sponsorships, and media gallery.",
    url: "/templates/midcourt",
    siteName: "Midcourt Circuit",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
};

export default function MidcourtLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${antonio.variable} ${epilogue.variable} ${kodeMono.variable}`}
    >
      <body className="mc-body">
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;clip-path:none !important;}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
