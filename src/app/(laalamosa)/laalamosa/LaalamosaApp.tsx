'use client';

import React, { useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { EstateProvider, useEstate } from './context/EstateContext';
import { BagDrawer } from './components/BagDrawer';
import { Campo } from './components/Campo';
import { FarmShop } from './components/FarmShop';
import { Footer } from './components/Footer';
import { Grounds } from './components/Grounds';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LaQuinta } from './components/LaQuinta';
import { MobileMenu } from './components/MobileMenu';
import { ScrollProgressRail } from './components/MotionPrimitives';
import { RoomDossier } from './components/RoomDossier';
import { Rooms } from './components/Rooms';
import { StayDrawer } from './components/StayDrawer';

function EstateShell() {
  const { anyDialogOpen } = useEstate();
  const pageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageWrapperRef.current;
    if (!el) return;
    if (anyDialogOpen) {
      el.setAttribute('inert', '');
    } else {
      el.removeAttribute('inert');
    }
  }, [anyDialogOpen]);

  return (
    <>
      <ScrollProgressRail />

      <div ref={pageWrapperRef} className="min-h-dvh bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content">
          <Hero />
          <Grounds />
          <Rooms />
          <Campo />
          <FarmShop />
          <LaQuinta />
        </main>

        <Footer />
      </div>

      <MobileMenu />
      <StayDrawer />
      <BagDrawer />
      <RoomDossier />
    </>
  );
}

export default function LaalamosaApp() {
  return (
    <MotionConfig reducedMotion="user">
      <EstateProvider>
        <EstateShell />
      </EstateProvider>
    </MotionConfig>
  );
}
