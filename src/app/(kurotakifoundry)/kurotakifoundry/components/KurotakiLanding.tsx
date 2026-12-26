'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { PatinaId } from '../lib/foundry';
import SiteHeader from './SiteHeader';
import HeroSection from './HeroSection';
import CraftPrelude from './CraftPrelude';
import KineticAperture from './KineticAperture';
import PatinaSimulator from './PatinaSimulator';
import CommissionArchive from './CommissionArchive';
import ProofAndTestimonial from './ProofAndTestimonial';
import DossierDrawer from './DossierDrawer';
import LiveAtmosphere from './LiveAtmosphere';
import { LouverWipe } from './MotionPrimitives';
import WaterReflectionFooter from './WaterReflectionFooter';

export default function KurotakiLanding() {
  const [selectedPatina, setSelectedPatina] = useState<PatinaId>('smoked-ochre');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerNote, setDrawerNote] = useState('');

  const openDossier = (patina?: PatinaId, note = '') => {
    if (patina) setSelectedPatina(patina);
    setDrawerNote(note);
    setDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#0c0b0a] text-[#f2ede4]">
        {/* Live scroll-morphing bronze embers -> falling sakura petals canvas */}
        <LiveAtmosphere />

        <SiteHeader onOpenDossier={() => openDossier(selectedPatina, '')} />

        <main className="relative z-10">
          <HeroSection onOpenDossier={() => openDossier(selectedPatina, '')} />
          <CraftPrelude />

          {/* Bronze louver transition opening into the molten aperture */}
          <LouverWipe
            fromColor="#0c0b0a"
            toColor="#0c0b0a"
            direction="dark-to-dark"
            label="Entering the kiln"
          />

          <KineticAperture />

          {/* Smooth dark-to-stone louver wipe where molten embers cool into sakura petals */}
          <LouverWipe
            fromColor="#0c0b0a"
            toColor="#f3f0ea"
            direction="dark-to-stone"
            label="From furnace to daylight"
          />

          <PatinaSimulator
            selectedPatina={selectedPatina}
            onSelectPatina={setSelectedPatina}
            onRequestSample={(patina) =>
              openDossier(patina, 'Requesting 100 mm bronze patina sample plate.')
            }
          />
          <CommissionArchive
            onRequestMatchingSample={(patina, title) =>
              openDossier(
                patina,
                `Matching patina reference from ${title}.`
              )
            }
          />
          <ProofAndTestimonial
            onOpenDossier={() => openDossier(selectedPatina, '')}
          />
        </main>

        <div className="relative z-10">
          <WaterReflectionFooter
            onOpenDossier={() => openDossier(selectedPatina, '')}
          />
        </div>

        <DossierDrawer
          open={drawerOpen}
          initialPatina={selectedPatina}
          initialNote={drawerNote}
          onClose={() => setDrawerOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
