# Google Flow & Nano Banana 3 Master Prompt Pack — `test.html` (**Axios Photography**)

Tailored specifically for [test.html](test.html) (**Axios Photography** by Elena Markou — Freehold, Monmouth County, Central New Jersey) using **Nano Banana 3** image generation/editing and **Google Flow** video animation.

---

## 1. Workflow & Recommended Generation Order

1. **Direction:** *Sun-Drenched Editorial Film* (warm 35mm / medium-format natural light, golden-hour amber highlights, relaxed documentary movement).
2. **Nano Banana 3 Settings in Google Flow:**
   - **Resolution:** Generate at `2K` natively (or `1K` drafts first, then upscale keepers to `2K`/`4K`).
   - **Thinking Level:** Use **High** on multi-person scenes, reflections/windows (Real Estate), and candlelight (Baptisms) so lighting physics and anatomy stay coherent.
   - **Region / Object Editing:** If a frame is 90% right, use Nano Banana 3's interactive select/brush edit (e.g., *"Change only the mother's dress to warm ivory linen #FFFCF7, keep face, grass, and sunlight unchanged"*) rather than regenerating from scratch.
3. **Identity & Grade Lock:**
   - **Step A:** Generate **Slot `01` (Hero `16:9`)** and **Slot `02` (Elena Portrait `4:5`)** first.
   - **Step B:** Attach **Slot `01`** as a *Style Reference* for all lifestyle/category frames so color temperature and film grain match site-wide.
   - **Step C:** Attach **Slot `02`** as the *Character / Subject Reference* when generating **Slot `11` (About Studio Portrait)** and any behind-the-scenes clips featuring Elena.
4. **Output Folder:** Save rendered assets into an `images/` folder right next to `test.html` (as documented at the top of `test.html`).

---

## 2. Master Style Block (Prepend to Every Image Prompt)

Copy and prepend this exact block before every scene prompt below:

```text
Editorial lifestyle photography by a boutique Central New Jersey natural-light photographer, shot on medium-format film (50mm f/1.8 lens, natural shallow depth of field, subtle organic 35mm grain). Warm golden-hour sunlight with creamy highlight roll-off, authentic natural skin tones (#EED8CB), and a cohesive palette grounded in warm ivory (#FFFCF7), unbleached linen (#EBDFCD), soft cocoa shadows (#6A5A4E / #2A221D), warm honey amber (#9C6A2B), and sunlit gold (#EDBE7A). Candid unposed human emotion, relaxed movement, authentic fabrics and textures, zero plastic AI smoothness, zero studio flash look, no text overlays, no borders, no watermarks.
```

---

## 3. Tier 1 — Core HTML `<img>` & Video Slots (Required First — 11 Stills + 1 Video)

These map 1:1 to every empty `<img src="">` tag and commented `<video>` block currently in `test.html`.

### Hero Motion & Poster (`#home .hero`)
- **Slot `01` — Hero Backdrop & Video Poster (`images/hero-poster.jpg`)**
  - **Reference:** Attach **`images/elena-intro.jpg` as Subject/Character Reference** once generated (or maintain matching linen/camera styling)
  - **Aspect Ratio / Target Dimensions:** `16:9` (`1344×756` or `1920×1080`)
  - **Prompt:**
    > `[MASTER STYLE BLOCK]` Wide `16:9` golden-hour editorial portrait representing the photographer (Elena Markou) standing waist-up on the right third of a sun-drenched Central New Jersey wildflower meadow. Same 32-year-old Greek-American woman with dark wavy shoulder-length hair in her unbleached cream linen button-up shirt (#EBDFCD) holding a matte black mirrorless camera with a 50mm prime lens and cognac leather wrist strap, smiling warmly while the entire left half stays airy, bright, and softly out of focus for hero headline typography.
- **Slot `01-V` — Hero Ambient Loop Video (`images/hero-reel.mp4`)** *(Google Flow Image-to-Video using `hero-poster.jpg` as start frame)*
  - **Aspect Ratio / Duration:** `16:9` · 5–8s seamless ambient loop · muted
  - **Flow Video Prompt:**
    > Subtle handheld cinematic slow motion, 24fps film cadence. Warm golden-hour breeze gently rippling the tall meadow grass and the photographer's wavy hair and linen sleeve as she shifts her grip naturally on her camera with a relaxed smile. Light mist flares subtly through the honey-gold sunset backlight (#EDBE7A). Keep camera slow and steady so foreground typography on the left remains effortlessly legible. *(Export muted H.264 `.mp4`, target <= 4 MB for fast web load.)*
- **Open Graph Social Card (`images/og.jpg`)**
  - **Tip:** Resize/crop `images/hero-poster.jpg` (or Slot `08` Wedding / Slot `03` Maternity) to `1200×630` as `images/og.jpg`.

---

### Photographer Portraits (Identity-Locked with Slot `02`)
- **Slot `02` — Intro Portrait (`images/elena-intro.jpg`, `L2914`)**
  - **Aspect Ratio / Target Dimensions:** `4:5` (`900×1125`) — generate `3:4` or `4:5` in Flow
  - **Prompt:**
    > `[MASTER STYLE BLOCK]` Natural window-light editorial portrait (`4:5`) of Elena Markou, a warm approachable 32-year-old Greek-American female photographer with dark wavy shoulder-length hair, wearing a relaxed unbleached cream linen button-up shirt (#EBDFCD) with sleeves rolled up. She smiles warmly toward the camera holding a matte black mirrorless camera with a 50mm prime lens in her hands. Soft ivory plaster wall and sunlit sheer curtain (#FFFCF7) in gentle background bokeh.
- **Slot `11` — About Page Studio Portrait (`images/elena-studio.jpg`, `L3662`)**
  - **Reference:** Attach **`images/elena-intro.jpg` as Subject/Character Reference**
  - **Aspect Ratio / Target Dimensions:** `4:5` (`900×1125`)
  - **Prompt:**
    > `[MASTER STYLE BLOCK]` Same woman from reference (Elena Markou), maintaining exact facial likeness and warm dark wavy hair, photographed candidly (`4:5`) seated casually on the edge of a warm white-oak studio table in her sunlit loft studio in Freehold, New Jersey. Soft natural daylight pouring through tall multi-pane windows, framed family and wedding prints resting against an ivory plaster wall (#FFFCF7), camera and linen portfolio album (#EBDFCD) beside her.

---

### Category Mosaic (`3. What I Photograph` — 7 Tiles)
*(Attach `hero-poster.jpg` as Style Reference across all 7 tiles.)*

- **Slot `03` — Maternity (`images/cat-maternity.jpg`, `L2953`)** · **`3:2` (`1200×800`)**
  > `[MASTER STYLE BLOCK]` Horizontal `3:2` serene golden-hour portrait of an expecting mother standing in tall warm grass in Central New Jersey, wearing a flowing cream cotton gauze dress (#FFFCF7), resting both hands lovingly on her belly with eyes softened in afternoon sun (#EDBE7A).
- **Slot `04` — Couples & Engagements (`images/cat-couples.jpg`, `L2968`)** · **`4:3` (`1000×750`)**
  > `[MASTER STYLE BLOCK]` Horizontal `4:3` candid shot of a newly engaged couple laughing barefoot along damp sand on a quiet New Jersey beach at sunset, wearing warm oatmeal knitwear (#EBDFCD) and rolled trousers, pastel blush-honey reflections on calm ocean water (#EED8CB, #EDBE7A).
- **Slot `05` — Family (`images/cat-family.jpg`, `L2983`)** · **`4:5` (`800×1000`)**
  > `[MASTER STYLE BLOCK]` Vertical `4:5` candid family moment in a sunlit Freehold oak park: smiling mother and father gently lifting their laughing two-year-old toddler between them as late-afternoon sunbeams filter through autumn leaves (#9C6A2B, #EDBE7A), wearing soft cream, denim, and cocoa tones (#2A221D).
- **Slot `06` — Baptisms (`images/cat-baptisms.jpg`, `L2998`)** · **`4:5` (`800×1000`)**
  > `[MASTER STYLE BLOCK]` Vertical `4:5` reverent documentary moment inside a historic stone Greek Orthodox church in New Jersey: godparents holding a calm infant in a crisp ivory linen baptismal gown (#FFFCF7) beside tall beeswax taper candles glowing warmly in amber tones (#9C6A2B, #EDBE7A), soft daylight entering from stained-glass windows.
- **Slot `07` — Sweet 16s & Celebrations (`images/cat-celebrations.jpg`, `L3013`)** · **`4:5` (`800×1000`)**
  > `[MASTER STYLE BLOCK]` Vertical `4:5` celebratory entrance moment at a warm evening Sweet 16 venue: smiling 16-year-old girl in a soft champagne silk dress (#EDBE7A / #EED8CB) stepping onto a hardwood floor while joyful friends and family clap beside her under warm amber string lights, true-to-life film grain.
- **Slot `08` — Weddings (`images/cat-weddings.jpg`, `L3028`)** · **`3:2` (`1200×800`)**
  > `[MASTER STYLE BLOCK]` Horizontal `3:2` intimate post-ceremony portrait of a bride and groom standing forehead-to-forehead in a sunlit Central Jersey estate garden, sheer cathedral veil catching golden afternoon breeze (#FFFCF7, #EDBE7A), relaxed organic cream garden roses, unposed genuine affection.
- **Slot `09` — Real Estate (`images/cat-real-estate.jpg`, `L3043`)** · **`4:3` (`1000×750`)**
  > `[MASTER STYLE BLOCK]` Clean architectural interior `4:3` photograph (straight vertical lines, 24mm tilt-shift perspective, balanced window exposure) of an airy sunlit Monmouth County open living room and kitchen: wide-plank warm oak hardwood floors, linen sofa (#EBDFCD), creamy plaster island (#FFFCF7), brass pendant lights (#9C6A2B), lush green yard visible through bright tall windows.

---

### Featured Film Poster (`#video` View)
- **Slot `10` — Highlight Film Cover (`images/video-featured-poster.jpg`, `L3292`)**
  - **Aspect Ratio / Target Dimensions:** `16:9` (`1280×720`)
  - **Prompt:**
    > `[MASTER STYLE BLOCK]` Wide `16:9` joyful outdoor wedding first-dance moment at dusk on a manicured lawn in Central New Jersey under warm café string lights (#EDBE7A). Groom spinning the bride mid-twirl with delicate motion in her ivory gown skirt (#FFFCF7), smiling guests softly blurred in warm background bokeh (#2A221D).

---

## 4. Tier 2 — Dynamic Strips, Reels & Social Feed (`IG_ITEMS`, `REELS`, `ROLL_FRAMES`)

You can either map these to crops of Tier 1 or generate dedicated frames with the same Style Reference (`hero-poster.jpg`):

### A. Instagram Strip (`IG_ITEMS` — `8` Square `1:1` Frames, `1080×1080`)
1. `images/ig-01.jpg` (`1:1`) — Expecting mother in a cream linen dress in a Central New Jersey sunset meadow *(or square crop of `cat-maternity.jpg`)*.
2. `images/ig-02.jpg` (`1:1`) — Engaged couple laughing on a weathered wooden boardwalk overlooking Jersey Shore water at golden hour.
3. `images/ig-03.jpg` (`1:1`) — Close-up still life of glowing beeswax baptism candles, silk white ribbon, and a small brass cross on linen (#EBDFCD, #9C6A2B).
4. `images/ig-04.jpg` (`1:1`) — Parents walking barefoot in sunlit meadow grass swinging their young child between them in Freehold, NJ.
5. `images/ig-05.jpg` (`1:1`) — Sweet 16 candle lighting moment surrounded by smiling friends and glowing taper candles around an ivory tiered cake.
6. `images/ig-06.jpg` (`1:1`) — Sunlit bride and groom laughing softly beneath a wind-lifted sheer veil *(or square crop of `cat-weddings.jpg`)*.
7. `images/ig-07.jpg` (`1:1`) — Sun-filled white kitchen marble island with ceramic pitcher and olive branches *(or crop of `cat-real-estate.jpg`)*.
8. `images/ig-08.jpg` (`1:1`, attach `elena-intro.jpg` as Subject Reference) — Behind-the-scenes shot of Elena Markou filming vertical footage on a gimbal inside a warm neighborhood bakery bathed in morning window light.

### B. Video & Reels Cards (`REELS` — `6` Vertical `9:16` Posters, `1080×1920`)
*(Use `9:16` in Nano Banana 3; optionally animate any in Google Flow Image-to-Video for looping vertical previews!)*
1. `images/reel-01.jpg` — Expecting parents strolling hand-in-hand along a sunlit Monmouth County wildflower path at golden hour.
2. `images/reel-02.jpg` — Energetic Sweet 16 birthday grand entrance surrounded by cheering friends and warm sparkler/ambient light.
3. `images/reel-03.jpg` — Artisan morning pastries dusted with powdered sugar on warm marble counter in Crumb & Co. Bakery morning window light (#EBDFCD, #9C6A2B).
4. `images/reel-04.jpg` — Warm candlelit Greek Orthodox church sanctuary with brass chandeliers and sunlit icon details during a family baptism.
5. `images/reel-05.jpg` — Engaged couple running barefoot along the Asbury Park shoreline boardwalk at pastel sunset (#EED8CB, #EDBE7A).
6. `images/reel-06.jpg` (attach `elena-intro.jpg` reference) — Behind-the-scenes clip frame of Elena crouching with her camera to photograph a laughing family sitting on a linen blanket.

### C. Unending Film Roll (`ROLL_FRAMES` — `12` Frames, `4:5` & `3:2`)
Use `3:2` for wide frames (`No. 04`, `No. 21`, `No. 48`, `No. 112`) and `4:5` for portrait frames (`No. 01`, `No. 09`, `No. 14`, `No. 28`, `No. 36`, `No. 64`, `No. 88`, `No. 147`). You can map Slots `03–09` directly to matching tones (`maternity`, `couples`, `family`, `baptisms`, `celebrations`, `weddings`), and optionally generate 5 complementary close-ups:
- `No. 36` (`4:5`, Maternity): Close-up framing of expecting mother & partner resting hands gently on her linen-draped bump in golden backlight.
- `No. 64` (`4:5`, Couples): Tight intimate portrait of an engaged couple laughing forehead-to-forehead in golden breeze.
- `No. 88` (`4:5`, Baptisms): Joyful three-generation family portrait standing on sunlit limestone church steps after the service.
- `No. 48` (`3:2`, Family): Extended three-generation family laughing together along a shaded Freehold country lane.
- `No. 147` (`4:5`, Weddings): Newlyweds walking arm-in-arm down a warm string-lit brick courtyard at the end of their evening reception.

---

## 5. Tier 3 — Full Portfolio Masonry Expansion (`CATEGORIES` — Optional 84 Scenes)

In `test.html` (`L4145–L4317`), clicking **Portfolio** renders 12 curated scenes per category (`maternity`, `couples`, `family`, `baptisms`, `celebrations`, `weddings`, `real-estate`).

For production without generating 84 separate images up front:
- **Fast path:** Populate each category's 12 masonry cards by cycling 3–4 bespoke photos per category (21–28 total images + Tier 1/2), or keep the remaining cards clean with subtle CSS framing.
- **Full bespoke path:** Prepend `[MASTER STYLE BLOCK]` + `hero-poster.jpg` style reference to any `scenes[]` line already written inside `CATEGORIES` (`test.html` lines `4163–4315`), choosing alternating `4:5`, `3:2`, and `4:3` ratios so the masonry grid maintains organic vertical rhythm.

---

## 6. Drop-In Wiring Checklist (After Generating Assets)

Once your generated `.jpg` and `.mp4` files are placed in `images/` next to `test.html`:
1. Fill each of the 11 `<img src="">` tags (`L2866`, `L2914`, `L2953`, `L2968`, `L2983`, `L2998`, `L3013`, `L3028`, `L3043`, `L3292`, `L3662`) with its corresponding `images/<file>.jpg` path.
2. Optional: uncomment the `<video>` block at `L2873` to activate `images/hero-reel.mp4` + `poster="images/hero-poster.jpg"`.
3. Update `REELS`, `IG_ITEMS`, `ROLL_FRAMES`, and `createPlaceholder` in `test.html`'s `<script>` block so dynamic masonry tiles, Reels covers, and IG cards render `<img>` tags pointing to `images/...`.
