---
name: create-landing-template
description: Use when adding a new landing-page template to this openlandingpage repo (a new brand, business or theme for the gallery), or when asked to design, invent or generate a new template, landing page or brand for the gallery.
---

# Create a landing template

## Overview

Every template here is a complete fictional brand with **one central idea that drives the whole page**. A metaphor from the brand's world becomes the page's signature interaction: a climb becomes an altitude meter, clockwork becomes a slide deck, a dish becomes something you turn in 3D. Quality comes from that idea, a complete brand system, and the repo's guardrails. **The bar is in `quality-bar.md`. Read it before Phase 3 and again before Phase 6.** The page must feel alive and premium on every interaction: load, scroll, hover, press, focus, forms and section handoffs. A plain fade-in is not enough. **The motion playbook is in `motion-system.md`. Read it before Phase 3 and again before Phase 6.**

Approval gates are hard. No template code before the brand board is approved.

### Standalone / External Project Mode

If this skill is installed in an external app (outside `Famanias/openlanding.page`, where `scripts/templates.config.ts` and `src/app/(index)/data/templates.ts` do not exist):
- Keep the full concept, local brand board, motion map, TDD logic, and verification bar.
- Skip OpenLandingPage gallery registration steps (`scripts/templates.config.ts`, `src/app/(index)/data/templates.ts`, and `repo-wiring.md`'s 6 gallery registration points), and write the landing page into the host project's own route structure.
- Resolve helper scripts from `<skill-dir>` (either `.claude/skills/create-landing-template` or `.agents/skills/create-landing-template`, depending on where the skill was installed).

## Scratch folder

Everything that isn't part of the template goes in **`.openlanding-page/<slug>/`**. Git, Vercel, TypeScript and ESLint all ignore it.

```
.openlanding-page/<slug>/
  board/        the brand board (index.html), served locally
  shots/        screenshots and contact sheets
  lighthouse/   Lighthouse reports
  media/        generation scripts, API responses, extracted video frames
  scratch/      any other helper scripts or temporary configs
```

Template code lives only where `repo-wiring.md` puts it.

## Workflow

### Phase 1: Recon (silent)
- In the OpenLandingPage gallery repo, list the existing templates (`scripts/templates.config.ts`, `src/app/(index)/data/templates.ts`) and skim their `DESIGN.md` files so the new template does not repeat a palette, font pairing, or signature mechanic. In **Standalone / External Project Mode**, inspect the host project's existing routes, theme tokens, and design conventions instead.
- Run `node <skill-dir>/media/detect-keys.mjs` (where `<skill-dir>` is `.claude/skills/create-landing-template` or `.agents/skills/create-landing-template`). It reports which image and video API keys exist, by name only.
- Read `node_modules/next/dist/docs/` for anything you'll touch (see AGENTS.md). This is Next.js 16.

### Phase 2: Ask
Ask the questions in `questions.md`: at most two rounds, one topic at a time, each with a "you decide" option. Word question 9 (images and video: who generates them) from the key-detection result, following `media.md`. If the user says "invent it", decide and say what you decided.

### Phase 3: Concept (in chat)
Send a single short message containing:
- the brand name and the one-line story;
- **the central idea → the signature mechanic** (one sentence: "X, so the page does Y");
- the section list;
- the mood in five words;
- **the motion identity:** the personality, its two verbs, and the one signature moment (`motion-system.md` §1);
- what this template shows that the gallery doesn't have yet.

Get a yes before moving on.

### Phase 4: Brand board (local page, hard gate)
1. Copy `brand-board/board.html` to `.openlanding-page/<slug>/board/index.html` and fill every section. The page shows:
   - the logo, as both a lockup and a mark, on light and dark, and at favicon sizes;
   - the slogan or motto and voice samples;
   - the palette with its roles (the page computes the contrast ratios);
   - the typography, using the real Google Fonts with a size scale;
   - imagery and texture direction;
   - the signature mechanic, sketched;
   - the motion identity: easing curves drawn and demonstrated live, the duration scale, and one live demo each of a reveal, a button hover/press and a card hover;
   - the identity applied to UI (nav, hero, button, card).

   Draw the logo as inline SVG, using no stock images and nothing copied. When you're done, `grep -c "{{" index.html` must print `0`.
2. Serve it with `node <skill-dir>/brand-board/serve.mjs .openlanding-page/<slug>/board` (where `<skill-dir>` is `.claude/skills/create-landing-template` or `.agents/skills/create-landing-template`). Give the user the printed URL.
3. Iterate on their feedback until they say it's approved. **No template code before approval.** The approved board is the source of truth for the brand.

### Phase 5: Write the design docs
Write these before building:
- **`src/app/(<slug>)/<slug>/DESIGN.md`:** the spec, with sections for Requirements, Concept, Palette, Type, Layout, the mechanic, Motion, Signature details, Do/Don't, Files and Imagery. **The Motion section holds the motion identity, the tokens and the completed motion map** (`motion-system.md` §1, §2, §9). No empty cells.
- **`docs/image-video-prompts/<slug>.md`:** the image and video prompts, following `media.md`.
- **`PROMPT.md`:** the copyable rebuild brief. Write it after the build so it matches.

### Phase 6: Build, and generate media in parallel
- **Structure and registration:** in the OpenLandingPage gallery repo, follow `repo-wiring.md` for the folder layout, the build order and the **six registration points**. In **Standalone / External Project Mode**, follow the host project's route/component layout and skip gallery registration (`scripts/templates.config.ts`, `src/app/(index)/data/templates.ts`, and `repo-wiring.md`'s 6 gallery registration points).
- **Gallery date and download:** in the gallery repo, append the gallery item with a literal `createdAt: "YYYY-MM-DD"`, ship a readable vanilla `public/downloads/<slug>.html`, set `hasDownload: true`, and run its `file://` smoke test per `repo-wiring.md`. In standalone mode, ship a standalone HTML export only if the user asked for one.
- **Media:** if the agent is generating it, follow `media.md` §4b (confirm the cost first). Otherwise, hand the prompts to the user now and keep building on placeholders.
- **Logic first, tested:** logic modules (state machines, progress maths, motion maths, validation) are pure functions with tests beside them. **REQUIRED SUB-SKILL:** superpowers:test-driven-development.
- **Motion is built with the sections, not sprinkled on afterwards:** create the `motion/` primitives and the motion tokens before the first section (`repo-wiring.md` build order), and give each section its row of the motion map as you write it. Follow `motion-system.md` for reveals, load choreography, scroll behaviour, interaction states and ambient life.
- **Specialist skills:** for 3D, use webgpu-threejs-tsl. For scroll-scrubbed video, use scroll-world. For motion polish and audit, use improve-animations, and use animate-ui or impeccable's animate guidance where they help. Before finishing, audit the motion with improve-animations.

### Phase 7: Verify
Run each of these and read the output:
- `npm run check`
- `npm test`
- `npx tsc --noEmit`
- `npx playwright test` (with a new `tests/e2e/<slug>.spec.ts`)

**Motion check (not optional).** Open the running page and actually scroll, hover, press and tab through it. Walk the motion map row by row and confirm every cell is implemented. Then check:
- the hero sequence plays with no flash of hidden content and CLS 0;
- reveals vary by role and sections visibly hand off to each other;
- every button, card, input, menu, tab and the form success has its hover/focus/press/loading/success behaviour;
- scroll stays smooth (no long frames in a Performance trace on a throttled CPU);
- with `prefers-reduced-motion: reduce`, and with JavaScript disabled, all content is visible and the page looks finished;
- on a 390 px touch viewport nothing depends on hover.

Screenshot the page at 1440×900 and 390×844 into `.openlanding-page/<slug>/shots/` and compare it with the brand board. Also capture mid-scroll frames (25%, 50%, 75%) to confirm the scroll-linked scenes are doing something. Run mobile Lighthouse with its report saved to `.openlanding-page/<slug>/lighthouse/`: performance at least 90, accessibility at least 95, best practices 100.

### Phase 8: Hand off
Report:
- what was built;
- the decisions you made;
- the media status: generated and processed, or the prompts and filenames still waiting on the user, with the processing step from `media.md` §5.

Don't deploy or commit unless asked.

## Red flags: stop and go back

| Thought | Reality |
|---|---|
| "The brief is clear, skip the board" | The board is where the user sees the brand. Always show it. |
| "One `page.tsx` with everything is fine" | That's what makes a template thin. Split it into sections, brand, the mechanic and forms. |
| "A gradient hero and three feature cards" | No mechanic, no concept. Go back to Phase 3. |
| "Tests later" | The mechanic's logic gets a test first. |
| "A fade-in on scroll is enough motion" | That's the static look the user rejected. Use the reveal vocabulary, load choreography, scroll scenes and hover states in `motion-system.md`. |
| "I'll add animations at the end" | Motion shapes layout and markup (masks, wrappers, sticky stages). Build the primitives first and give each section its motion-map row as you write it. |
| "Hover is just a colour change" | Cards lift, glow or tilt, buttons wipe and press, and nav indicators slide. |
| "Animate it everywhere equally" | One signature moment, with quieter support. Intensity follows importance. |
| "Hide it in CSS until the JS reveals it" | Hide only under `prefers-reduced-motion: no-preference`, with a `noscript` override. Otherwise no-JS and reduced-motion users see a blank page. |
| "Images can wait, skip the placeholders" | Use the labelled placeholder `Picture` from day one, and write the prompts. |
| "I'll just generate everything with the key I found" | Ask who generates. Confirm the cost before the first paid call. |
| "I'll drop this helper script in `scripts/`, `.superpowers/` or the root" | Scratch files go in `.openlanding-page/<slug>/`. |
