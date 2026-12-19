import React from 'react';
import { resolveAvailableAssets } from './lib/assets';
import { LarkmoorLanding } from './components/LarkmoorLanding';

export default function LarkmoorApp() {
  const assets = resolveAvailableAssets();
  return <LarkmoorLanding assets={assets} />;
}
