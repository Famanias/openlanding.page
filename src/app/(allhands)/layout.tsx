import type { Metadata, Viewport } from "next";
import { Special_Gothic } from "next/font/google";
import { PROFILE } from "./allhands/profile";
import "./allhands/allhands.css";

const gothic = Special_Gothic({ subsets: ["latin"], axes: ["wdth"], variable: "--font-ah-gothic", display: "swap" });

const TITLE = `${PROFILE.name}: meet the team. It's one guy.`;
const DESCRIPTION = `${PROFILE.short} is a full-stack developer who also does the design, the automation, the search (SEO, AEO, GEO), the AI and the video. Hire one, get six.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "profile" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2FB457" };

/** Without JavaScript: the staff photo, then every project in a plain list. */
const STILL = `.ah-track,.ah-work-track{height:auto!important}.ah-stage,.ah-work-stage{position:relative!important}.ah-work-stage{height:auto!important}.ah-project{position:relative!important;height:100svh;overflow:hidden;opacity:1!important;visibility:visible!important;pointer-events:auto!important}.ah-project *{opacity:1!important;transform:none!important}.ah-board{visibility:visible!important}.ah-chart,.ah-contact{--p:1!important}.ah-shutter{display:none}`;

export default function AllHandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={gothic.variable}>
      <body className="ah-body">
        <noscript>
          <style>{STILL}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
