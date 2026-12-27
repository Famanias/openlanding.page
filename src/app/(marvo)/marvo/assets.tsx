const BASE = "/templates/marvo";

type PictureProps = {
  asset: string;
  /** Encoded widths, small to large. */
  widths: number[];
  sizes: string;
  alt: string;
  /** width / height of the file, so nothing shifts while it loads. */
  ratio: number;
  /** A different crop for portrait screens. */
  tall?: { asset: string; width: number };
  className?: string;
};

const set = (asset: string, widths: number[], type: string) => widths.map((w) => `${BASE}/${asset}-${w}.${type} ${w}w`).join(", ");

export function Picture({ asset, widths, sizes, alt, ratio, tall, className }: PictureProps) {
  const top = widths[widths.length - 1];
  return (
    <picture className={className}>
      {tall && <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet={`${BASE}/${tall.asset}-${tall.width}.avif`} />}
      {tall && <source media="(max-aspect-ratio: 4/5)" srcSet={`${BASE}/${tall.asset}-${tall.width}.webp`} />}
      <source type="image/avif" srcSet={set(asset, widths, "avif")} sizes={sizes} />
      <img
        src={`${BASE}/${asset}-${top}.webp`}
        srcSet={set(asset, widths, "webp")}
        sizes={sizes}
        width={top}
        height={Math.round(top / ratio)}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}
