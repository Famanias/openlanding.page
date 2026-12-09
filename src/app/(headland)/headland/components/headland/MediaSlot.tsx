'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { FinishId } from '../../data/headlandData';
import { MEDIA_MANIFEST, MediaSlotKey } from '../../data/mediaManifest';

interface MediaSlotProps {
  slot: MediaSlotKey;
  finishId?: FinishId;
  priority?: boolean;
  sizes?: string;
  className?: string;
  altOverride?: string;
  compactControls?: boolean;
}

export function MediaSlot({
  slot,
  finishId,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  altOverride,
  compactControls = false,
}: MediaSlotProps) {
  const asset = MEDIA_MANIFEST[slot];
  const [imgFailed, setImgFailed] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(priority);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const resolvedImage =
    (finishId && asset.finishImages?.[finishId]) || asset.imageSrc;
  const resolvedVideo =
    (finishId && asset.finishVideos?.[finishId]) || asset.videoSrc;

  // Keep native filmed colorway completely untouched; apply subtle balance only when previewing alternate finishes
  const finishToneClass =
    finishId &&
    finishId !== asset.nativeFinish &&
    !asset.finishImages?.[finishId] &&
    !asset.finishVideos?.[finishId]
      ? `hl-tone-${finishId}`
      : '';

  // Pause off-screen videos automatically to keep playback smooth across all 11 slots
  useEffect(() => {
    if (!resolvedVideo) return;
    const node = shellRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px', threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [resolvedVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !resolvedVideo) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || userPaused || !isVisible) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay policy fallback keeps crisp poster visible
      });
    }
  }, [resolvedVideo, userPaused, isVisible]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <div ref={shellRef} className={`hl-media-shell ${className}`}>
      {resolvedVideo ? (
        <>
          <video
            ref={videoRef}
            src={resolvedVideo}
            poster={resolvedImage}
            autoPlay={priority}
            muted
            loop
            playsInline
            preload={priority ? 'auto' : 'metadata'}
            aria-label={altOverride ?? asset.alt}
            className={`hl-media-asset hl-media-video ${finishToneClass}`}
            style={{ objectPosition: asset.objectPosition }}
          />
          <button
            type="button"
            onClick={togglePlayback}
            className={
              compactControls
                ? 'hl-media-play-btn hl-media-play-compact hl-focus-light'
                : 'hl-media-play-btn hl-focus-light'
            }
            aria-label={userPaused ? 'Play video clip' : 'Pause video clip'}
          >
            {userPaused ? (
              <Play size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Pause size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
            {!compactControls && <span>{userPaused ? 'Play' : 'Pause'}</span>}
          </button>
        </>
      ) : !imgFailed ? (
        <Image
          src={resolvedImage}
          alt={altOverride ?? asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`hl-media-asset ${asset.focalClass ?? ''} ${finishToneClass}`}
          style={{ objectPosition: asset.objectPosition }}
        />
      ) : (
        <div
          className="hl-media-fallback"
          role="img"
          aria-label={altOverride ?? asset.alt}
        >
          <span className="text-sm hl-ink-muted">Headland studio plate</span>
        </div>
      )}
    </div>
  );
}
