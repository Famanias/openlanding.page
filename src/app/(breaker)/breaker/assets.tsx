const BASE = "/templates/breaker";

type PictureProps = {
  asset: string;
  widths: [number, number];
  sizes: string;
  alt: string;
  ratio: number;
  className?: string;
  priority?: boolean;
};

export function Picture({ asset, widths, sizes, alt, ratio, className, priority }: PictureProps) {
  const set = (ext: "avif" | "webp") => widths.map((w) => `${BASE}/${asset}-${w}.${ext} ${w}w`).join(", ");
  const largest = widths[1];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${BASE}/${asset}-${largest}.webp`}
        srcSet={set("webp")}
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
