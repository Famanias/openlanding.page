'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Croissant } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-linen-deep text-muted ${
          fill ? 'absolute inset-0 h-full w-full' : 'h-full w-full'
        }`}
        role="img"
        aria-label={alt}
      >
        <Croissant className="h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && (
          <span className="px-4 text-center text-xs font-medium">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
