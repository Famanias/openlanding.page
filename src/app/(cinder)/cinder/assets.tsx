import { ASSETS } from "./assets.generated";

const BASE = "/templates/cinder";

export function assetSrc(key: string, width: 800 | 1600, format: "webp" | "avif" = "webp"): string | null {
  return key in ASSETS ? `${BASE}/${key}-${width}.${format}` : null;
}

function PlaceholderArt({ assetKey }: { assetKey: string }) {
  if (assetKey === "hero-hearth") {
    return (
      <svg className="cin-placeholder-svg" viewBox="0 0 400 500" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="cin-ph-hearth" cx="50%" cy="76%" r="55%">
            <stop offset="0%" stopColor="var(--color-flame)" stopOpacity="0.62" />
            <stop offset="48%" stopColor="var(--color-ember)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--color-char)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#cin-ph-hearth)" />
        {/* Hearth grill bars */}
        <g stroke="var(--color-bone)" strokeOpacity="0.18" strokeWidth="1.5">
          {[110, 150, 190, 230, 270, 310, 350].map((y) => (
            <line key={y} x1="48" y1={y} x2="352" y2={y} />
          ))}
        </g>
        {/* Rising flame contour */}
        <path
          d="M200 132c38 48 64 84 64 134a64 64 0 0 1-128 0c0-30 16-54 32-72 0 26 12 42 28 42-10-34-2-68 4-104z"
          fill="none"
          stroke="var(--color-flame)"
          strokeOpacity="0.52"
          strokeWidth="1.5"
        />
        <circle cx="200" cy="316" r="24" fill="var(--color-flame)" fillOpacity="0.22" />
        {/* Architectural arch */}
        <path d="M48 452V188a152 152 0 0 1 304 0v264" fill="none" stroke="var(--color-bone)" strokeOpacity="0.22" strokeWidth="1" />
      </svg>
    );
  }

  if (assetKey.startsWith("wood-")) {
    const rings = assetKey === "wood-vine" ? [32, 54, 76, 98] : assetKey === "wood-oak" ? [24, 48, 72, 96, 120, 144] : [36, 68, 100, 132];
    return (
      <svg className="cin-placeholder-svg" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
        <g fill="none" stroke="var(--color-bone)" strokeOpacity="0.16" strokeWidth="1.2">
          {rings.map((r) => (
            <circle key={r} cx="160" cy="215" r={r} />
          ))}
        </g>
        <circle cx="160" cy="215" r="10" fill="var(--color-flame)" fillOpacity="0.45" />
        <line x1="160" y1="60" x2="160" y2="370" stroke="var(--color-ember)" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg className="cin-placeholder-svg" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
      <g stroke="var(--color-bone)" strokeOpacity="0.16" strokeWidth="1.2">
        {[120, 148, 176, 204, 232, 260].map((y) => (
          <line key={y} x1="40" y1={y} x2="280" y2={y + 32} />
        ))}
      </g>
      <circle cx="204" cy="248" r="56" fill="var(--color-ember)" fillOpacity="0.24" />
      <circle cx="204" cy="248" r="22" fill="var(--color-flame)" fillOpacity="0.4" />
    </svg>
  );
}

type PictureProps = { assetKey: string; alt: string; className?: string; sizes?: string; priority?: boolean };

export function Picture({ assetKey, alt, className, sizes = "(min-width: 900px) 50vw, 100vw", priority }: PictureProps) {
  const webp800 = assetSrc(assetKey, 800);
  if (!webp800) {
    return (
      <div className={`cin-placeholder ${className ?? ""}`} role="img" aria-label={alt} data-asset={assetKey}>
        <PlaceholderArt assetKey={assetKey} />
        <span className="cin-mono cin-placeholder-label">{assetKey}</span>
      </div>
    );
  }
  const { w, h } = ASSETS[assetKey];
  const set = (f: "webp" | "avif") => `${assetSrc(assetKey, 800, f)} 800w, ${assetSrc(assetKey, 1600, f)} 1600w`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={webp800}
        srcSet={set("webp")}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        data-asset={assetKey}
      />
    </picture>
  );
}
