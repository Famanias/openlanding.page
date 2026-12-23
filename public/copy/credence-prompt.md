# Credence: stop paying extra interest for credit report errors

Build an isolated Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 landing page at `/templates/credence` for **Credence**, a fictional US credit repair company. Mobile-first. The only runtime dependency beyond React is `lucide-react`. All code stays inside `src/app/(credence)/`. No photos, no external requests.

## Central idea

Three bureaus keep three versions of you, so the page lays them over each other, and the errors are what won't line up. Three report sheets start side by side (off both edges on phones) and, using `mix-blend-mode: multiply`, slide into register as the visitor scrolls. Matching text prints as one crisp line; mismatched text overprints and gets flagged. Those flagged lines become the grid of disputable items, then the disputes in the portal preview.

## Visual system

- **Palette (exactly eight, tints only through `color-mix()`):** navy `#0F1C2E`, paper `#F4F7F8`, surface `#FFFFFF`, slate `#4B5B6D`, hairline `#D3DBE2`, emerald `#0A7A54` (actions and confirmed results on light), mint `#62D6A8` (the same accent on navy), alert `#B5332A` (low score bands and form errors only, nowhere else).
- **Type:** Libre Franklin for everything, weights 400 to 680, tight tracking on headings. Spline Sans Mono only inside report sheets, bureau values and letters. H1 `clamp(2.375rem, 1.35rem + 4vw, 4.5rem)`.
- **Shape:** 6px controls, 10px panels. Hairline rules instead of card boxes where possible.
- **Logo:** three offset report sheets sliding into register, the front one solid mint.

## Sections, in order

1. **Sticky header:** logo, click-to-call number, one "Start audit" button, and a 2px scroll progress line.
2. **Hero on navy:** the headline "Stop paying extra interest for credit report errors.", one sentence of support, and the four-step quiz: goal, score range, items (multi-select, "I'm not sure" clears the rest), then name, email, optional mobile and an unticked, optional SMS consent box. Under it: "Zero impact on your score. These questions don't pull your credit." The three-bureau trust bar is a row of folder tabs attached to the paper section below.
3. **Cost calculator:** Mortgage / New car / Used car, a score slider (500 to 800, banded track) and an amount slider. Show extra monthly and lifetime interest against a 720 score, two interest bars, both APRs, and the dated rate source. The quiz goal and score range preset it.
4. **What we challenge:** the pinned overlay scene, then six items (collections, late payments, charge-offs, medical bills, inquiries, identity errors), each labelled Inaccurate, Outdated or Can't be verified, with all three bureau values and the odd one marked. Close with: accurate, current, verifiable items stay.
5. **Process on navy:** Compare, Dispute, Track, beside a client portal with bureau filters and a day slider. Statuses are In dispute, Deleted and Verified, and at least one dispute must end Verified.
6. **Proof:** goal tabs with day-by-day approval timelines, and a stack of three redacted result letters. Label every one as a sample. No bureau logos or letterheads.
7. **FAQ** (seven objections, including "Can't I do this myself for free?" answered yes), **final CTA**, a **phone-only bottom bar** (Start audit, Call, Text) that hides while the quiz is on screen, and a **footer** with the self-dispute right, no-guarantee, payment, cancellation and non-affiliation disclosures.

## Logic (pure, unit-tested)

- `calculator/loan.ts`: amortised payment, score tiers, comparison with 720. Never negative, never rises as the score rises. Below the mortgage table's 620 floor, use the lowest band and say so.
- `overlay/report.ts`: `mismatchOf` returns the bureau that disagrees with the other two; `sheetOffset` reaches exactly 0 at 55% progress.
- `audit/quizState.ts`: step reducer, contact validation (phone required only when SMS is ticked), US phone formatting.
- `portal/disputes.ts`: status by day, counts, bureau filter.

## Motion

Precise: things slide, then lock, with no overshoot. Easing `cubic-bezier(0.16, 1, 0.3, 1)`. The hero plays in CSS before hydration: headline lines rise through masks and two sheets lock in behind the quiz. Buttons wipe and press; segmented controls share one sliding pill; the odd value in each grid item sits out of line until hovered. One rAF scroll listener writes CSS variables and never sets React state. Animate only `transform`, `opacity` and `clip-path` (accordions and errors use `grid-template-rows`).

Under `prefers-reduced-motion`, and without JavaScript, everything is visible, nothing is pinned, and the sheets rest in register with every mismatch flagged.

## Compliance

Never promise a point increase, deletion or approval. State that accurate, current, verifiable items stay. Keep sample proof labelled until it is replaced by documented results. Keep SMS consent separate, optional and unticked. Forms validate in the browser, send nothing, and say so. Have a lawyer review all copy before commercial use.
