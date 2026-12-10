'use client';

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  type InquiryScopeValue,
  type ServiceId,
} from '../../data/elevateData';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './motion/SmoothScrollProvider';
import {
  StudioImageProvider,
  type LocalStudioImageOverrides,
} from './StudioImageProvider';
import { SiteHeader } from './SiteHeader';
import { DaylightHero } from './DaylightHero';
import { CraftBentoSection } from './CraftBentoSection';
import { WebsiteShowcaseSection } from './WebsiteShowcaseSection';
import { LiveStructureSection } from './LiveStructureSection';
import { OrbitalProcessSection } from './OrbitalProcessSection';
import { AudienceComparisonSection } from './AudienceComparisonSection';
import { FaqSection } from './FaqSection';
import { DuskInquiryFooter } from './DuskInquiryFooter';

function ElevateStudioContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>('marketing-websites');
  const [inquiryScope, setInquiryScope] =
    useState<InquiryScopeValue>('New website');
  const [scopeAnnouncement, setScopeAnnouncement] = useState('');
  const { scrollToTarget } = useSmoothScroll();

  const handleScopeProject = (scope: InquiryScopeValue, sourceLabel: string) => {
    setInquiryScope(scope);
    setScopeAnnouncement(`Pre-selected "${scope}" from ${sourceLabel}.`);
    scrollToTarget('#contact');
  };

  const handleSelectServiceAndJump = (id: ServiceId) => {
    setSelectedServiceId(id);
    scrollToTarget('#services');
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        mobileMenuOpen={mobileMenuOpen}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onNavigateSection={scrollToTarget}
      />

      <main id="main" inert={mobileMenuOpen || undefined}>
        <DaylightHero
          onStartProject={() => scrollToTarget('#contact')}
          onExploreCraft={() => scrollToTarget('#craft')}
        />

        <CraftBentoSection
          onExploreServices={() => scrollToTarget('#work')}
        />

        <WebsiteShowcaseSection
          onScopeProject={handleScopeProject}
        />

        <LiveStructureSection
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          onScopeProject={handleScopeProject}
        />

        <OrbitalProcessSection
          onStartProject={() => scrollToTarget('#contact')}
        />

        <AudienceComparisonSection
          onScopeProject={handleScopeProject}
          onStartProject={() => scrollToTarget('#contact')}
        />

        <FaqSection />

        <DuskInquiryFooter
          selectedScope={inquiryScope}
          onChangeScope={(scope) => {
            setInquiryScope(scope);
            setScopeAnnouncement('');
          }}
          scopeAnnouncement={scopeAnnouncement}
          onNavigateSection={scrollToTarget}
          onSelectServiceAndJump={handleSelectServiceAndJump}
          onBackToTop={() => scrollToTarget('#top')}
        />
      </main>
    </>
  );
}

interface ElevateStudioPageProps {
  localImageOverrides?: LocalStudioImageOverrides;
}

export function ElevateStudioPage({
  localImageOverrides = {},
}: ElevateStudioPageProps) {
  return (
    <MotionConfig reducedMotion="user">
      <StudioImageProvider overrides={localImageOverrides}>
        <SmoothScrollProvider>
          <ElevateStudioContent />
        </SmoothScrollProvider>
      </StudioImageProvider>
    </MotionConfig>
  );
}
