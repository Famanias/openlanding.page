const BASE = "/templates/panchro";

type PictureProps = {
  asset: string;
  widths: [number, number];
  sizes: string;
  alt: string;
  ratio: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export function Picture({
  asset,
  widths,
  sizes,
  alt,
  ratio,
  className,
  imgClassName,
  priority,
}: PictureProps) {
  const srcSet = (ext: "avif" | "webp") =>
    widths.map((w) => `${BASE}/${asset}-${w}.${ext} ${w}w`).join(", ");
  const largest = widths[1];

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        className={imgClassName}
        src={`${BASE}/${asset}-${largest}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={largest}
        height={Math.round(largest / ratio)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

export function bathFrameUrl(index: number, width: 640 | 1280 = 1280): string {
  const padded = String(Math.max(1, Math.min(24, index))).padStart(2, "0");
  return `${BASE}/bath-${padded}-${width}.webp`;
}
