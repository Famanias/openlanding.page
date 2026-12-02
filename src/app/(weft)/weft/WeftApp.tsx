'use client';

import MotionProvider from './components/MotionProvider';
import WeftLandingPage from './components/WeftLandingPage';

export default function WeftApp() {
  return (
    <MotionProvider>
      <WeftLandingPage />
    </MotionProvider>
  );
}
