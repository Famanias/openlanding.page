import { QuarterRail } from "./motion/QuarterRail";
import { SmoothScroll } from "./motion/SmoothScroll";
import { AboutSection } from "./sections/AboutSection";
import { ContactFooterSection } from "./sections/ContactFooterSection";
import { EventsBracketSection } from "./sections/EventsBracketSection";
import { Header } from "./sections/Header";
import { HeroSection } from "./sections/HeroSection";
import { MediaArchiveSection } from "./sections/MediaArchiveSection";
import { RegistrationSection } from "./sections/RegistrationSection";
import { SponsorsSection } from "./sections/SponsorsSection";
import { TournamentProvider } from "./sections/TournamentContext";
import { VendorsSection } from "./sections/VendorsSection";

export default function HTownJamPage() {
  return (
    <TournamentProvider>
      <SmoothScroll />
      <QuarterRail />
      <Header />
      <main id="main-content">
        <HeroSection />
        <EventsBracketSection />
        <RegistrationSection />
        <SponsorsSection />
        <MediaArchiveSection />
        <AboutSection />
        <VendorsSection />
        <ContactFooterSection />
      </main>
    </TournamentProvider>
  );
}
