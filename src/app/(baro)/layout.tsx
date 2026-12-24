import type { Metadata, Viewport } from "next";
import "./baro/baro.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: "Baro — Model 01 Dual-Boiler Espresso System",
  description: "Hand-calibrated 9-bar rotary dual-boiler home espresso machine engineered in Seattle & Milan. 180-second thermal warmup, PID stability, and 60-day home trial.",
  openGraph: {
    title: "Baro — Model 01 Dual-Boiler Espresso System",
    description: "Hand-calibrated 9-bar rotary dual-boiler home espresso machine engineered in Seattle & Milan. 180-second thermal warmup, PID stability, and 60-day home trial.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F3EB",
};

export default function BaroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth`}>
      <body className="bg-[#F7F3EB] text-[#171110] font-sans antialiased selection:bg-[#B98332]/25 selection:text-[#171110] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
