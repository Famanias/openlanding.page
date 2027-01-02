"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const HOVER_FINE_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type PreviewWindow = Pick<Window, "matchMedia"> & { navigator?: object };

export function canAutoplayPreview(
  win: PreviewWindow | undefined = typeof window !== "undefined" ? window : undefined,
): boolean {
  if (!win || typeof win.matchMedia !== "function") return false;
  // TypeScript's DOM types leave out navigator.connection.
  const { connection } = (win.navigator ?? {}) as { connection?: { saveData?: boolean } };
  return (
    win.matchMedia(HOVER_FINE_QUERY).matches &&
    !win.matchMedia(REDUCED_MOTION_QUERY).matches &&
    !connection?.saveData
  );
}

export interface AutoplayPreviewMediaProps {
  videoUrl: string | null;
  posterSrc: string;
  fallbackSrc?: string;
  alt: string;
  width: number;
  height: number;
  loading: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  imgClassName: string;
}

export function AutoplayPreviewMedia({
  videoUrl,
  posterSrc,
  fallbackSrc,
  alt,
  width,
  height,
  loading,
  fetchPriority,
  imgClassName,
}: AutoplayPreviewMediaProps): React.JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onScreenRef = useRef(false);

  const currentImgSrc = imageFailed && fallbackSrc ? fallbackSrc : posterSrc;

  const attachPreviewImage = useCallback((img: HTMLImageElement | null) => {
    // A missing capture can fail before hydration attaches onError.
    if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
  }, []);

  // A rejected play() (blocked autoplay, or paused while loading) leaves the still image showing.
  const play = useCallback((video: HTMLVideoElement) => {
    video.play().catch(() => setPlaying(false));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !videoUrl || failed || !canAutoplayPreview()) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      onScreenRef.current = entry.isIntersecting;
      if (entry.isIntersecting) {
        setMounted(true);
        if (videoRef.current) play(videoRef.current);
      } else {
        videoRef.current?.pause();
      }
    });
    observer.observe(root);

    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const onMotionChange = (e: MediaQueryListEvent) => {
      if (!e.matches) return;
      observer.disconnect();
      setPlaying(false);
      setMounted(false);
    };
    reducedMotionQuery.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      reducedMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, [videoUrl, failed, play]);

  useEffect(() => {
    const video = videoRef.current;
    if (!mounted || !video) return;
    if (onScreenRef.current) play(video);
    return () => {
      // Dropping src stops the download as soon as the card goes away.
      video.removeAttribute("src");
      video.load();
    };
  }, [mounted, play]);

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (!e.currentTarget.getAttribute("src")) return;
    setFailed(true);
    setPlaying(false);
    setMounted(false);
  };

  // The clip ends at the footer: fade out to the still image first, then play() restarts an ended video from 0.
  const handleFadedOut = (e: React.TransitionEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    // A late fade-in can also finish after the clip ends, so check that this was the fade-out.
    if (video.ended && onScreenRef.current && getComputedStyle(video).opacity === "0") play(video);
  };

  return (
    <span ref={rootRef} className="autoplay-preview-media">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={attachPreviewImage}
        src={currentImgSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={fallbackSrc ? () => setImageFailed(true) : undefined}
        className={imgClassName}
      />
      {mounted && videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          className="autoplay-preview-video"
          data-ready={playing ? "true" : "false"}
          onPlaying={() => setPlaying(true)}
          onEnded={() => setPlaying(false)}
          onTransitionEnd={handleFadedOut}
          onError={handleVideoError}
        />
      )}
    </span>
  );
}
