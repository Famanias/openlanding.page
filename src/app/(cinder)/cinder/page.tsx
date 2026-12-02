import { FireProvider } from "./fire/FireContext";
import { FireTrack } from "./fire/FireTrack";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Cooks } from "./sections/Cooks";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Menu } from "./sections/Menu";
import { Reserve } from "./sections/Reserve";
import { Wood } from "./sections/Wood";

export default function CinderPage() {
  return (
    <FireProvider>
      <SmoothScroll />
      <a href="#main" className="cin-skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <FireTrack />
        <Menu />
        <Wood />
        <Cooks />
        <Reserve />
      </main>
      <Footer />
    </FireProvider>
  );
}
