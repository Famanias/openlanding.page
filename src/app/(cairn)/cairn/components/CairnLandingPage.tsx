'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { PartnerStrip } from './PartnerStrip';
import { CapabilityLedger } from './CapabilityLedger';
import { PatrolTelemetryModule } from './PatrolTelemetryModule';
import { CaseStudiesSection } from './CaseStudiesSection';
import { CommissioningStepper } from './CommissioningStepper';
import { FooterSection } from './FooterSection';
import { ScheduleTrialModal } from './ScheduleTrialModal';

export function CairnLandingPage() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);

  const handleOpenTrial = () => setTrialModalOpen(true);
  const handleCloseTrial = () => setTrialModalOpen(false);

  const handleOperatorConsole = () => {
    const telemetrySection = document.getElementById('telemetry');
    if (telemetrySection) {
      telemetrySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827]">
        <Navbar
          onScheduleTrial={handleOpenTrial}
          onOperatorConsole={handleOperatorConsole}
        />

        <main>
          <HeroSection onScheduleTrial={handleOpenTrial} />
          <PartnerStrip />
          <CapabilityLedger />
          <PatrolTelemetryModule />
          <CaseStudiesSection onScheduleTrial={handleOpenTrial} />
          <CommissioningStepper />
        </main>

        <FooterSection onScheduleTrial={handleOpenTrial} />

        <ScheduleTrialModal
          isOpen={trialModalOpen}
          onClose={handleCloseTrial}
        />
      </div>
    </MotionConfig>
  );
}
