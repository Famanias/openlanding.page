# H-Town Jam — Google Flow Master Asset Prompts (Nano Banana 3 & Video)

> **Purpose:** Single master prompt sheet for visualizing every photography and motion beat of the **H-Town Jam** (`htown-jam`) basketball tournament landing page template on `openlanding.page` before locking visual production.
>
> **Save location in target repo (when generated):**
> - Still images → `assets/incoming/htown-jam/<filename>.png`
> - Optional video clips → `assets/incoming/htown-jam/clips/<filename>.mp4`
> - Process stills with: `npm run images -- htown-jam` (writes `800w` & `1600w` `.webp` + `.avif` to `public/templates/htown-jam/` and updates `src/app/(htown-jam)/htown-jam/assets.generated.ts`).

---

## Global Style Preamble (Included in Every Prompt)

- **Setting:** Modern Houston, Texas indoor basketball arenas and championship gymnasiums (polished honey-maple hardwood courts, deep arena navy shadows `#0B1220`, cool overhead arena LEDs mixed with warm amber rim highlights `#F07A1F`, subtle chalk dust in overhead light beams).
- **Camera & Look:** Editorial sports documentary photography shot on a 35mm full-frame camera (`35mm`, `50mm`, and `85mm` prime lenses), crisp shutter freeze (`1/1000s` for action, `f/2.0` shallow depth of field for portraits/huddles), natural filmic contrast, rich shadows, authentic sweat and hardwood reflections.
- **Color Discipline:** Deep arena navy shadows (`#0B1220`), slate steel tones (`#131E33`, `#4E5D75`), crisp chalk white jerseys/court lines (`#F2F4F7`, `#FFFFFF`), and warm basketball leather / hardwood orange highlights (`#F07A1F`). Avoid neon magenta, purple glows, or bright red jersey accents.
- **Strict Exclusions:** No readable text, no watermarks, no real NBA/NCAA/Nike/Adidas logos, no distorted hands or extra basketballs, no AI glossy CGI look.

---

## Asset Inventory Table

| # | Filename | Target Section | Asset Type | Exact Google Flow Ratio | Usage & Orientation |
|---|---|---|---|---|---|
| 01 | `hero-tipoff.png` | `#home` Hero Stage | Image (Nano Banana 3) | `16:9` | Full-bleed arena tip-off backdrop (LCP image) |
| 02 | `event-spring-classic.png` | `#events` Calendar Card 1 | Image (Nano Banana 3) | `3:2` | Bayou City Spring Classic — Mi3 Center action |
| 03 | `event-summer-showcase.png` | `#events` Calendar Card 2 | Image (Nano Banana 3) | `3:2` | Space City Summer Showcase — NRG Annex full court |
| 04 | `event-fall-run.png` | `#events` Calendar Card 3 | Image (Nano Banana 3) | `3:2` | Gulf Coast Fall Run — fast-break drive |
| 05 | `event-winter-invite.png` | `#events` Calendar Card 4 | Image (Nano Banana 3) | `3:2` | H-Town Winter Invitational — championship net & scoreboard |
| 06 | `media-dunk-highlight.png` | `#media` Gallery #1 (Action) | Image (Nano Banana 3) | `4:3` | Rim-level fast-break finish under arena lights |
| 07 | `media-trophy-lift.png` | `#media` Gallery #2 (Championships) | Image (Nano Banana 3) | `4:3` | Youth & high school squad celebrating with silver trophy |
| 08 | `media-coach-clipboard.png` | `#media` Gallery #3 (Action) | Image (Nano Banana 3) | `3:2` | Timeout huddle with coach drawing out-of-bounds play |
| 09 | `media-crowd-bleachers.png` | `#media` Gallery #4 (Crowd & Culture) | Image (Nano Banana 3) | `16:9` | Packed Houston bleachers during Sunday championship OT |
| 10 | `media-reel-cover-1.png` | `#media` Gallery #5 (Video Reel Poster) | Image (Nano Banana 3) | `9:16` | Vertical highlight reel poster — crossover at the top of the key |
| 11 | `media-reel-cover-2.png` | `#media` Gallery #6 (Video Reel Poster) | Image (Nano Banana 3) | `9:16` | Vertical highlight reel poster — buzzer-beater jump shot arc |
| 12 | `about-huddle.png` | `#about` Mission & Story | Image (Nano Banana 3) | `4:5` | Pre-game hands-in team circle at center court |
| 13 | `leader-marcus.png` | `#about` Organizer Portrait 1 | Image (Nano Banana 3) | `3:4` | Marcus Vance — Tournament Director courtside portrait |
| 14 | `leader-elena.png` | `#about` Organizer Portrait 2 | Image (Nano Banana 3) | `3:4` | Elena Morales — Operations Lead with arena backdrop |
| 15 | `leader-derrick.png` | `#about` Organizer Portrait 3 | Image (Nano Banana 3) | `3:4` | Derrick Okafor — Head of Officiating portrait |
| 16 | `leader-tasha.png` | `#about` Organizer Portrait 4 | Image (Nano Banana 3) | `3:4` | Tasha Brooks — Sponsorship & Community Director portrait |
| 17 | `vendor-concourse.png` | `#vendors` Vendor Concourse Feature | Image (Nano Banana 3) | `16:9` | Bustling tournament arena concourse with gear booths & fans |
| V1 | `hero-arena-loop.mp4` | Optional Hero Ambient Loop | Video (Start + End Frame) | `16:9` | Slow cinematic dolly across lit empty-to-live hardwood court |
| V2 | `highlight-reel-vertical.mp4` | Optional Media Reel Modal | Video (Single Reference Photo) | `9:16` | Slow-motion game-winning jumper arc & swish |

---

## Section-by-Section Image Prompts (Nano Banana 3)

### 01. `hero-tipoff.png` — Hero Full-Bleed Backdrop
- **Aspect Ratio:** `16:9` (Widescreen — Landscape)
- **Where Used:** `#home` Hero Stage (`priority` LCP image; left 45% carries display headline overlay so composition weights action cleanly to center-right)
- **Prompt:**
  > Editorial sports documentary wide-angle photograph inside a packed modern Houston, Texas basketball arena at tip-off, shot on a 35mm lens at f/2.8 and 1/1000s shutter. Two athletic high-school basketball players in clean unbranded navy-and-white and charcoal-and-orange jerseys leap at center court reaching for a leather basketball suspended high in a shaft of dramatic overhead arena light. The action is composed slightly right of center, leaving deep arena navy shadows and softly blurred bleachers on the left third for clean headline contrast. Gleaming polished honey-maple hardwood reflects the overhead LED beams and warm amber scoreboard glow. Authentic sports photography grain, sharp motion freeze on the ball and fingertips, no text, no readable numbers or logos, no watermarks, no CGI gloss.

### 02. `event-spring-classic.png` — Bayou City Spring Classic
- **Aspect Ratio:** `3:2` (Photo — Landscape)
- **Where Used:** `#events` Upcoming Tournament Card 1 (`Bayou City Spring Classic`)
- **Prompt:**
  > Editorial basketball tournament photograph in a bright Houston multi-court gymnasium, shot on a 50mm f/2.2 lens at 1/1000s. A youth point guard drives hard around a high ball screen on gleaming polished maple hardwood, leather basketball tucked low, defender sliding laterally in crisp athletic stance. Clean unbranded navy and chalk-white jerseys, blurred spectators seated on tiered bleachers in the background, warm sunlight clerestory windows blending with overhead arena LEDs. Crisp documentary realism, natural skin tones, sharp sneakers gripping the painted key, no text, no brand logos, no watermarks.

### 03. `event-summer-showcase.png` — Space City Summer Showcase
- **Aspect Ratio:** `3:2` (Photo — Landscape)
- **Where Used:** `#events` Upcoming Tournament Card 2 (`Space City Summer Showcase`)
- **Prompt:**
  > Elevated wide sports photograph from the upper baseline inside a large Houston convention-center basketball venue hosting a summer showcase tournament, shot on a 35mm lens. Four parallel tournament hardwood courts stretch across the hall filled with active games, college coaches and scouts sitting courtside on folding chairs with notebooks, warm amber scoreboard reflections on polished wood floors, deep navy steel roof trusses overhead. Authentic documentary light, crisp depth, rich atmosphere, no readable text or sponsor signage, no logos, no watermarks.

### 04. `event-fall-run.png` — Gulf Coast Fall Run
- **Aspect Ratio:** `3:2` (Photo — Landscape)
- **Where Used:** `#events` Upcoming Tournament Card 3 (`Gulf Coast Fall Run`)
- **Prompt:**
  > Dynamic courtside action photograph of a fast-break layup during an intense competitive basketball tournament game in Houston, shot low from the baseline on a 35mm lens at 1/1250s. An athletic wing player rises toward the glass backboard with an orange leather basketball extended, rim and white nylon net illuminated by overhead spotlights against a dark arena navy upper deck. Subtle hardwood reflections, crisp sweat detail, unbranded matte navy and white uniforms, authentic photojournalism aesthetic, no text, no logos, no watermarks.

### 05. `event-winter-invite.png` — H-Town Winter Invitational
- **Aspect Ratio:** `3:2` (Photo — Landscape)
- **Where Used:** `#events` Upcoming Tournament Card 4 (`H-Town Winter Invitational`)
- **Prompt:**
  > Moody editorial photograph of a championship basketball rim, pristine white braided nylon net, and translucent glass backboard framed against a dark arena navy ceiling with warm orange-gold spotlight halos and soft bokeh arena lights in the distance. Shot on an 85mm f/1.8 prime lens, crisp focus on the steel rim and clean net weave, subtle chalk dust particles floating in the beam. Quiet post-buzzer championship atmosphere, no text, no scoreboard numbers, no logos, no watermarks.

### 06. `media-dunk-highlight.png` — Media Gallery: Rim-Level Finish
- **Aspect Ratio:** `4:3` (TV — Landscape)
- **Where Used:** `#media` Gallery Grid Item 1 (`Game Action` filter)
- **Prompt:**
  > High-energy sports photograph captured from a courtside angle looking up toward the basket as an adult open-run basketball player elevates for a two-handed dunk in a dramatic Houston arena. Crisp orange leather basketball meeting the rim, white nylon net rippling, deep arena navy background with out-of-focus cheering crowd and warm rim lighting along the player's shoulders. Shot at 1/1600s on a 50mm lens, authentic filmic contrast, unbranded minimalist dark slate uniform, no text, no logos, no watermarks.

### 07. `media-trophy-lift.png` — Media Gallery: Championship Trophy Celebration
- **Aspect Ratio:** `4:3` (TV — Landscape)
- **Where Used:** `#media` Gallery Grid Item 2 (`Championships` filter)
- **Prompt:**
  > Joyful editorial documentary photograph of a diverse youth basketball team in matching unbranded navy-and-white jerseys huddled at center court holding up a polished brushed-silver championship cup trophy under bright arena spotlights. Genuine smiles, raised fists, hardwood court shining below, teammates and proud parents cheering in softly blurred bleachers behind them. Shot on a 35mm f/2.0 lens, warm authentic color grade with deep navy shadows and golden-orange rim highlights, no text on trophy or jerseys, no brand logos, no watermarks.

### 08. `media-coach-clipboard.png` — Media Gallery: Timeout Strategy Huddle
- **Aspect Ratio:** `3:2` (Photo — Landscape)
- **Where Used:** `#media` Gallery Grid Item 3 (`Game Action` filter)
- **Prompt:**
  > Close editorial sports photograph of a focused basketball coach kneeling on one knee during a fourth-quarter timeout huddle, pointing to court diagrams drawn on a dry-erase tactical board while five attentive players in unbranded slate-navy jerseys lean in tightly around him. Shallow depth of field on an 85mm f/2.0 lens, warm overhead gym light catching beads of sweat and the polished maple floor, arena benches blurred behind. Documentary realism, no legible text or logos, no watermarks.

### 09. `media-crowd-bleachers.png` — Media Gallery: Packed Sunday Finals Crowd
- **Aspect Ratio:** `16:9` (Widescreen — Landscape)
- **Where Used:** `#media` Gallery Grid Item 4 (`Crowd & Culture` filter)
- **Prompt:**
  > Cinematic wide documentary photograph looking across a packed Houston basketball arena sideline during a Sunday overtime championship game. Diverse families, teammates, and local Houston fans on their feet reacting to a big play, soft amber and navy ambient arena lighting, foreground court edge and orange basketball on the scorer's table slightly out of focus. Authentic candid energy, natural film grain, 35mm lens, no readable signs, no logos, no watermarks.

### 10. `media-reel-cover-1.png` — Video Reel Poster 1: Top-of-Key Crossover
- **Aspect Ratio:** `9:16` (Stories — Portrait)
- **Where Used:** `#media` Gallery Video Reel Card 1 + Reference frame for Video V2 option
- **Prompt:**
  > Vertical 9:16 editorial sports action photograph from a low floor-level angle of a quick point guard executing a sharp crossover dribble at the top of the three-point arc inside a dramatically lit Houston basketball arena. Leather basketball hovering inches off gleaming honey-maple hardwood, sneakers planting with kinetic energy, deep arena navy upper deck with warm orange-gold spotlight flares behind. Shot on a 50mm f/2.0 lens at 1/1250s, unbranded matte navy uniform, crisp motion freeze, no text, no logos, no watermarks.

### 11. `media-reel-cover-2.png` — Video Reel Poster 2: Buzzer-Beater Arc
- **Aspect Ratio:** `9:16` (Stories — Portrait)
- **Where Used:** `#media` Gallery Video Reel Card 2 + Single Reference Photo for Video V2
- **Prompt:**
  > Vertical 9:16 dramatic sports photograph from behind the shooter's shoulder looking up toward the illuminated glass backboard and rim as a clean orange leather basketball arcs mid-flight toward the hoop in the final second of a Houston tournament game. Deep arena navy ceiling rafters, crisp overhead spotlights cutting through subtle gym haze, silhouetted outstretched defender hand below. Shot on an 85mm f/2.0 lens, cinematic editorial sports grade, no text, no clock digits, no logos, no watermarks.

### 12. `about-huddle.png` — About Us: Center-Court Hands-In Circle
- **Aspect Ratio:** `4:5` (Social — Portrait)
- **Where Used:** `#about` Story & Houston Community Section
- **Prompt:**
  > Intimate vertical 4:5 editorial sports photograph from a slightly elevated angle looking down at a diverse Houston youth basketball squad and their coach stacking hands together in a pre-game circle right over the center-court hardwood line. Warm overhead arena light highlighting the rich wood grain, unbranded navy-and-chalk jerseys, genuine unity and focus before tip-off. Shot on a 35mm f/2.0 lens, natural documentary tones, no text, no brand marks, no watermarks.

### 13. `leader-marcus.png` — Leadership Portrait: Marcus Vance (Founder & Tournament Director)
- **Aspect Ratio:** `3:4` (Portrait — Portrait)
- **Where Used:** `#about` Leadership Card 1
- **Prompt:**
  > Authentic editorial portrait photograph of a confident Black man in his late 30s, basketball tournament director, wearing a clean unbranded deep-navy quarter-zip athletic pullover with a subtle whistle lanyard, standing courtside inside an empty softly lit Houston basketball arena. Warm amber backlight from distant arena beams, polished maple court and bleachers softly out of focus behind him. Shot on an 85mm f/1.8 lens, natural skin texture, warm approachable expression, no text, no logos, no watermarks.

### 14. `leader-elena.png` — Leadership Portrait: Elena Morales (Operations & Venue Lead)
- **Aspect Ratio:** `3:4` (Portrait — Portrait)
- **Where Used:** `#about` Leadership Card 2
- **Prompt:**
  > Authentic editorial portrait photograph of a composed Latina woman in her early 30s, sports operations lead, wearing a tailored dark-slate coach jacket over a crisp white crew tee, holding a matte clipboard courtside in a modern Houston basketball arena. Soft overhead daylight mixed with warm arena highlights, blurred multi-court gymnasium in background. Shot on an 85mm f/1.8 lens, confident friendly expression, natural documentary realism, no text, no logos, no watermarks.

### 15. `leader-derrick.png` — Leadership Portrait: Derrick Okafor (Head of Officiating)
- **Aspect Ratio:** `3:4` (Portrait — Portrait)
- **Where Used:** `#about` Leadership Card 3
- **Prompt:**
  > Authentic editorial portrait photograph of a seasoned West African-American man in his mid-40s, head basketball officiating coordinator, wearing a clean charcoal athletic polo, standing near the scorer's table in a Houston arena with warm wood bleachers softly blurred behind him. Calm authoritative demeanor, natural overhead gym lighting with soft rim light, shot on an 85mm f/1.8 lens, crisp documentary quality, no text, no logos, no watermarks.

### 16. `leader-tasha.png` — Leadership Portrait: Tasha Brooks (Sponsorship & Community Director)
- **Aspect Ratio:** `3:4` (Portrait — Portrait)
- **Where Used:** `#about` Leadership Card 4
- **Prompt:**
  > Authentic editorial portrait photograph of a warm, energetic Black woman in her mid-30s, community and sponsorship director, wearing a crisp off-white structured overshirt over a navy knit top inside a sunlit Houston basketball arena concourse with hardwood courts visible through glass behind her. Natural candid smile, 85mm f/1.8 shallow depth of field, cohesive navy-and-warm-amber color palette, no text, no logos, no watermarks.

### 17. `vendor-concourse.png` — Vendor Concourse Feature
- **Aspect Ratio:** `16:9` (Widescreen — Landscape)
- **Where Used:** `#vendors` Vendor Opportunities Banner
- **Prompt:**
  > Wide editorial documentary photograph of a vibrant indoor basketball tournament concourse in Houston between games. Clean minimalist pop-up vendor booths displaying athletic apparel, custom sneakers, and sports recovery stations with sleek navy table drapes, families and young athletes walking past with gym bags, warm overhead architectural lighting and polished concrete floors leading toward open basketball court doors in the background. Shot on a 35mm f/2.8 lens, crisp authentic atmosphere, no readable text or brand names, no logos, no watermarks.

---

## Optional Google Flow Video Prompts (16:9 & 9:16 Only)

### V1. `hero-arena-loop.mp4` — Arena Hardwood Tip-Off Atmospheric Loop
- **Aspect Ratio:** `16:9` (Landscape)
- **Mode:** **Start frame + End frame**
- **Start Frame Prompt (`16:9`):**
  > Wide 16:9 cinematic still from low courtside inside a dark-navy Houston basketball arena moments before tip-off. Overhead arena spotlights illuminate an empty center-court jump circle on gleaming honey-maple hardwood, a single orange leather basketball resting dead-center on the painted circle, gentle chalk dust drifting in warm amber light beams, dark bleachers blurred in deep shadow. No text, no logos.
- **End Frame Prompt (`16:9`):**
  > Wide 16:9 cinematic still from a slightly elevated center-court angle inside the same Houston basketball arena as players step into the jump circle, referees toss the orange leather basketball upward into the spotlight beam, and full court LEDs flare brightly across the polished maple hardwood and packed background bleachers. No text, no logos.
- **Motion / Transition Prompt:**
  > Smooth, steady 5-second cinematic camera dolly rising gently from low floor level at the center-court basketball into an elevated mid-court framing as overhead arena spotlights brighten, subtle dust motes drift across the beams, and two players stride cleanly into the jump circle for tip-off. Natural 24fps filmic motion blur, zero camera shake, seamless contrast consistency.

### V2. `highlight-reel-vertical.mp4` — Vertical Championship Swish Clip
- **Aspect Ratio:** `9:16` (Vertical / Mobile)
- **Mode:** **Single reference photo**
- **Reference Image:** `media-reel-cover-2.png` (`9:16` — Buzzer-Beater Arc above)
- **Motion Prompt:**
  > Smooth 4-second 120fps slow-motion continuation from the reference frame: the orange leather basketball rotates cleanly along its high parabolic arc toward the glass backboard, drops cleanly through the center of the steel rim, snapping the crisp white braided nylon net upward in a clean swish while the background arena crowd begins jumping to their feet in shallow-focus bokeh. Subtle handheld sports-broadcast micro-follow, zero morphing artifacts, no text overlays.
