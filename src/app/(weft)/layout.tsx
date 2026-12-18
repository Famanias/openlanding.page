import type { Metadata, Viewport } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./weft/weft.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const iBM_Plex_Mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400","500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "weft — Deterministic AI Workflow Agents for Production Work",
  description: "AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates.",
  openGraph: {
    title: "weft — Deterministic AI Workflow Agents for Production Work",
    description: "AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function WeftLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="font-sans bg-white text-[#11131A] antialiased selection:bg-[#E0E7FF] selection:text-[#11131A]">
        {children}
      </body>
    </html>
  );
}
