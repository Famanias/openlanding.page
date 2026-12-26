'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  FILM_MANIFEST,
  MEDIA_MANIFEST,
  type FilmId,
  type MediaId,
} from '../../data/latahMedia';
import { BootPlateSvg } from './BootPlateSvg';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerFalseSnapshot() {
  return false;
}

function subscribeSaveData() {
  return () => {};
}

function getSaveDataSnapshot() {
  const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(navConn?.saveData);
}

interface LatahPictureProps {
  id: MediaId;
  sizes?: string;
  priority?: boolean;
  surface?: 'dark' | 'light';
  className?: string;
}

function LatahPictureInner({
  id,
  sizes = '(max-width: 48rem) 100vw, 50vw',
  priority = false,
  surface = 'light',
  className = '',
}: LatahPictureProps) {
  const asset = MEDIA_MANIFEST[id];
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      const frame = window.requestAnimationFrame(() => {
        setStatus('loaded');
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const basePath = `/images/latah-bootworks/${asset.id}`;
  const showPlate = status !== 'loaded';

  return (
    <div className={`relative w-full h-full ${className}`}>
      {showPlate && <BootPlateSvg id={id} alt={asset.alt} surface={surface} />}

      {status !== 'failed' && (
        <picture>
          {!asset.src && (
            <>
              <source
                type="image/avif"
                srcSet={`${basePath}-800.avif 800w, ${basePath}-1600.avif 1600w`}
                sizes={sizes}
              />
              <source
                type="image/webp"
                srcSet={`${basePath}-800.webp 800w, ${basePath}-1600.webp 1600w`}
                sizes={sizes}
              />
            </>
          )}
          <img
            ref={imgRef}
            src={asset.src ?? `${basePath}-800.webp`}
            alt={asset.alt}
            aria-hidden={status !== 'loaded' ? true : undefined}
            width={asset.width}
            height={asset.height}
            decoding="async"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('failed')}
            className={`media-img ${status === 'loaded' ? 'media-img-ready' : 'media-img-pending'}`}
          />
        </picture>
      )}
    </div>
  );
}

export function LatahPicture(props: LatahPictureProps) {
  return <LatahPictureInner key={props.id} {...props} />;
}

interface LatahFilmProps {
  filmId: FilmId;
  surface?: 'dark' | 'light';
  priority?: boolean;
  sizes?: string;
  frameClassName?: string;
  showCaption?: boolean;
}

type FilmState = 'idle' | 'playing' | 'paused' | 'ended';

export function LatahFilm({
  filmId,
  surface = 'light',
  priority = false,
  sizes = '(max-width: 60rem) 100vw, 58vw',
  frameClassName = 'ratio-4-3',
  showCaption = true,
}: LatahFilmProps) {
  const film = FILM_MANIFEST[filmId];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasPlayedOnceRef = useRef(false);

  const [videoReady, setVideoReady] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [filmState, setFilmState] = useState<FilmState>('idle');
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalseSnapshot,
  );
  const saveData = useSyncExternalStore(
    subscribeSaveData,
    getSaveDataSnapshot,
    getServerFalseSnapshot,
  );

  useEffect(() => {
    if (reducedMotion || saveData || videoUnavailable) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const triggerAutoplay = () => {
      if (hasPlayedOnceRef.current) return;
      hasPlayedOnceRef.current = true;
      video
        .play()
        .then(() => {
          setVideoReady(true);
          setFilmState('playing');
        })
        .catch(() => {
          setFilmState('paused');
        });
    };

    if (priority) {
      const timer = window.setTimeout(triggerAutoplay, 420);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            triggerAutoplay();
          } else if (!video.paused && !video.ended) {
            video.pause();
            setFilmState('paused');
          }
        }
      },
      { threshold: [0, 0.35] },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [priority, reducedMotion, saveData, videoUnavailable]);

  const handleToggle = () => {
    const video = videoRef.current;
    if (!video || videoUnavailable) return;

    if (filmState === 'playing') {
      video.pause();
      setFilmState('paused');
      return;
    }

    if (filmState === 'ended' || video.ended) {
      video.currentTime = 0;
    }

    hasPlayedOnceRef.current = true;
    video
      .play()
      .then(() => {
        setVideoReady(true);
        setFilmState('playing');
      })
      .catch(() => {
        setFilmState('paused');
      });
  };

  const buttonLabel =
    filmState === 'playing'
      ? 'Pause'
      : filmState === 'ended'
        ? 'Replay'
        : 'Play film';

  const frameClass = surface === 'dark' ? 'media-frame-dark' : 'media-frame-light';
  const hasDistinctMobileSrc = film.srcMobile !== film.srcDesktop;

  return (
    <figure className="m-0">
      <div ref={containerRef} className={`${frameClass} ${frameClassName}`}>
        <LatahPicture
          id={film.posterId}
          sizes={sizes}
          priority={true}
          surface={surface}
        />

        {!videoUnavailable && (
          <video
            ref={videoRef}
            muted
            playsInline
            disablePictureInPicture
            preload={priority ? 'metadata' : 'none'}
            aria-label={film.ariaLabel}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onEnded={() => setFilmState('ended')}
            onError={() => setVideoUnavailable(true)}
            className={`film-video ${videoReady ? 'film-video-visible' : ''}`}
          >
            {hasDistinctMobileSrc && (
              <source media="(max-width: 40rem)" src={film.srcMobile} type="video/mp4" />
            )}
            <source src={film.srcDesktop} type="video/mp4" />
          </video>
        )}

        {!videoUnavailable && (videoReady || filmState !== 'idle' || reducedMotion || saveData) && (
          <div className="film-control-bar">
            <button
              type="button"
              onClick={handleToggle}
              aria-pressed={filmState === 'playing'}
              className="btn-base film-toggle-btn"
            >
              {filmState === 'playing' ? (
                <Pause size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : filmState === 'ended' ? (
                <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Play size={16} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{buttonLabel}</span>
            </button>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className={surface === 'dark' ? 'media-caption-dark' : 'media-caption-light'}>
          {film.caption}
        </figcaption>
      )}
    </figure>
  );
}
