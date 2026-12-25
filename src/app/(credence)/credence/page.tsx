import { AuditProvider } from "./audit/AuditContext";
import { ScrollEngine } from "./motion/ScrollEngine";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { MobileBar } from "./sections/MobileBar";
import { Challenge, Cost, FinalCta, Process, Proof } from "./sections/Sections";

export default function CredencePage() {
  return (
    <AuditProvider>
      <ScrollEngine />
      <a href="#main" className="sr-only z-50 bg-surface px-4 py-3 text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Cost />
        <Challenge />
        <Process />
        <Proof />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </AuditProvider>
  );
}
