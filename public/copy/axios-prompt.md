# Rebuild Axios Photography — standalone photography portfolio

Recreate the **Axios Photography** experience as one complete, self-contained HTML document at `/axios` (`/templates/axios`), matching `public/downloads/axios.html`. Preserve its copy, responsive layouts, inline SVG icons, embedded photographs, CSS motion choreography, and vanilla JS SPA hash router (`#home`, `#portfolio/<cat>`, `#video`, `#packages`, `#about`, `#contact`).

## Visual System
- **Palette:** Warm cream paper `#FFFCF7`, cream band `#F7F0E6`, linen `#EBDFCD`, deep cocoa ink `#2A221D`, cocoa muted `#6A5A4E`, honey amber `#9C6A2B`, sunlit gold `#EDBE7A`, and blush skin highlight `#EED8CB`.
- **Typography:** Lora (400, 500, italic 400) for editorial display headlines and quotes paired with Poppins (300, 400, 500) for navigation, labels, and body copy.

## Key Sections & Interactions
1. **Rotating Scenic Hero:** Five crossfading `16:9` golden-hour New Jersey landscapes behind a protective bottom/left cream paper scrim, with descender-safe masked line-rise headlines, parallax motion, and reduced-motion/offscreen auto-pause.
2. **3D Z-Axis Photo Tunnel & Hover Outline Swap:** Scroll-driven perspective contact-sheet tunnel with category filter pills, damped cursor parallax, and hollow-outline milestone title swap behind hovered/focused frames.
3. **Concave-Cylinder Reel Wheel & 9:16 Modal:** Rounded trapezoidal cylinder carousel (`clip-path: path(...)`) with 1:1 drag, velocity-sampled fling momentum, arrow nudging, and a dedicated `9:16` click-to-load Reel player `<dialog>` shared across `#home` and `#video`.
4. **Hairline Rate Ledger & Interactive Session Builder:** `#home` pairs a 5-row fine-print rate ledger with a synced optical-crossfade preview plate; `#packages` offers 3 category tabs, selectable hairline tier rows, interactive add-ons, and a sticky live estimate + 30% retainer card passing `#contact?session=...&addons=...` straight into the booking form.
5. **Split Story Lightbox & Editorial Handoffs:** Native `<dialog>` lightbox with filmstrip thumbnails and `01 / XX` paging, reviews carousel, Instagram strip, angled booking ribbon, FAQ accordion, and validated inquiry form.