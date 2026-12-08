'use client';

import { HeroSection } from './components/tidewell/HeroSection';
import { TrustAndClaritySection } from './components/tidewell/TrustAndClaritySection';
import { ServicesAndProcessSection } from './components/tidewell/ServicesAndProcessSection';
import { HumansAiAndCasesSection } from './components/tidewell/HumansAiAndCasesSection';
import { PricingAndBookingSection } from './components/tidewell/PricingAndBookingSection';
import { FooterAndStatusBar } from './components/tidewell/FooterAndStatusBar';
import { PaperGrainOverlay } from './components/tidewell/TidewellVisuals';
import { TidewellMotionShell } from './components/tidewell/MotionPrimitives';

export default function TidewellApp() {
  return (
    <TidewellMotionShell>
      <div className="relative min-h-screen bg-[var(--paper)] text-[var(--ink)]">
        {/* Accessible skip-to-content link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[10px] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[var(--paper-hero)]"
        >
          Skip to content
        </a>

        {/* Full-page subtle risograph paper grain overlay */}
        <PaperGrainOverlay />

        {/* Framed pastoral hero with frosted navbar, fog canvas, and winding river */}
        <HeroSection />

        {/* Main editorial sections */}
        <main id="main-content">
          <TrustAndClaritySection />
          <ServicesAndProcessSection />
          <HumansAiAndCasesSection />
          <PricingAndBookingSection />
        </main>

        {/* Editorial footer + sticky live operations bar */}
        <FooterAndStatusBar />
      </div>
    </TidewellMotionShell>
  );
}
