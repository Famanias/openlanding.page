import { SondeProvider } from "./halftone/SondeProvider";
import { ScrollEngine } from "./motion/ScrollEngine";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Channels } from "./sections/Channels";
import { DemoSection } from "./sections/DemoSection";
import { Footer } from "./sections/Footer";
import { Guardrails } from "./sections/Guardrails";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Modalities } from "./sections/Modalities";
import { OvernightWatch } from "./sections/OvernightWatch";
import { Pricing } from "./sections/Pricing";

export default function SondePage() {
  return (
    <SondeProvider>
      <SmoothScroll />
      <ScrollEngine />
      <div className="snd-page">
        <a href="#main-content" className="snd-skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <Channels />
          <Modalities />
          <OvernightWatch />
          <Guardrails />
          <Pricing />
          <DemoSection />
        </main>
        <Footer />
      </div>
    </SondeProvider>
  );
}
