import type { CSSProperties } from "react";
import { ASSETS } from "./assets.generated";

export function assetSrc(key: string): string {
  return `/templates/htown-jam/${key}.webp`;
}

export interface PictureProps {
  assetKey: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  label?: string;
  sublabel?: string;
}

export function Picture({
  assetKey,
  alt,
  className = "",
  style,
  priority = false,
  label,
  sublabel,
}: PictureProps) {
  const dims = ASSETS[assetKey];
  if (dims) {
    return (
      <img
        src={assetSrc(assetKey)}
        alt={alt}
        width={dims.w}
        height={dims.h}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={className}
        style={style}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`hj-blueprint-placeholder ${className}`.trim()}
      style={style}
    >
      <svg
        className="hj-blueprint-svg"
        viewBox="0 0 400 260"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="16" y="16" width="368" height="228" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
        <line x1="200" y1="16" x2="200" y2="244" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" />
        <circle cx="200" cy="130" r="44" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
        <path d="M16 58 H74 A72 72 0 0 1 74 202 H16" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
        <path d="M384 58 H326 A72 72 0 0 0 326 202 H384" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
      </svg>
      {(label || sublabel) && (
        <div className="hj-blueprint-caption">
          {label && <span className="hj-mono hj-blueprint-label">{label}</span>}
          {sublabel && <span className="hj-blueprint-sub">{sublabel}</span>}
        </div>
      )}
    </div>
  );
}
