'use client';

import React, { useState } from 'react';

interface EditorialPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  reveal?: boolean;
  revealIndex?: number;
  priority?: boolean;
  children?: React.ReactNode;
}

export default function EditorialPhoto({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  reveal = true,
  revealIndex = 0,
  priority = false,
  children,
}: EditorialPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      data-reveal={reveal ? 'forge-wipe' : undefined}
      style={
        reveal ? ({ '--i': revealIndex } as React.CSSProperties) : undefined
      }
      className={`relative overflow-hidden bg-[#211D1B] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover select-none ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col justify-between p-6 text-[#F5F1E9]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #3a2a1e 0%, #211D1B 55%, #121113 100%)',
          }}
        >
          <span className="font-foundry-mono text-[11px] tracking-[0.16em] text-[#C88A1E]">
            SABINE PAN CO.
          </span>
          <p className="font-serif-display text-lg leading-snug text-[#F5F1E9]/90">
            {alt}
          </p>
        </div>
      )}

      {children}
    </div>
  );
}
