'use client';

import React, { useCallback, useState, useSyncExternalStore } from 'react';
import WindwardBackground, {
  WindwardTelemetry,
} from './components/WindwardBackground';
import ControlsDock from './components/ControlsDock';
import { AtmospherePresetId } from './utils/palette';
import { clamp } from './utils/math';
import { getHostScrollY, scrollToHostY } from './utils/hostScroll';
import { getIntroStageMeta } from './systems/IntroRevealTimeline';

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export default function WindwardApp() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [hudExpanded, setHudExpanded] = useState(false);
  const [preset, setPreset] = useState<AtmospherePresetId>('morning');
  const [paused, setPaused] = useState(false);
  const [windStrength, setWindStrength] = useState(1.0);
  const [parallaxUserPref, setParallaxUserPref] = useState<boolean | null>(null);
  const [scrollOverride, setScrollOverride] = useState<number | null>(null);
  const [scrubReveal, setScrubReveal] = useState<number | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const [skipNonce, setSkipNonce] = useState(0);

  const parallaxEnabled = parallaxUserPref ?? !reducedMotion;

  const [telemetry, setTelemetry] = useState<WindwardTelemetry>(() => ({
    fps: 60,
    revealProgress: 0,
    ...getIntroStageMeta(0),
  }));

  const handleTelemetry = useCallback((data: WindwardTelemetry) => {
    setTelemetry(data);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setScrubReveal(null);
    setPaused(false);
    setReplayNonce((n) => n + 1);
    setTelemetry((prev) => ({
      ...prev,
      revealProgress: 0,
      ...getIntroStageMeta(0),
    }));
  }, []);

  const handleSkipToLoop = useCallback(() => {
    setScrubReveal(null);
    setSkipNonce((n) => n + 1);
    setTelemetry((prev) => ({
      ...prev,
      revealProgress: 1,
      ...getIntroStageMeta(1),
    }));
  }, []);

  const handleScrubReveal = useCallback((value: number) => {
    const v = clamp(value, 0, 1);
    setScrubReveal(v);
    setTelemetry((prev) => ({
      ...prev,
      revealProgress: v,
      ...getIntroStageMeta(v),
    }));
  }, []);

  const handleScrubEnd = useCallback(() => {
    // Keep scrubbed position when paused or when locked via ?reveal, otherwise allow smooth continuation
    setScrubReveal((current) => (current !== null && current >= 0.995 ? null : current));
  }, []);

  const handleResetAll = useCallback(() => {
    setPreset('morning');
    setPaused(false);
    setWindStrength(1.0);
    setParallaxUserPref(null);
    setScrollOverride(null);
    setScrubReveal(null);
    setSkipNonce((n) => n + 1);
    if (typeof window !== 'undefined' && getHostScrollY() > 0) {
      scrollToHostY(0, 'smooth');
    }
  }, [reducedMotion]);

  return (
    <main className="relative w-full min-h-[240vh] bg-[#FAF4E8]">
      <WindwardBackground
        preset={preset}
        paused={paused}
        windStrength={windStrength}
        parallaxEnabled={parallaxEnabled}
        scrollOverride={scrollOverride}
        scrubReveal={scrubReveal}
        replayNonce={replayNonce}
        skipNonce={skipNonce}
        initialRevealLock={null}
        initialSkipReveal={false}
        reducedMotion={reducedMotion}
        hudExpanded={hudExpanded}
        onTelemetry={handleTelemetry}
      />

      <ControlsDock
        expanded={hudExpanded}
        onToggleExpanded={() => setHudExpanded((v) => !v)}
        revealProgress={
          scrubReveal !== null ? scrubReveal : telemetry.revealProgress
        }
        stageLabel={telemetry.stageLabel}
        fps={telemetry.fps}
        paused={paused}
        onTogglePaused={() => setPaused((v) => !v)}
        onReplayIntro={handleReplayIntro}
        onSkipToLoop={handleSkipToLoop}
        onScrubReveal={handleScrubReveal}
        onScrubEnd={handleScrubEnd}
        windStrength={windStrength}
        onWindStrengthChange={setWindStrength}
        preset={preset}
        onPresetChange={setPreset}
        parallaxEnabled={parallaxEnabled}
        onToggleParallax={() => setParallaxUserPref((prev) => !(prev ?? !reducedMotion))}
        scrollOverride={scrollOverride}
        onScrollOverrideChange={setScrollOverride}
        onResetAll={handleResetAll}
      />
    </main>
  );
}
