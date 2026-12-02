'use client';

import React, { useState } from 'react';
import { Crosshair } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  prompt?: string;
  aspectClass?: string;
  imgClassName?: string;
  containerClassName?: string;
  laserDatumLabel?: string;
  laserDepthLabel?: string;
  priority?: boolean;
  revealType?: 'photo-wipe' | 'photo-wipe-x' | 'none';
}

export function ArchitecturalImage({
  src,
  alt,
  prompt,
  aspectClass = 'aspect-[4/5]',
  imgClassName = '',
  containerClassName = '',
  laserDatumLabel,
  laserDepthLabel,
  priority = false,
  revealType = 'photo-wipe',
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      data-reveal={revealType !== 'none' ? revealType : undefined}
      className={`relative overflow-hidden bg-[#1E2420] ${aspectClass} ${containerClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          data-prompt={prompt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1E2420] via-[#262E29] to-[#131714] p-5 text-[#F5F3EE]"
        >
          <span className="font-mono text-[11px] tracking-widest uppercase text-[#B8532A]">
            FIELD PLATE · {laserDatumLabel || '2.4% GRADE'}
          </span>
          <p className="font-serif text-lg leading-snug text-[#F5F3EE]/90">{alt}</p>
        </div>
      )}

      {/* Global [X] Grade Laser Rotary Transit Overlay */}
      {(laserDatumLabel || laserDepthLabel) && (
        <div
          aria-hidden="true"
          className="grade-laser-overlay absolute inset-0 z-10 flex flex-col justify-between p-3.5"
        >
          {/* Subtle architectural survey grid & angled 2.4% transit beam */}
          <div className="absolute inset-0 bg-[#131714]/25" />
          <div
            className="absolute left-0 right-0 top-[44%] h-[1.5px] bg-[#B8532A] shadow-[0_0_8px_rgba(184,83,42,0.85)]"
            style={{ transform: 'rotate(2.4deg)' }}
          />
          <div className="absolute bottom-[22%] left-4 right-4 border-t border-dashed border-[#F5F3EE]/60" />

          <div className="relative flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#131714]/88 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#F5F3EE] tabular-nums border border-[#B8532A]/70">
              <Crosshair className="h-3 w-3 text-[#B8532A]" />
              {laserDatumLabel || '2.4% SLOPE →'}
            </span>
          </div>

          {laserDepthLabel && (
            <div className="relative flex justify-end">
              <span className="bg-[#131714]/88 px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-[#E6E4DC] tabular-nums border border-[#F5F3EE]/25">
                {laserDepthLabel}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
