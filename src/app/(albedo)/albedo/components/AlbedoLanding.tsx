'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import BenchmarkRibbon from './BenchmarkRibbon';
import PipelineSection from './PipelineSection';
import EnvironmentsSection from './EnvironmentsSection';
import SdkSection from './SdkSection';
import LicensingSection from './LicensingSection';
import Footer from './Footer';
import SandboxModal from './SandboxModal';
import PaperModal from './PaperModal';
import { SandboxDomain } from '../lib/simulation';

export default function AlbedoLanding() {
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [sandboxDomain, setSandboxDomain] = useState<SandboxDomain>('Autonomy');
  const [sandboxContext, setSandboxContext] = useState<string | null>(null);
  const [paperOpen, setPaperOpen] = useState(false);

  const openSandbox = (domain: SandboxDomain = 'Autonomy', context: string | null = null) => {
    setSandboxDomain(domain);
    setSandboxContext(context);
    setSandboxOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#17191C] overflow-x-clip">
        <Navbar
          onOpenSandbox={() => openSandbox('Autonomy', null)}
          onOpenPaper={() => setPaperOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onOpenSandbox={() => openSandbox('Autonomy', null)}
            onOpenPaper={() => setPaperOpen(true)}
          />
          <BenchmarkRibbon />
          <PipelineSection />
          <EnvironmentsSection
            onLoadSpec={(domain, envName) => openSandbox(domain, envName)}
          />
          <SdkSection />
          <LicensingSection
            onSelectTier={(tierName) => openSandbox('Autonomy', `${tierName} License`)}
            onOpenSandbox={() => openSandbox('Autonomy', null)}
          />
        </main>

        <Footer
          onOpenSandbox={() => openSandbox('Autonomy', null)}
          onOpenPaper={() => setPaperOpen(true)}
        />

        <SandboxModal
          open={sandboxOpen}
          domain={sandboxDomain}
          onDomainChange={setSandboxDomain}
          contextLabel={sandboxContext}
          onClose={() => setSandboxOpen(false)}
        />

        <PaperModal
          open={paperOpen}
          onClose={() => setPaperOpen(false)}
          onLaunchSandbox={() => openSandbox('Autonomy', 'Technical Paper Repro')}
        />
      </div>
    </MotionConfig>
  );
}
