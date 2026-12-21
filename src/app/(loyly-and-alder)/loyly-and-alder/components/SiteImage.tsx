'use client';

import React, { useState } from 'react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTone?: 'charred' | 'aspen' | 'glacial';
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}

const FALLBACK_GRADIENTS: Record<NonNullable<SiteImageProps['fallbackTone']>, string> = {
  charred: 'from-[#1C1A18] via-[#26201B] to-[#121110]',
  aspen: 'from-[#E5DACB] via-[#D8C8B4] to-[#C6B39B]',
  glacial: 'from-[#20333B] via-[#17252B] to-[#121110]',
};

export function SiteImage({
  src,
  alt,
  className = '',
  fallbackTone = 'charred',
  loading = 'lazy',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br ${FALLBACK_GRADIENTS[fallbackTone]} flex items-end p-6 ${className}`}
      >
        <span className="font-mono text-xs tracking-wider uppercase text-[#F6F2EB]/60">
          {alt}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
