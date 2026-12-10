'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import type { ScenicMood } from '../lib/flyleaf-data';
import { EDITORIAL_EASE } from './EditorialMotion';
import { useHasFlowAsset } from './FlowAssetContext';

interface ScenicBackdropProps {
  videoSrc?: string;
  posterSrc?: string;
  mood: 'hero-morning' | 'footer-dusk';
  className?: string;
}

/**
 * Ambient scenic misty-pine canopy backdrop for Hero & Footer.
 * Plays uploaded Google Flow .mp4 video loops cleanly with sculpted contrast scrims
 * so both hero dark-pine type and footer alabaster type maintain crisp legibility.
 */
export function ScenicMediaBackdrop({
  videoSrc,
  posterSrc,
  mood,
  className = '',
}: ScenicBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasVideoAsset = useHasFlowAsset(videoSrc);
  const hasPosterAsset = useHasFlowAsset(posterSrc);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const isHero = mood === 'hero-morning';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Crafted Atmospheric Base — visible prior to video frame paint or under reduced motion */}
      {isHero ? (
        <div className="absolute inset-0 bg-[#FBFBF8]">
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[130%] h-[72%]"
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 64% 22%, rgba(217, 197, 160, 0.34) 0%, rgba(230, 239, 234, 0.42) 48%, rgba(251, 251, 248, 0) 82%)',
            }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[#15362B]">
          <div
            className="absolute -top-20 right-0 w-[92%] h-[82%]"
            style={{
              background:
                'radial-gradient(ellipse 62% 58% at 72% 16%, rgba(217, 197, 160, 0.18) 0%, rgba(74, 114, 98, 0.26) 46%, rgba(21, 54, 43, 0) 78%)',
            }}
          />
        </div>
      )}

      {/* Fallback Poster Still (shown under reduced motion or before video paints) */}
      {hasPosterAsset && posterSrc && !posterFailed && (!videoReady || prefersReducedMotion) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterSrc}
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setPosterReady(true)}
          onError={() => setPosterFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            posterReady ? (isHero ? 'opacity-30' : 'opacity-45') : 'opacity-0'
          }`}
        />
      )}

      {/* Primary Google Flow Ambient Video Loop */}
      {hasVideoAsset && videoSrc && !videoFailed && (
        <video
          src={videoSrc}
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover ${
            isHero ? 'object-bottom' : 'object-center'
          } transition-opacity duration-1000 ${
            videoReady ? (isHero ? 'opacity-85' : 'opacity-72') : 'opacity-0'
          }`}
        />
      )}

      {/* Sculpted Contrast Scrim ensuring >= 7:1 text legibility while letting misty pine canopy shine */}
      {isHero ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(251,251,248,0.52) 0%, rgba(251,251,248,0.34) 38%, rgba(251,251,248,0.18) 72%, rgba(251,251,248,0.92) 96%, rgba(251,251,248,1) 100%)',
          }}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(21,54,43,0.78) 0%, rgba(21,54,43,0.62) 48%, rgba(16,41,32,0.88) 100%)',
          }}
        />
      )}
    </div>
  );
}

interface ScenicStillPlateProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Framed scenic still plate for the pre-footer accent card.
 */
export function ScenicStillPlate({
  src,
  alt,
  className = '',
}: ScenicStillPlateProps) {
  const hasAsset = useHasFlowAsset(src);
  const [failed, setFailed] = useState(false);

  if (hasAsset && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-center ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full overflow-hidden bg-[#1D3E32] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 72% 24%, rgba(217,197,160,0.42) 0%, rgba(124,154,140,0.34) 44%, rgba(21,54,43,0.96) 100%)',
        }}
      />
    </div>
  );
}

interface DemoMediaPlayerProps {
  videoSrc?: string;
  posterSrc?: string;
  alt: string;
  caption: string;
  durationLabel: string;
  mood: ScenicMood;
  aspectClass?: string;
  className?: string;
  hideCaptionBar?: boolean;
}

/**
 * Interactive video / still product demo frame.
 * Plays dropped-in Google Flow .mp4 clips natively, or presents high-resolution
 * Google Flow still plates with a gentle controllable Ken Burns editorial drift.
 */
export function DemoMediaPlayer({
  videoSrc,
  posterSrc,
  alt,
  caption,
  durationLabel,
  mood,
  aspectClass = 'aspect-[16/9]',
  className = '',
  hideCaptionBar = false,
}: DemoMediaPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasVideoAsset = useHasFlowAsset(videoSrc);
  const hasPosterAsset = useHasFlowAsset(posterSrc);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoReady) return;
    if (isPlaying) {
      const promise = el.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => setIsPlaying(false));
      }
    } else {
      el.pause();
    }
  }, [isPlaying, videoReady]);

  const togglePlayback = () => {
    setIsPlaying((prev) => !prev);
  };

  const hasLiveVisual = videoReady || (posterReady && !posterFailed);

  return (
    <div
      role="region"
      aria-label={alt}
      className={`relative w-full ${aspectClass} rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#1A3B30] ${className}`}
    >
      {/* Crafted Atmospheric Fallback Study — cleanly hidden once real photography/video loads */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 ${
          hasLiveVisual ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              mood === 'demo-flow'
                ? 'radial-gradient(ellipse 80% 70% at 70% 25%, rgba(217,197,160,0.34) 0%, rgba(42,84,68,0.62) 48%, rgba(21,54,43,1) 100%)'
                : mood === 'demo-warmup'
                  ? 'radial-gradient(ellipse 75% 75% at 75% 22%, rgba(217,197,160,0.32) 0%, rgba(56,99,83,0.58) 50%, rgba(21,54,43,1) 100%)'
                  : 'radial-gradient(ellipse 80% 68% at 64% 20%, rgba(217,197,160,0.38) 0%, rgba(52,89,75,0.55) 48%, rgba(21,54,43,1) 100%)',
          }}
        />
      </div>

      {/* High-Res Google Flow Still Plate with Gentle Controllable Editorial Drift */}
      {hasPosterAsset && posterSrc && !posterFailed && (
        <motion.div
          animate={
            isPlaying && !prefersReducedMotion && !videoReady
              ? { scale: [1, 1.045, 1], x: ['0%', '-0.8%', '0%'] }
              : { scale: 1, x: '0%' }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute inset-0 transition-opacity duration-700 ${
            posterReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onLoad={() => setPosterReady(true)}
            onError={() => setPosterFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      )}

      {/* Primary Drop-In Google Flow Video Clip (when .mp4 is present) */}
      {hasVideoAsset && videoSrc && !videoFailed && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={hasPosterAsset && !posterFailed ? posterSrc : undefined}
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Measured Bottom Scrim + Minimal Playback Control */}
      {!hideCaptionBar && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#15362B]/85 via-[#15362B]/32 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-[#FBFBF8]">
            <div className="min-w-0">
              <p className="font-serif text-[18px] sm:text-[21px] leading-tight font-normal truncate">
                {caption}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#DCE8E2] whitespace-nowrap">
                {durationLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? `Pause ${caption}` : `Play ${caption}`}
              aria-pressed={!isPlaying}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FBFBF8]/92 hover:bg-white text-[#15362B] px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBFBF8]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
