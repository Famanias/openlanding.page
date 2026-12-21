import type { Metadata, Viewport } from "next";
import { Manrope, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./talus/talus.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const instrument_Serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal","italic"],
  variable: "--font-instrument-serif",
});

const iBM_Plex_Mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400","500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "talus — On-Premise AI Model Foundry & Local Inference Appliances",
  description: "Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency.",
  openGraph: {
    title: "talus — On-Premise AI Model Foundry & Local Inference Appliances",
    description: "Turnkey, air-gapped hardware nodes running fine-tuned small models and local RAG pipelines inside your own network with zero cloud API leakage and sub-40ms latency.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070A",
};

export default function TalusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${manrope.variable} ${instrument_Serif.variable} ${iBM_Plex_Mono.variable} scroll-smooth`}>
      <body className="bg-[#05070A] text-[#F8FAFC] font-sans antialiased selection:bg-[#2563EB]/40 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
