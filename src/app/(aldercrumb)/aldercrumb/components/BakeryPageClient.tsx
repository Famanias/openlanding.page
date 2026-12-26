'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from './Header';
import HeroBakeSchedule from './HeroBakeSchedule';
import SeasonalMenu from './SeasonalMenu';
import CustomerReviews from './CustomerReviews';
import HoursDirections from './HoursDirections';
import CateringSection from './CateringSection';
import Footer from './Footer';
import type { MenuItem } from '../lib/bakery-data';

export default function BakeryPageClient() {
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);
  const [prefillPackage, setPrefillPackage] = useState<
    'pastries' | 'sourdough' | 'coffee' | undefined
  >(undefined);
  const [prefillCounter, setPrefillCounter] = useState(0);

  const handleSelectForCatering = (item: MenuItem) => {
    const mappedPackage =
      item.category === 'espresso' ? 'coffee' : item.category;
    setPrefillPackage(mappedPackage);
    setPrefillNote(`Interested in: ${item.name} ($${item.price.toFixed(2)})`);
    setPrefillCounter((prev) => prev + 1);

    const cateringEl = document.getElementById('catering');
    if (cateringEl) {
      cateringEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Header />
        <main>
          <HeroBakeSchedule />
          <SeasonalMenu onSelectForCatering={handleSelectForCatering} />
          <CustomerReviews />
          <HoursDirections />
          <CateringSection
            key={prefillCounter}
            prefillNote={prefillNote}
            prefillPackage={prefillPackage}
            prefillCounter={prefillCounter}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
