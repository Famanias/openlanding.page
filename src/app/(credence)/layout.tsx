import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Spline_Sans_Mono } from "next/font/google";
import "./credence/credence.css";

const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-crd-franklin", display: "swap" });

// Report sheets and letters only, all below the fold.
const report = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-crd-report",
  preload: false,
  display: "swap",
});

const TITLE = "Credence: credit report errors, found and disputed";
const DESCRIPTION =
  "Credence compares your Equifax, Experian and TransUnion reports line by line and disputes what is inaccurate, outdated or can't be verified.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0F1C2E" };

export default function CredenceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${franklin.variable} ${report.variable}`}>
      <body className="crd-body">
        <noscript>
          <style>{`[data-reveal],[data-reveal] .crd-line>span{opacity:1!important;transform:none!important;clip-path:none!important}.crd-track{height:auto!important}.crd-stage{position:static!important;min-height:0!important}.crd-answer{grid-template-rows:1fr!important;visibility:visible!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
