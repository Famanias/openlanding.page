const BASE = "/templates/allhands";

type PictureProps = { asset: string; widths: [number, number]; sizes: string; alt: string; ratio: number; className?: string; priority?: boolean };

export function Picture({ asset, widths, sizes, alt, ratio, className, priority }: PictureProps) {
  const set = (type: string) => widths.map((w) => `${BASE}/${asset}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${BASE}/${asset}-${widths[1]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={widths[1]}
        height={Math.round(widths[1] / ratio)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

export function Man({ as, alt, sizes, priority, className }: { as: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return <Picture asset={`man-${as}`} widths={[480, 950]} sizes={sizes} alt={alt} ratio={950 / 2510} priority={priority} className={className} />;
}

export const ARM_RATIO = 3061 / 1312;
