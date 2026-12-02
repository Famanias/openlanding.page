'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AllocationModel, ClusterDeployment } from '../lib/corbel-data';
import { FloatingNav } from './FloatingNav';
import { HeroSection } from './HeroSection';
import { PartnerLogoStrip } from './CorbelMarks';
import { ShowcaseCarousel } from './ShowcaseCarousel';
import { AboutBentoSection } from './AboutBentoSection';
import { DeploymentsSection } from './DeploymentsSection';
import { MethodologySection } from './MethodologySection';
import { PreFooterAndFooter } from './PreFooterAndFooter';
import { ClusterSpecModal } from './ClusterSpecModal';
import { AllocationModal, AllocationPreset } from './AllocationModal';

export function CorbelLanding() {
  const [selectedCluster, setSelectedCluster] =
    useState<ClusterDeployment | null>(null);
  const [allocationOpen, setAllocationOpen] = useState(false);
  const [allocationPreset, setAllocationPreset] = useState<
    AllocationPreset | undefined
  >(undefined);

  const openAllocation = (preset?: AllocationPreset) => {
    setAllocationPreset(preset);
    setAllocationOpen(true);
  };

  const handleSelectModelFromShowcase = (model: AllocationModel) => {
    openAllocation({ deploymentModel: model });
  };

  const handleReserveFromClusterSpec = (cluster: ClusterDeployment) => {
    setSelectedCluster(null);
    openAllocation({
      deploymentModel: cluster.allocationModel,
      jurisdiction: cluster.jurisdiction,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111315]">
      <FloatingNav onOpenAllocation={() => openAllocation()} />

      <main className="flex-1">
        <HeroSection onOpenAllocation={() => openAllocation()} />
        <PartnerLogoStrip />
        <ShowcaseCarousel
          onSelectModelForAllocation={handleSelectModelFromShowcase}
        />
        <AboutBentoSection />
        <DeploymentsSection onSelectCluster={setSelectedCluster} />
        <MethodologySection />
        <PreFooterAndFooter
          onOpenAllocation={() => openAllocation()}
          onSelectCluster={setSelectedCluster}
        />
      </main>

      <AnimatePresence>
        {selectedCluster && (
          <ClusterSpecModal
            key={selectedCluster.id}
            cluster={selectedCluster}
            onClose={() => setSelectedCluster(null)}
            onReserveCluster={handleReserveFromClusterSpec}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {allocationOpen && (
          <AllocationModal
            key={`${allocationPreset?.deploymentModel ?? 'default'}-${allocationPreset?.jurisdiction ?? 'default'}`}
            preset={allocationPreset}
            onClose={() => setAllocationOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
