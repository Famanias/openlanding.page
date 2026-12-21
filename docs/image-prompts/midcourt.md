# Midcourt Circuit (`midcourt`) — Google Flow Master Visual Asset Prompts

> **Run ID:** `run_bf3cdd8c3e93` (Item 41)
> **Brand:** Midcourt Circuit (`midcourt`) — 100% fictional arena basketball tournament series (Alderport Metro)
> **Target Incoming Folder (Stills):** `assets/incoming/midcourt/<assetKey>.png`
> **Target Incoming Folder (Optional Video Clips):** `assets/incoming/midcourt/clips/<filename>.mp4`
> **Post-Generation Sync Command:** `bun run images -- midcourt` (processes incoming stills into `public/templates/midcourt/<key>-{800,1600}.{webp,avif}` and populates `src/app/(midcourt)/midcourt/assets.generated.ts`)
> **Repo Mirror Path:** `docs/image-prompts/midcourt.md`
> **1:1 Asset Key Alignment:** Every still filename below matches the exact `<Picture assetKey="..." />` key and rendered CSS aspect ratio in `src/app/(midcourt)/midcourt/`, and the index table headers match `scripts/process-images.ts` (`extractDocPromptKeys`) exclusion words cleanly.

---

## Global Style Preamble (Apply to Every Prompt)

- **Setting:** Modern multi-court indoor hardwood basketball fieldhouses and arena annexes in a fictional metropolitan sports district (`Alderport Metro`). Zero real city skylines, zero real arena signage, zero recognizable franchise logos.
- **Photography Style:** Editorial sports documentary shot on 35mm full-frame (`35mm`, `50mm`, `85mm` f/2.0–f/2.8), crisp high-shutter athletic action mixed with quiet arena-tunnel contrast, natural maple floor specular reflections, overhead stadium LED rig glow.
- **Color Palette Discipline:** Deep Arena Navy shadows (`#0B1220`), Court Tunnel Slate (`#131E33`), Cool Steel midtones (`#4E5D75`), Chalk Light highlights (`#F2F4F7` / `#FFFFFF`), and Warm Leather Basketball Orange (`#F07A1F`) accents on ball, court key trim, and jersey piping. Never use neon purple/cyan or decorative crimson red.
- **Hard Exclusions:** No text overlays, no watermarks, no readable scoreboard brand names, no real-world league or sportswear logos (zero NBA, NCAA, Nike, Adidas, Under Armour, or state athletic emblems), no real city/state names on banners or jerseys.

---

## Section-by-Section Image Prompts (Nano Banana 3)

### Asset Index & Container Parity

| Asset Key | Where Used | Aspect Ratio | Target |
| --- | --- | --- | --- |
| `hero-arena.png` | `#home` Hero Showcase (`aspect-[4/3]`) | `4:3` (TV · Landscape) | `assets/incoming/midcourt/hero-arena.png` |
| `event-foundry-spring.png` | `#events` Event 1 Card (`aspect-[16/9]`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/event-foundry-spring.png` |
| `event-harborline-summer.png` | `#events` Event 2 Card (`aspect-[16/9]`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/event-harborline-summer.png` |
| `event-northspan-fall.png` | `#events` Event 3 Card (`aspect-[16/9]`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/event-northspan-fall.png` |
| `event-winter-invite.png` | `#events` Event 4 Card (`aspect-[16/9]`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/event-winter-invite.png` |
| `media-final-reel.png` | `#media` Item 1 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-final-reel.png` |
| `media-trophy-17u.png` | `#media` Item 2 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-trophy-17u.png` |
| `media-foundry-courts.png` | `#media` Item 3 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-foundry-courts.png` |
| `media-ot-buzzer.png` | `#media` Item 4 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-ot-buzzer.png` |
| `media-cubs-14u.png` | `#media` Item 5 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-cubs-14u.png` |
| `media-table-crew.png` | `#media` Item 6 (`aspect-[16/10]` / `16:9`) | `16:9` (Widescreen · Landscape) | `assets/incoming/midcourt/media-table-crew.png` |
| `leader-devon.png` | `#about` Leader 1 (`aspect-[4/3]`) | `4:3` (TV · Landscape) | `assets/incoming/midcourt/leader-devon.png` |
| `leader-nadia.png` | `#about` Leader 2 (`aspect-[4/3]`) | `4:3` (TV · Landscape) | `assets/incoming/midcourt/leader-nadia.png` |
| `leader-grant.png` | `#about` Leader 3 (`aspect-[4/3]`) | `4:3` (TV · Landscape) | `assets/incoming/midcourt/leader-grant.png` |

---

### 01. Hero Arena Tip-Off (`hero-arena.png`)
- **Section:** Section 01 (`#home` — Hero Showcase Card)
- **Aspect Ratio:** `4:3` (TV · Landscape)
- **Prompt (Nano Banana 3):**
  > Editorial sports photograph inside a high-ceiling indoor basketball fieldhouse at tip-off, low baseline angle looking up across freshly polished light maple hardwood toward two athletic high-school basketball players in unbranded deep navy (`#0B1220`) and crisp white (`#FFFFFF`) uniforms with burnt orange (`#F07A1F`) trim leaping for an orange composite leather basketball under dramatic overhead stadium LED lights. Subtle geometric diamond court markings painted on center court, dark arena steel rafters receding into deep navy atmospheric haze, crisp 1/2000s freeze-frame focus on the ball and fingertips, shallow depth of field blurring spectators along the sideline, zero text, zero brand logos, zero watermarks.

### 02. Foundry Spring Classic (`event-foundry-spring.png`)
- **Section:** Section 02 (`#events` — Tournament Card 1: Foundry Fieldhouse)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Wide editorial sports photograph of an energetic youth and varsity spring basketball tournament game inside a modern 4-court brick-and-steel indoor fieldhouse. A point guard in a clean navy and orange jersey drives hard past a defender along the three-point arc while a certified referee in black-and-white stripes tracks the play from the wing. Warm reflections of court lights on gleaming maple hardwood, dark architectural trusses above, spectators seated on clean retractable bleachers in the background, 35mm documentary color grade in deep navy, slate, chalk white, and warm basketball orange, no readable text or real logos.

### 03. Harborline Summer Showcase (`event-harborline-summer.png`)
- **Section:** Section 02 (`#events` — Tournament Card 2: Harborline Expo Annex)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Elevated wide-angle photograph inside a massive contemporary indoor exhibition hall outfitted with four parallel full-length basketball courts during a summer showcase tournament. Multiple live games unfolding simultaneously under bright symmetric overhead arena light banks, coaches standing along team benches with clipboards, glowing amber game clocks out of focus in the distance, clean navy and slate court dividers, crisp architectural perspective, documentary sports photography, no text overlays, no watermarks, no real brand marks.

### 04. Northspan Fall Run (`event-northspan-fall.png`)
- **Section:** Section 02 (`#events` — Tournament Card 3: Northspan Sports Pavilion)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Dynamic baseline action shot of a fast-break layup during an autumn weekend basketball tournament in a clean contemporary sports pavilion. A guard in an unbranded white jersey with slate and orange side stripes extends toward a clear tempered-glass backboard and orange breakaway rim, crisp white cotton net rippling, two trailing defenders in deep navy slightly motion-blurred behind, rich dark arena backdrop providing strong contrast around the hoop, 50mm f/2.2 sports journalism framing, zero logos or text.

### 05. Midcourt Winter Invitational (`event-winter-invite.png`)
- **Section:** Section 02 (`#events` — Tournament Card 4: Railward Arena)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Atmospheric low-key editorial close-wide shot of a championship basketball court inside a vaulted dark-steel arena moments before finals tip-off. A gleaming orange breakaway rim and crisp white net framed in the upper right third against deep navy arena shadows (`#0B1220`) and crisp volumetric overhead spotlights illuminating polished hardwood and a single basketball resting on the center circle below. High-contrast cinematic documentary look, zero text, zero real arena signage.

### 06. 17U Gold Championship Final (`media-final-reel.png`)
- **Section:** Section 05 (`#media` — Gallery Card 1: Video Storyboard Cover)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Dramatic court-level wide action photograph from a championship final fourth quarter: a 17U guard rising for a contested pull-up jumper from the right elbow over an outstretched defender's hand, intense focus, crisp sweat and jersey texture, packed dark arena bleachers blurred behind, warm leather orange basketball highlighted cleanly against dark navy rafters, shot on 85mm f/2.0 sports telephoto lens, authentic documentary grain, zero text or brand logos.

### 07. 17U Championship Trophy Lift (`media-trophy-17u.png`)
- **Section:** Section 05 (`#media` — Gallery Card 2: Championships)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Joyful documentary sports photograph of a diverse high-school basketball team in matching unbranded deep navy and orange jerseys gathered at midcourt lifting a brushed-steel and dark-walnut championship trophy overhead after winning a tournament final. Authentic celebration, teammates smiling and raising hands, arena spotlights creating crisp rim light on shoulders against a dark fieldhouse interior, 35mm editorial photojournalism, zero text or real brand logos.

### 08. 4-Court Hardwood Floor Panorama (`media-foundry-courts.png`)
- **Section:** Section 05 (`#media` — Gallery Card 3: Venue & Courts)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Architectural wide photograph from an upper concourse walkway looking across four gleaming full-size indoor maple basketball courts laid side-by-side inside a modern steel-framed sports fieldhouse during morning check-in. Teams warming up in neat layup lines, officials conferring near scorer tables with dark navy table skirts, crisp white and burnt orange court lines, balanced overhead lighting, high-craft editorial photography, no text, no real logos.

### 09. Adult Open Overtime Buzzer Beater (`media-ot-buzzer.png`)
- **Section:** Section 05 (`#media` — Gallery Card 4: Video Storyboard Cover)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > High-tension wide sports photograph capturing an adult open-division basketball player releasing a corner three-pointer in overtime as the amber shot-clock edge glows faintly along the glass backboard frame. Teammates on the bench leaning forward in anticipation, crowd out of focus in dark navy shadows, crisp motion freeze on the shooter's follow-through and rising orange ball, 50mm f/2.0 arena documentary photography, zero text or logos.

### 10. 14U Elite Championship Run (`media-cubs-14u.png`)
- **Section:** Section 05 (`#media` — Gallery Card 5: Championships)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Authentic editorial sports photograph of a 14U youth basketball squad huddled tightly around their coach on the sideline during a championship timeout. Coach kneeling at eye level pointing to a clean court diagram on a clipboard, young athletes in unbranded chalk-white and navy jerseys leaning in intently with sweat and determination, polished hardwood foreground, warm overhead fieldhouse lighting, 35mm documentary style, zero brand marks or text.

### 11. Certified Officials & Scorer Table Operations (`media-table-crew.png`)
- **Section:** Section 05 (`#media` — Gallery Card 6: Venue & Operations)
- **Aspect Ratio:** `16:9` (Widescreen · Landscape)
- **Prompt (Nano Banana 3):**
  > Crisp documentary horizontal photograph of a disciplined tournament scorer table and officiating crew during live court action. Two table officials in neat dark navy polos operating a clean physical tabletop scoreboard controller and paper scoresheet while a striped referee signals a live play on the maple court just beyond them. Sharp focus on the operational desk and clock buttons, blurred court motion behind, cool slate and warm orange highlights, no text overlays or real logos.

### 12. Leadership Portrait — Devon Carter (`leader-devon.png`)
- **Section:** Section 06 (`#about` — Leadership Card 1: Tournament Director)
- **Aspect Ratio:** `4:3` (TV · Landscape)
- **Prompt (Nano Banana 3):**
  > Editorial environmental portrait framed horizontally (`4:3`) with comfortable headroom: a confident Black man in his late 30s wearing a clean unbranded deep navy athletic quarter-zip and lanyard, holding a basketball under one arm while standing calmly at courtside inside an indoor arena. Soft natural rim lighting from overhead court LEDs, dark slate rafters and warm maple hardwood softly blurred in the background, warm authentic expression, shot on 85mm f/2.2 lens, zero logos or text.

### 13. Leadership Portrait — Nadia Solis (`leader-nadia.png`)
- **Section:** Section 06 (`#about` — Leadership Card 2: Director of Officials & Rules)
- **Aspect Ratio:** `4:3` (TV · Landscape)
- **Prompt (Nano Banana 3):**
  > Editorial environmental portrait framed horizontally (`4:3`) with comfortable headroom: a poised Hispanic woman in her mid-30s wearing a tailored dark slate athletic jacket and clean whistle lanyard resting around her neck, holding a schedule clipboard beside a sunlit indoor fieldhouse court corridor. Crisp focus on her eyes and calm leadership posture, out-of-focus basketball hoops and warm wood floor in the background, 85mm f/2.2 documentary lighting, zero logos or text.

### 14. Leadership Portrait — Grant Okafor (`leader-grant.png`)
- **Section:** Section 06 (`#about` — Leadership Card 3: Partnerships & Concourse Lead)
- **Aspect Ratio:** `4:3` (TV · Landscape)
- **Prompt (Nano Banana 3):**
  > Editorial environmental portrait framed horizontally (`4:3`) with comfortable headroom: a seasoned sports partnerships lead in his late 40s wearing a crisp dark charcoal polo with an arena staff lanyard, arms folded comfortably while standing near the baseline of a polished indoor basketball arena. Balanced editorial lighting, subtle warm orange reflection from the court floor against deep navy arena shadows, 85mm f/2.2 photography, zero logos or text.

---

## Optional Video Prompts (Google Flow)

> Strictly conforms to Google Flow constraints (`16:9` landscape or `9:16` vertical only; **Start frame + End frame** or **Single reference photo**).

### V1. Hero Arena Tip-Off Ambient Loop (`clips/hero-arena-loop.mp4`)
- **Section:** Section 01 (`#home` — Optional Ambient Hero Reel)
- **Aspect Ratio:** `16:9` (Landscape)
- **Mode:** **Start frame + End frame**
- **Start Frame Prompt (`16:9`):**
  > Low-angle wide cinema frame on the center circle of a dark indoor basketball arena before tip-off. A single composite orange leather basketball rests squarely on polished maple hardwood beneath a pool of cool overhead spotlighting, deep navy empty bleachers receding into shadow, calm stillness, 35mm cinema still, zero text or logos.
- **End Frame Prompt (`16:9`):**
  > Same low-angle wide cinema camera position seconds later during live tip-off: two unbranded navy-and-white basketball players suspended mid-air reaching for the rising orange basketball at the peak of the jump, court lights flaring subtly on the glass rafters, packed sideline energy in soft bokeh, 35mm cinema still, zero text or logos.
- **Motion / Transition Prompt (Google Flow):**
  > Smooth 5-second 24fps steadycam dolly forward from the resting center-court basketball as arena house lights brighten slightly and players step into frame, transitioning cleanly into a dramatic upward tilt following the opening tip-off jump in subtle slow motion. Keep lighting grounded, realistic wood floor reflections, zero artificial camera shake, zero text or graphics.

### V2. Vertical Buzzer-Beater Highlight Clip (`clips/highlight-reel-vertical.mp4`)
- **Section:** Section 05 (`#media` — Optional Vertical Storyboard Highlight)
- **Aspect Ratio:** `9:16` (Vertical / Mobile)
- **Mode:** **Single reference photo**
- **Reference Frame Prompt (`9:16`):**
  > Vertical (`9:16`) court-level sports photograph looking upward from beneath the baseline toward a clear tempered-glass backboard and burnt orange breakaway rim as an orange basketball arcs smoothly through the top third of the frame against deep navy arena ceiling trusses and bright LED stadium lights, crisp white net still below, zero text or logos.
- **Motion Prompt (Google Flow):**
  > 4-second high-frame-rate (120fps feel) slow-motion clip starting from the reference frame: the spinning orange basketball drops cleanly through the orange rim without touching iron, whipping the crisp white cotton net upward in a sharp swish while arena spotlights catch faint dust motes in the air. Subtle locked-off low-angle camera micro-drift, natural arena physics, zero text overlays.
