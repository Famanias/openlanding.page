'use client';

import React, { useCallback, useState } from 'react';
import type { AssetAvailability } from '../lib/assets';
import type { BookingFormatId } from '../lib/larkmoor-data';
import { Header } from './Header';
import { MotionSystem } from './MotionSystem';
import { HeroSection } from './HeroSection';
import { FormatsSection } from './FormatsSection';
import { CourseSection } from './CourseSection';
import { AmenitiesSection } from './AmenitiesSection';
import { RatesSection } from './RatesSection';
import { GallerySection } from './GallerySection';
import { InquireSection } from './InquireSection';
import { FooterSection } from './FooterSection';

interface LarkmoorLandingProps {
  assets: AssetAvailability;
}

export function LarkmoorLanding({ assets }: LarkmoorLandingProps) {
  const [headerTheme, setHeaderTheme] = useState<'dark' | 'light'>('dark');
  const [selectedFormat, setSelectedFormat] = useState<BookingFormatId>('tournament');
  const [selectedDate, setSelectedDate] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleSelectFormatAndScroll = useCallback(
    (formatId: BookingFormatId) => {
      setSelectedFormat(formatId);
      scrollToSection('inquire');
    },
    [scrollToSection]
  );

  const handleSelectDateAndScroll = useCallback(
    (isoDate: string) => {
      setSelectedDate(isoDate);
      scrollToSection('inquire');
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen w-full bg-[#0E241C]">
      <Header
        theme={headerTheme}
        onReserveClick={() => scrollToSection('inquire')}
      />

      <MotionSystem onThemeChange={setHeaderTheme} />

      <main>
        <HeroSection
          heroImageSrc={assets.images['hero-fairway.png']}
          heroVideoSrc={assets.videos['clips/hero-dawn-loop.mp4']}
          onReserveClick={() => scrollToSection('inquire')}
          onExploreClick={() => scrollToSection('course')}
        />

        <FormatsSection
          images={assets.images}
          selectedFormat={selectedFormat}
          onSelectFormat={handleSelectFormatAndScroll}
        />

        <CourseSection
          images={assets.images}
          flyoverVideoSrc={assets.videos['clips/course-flyover.mp4']}
        />

        <AmenitiesSection images={assets.images} />

        <RatesSection
          selectedFormat={selectedFormat}
          selectedDate={selectedDate}
          onSelectFormat={handleSelectFormatAndScroll}
          onSelectDate={handleSelectDateAndScroll}
        />

        <GallerySection
          images={assets.images}
          socialReelVideoSrc={assets.videos['clips/social-reel-vertical.mp4']}
        />

        <InquireSection
          images={assets.images}
          selectedFormat={selectedFormat}
          selectedDate={selectedDate}
          onFormatChange={setSelectedFormat}
          onDateChange={setSelectedDate}
        />
      </main>

      <FooterSection />
    </div>
  );
}
