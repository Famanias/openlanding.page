import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./tidewell/tidewell.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const plus_Jakarta_Sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const jetBrains_Mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Tidewell — Your CRM, finally handled.",
  description: "A small crew of human strategists and AI agents who clean, wire, and run your HubSpot, Salesforce, or Pipedrive CRM every week.",
  openGraph: {
    title: "Tidewell — Your CRM, finally handled.",
    description: "A small crew of human strategists and AI agents who clean, wire, and run your HubSpot, Salesforce, or Pipedrive CRM every week.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EBDD",
};

export default function TidewellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plus_Jakarta_Sans.variable} ${jetBrains_Mono.variable} scroll-smooth`}>
      <body className="bg-[var(--paper)] text-[var(--ink)] antialiased selection:bg-[var(--accent)] selection:text-[var(--ink)]">
        {children}
      </body>
    </html>
  );
}
