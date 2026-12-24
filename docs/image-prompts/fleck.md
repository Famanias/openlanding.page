# Fleck image prompts

Model: `gemini-nano-banana-3` at 2K. Generate `sea-tall` first, then attach it as the reference for every other picture. The model draws smooth tone; the dots are added afterwards, so never ask for halftone here.

| Asset | Aspect | Where used |
|---|---|---|
| `sea-tall` | 9:16 | opening, portrait screens; reference for the rest |
| `sea-wide` | 16:9 | opening, wide screens |
| `goal-boat` | 1:1 | goals |
| `goal-greenhouse` | 1:1 | goals |
| `goal-piano` | 1:1 | goals |
| `shop-wide` | 16:9 | every dot, wide screens |
| `shop-tall` | 9:16 | every dot, portrait screens |

## Style, pasted into every prompt

Art direction, identical across the whole series: a two-ink poster picture with smooth, continuous airbrushed tones and photographic light and form. Only these colours exist: flat pale lemon paper (#FFF1A6), hot tangerine ink (#FF5A1F), cobalt blue ink (#1C3FE0), and the deep navy (#14144A) where both inks overlap. Lights are bare lemon paper. No white, no black, no green, no brown, no purple. Smooth tones only: no halftone dots, no dithering, no grain, no paper texture, no outlines. No text, no lettering, no logos, no border, no frame, no people.

With a reference attached, add: The attached picture is part of the same series. Match its inks, its airbrushed shading, its navy drawing and its light exactly.

## Pictures

- **sea-tall:** a small old wooden sailing dinghy with one tall gaff sail, seen exactly from the side, sailing to the left, centred in the lower half on a calm open sea, in front of one enormous low sun. About 40 percent of the picture height. The sea fills the bottom quarter with long, gentle waves and a broken tangerine reflection. The entire upper 45 percent is empty lemon paper.
- **sea-wide:** exactly the same boat with its single gaff sail, right of centre, about 65 percent of the picture height. The sea fills the bottom quarter and runs off the left, right and bottom edges, thinning to scattered light at the far lower left. The left half above the sea is empty lemon paper.
- **goal-boat:** exactly the same boat, centred, 80 percent of the height, on a soft patch of sea that fades to empty paper before all four edges.
- **goal-greenhouse:** a small old garden greenhouse with a pitched roof and a slim navy frame, seen from a front corner, tall tomato plants inside, the door open, a big tangerine sun disc behind the roof, fading to empty paper before all four edges.
- **goal-piano:** an old upright piano in deep navy with cobalt highlights, three-quarter view, lid open to bare lemon keys, a small round stool, a big flat tangerine sun disc directly behind, fading to empty paper before all four edges.
- **shop-wide:** a loaf in a plain paper bag, a tall plain takeaway coffee cup with a curl of steam, three oranges and a plain milk carton on a cobalt table that runs off the edges, in the right two thirds. A tangerine glow behind. The left third above the table and the top quarter are empty paper. All packaging blank.
- **shop-tall:** the coffee cup in the middle, the loaf behind on the left, two oranges in front on the right, in the lower half. The upper 45 percent is empty paper. All packaging blank.

## Processing

1. For each pixel, find the mix of orange and blue ink that best matches it.
2. Save a greyscale strip of three stacked plates (orange, blue, arrival order) as WebP: 960 px wide for wide pictures, 600 for tall, 640 for square.
3. Print a finished halftone from the same plates as `<asset>-still.avif` and `.webp` for reduced motion and no JavaScript.
