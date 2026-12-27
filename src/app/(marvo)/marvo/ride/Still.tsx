const BASE = "/templates/marvo/ride";

/**
 * Photographs of the ride at its two ends. They cover the canvas while it loads, and replace it for reduced motion,
 * without JavaScript and without WebGL. The first load shows bare dust, because the headline is about to be written in it.
 */
export function Still({ state }: { state: "dirty" | "clean" }) {
  const alt =
    state === "dirty"
      ? "The view through a dusty windscreen, with WASH ME written in the dust and a turquoise car wash ahead"
      : "The same windscreen, spotless, looking down an empty desert road";
  const name = state === "dirty" ? "written" : "clean";
  return (
    <>
      {state === "dirty" && (
        <picture className="mv-still mv-still--loading">
          <source media="(max-aspect-ratio: 4/5)" srcSet={`${BASE}/still-dusty-tall.webp`} />
          <img src={`${BASE}/still-dusty.webp`} width={1920} height={1080} alt="" fetchPriority="high" decoding="async" draggable={false} />
        </picture>
      )}
      <picture className="mv-still mv-still--final">
        <source media="(max-aspect-ratio: 4/5)" srcSet={`${BASE}/still-${name}-tall.webp`} />
        <img src={`${BASE}/still-${name}.webp`} width={1920} height={1080} alt={alt} loading="lazy" decoding="async" draggable={false} />
      </picture>
    </>
  );
}
