'use client';
import { MotionProvider } from './components/MotionProvider';

import React, { useState, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection, type HeroSectionHandle } from './components/HeroSection';
import { EcosystemStrip } from './components/EcosystemStrip';
import { ArchitectureBento } from './components/ArchitectureBento';
import { BenefitsBento } from './components/BenefitsBento';
import { BenchmarksSection } from './components/BenchmarksSection';
import { PricingSection } from './components/PricingSection';
import { FooterSection } from './components/FooterSection';
import { RequestNodeModal } from './components/RequestNodeModal';
import type { TierId } from './lib/talus-data';

function TalusPageContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TierId>('r2-rack');
  const heroRef = useRef<HeroSectionHandle | null>(null);

  const handleOpenModal = (tier: TierId = 'r2-rack') => {
    setSelectedTier(tier);
    setModalOpen(true);
  };

  const handleFocusConsole = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      heroRef.current?.focusConsole();
    }, 220);
  };

  const handleRunWorkflowInSandbox = (promptText: string) => {
    heroRef.current?.runExternalPrompt(promptText);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-[#F8FAFC] relative">
      <Navbar
        onOpenRequestModal={() => handleOpenModal('r2-rack')}
        onFocusConsole={handleFocusConsole}
      />

      <main>
        <HeroSection sectionRef={heroRef} />
        <EcosystemStrip />
        <ArchitectureBento />
        <BenefitsBento onRunWorkflowInSandbox={handleRunWorkflowInSandbox} />
        <BenchmarksSection />
        <PricingSection onSelectTier={(tier) => handleOpenModal(tier)} />
      </main>

      <FooterSection onOpenRequestModal={() => handleOpenModal('r2-rack')} />

      <RequestNodeModal
        open={modalOpen}
        initialTier={selectedTier}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default function TalusApp() {
  return (
    <MotionProvider>
      <TalusPageContent />
    </MotionProvider>
  );
}
