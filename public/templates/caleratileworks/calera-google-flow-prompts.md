# Calera Tileworks — Google Flow Image Prompt Pack (Reference-Chained)

Generate all storefront, specimen, kiln-process, and architectural room photographs in **Google Flow** using this unified prompt pack. Every prompt shares the same camera stock, California daylight, clay body texture, and neutral backdrop so images sit together as one cohesive editorial shoot.

---

## 1. Drop-In Workflow (Automatic Photo Upgrade)

1. Generate an image in Google Flow using the exact **Aspect Ratio** listed for that slot.
2. Save the file using the **exact Slot ID filename** (supported extensions: `.jpg`, `.jpeg`, `.png`, or `.webp`).
3. Place the saved file inside:
   ```text
   public/templates/caleratileworks/images/<slot-id>.jpg
   ```
4. Refresh the app. Every slot automatically detects its uploaded file on the server and swaps cleanly from the temporary vector plate (or Specifier Bench canvas fallback) to your real photograph — **with zero code edits and zero 404 console errors** for slots you have not generated yet.

---

## 2. Master Style Preamble (Prepend to Every Prompt)

Copy and paste this block **at the start of every single prompt** in Google Flow so all waves share identical optical character, lighting temperature, and clay craft:

```text
Editorial architectural ceramic photography shot on medium-format film with a 50mm macro/standard lens, natural diffused coastal California north-window daylight, gentle soft directional shadows, authentic unretouched ceramic materiality. Handmade 5/16-inch extruded California granite clay tile bodies showing subtle 1/16-inch to 1/8-inch organic non-modular edge undulation, exposed warm dry bisque clay chamfers along cut edges, hand-sprayed lead-free mineral glaze with directional pooling and delicate specular highlights. Muted warm dry-bisque and raw limestone surroundings, quiet architectural composition, zero clutter, slight organic film grain, accurate natural white balance around 5400K.
```

### Universal Avoid / Negative Terms (Append When Supported)

```text
text, words, typography, labels, logos, watermarks, price tags, ruler markings, hands, people faces, plastic sheen, 3D CGI render look, hyper-glossy studio neon, harsh flash reflections, oversaturated cyan or orange grading, symmetrical factory-perfect rectified edges, bathroom clutter, shampoo bottles, fake plants, lens flare, heavy vignette, blurred low-res textures.
```

---

## 3. How to Chain Reference Images in Google Flow

To keep **glaze color, edge wobble, clay body, and surface pooling identical** when shifting from a close-up to a different angle or a full room wall:

1. **Generate Wave 1 first** (`hero-aromas-kiln-studio` and the 7 Bento specimen plates). Pick your strongest generation for each glaze and save it as your **master swatch reference**.
2. **When generating Wave 2 (Specifier Bench overhead elevations) or Wave 4 (Architectural Rooms):**
   - Attach the listed **Parent Reference Image** inside Google Flow's reference slot.
   - Start your prompt with the Master Style Preamble, then add the **Reference Lock Sentence** included in that slot's prompt:
     > *"Match the exact glaze hue, surface sheen, mineral pooling, exposed 5/16-inch clay chamfer edge, and handmade edge irregularity from the attached reference image; change only the camera angle and spatial setting described below."*
3. **Why Wave 1 → 2 → 4?** Glaze color drifts if generated independently. Attaching your Monterey Celadon tile photo when generating the Pacific Heights Kitchen backsplash guarantees the installed wall looks cut from the exact same kiln firing.

---

## 4. Master Slot Index (18 Core + 5 Optional Dedicated Bench Elevations)

| Wave | Slot ID (Exact Filename) | Aspect Ratio | Role | Attach Parent Reference |
| --- | --- | --- | --- | --- |
| Wave 1 | `hero-aromas-kiln-studio` | `16:9` | Framed Hero Banner below headline | None (generate first to lock mood) |
| Wave 1 | `tile-monterey-celadon-kiln` | `4:3` | Bento Anchor `2×2` (Monterey Celadon) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-ogee-cobalt` | `3:4` | Bento Tall `1×2` (Salinas Cobalt) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-hex-crackle` | `4:3` | Bento `1×1` (Dry Bisque Crackle) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-star-terracotta` | `4:3` | Bento `1×1` (Aromas Terracotta) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-brick-mist` | `16:9` | Bento Wide `2×1` (Kiln Mist Brick) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-chaine-carbon` | `4:3` | Bento `1×1` (Kiln Carbon Matte) | Optional: `hero-aromas-kiln-studio` |
| Wave 1 | `tile-specialty-mural` | `4:3` | Bento `1×1` (Specialty Murals) | `tile-monterey-celadon-kiln` + `tile-star-terracotta` |
| Wave 2 | `spec-glaze-warm-alabaster` | `16:10` | **Core** Specifier Bench (Warm Alabaster `2×8`) | `tile-monterey-celadon-kiln` |
| Wave 2 | `spec-glaze-monterey-celadon` | `16:10` | *Optional* Dedicated Bench Elevation | `tile-monterey-celadon-kiln` |
| Wave 2 | `spec-glaze-aromas-terracotta` | `16:10` | *Optional* Dedicated Bench Elevation | `tile-star-terracotta` |
| Wave 2 | `spec-glaze-salinas-cobalt` | `16:10` | *Optional* Dedicated Bench Elevation | `tile-ogee-cobalt` |
| Wave 2 | `spec-glaze-dry-bisque-crackle` | `16:10` | *Optional* Dedicated Bench Elevation | `tile-hex-crackle` |
| Wave 2 | `spec-glaze-kiln-carbon-matte` | `16:10` | *Optional* Dedicated Bench Elevation | `tile-chaine-carbon` |
| Wave 3 | `kiln-clay` | `4:3` | Kiln Stage 01 (Reclaimed Granite Clay) | `hero-aromas-kiln-studio` |
| Wave 3 | `kiln-extrude` | `4:3` | Kiln Stage 02 (5/16″ Wet Extrusion) | `kiln-clay` |
| Wave 3 | `kiln-spray` | `4:3` | Kiln Stage 03 (Hand-Sprayed Glaze) | `tile-monterey-celadon-kiln` |
| Wave 3 | `kiln-fire` | `4:3` | Kiln Stage 04 (Cone-5 Vitrification) | `hero-aromas-kiln-studio` |
| Wave 4 | `spec-pac-heights` | `16:10` | Lookbook: Pacific Heights Kitchen | `tile-monterey-celadon-kiln` |
| Wave 4 | `spec-austin-bath` | `4:3` | Lookbook: Austin Courtyard Bath | `tile-ogee-cobalt` |
| Wave 4 | `spec-big-sur-hearth` | `4:3` | Lookbook: Big Sur Coastal Hearth | `tile-brick-mist` |
| Wave 4 | `spec-sf-tasting` | `16:10` | Lookbook: San Francisco Tasting Bar | `tile-star-terracotta` |
| Wave 4 | `studio-aromas-trade` | `4:3` | Trade Band: Aromas Worktable | `hero-aromas-kiln-studio` |

> **Note:** Until you upload optional Wave 2 files (`spec-glaze-*`), the Specifier Bench automatically reuses your matching Wave 1 Bento photo for each glaze (except `Warm Alabaster`, which is core because it has no Bento card).

---

## 5. Wave 1 — Hero Banner & Core Bento Specimens

### `hero-aromas-kiln-studio` — Framed Hero Banner (`16:9`)
- **Parent Reference:** None (generate this first to lock the overall lighting mood)
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Wide editorial architectural establishing photograph inside a sunlit open-air California ceramic tile studio in Aromas. Across the foreground spans a long weathered limestone worktable arranged calmly with loose stacks of glossy deep sea-teal Monterey Celadon 3x6 extruded tiles, a small grouping of warm iron-rich Aromas Terracotta glazed brick samples, two deep cobalt Ogee Drop motif tiles, and raw unglazed bisque granite clay slabs resting on a scarred silicon-carbide kiln shelf. Soft afternoon daylight streams through tall blackened-steel factory windows behind the table, revealing dusty plaster walls and timber drying racks holding pale raw tiles in shallow depth of field. Generous open horizontal breathing room across the frame, calm museum-grade composition, zero text, zero signage.
```

### `tile-monterey-celadon-kiln` — Bento Anchor `2×2` (`4:3`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Editorial studio close-up photographed at a 35-degree overhead angle of handmade glossy Monterey Celadon deep sea-teal 3x6 extruded ceramic field tiles arranged in a loose running-bond sample layout cooling on a scarred silicon-carbide kiln shelf beside one raw unglazed Aromas granite clay bisque tile showing its exact 5/16-inch extruded edge profile. Natural window light grazes across the glaze surface, revealing subtle V3 moderate shade variation, organic 1/16-inch edge undulation, delicate hairline chamfer highlights, and rich translucent mineral pooling near tile edges. Warm alabaster mortar spacing between tiles, zero text.
```

### `tile-ogee-cobalt` — Bento Tall `1×2` (`3:4`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Vertical editorial studio portrait photographed straight-on from slightly above of interlocking handmade Ogee Drop teardrop ceramic tiles glazed in rich deep Salinas Cobalt mineral blue over raw limestone. Pronounced V4 high kiln drift across adjacent tiles ranging from smoky indigo to translucent cerulean-cobalt with lighter raw-clay breaks along the raised 5/16-inch handmade chamfered ridges. Thin warm bisque-sand mortar joints clearly outlining the scalloped ogee geometry. Soft grazing daylight from the left side, crisp architectural framing filling the vertical frame edge to edge.
```

### `tile-hex-crackle` — Bento `1×1` (`4:3`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Intimate daylight macro photograph looking down at a tight honeycomb layout of handmade 3-inch hexagon ceramic tiles glazed in warm pale Dry Bisque Crackle mineral slip. Fine intentional crazing crackle hairlines web delicately across each glazed face, catching soft coastal window reflections. Subtle V2 slight warm tone variation across ivory, oat, and dry parchment glaze with thin charcoal mortar shadows between slightly imperfect hand-cut hexagonal edges. Crisp focus across the center cluster, gentle falloff toward edges.
```

### `tile-star-terracotta` — Bento `1×1` (`4:3`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Editorial overhead studio photograph of handmade Star and Cross ceramic mosaic tiles glazed in warm earthy Aromas Terracotta paired with small warm alabaster glazed cross inserts resting on dry limestone slip. Natural V3 moderate kiln drift shifting from fired sienna to toasted clay-rust across the star faces, revealing hand-cut 5/16-inch bisque chamfers and soft glossy mineral pooling. Even warm alabaster mortar joints, calm directional daylight, filled frame geometry with authentic handmade edge irregularities.
```

### `tile-brick-mist` — Bento Wide `2×1` (`16:9`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Wide horizontal editorial photograph straight-on against a sample board of extruded Glazed Thin Brick laid in classic stretcher running bond, finished in pale muted greenish-gray Kiln Mist matte-satin mineral glaze. Raw textured kiln-fired clay edges peek subtly through uneven glaze pooling with V3 moderate tonal warmth across warm putty, dove mist, and raw fog-stone bricks. Deeply raked warm bisque-sand mortar joints cast delicate horizontal shadow lines under soft side daylight.
```

### `tile-chaine-carbon` — Bento `1×1` (`4:3`)
- **Parent Reference:** Optional `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Macro architectural studio photograph of interlocking faceted Chaine Homme geometric ceramic tiles glazed in deep velvety Kiln Carbon Matte iron-charcoal. Uniform V1 tonal consistency with crisp satin highlights picking up the beveled 5/16-inch extruded ridges and subtle handmade edge softness. Tight dark kiln-charcoal mortar lines between interlocking shapes, soft raking daylight from the upper left revealing dense tactile matte ceramic grain without harsh shine.
```

### `tile-specialty-mural` — Bento `1×1` (`4:3`)
- **Parent Reference:** Attach `tile-monterey-celadon-kiln` and `tile-star-terracotta`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact glaze pooling, Monterey Celadon teal, and Aromas Terracotta mineral tones from the attached reference images. Overhead editorial photograph of a square architectural composition of handpainted Cone-5 ceramic mural relief tiles combining quarter-circle arcs and geometric mineral bands in deep celadon teal, warm terracotta, and deep cobalt slip over warm alabaster bisque ground. Crisp tactile glaze brush texture and thick raised hand-trailed borders between fields, soft natural daylight, zero text.
```

---

## 6. Wave 2 — Specifier Bench Overhead Elevations (`16:10`)

These flat-lay straight-on wall views swap live when a user clicks glazes inside the dark **Specifier Bench**.

### `spec-glaze-warm-alabaster` — **Core Required** (`16:10`)
- **Parent Reference:** Attach `tile-monterey-celadon-kiln`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact handmade 5/16-inch extruded clay edge irregularity, subtle glaze pooling, and natural studio daylight direction from the attached reference image; change the glaze color to quiet lime-white Warm Alabaster and the format to 2x8 Field tiles. Straight-on dead-flat architectural wall elevation photograph showing 24 tiles laid in horizontal running bond with tight warm alabaster mortar joints. Soft V2 slight tone drift across chalky bone, warm linen, and dry alabaster glaze catching gentle raking side light. Frame filled cleanly edge to edge with crisp parallel courses.
```

### `spec-glaze-monterey-celadon` — *Optional Dedicated Bench View* (`16:10`)
- **Parent Reference:** Attach `tile-monterey-celadon-kiln`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Monterey Celadon deep sea-teal glaze hue, sheen, V3 moderate kiln drift, and 5/16-inch chamfered edge wobble from the attached reference image; change only the camera angle to a dead-flat straight-on orthogonal wall elevation. 24 handmade 3x6 field tiles laid in clean running bond with warm alabaster mortar joints filling the 16:10 frame edge to edge, natural north-window daylight raking from upper left.
```

### `spec-glaze-aromas-terracotta` — *Optional Dedicated Bench View* (`16:10`)
- **Parent Reference:** Attach `tile-star-terracotta`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Aromas Terracotta iron-rich earth glaze tone, satin-gloss pooling, and handmade clay edge character from the attached reference image; change the camera angle to a dead-flat straight-on orthogonal wall elevation of 24 handmade 3x6 field tiles laid in running bond with warm alabaster mortar joints. Natural daylight raking softly from upper left, filling the 16:10 frame evenly.
```

### `spec-glaze-salinas-cobalt` — *Optional Dedicated Bench View* (`16:10`)
- **Parent Reference:** Attach `tile-ogee-cobalt`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Salinas Cobalt mineral blue glaze depth, V4 high kiln drift, and raw-clay chamfer breaks from the attached reference image; change only the camera angle to a dead-flat straight-on orthogonal wall elevation of interlocking Ogee Drop tiles with warm bisque-sand mortar joints filling the 16:10 frame cleanly edge to edge.
```

### `spec-glaze-dry-bisque-crackle` — *Optional Dedicated Bench View* (`16:10`)
- **Parent Reference:** Attach `tile-hex-crackle`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact pale Dry Bisque Crackle glaze tone and fine intentional crazing crackle network from the attached reference image; change only the camera angle to a dead-flat straight-on orthogonal wall elevation of 3-inch hexagon tiles with warm bisque-sand mortar joints filling the 16:10 frame evenly.
```

### `spec-glaze-kiln-carbon-matte` — *Optional Dedicated Bench View* (`16:10`)
- **Parent Reference:** Attach `tile-chaine-carbon`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact velvety Kiln Carbon Matte charcoal glaze surface and V1 uniform tone from the attached reference image; change only the camera angle to a dead-flat straight-on orthogonal wall elevation of interlocking Chaine Homme tiles with dark kiln-charcoal mortar joints filling the 16:10 frame evenly.
```

---

## 7. Wave 3 — Four-Stage Aromas Kiln Process (`4:3`)

### `kiln-clay` — Stage 01: Reclaimed Granite Clay (`4:3`)
- **Parent Reference:** Attach `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the warm coastal California factory lighting and raw bisque clay palette from the attached reference image. Documentary photograph inside an open-air pottery yard in Aromas showing dense mounds of damp locally sourced recycled granite clay beside freshly extruded thick cylindrical wet clay pug logs resting on a weathered timber workbench. Subtle morning dust in soft window daylight, raw tactile mineral texture, no people, no text.
```

### `kiln-extrude` — Stage 02: 5/16″ Wet Extrusion (`4:3`)
- **Parent Reference:** Attach `kiln-clay`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the raw granite clay color and Aromas workshop light from the attached reference image. Documentary side-angle photograph of rows of freshly wire-cut 5/16-inch damp extruded rectangular clay tile slabs drying neatly across multi-tier rough-sawn Douglas fir timber drying racks. Soft slatted sunlight illuminating organic hand-cut slab edges and fine clay grain, quiet depth of field, zero people, zero text.
```

### `kiln-spray` — Stage 03: Hand-Sprayed Mineral Glaze (`4:3`)
- **Parent Reference:** Attach `tile-monterey-celadon-kiln`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the Monterey Celadon mineral glaze color and California studio light from the attached reference image. Atmospheric documentary close-up inside a quiet ceramic glaze booth showing rows of raw dry bisque tiles resting on kiln bats beside freshly misted matte-wet celadon mineral glaze tiles. Delicate fine mineral spray mist suspended in a shaft of side daylight above an unbranded brass/dark-steel spray nozzle entering subtly at edge of frame, no faces, no text.
```

### `kiln-fire` — Stage 04: Cone-5 Vitrification (`4:3`)
- **Parent Reference:** Attach `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Moody documentary architectural photograph inside an Aromas ceramic factory looking into the open doorway of a heavy refractory brick kiln car stacked tier upon tier with finished ceramic field tiles and glazed bricks cooling after Cone-5 firing at 2,185 degrees Fahrenheit. Warm deep terracotta and muted amber residual light against dark Cone-5 kiln carbon steel walls and dusty silicon-carbide kiln shelves, calm industrial stillness, no fire flames, no text.
```

---

## 8. Wave 4 — Representative Studio Specifications & Trade Library

### `spec-pac-heights` — Pacific Heights Kitchen (`16:10`)
- **Parent Reference:** Attach `tile-monterey-celadon-kiln`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Monterey Celadon deep sea-teal 3x6 extruded tile glaze, V3 moderate variation, subtle handmade edge undulation, and warm alabaster mortar from the attached reference image; change the setting to a sunlit San Francisco architectural kitchen. Straight-on architectural elevation photograph showing a full-height running-bond backsplash above honed dark charcoal soapstone countertops and quiet pale white-oak cabinetry. One minimal floating white-oak shelf holding two matte cream ceramic stoneware bowls. Soft coastal morning window daylight, calm uncrowded composition, zero appliances branding, zero text.
```

### `spec-austin-bath` — Austin Courtyard Bath (`4:3`)
- **Parent Reference:** Attach `tile-ogee-cobalt`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Salinas Cobalt Ogee Drop teardrop tile shape, V4 high kiln drift, raw-clay chamfer breaks, and bisque-sand mortar joints from the attached reference image; change the setting to a serene modernist courtyard shower in Austin, Texas. Architectural interior photograph framing the floor-to-ceiling tiled shower wall paired with a single understated unlacquered brass wall-mounted shower head, warm dry lime-plaster return wall, and pale honed travertine bench edge. Soft skylight illumination grazing downward over the scalloped glaze pooling.
```

### `spec-big-sur-hearth` — Big Sur Coastal Hearth (`4:3`)
- **Parent Reference:** Attach `tile-brick-mist` and `tile-star-terracotta`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Glazed Thin Brick stretcher-bond format and deeply raked bisque-sand mortar texture from the first attached reference image, using the exact warm iron-rich Aromas Terracotta glaze tone from the second attached reference image; change the setting to a tranquil Big Sur coastal living room. Architectural photograph of a clean rectangular chimney breast fireplace clad in Aromas Terracotta glazed thin brick rising toward exposed rough Douglas fir ceiling beams, flanked by warm lime-plaster walls and a dark honed basalt hearth slab. Soft golden coastal afternoon daylight from the side.
```

### `spec-sf-tasting` — San Francisco Tasting Bar (`16:10`)
- **Parent Reference:** Attach `tile-star-terracotta`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the exact Star and Cross geometric ceramic mosaic, Aromas Terracotta glaze tone, alabaster cross inserts, and mortar spacing from the attached reference image; change the setting to a sunlit hospitality wine tasting room in San Francisco. Architectural perspective photograph of a long monolithic counter apron clad entirely in Star and Cross ceramic tile beneath a thick pale white-oak bar slab and a subtle slim unlacquered brass footrail resting against warm terrazzo concrete flooring. Quiet gallery lighting, zero bottles with labels, zero people, zero text.
```

### `studio-aromas-trade` — Aromas Factory & Trade Library (`4:3`)
- **Parent Reference:** Attach `hero-aromas-kiln-studio`
- **Prompt:**
```text
[PASTE MASTER STYLE PREAMBLE]
Match the daylight film mood, raw limestone surface, and Aromas ceramic glaze palette from the attached reference image. Editorial architectural interior photograph of a sunlit trade specification desk inside a California tile showroom. A large pale timber wall rack neatly displays rows of numbered handmade ceramic color chip tiles in Monterey Celadon, Aromas Terracotta, Salinas Cobalt, Warm Alabaster, Dry Bisque Crackle, and Kiln Carbon Matte (no readable numbers or text). In the foreground on a pale oak worktable rest two curated ceramic sample boards beside blank rolled architectural blueprint elevation sheets and a brass scale bar. Soft window daylight, calm studio composition.
```

---

## 9. Quick Angle-Consistency Tip

If any Wave 2 or Wave 4 render shifts too blue, too glossy, or too flat compared to your Wave 1 glaze reference, regenerate with this extra closing line appended:

```text
Preserve the exact glaze color temperature, edge wobble amplitude, and satin-gloss light falloff of the reference image with 100% fidelity. Only alter the camera viewpoint and surrounding room materials.
```
