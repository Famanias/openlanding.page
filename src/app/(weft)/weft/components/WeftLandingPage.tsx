'use client';

import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroCanvas from './HeroCanvas';
import StackStrip from './StackStrip';
import ControlPlaneSection from './ControlPlaneSection';
import ComparisonSection from './ComparisonSection';
import PlaybooksSection from './PlaybooksSection';
import ReliabilitySection from './ReliabilitySection';
import PricingSection from './PricingSection';
import FooterSection from './FooterSection';
import {
  WorkspaceModal,
  WalkthroughModal,
  ModalIntent,
} from './ActionModals';
import type { PlaybookItem } from '../lib/workflow-engine';

export default function WeftLandingPage() {
  const [modalIntent, setModalIntent] = useState<ModalIntent | null>(null);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  const handleClonePlaybook = (playbook: PlaybookItem) => {
    setModalIntent({
      mode: 'start',
      clonedPlaybook: playbook,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#11131A] overflow-x-clip">
      <Navbar onOpenModal={setModalIntent} />

      <main className="flex-1">
        <HeroCanvas
          onOpenModal={setModalIntent}
          onOpenWalkthrough={() => setWalkthroughOpen(true)}
        />
        <StackStrip />
        <ControlPlaneSection />
        <ComparisonSection />
        <PlaybooksSection onClonePlaybook={handleClonePlaybook} />
        <ReliabilitySection />
        <PricingSection onOpenModal={setModalIntent} />
      </main>

      <FooterSection onOpenModal={setModalIntent} />

      <WorkspaceModal
        intent={modalIntent}
        onClose={() => setModalIntent(null)}
      />
      <WalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        onStartBuilding={() => setModalIntent({ mode: 'start' })}
      />
    </div>
  );
}
