'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { BrandStrip } from './BrandStrip';
import { JourneyOrchestrator } from './JourneyOrchestrator';
import { EditorialInterlude } from './EditorialInterlude';
import { DeliverabilitySection } from './DeliverabilitySection';
import { TemplateStudio } from './TemplateStudio';
import { CustomerOutcomes } from './CustomerOutcomes';
import { PricingSection } from './PricingSection';
import { FooterSection } from './FooterSection';
import { TrialModal, type ModalMode } from './TrialModal';
import {
  FlowAssetProvider,
  type AvailableFlowAssets,
} from './FlowAssetContext';
import type { BillingCycle, PricingTierId } from '../lib/flyleaf-logic';

interface FlyleafLandingProps {
  availableAssets?: AvailableFlowAssets;
}

export function FlyleafLanding({ availableAssets = {} }: FlyleafLandingProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('trial');
  const [selectedPlan, setSelectedPlan] = useState<{
    tier: PricingTierId;
    billing: BillingCycle;
  } | null>(null);

  const openModal = (mode: ModalMode) => {
    setSelectedPlan(null);
    setModalMode(mode);
    setModalOpen(true);
  };

  const handleSelectPlan = (tier: PricingTierId, billing: BillingCycle) => {
    setSelectedPlan({ tier, billing });
    setModalMode('trial');
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <FlowAssetProvider availableAssets={availableAssets}>
        <div className="min-h-screen bg-[#FBFBF8] text-[#15362B]">
          <Navbar onOpenModal={openModal} />
          <main>
            <HeroSection onOpenTrial={() => openModal('trial')} />
            <BrandStrip />
            <JourneyOrchestrator />
            <EditorialInterlude />
            <DeliverabilitySection />
            <TemplateStudio />
            <CustomerOutcomes />
            <PricingSection onSelectPlan={handleSelectPlan} />
          </main>
          <FooterSection onOpenModal={openModal} />

          <TrialModal
            isOpen={modalOpen}
            mode={modalMode}
            selectedPlan={selectedPlan}
            onClose={() => setModalOpen(false)}
          />
        </div>
      </FlowAssetProvider>
    </MotionConfig>
  );
}
