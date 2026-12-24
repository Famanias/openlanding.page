import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./fleck/fleck.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-fk-mona", display: "swap" });

const TITLE = "Fleck: small change, big picture";
const DESCRIPTION = "Fleck rounds up what you spend and saves the difference. Watch the change add up, dot by dot, until the thing you want is paid for.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FFF1A6" };

/** The live print is chosen before first paint. Without this script, or with reduced motion, the page is the finished still version. */
const CHOOSE = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"WebGL2RenderingContext"in window)document.documentElement.dataset.print="live"}catch(e){}`;

export default function FleckLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <body className="fk-body">
        <script dangerouslySetInnerHTML={{ __html: CHOOSE }} />
        {children}
      </body>
    </html>
  );
}
