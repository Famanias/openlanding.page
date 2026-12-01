'use client';

import { useMemo, useState } from 'react';
import {
  SANCTUARIES,
  filterSanctuaries,
  mapHeroStayTypeToFormat,
  type HeroSeasonOption,
  type HeroStayType,
  type LandscapeFilter,
  type RegionOption,
  type Sanctuary,
  type StayFormat,
} from '../lib/solway';
import MotionProvider from './MotionProvider';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import EthosSection from './EthosSection';
import SanctuaryCollection from './SanctuaryCollection';
import SanctuaryDossierModal from './SanctuaryDossierModal';
import SeasonsStage from './SeasonsStage';
import ResidentVoices from './ResidentVoices';
import MembershipSection from './MembershipSection';
import FooterSection from './FooterSection';
import ReservationModal, { type ReservationPreset } from './ReservationModal';

export default function SolwayLanding() {
  // Hero Stay Availability Finder state
  const [heroRegion, setHeroRegion] = useState<RegionOption>('All Regions');
  const [heroSeason, setHeroSeason] = useState<HeroSeasonOption>('Autumn Mist');
  const [heroStayType, setHeroStayType] = useState<HeroStayType>(
    'Private Stay · 3–10 Nights'
  );

  // Sanctuary Collection filter state
  const [activeLandscape, setActiveLandscape] =
    useState<LandscapeFilter>('All Landscapes');
  const [appliedRegion, setAppliedRegion] = useState<RegionOption>('All Regions');

  // Modals state
  const [dossierSanctuary, setDossierSanctuary] = useState<Sanctuary | null>(
    null
  );
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationSession, setReservationSession] = useState(0);
  const [reservationPreset, setReservationPreset] = useState<ReservationPreset>({
    stayFormat: 'Private Stay',
    sanctuaryId: SANCTUARIES[0].id,
    season: 'Autumn Mist',
  });

  const visibleSanctuaries = useMemo(
    () => filterSanctuaries(SANCTUARIES, activeLandscape, appliedRegion),
    [activeLandscape, appliedRegion]
  );

  const openReservationModal = (preset?: ReservationPreset) => {
    setReservationPreset({
      stayFormat: preset?.stayFormat ?? mapHeroStayTypeToFormat(heroStayType),
      sanctuaryId:
        preset?.sanctuaryId ??
        visibleSanctuaries[0]?.id ??
        SANCTUARIES[0].id,
      season: preset?.season ?? heroSeason,
    });
    setReservationSession((prev) => prev + 1);
    setReservationOpen(true);
  };

  const handleCheckAvailability = () => {
    setAppliedRegion(heroRegion);
    setActiveLandscape('All Landscapes');
    const target = document.getElementById('sanctuaries');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDirectInquiryFromHero = () => {
    const firstMatching = filterSanctuaries(
      SANCTUARIES,
      'All Landscapes',
      heroRegion
    )[0];
    openReservationModal({
      stayFormat: mapHeroStayTypeToFormat(heroStayType),
      sanctuaryId: firstMatching?.id ?? SANCTUARIES[0].id,
      season: heroSeason,
    });
  };

  const handleRequestDatesFromDossier = (sanctuary: Sanctuary) => {
    setDossierSanctuary(null);
    openReservationModal({
      stayFormat: mapHeroStayTypeToFormat(heroStayType),
      sanctuaryId: sanctuary.id,
      season: heroSeason,
    });
  };

  const handleSelectStayFromMembership = (format: StayFormat) => {
    openReservationModal({
      stayFormat: format,
      sanctuaryId: SANCTUARIES[0].id,
      season: heroSeason,
    });
  };

  return (
    <MotionProvider>
      <div className="min-h-screen bg-[#0A0B0A] text-[#F4F2EC]">
        <Navbar onOpenReservation={openReservationModal} />

        <main>
          <HeroSection
            selectedRegion={heroRegion}
            selectedSeason={heroSeason}
            selectedStayType={heroStayType}
            onRegionChange={setHeroRegion}
            onSeasonChange={setHeroSeason}
            onStayTypeChange={setHeroStayType}
            onCheckAvailability={handleCheckAvailability}
            onDirectInquiry={handleDirectInquiryFromHero}
          />

          <EthosSection />

          <SanctuaryCollection
            sanctuaries={visibleSanctuaries}
            activeLandscape={activeLandscape}
            activeRegion={appliedRegion}
            onLandscapeChange={setActiveLandscape}
            onClearRegion={() => {
              setAppliedRegion('All Regions');
              setHeroRegion('All Regions');
            }}
            onResetFilters={() => {
              setAppliedRegion('All Regions');
              setHeroRegion('All Regions');
              setActiveLandscape('All Landscapes');
            }}
            onSelectSanctuary={(sanctuary) => setDossierSanctuary(sanctuary)}
          />

          <SeasonsStage />

          <ResidentVoices />

          <MembershipSection
            onSelectStay={handleSelectStayFromMembership}
            onSelectKeyholder={() =>
              openReservationModal({
                stayFormat: 'Keyholder Fellowship',
                season: heroSeason,
              })
            }
          />
        </main>

        <FooterSection
          onRequestDates={openReservationModal}
          onSelectSanctuary={(sanctuary) => setDossierSanctuary(sanctuary)}
        />

        <SanctuaryDossierModal
          sanctuary={dossierSanctuary}
          onClose={() => setDossierSanctuary(null)}
          onRequestDates={handleRequestDatesFromDossier}
        />

        <ReservationModal
          open={reservationOpen}
          preset={reservationPreset}
          sessionKey={reservationSession}
          onClose={() => setReservationOpen(false)}
        />
      </div>
    </MotionProvider>
  );
}
