const BASE = "/templates/fleck";

type StillProps = {
  asset: string;
  alt: string;
  width: number;
  height: number;
  /** A different crop for portrait screens. */
  tall?: string;
  className?: string;
};

/** A finished halftone picture. It only loads when the live print is off: reduced motion, no JavaScript or no WebGL2. */
export function Still({ asset, alt, width, height, tall, className = "" }: StillProps) {
  return (
    <picture className={`fk-still ${className}`}>
      {tall && <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet={`${BASE}/${tall}-still.avif`} />}
      {tall && <source media="(max-aspect-ratio: 4/5)" srcSet={`${BASE}/${tall}-still.webp`} />}
      <source type="image/avif" srcSet={`${BASE}/${asset}-still.avif`} />
      <img src={`${BASE}/${asset}-still.webp`} width={width} height={height} alt={alt} loading="lazy" decoding="async" draggable={false} />
    </picture>
  );
}
