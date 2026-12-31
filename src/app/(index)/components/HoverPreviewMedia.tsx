"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export const HOVER_INTENT_MS = 180;

const HOVER_FINE_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function canPlayHoverVideo(
  win: Pick<Window, "matchMedia"> | undefined = typeof window !== "undefined" ? window : undefined,
): boolean {
  if (!win || typeof win.matchMedia !== "function") return false;
  return win.matchMedia(HOVER_FINE_QUERY).matches && !win.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function isPermanentVideoError(err: unknown): boolean {
  if (err && typeof err === "object" && "name" in err) {
    const name = (err as { name?: unknown }).name;
    if (name === "AbortError" || name === "NotAllowedError") return false;
  }
  return true;
}

export interface HoverPreviewMediaProps {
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

export function HoverPreviewMedia({
  videoUrl,
  posterSrc,
  fallbackSrc,
  alt,
  width,
  height,
  loading,
  fetchPriority,
  imgClassName,
}: HoverPreviewMediaProps): React.JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const tearingDownRef = useRef(false);

  const currentImgSrc = imageFailed && fallbackSrc ? fallbackSrc : posterSrc;

  const attachPreviewImage = useCallback((img: HTMLImageElement | null) => {
    // A missing capture can fail before hydration attaches onError.
    if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
  }, []);

  const clearIntentTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopPreview = useCallback(() => {
    clearIntentTimer();
    tearingDownRef.current = true;
    setPlaying(false);
    setMounted(false);
  }, [clearIntentTimer]);

  const attemptPlay = useCallback((video: HTMLVideoElement) => {
    video.muted = true;
    const result = video.play();
    if (result && typeof result.catch === "function") {
      result.catch((err: unknown) => {
        if (tearingDownRef.current) return;
        if (isPermanentVideoError(err)) {
          setFailed(true);
          setPlaying(false);
          setMounted(false);
        }
      });
    }
  }, []);

  useEffect(() => clearIntentTimer, [clearIntentTimer]);

  useLayoutEffect(() => {
    if (!mounted) return;
    const video = videoRef.current;
    if (video) {
      video.muted = true;
    }
    return () => {
      tearingDownRef.current = true;
      if (!video) return;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek failures before metadata loads.
      }
      // Strip src and release decode buffer after unmount so load() cannot poison onError.
      video.removeAttribute("src");
      video.load();
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const onVisibilityChange = () => {
      if (document.hidden) stopPreview();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const reducedMotionQuery =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia(REDUCED_MOTION_QUERY)
        : null;
    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) stopPreview();
    };
    reducedMotionQuery?.addEventListener?.("change", onMotionChange);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [mounted, stopPreview]);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLSpanElement>) => {
      if (!videoUrl || failed || e.pointerType === "touch" || !canPlayHoverVideo()) return;
      tearingDownRef.current = false;
      clearIntentTimer();
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        if (!tearingDownRef.current && canPlayHoverVideo()) {
          setMounted(true);
        }
      }, HOVER_INTENT_MS);
    },
    [videoUrl, failed, clearIntentTimer],
  );

  const handleVideoError = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (tearingDownRef.current || !e.currentTarget.getAttribute("src")) return;
    setFailed(true);
    setPlaying(false);
    setMounted(false);
  }, []);

  return (
    <span
      className="hover-preview-media"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={stopPreview}
      onPointerCancel={stopPreview}
    >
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
          poster={currentImgSrc}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          className="hover-preview-video"
          data-ready={playing ? "true" : "false"}
          onCanPlay={(e) => attemptPlay(e.currentTarget)}
          onPlaying={() => setPlaying(true)}
          onError={handleVideoError}
        />
      )}
    </span>
  );
}
