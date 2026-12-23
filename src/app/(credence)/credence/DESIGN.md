# Credence: design notes

Dependencies: `npm i lucide-react`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

Three bureaus keep three versions of you, so the page lays them over each other, and the errors are what won't line up.

The sheets recur: in the logo, behind the quiz, as the hero's folder tabs, in the pinned scene, and in the letter stack.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| navy | `#0F1C2E` | dark ground, text on light |
| paper | `#F4F7F8` | page |
| surface | `#FFFFFF` | sheets, panels |
| slate | `#4B5B6D` | secondary text |
| hairline | `#D3DBE2` | rules, control borders |
| emerald | `#0A7A54` | actions and confirmed results on light |
| mint | `#62D6A8` | the accent on navy |
| alert | `#B5332A` | low score bands and form errors only |

## Type

Libre Franklin throughout. Spline Sans Mono only for report data: sheets, bureau values, letters.

## The mechanic

- `ScrollEngine` turns scroll through `.crd-track` (260svh) into 0..1 and writes `--o` on each sheet: -1, 0 and 1 at the start, all 0 at 55%.
- Sheets use `mix-blend-mode: multiply`. Identical text overlaps exactly and stays sharp; different text overprints. The bureau tabs sit at different positions so all three stay readable.
- At 57% `data-phase` becomes 2 and the six flags wipe in.
- The server-rendered markup is already the finished state.

`AuditContext` carries quiz answers down the page: goal and score range set the calculator, chosen items are marked in the grid.

## Motion

Personality: precise. Verbs: slide, lock. Signature moment: the sheets locking into register.

| Element | Enter | Scroll-linked | Hover / focus | Press / state | Exit / handoff |
|---|---|---|---|---|---|
| Header | static, for instant contact access | progress line, logo compresses | link underline withdraws | CTA press | stays |
| Hero | masked headline, copy rise, sheets lock behind the quiz | none, so the quiz stays still | choices wash from the left | press scale | tabs join the paper section |
| Quiz | with the sheets | none | choice wash, arrow slides | steps slide by direction, fields shake, check draws | links to the calculator |
| Calculator | wipe | none | pill text darkens | thumb grows, numbers roll, bars rescale | none |
| Overlay | sheets apart | converge and lock | none | flags wipe in, captions switch | releases into the grid |
| Challenge grid | staggered rise | none | odd value clicks into line | marked if picked in the quiz | none |
| Portal | slides in, plays day 12 to 30 once | none | pill | deleted lines strike through | none |
| Proof | rise | none | pill | timeline slides, letters restack | none |
| FAQ | masked heading | sticky heading | none | plus turns, row opens | none |
| Phone bar | slides up when the quiz leaves | tied to the quiz | none | press scale | slides down |

Chosen against the house playbook: no Lenis, magnetic buttons, tilt, marquee or looping ambient motion. This page asks anxious people for personal details, so it stays still when they do.

## Performance

- Sections from Process down use `.crd-defer` (`content-visibility: auto`). Don't link to them with in-page anchors: their height is estimated until they render.
- The report font isn't preloaded. It only appears below the fold.

## Facts used, and where they came from

- Mortgage APRs: myFICO sample 30-year fixed, May 2026, via themortgagereports.com/87625/mortgage-rates-by-credit-score.
- Auto APRs: Experian, Q2 2026, VantageScore 4.0, experian.com/blogs/ask-experian/average-car-loan-interest-rates-by-credit-score. FICO and VantageScore differ, so the slider is an approximation.
- 30-day investigation, 15-day extension, deletion of unverifiable items: 15 U.S.C. 1681i.
- No payment before full performance: 15 U.S.C. 1679b(b). Three-business-day cancellation: 1679e.
- Medical collections: press coverage of the bureaus' voluntary policy. The CFPB rule that would have gone further was vacated in July 2025.

## Before commercial use

1. Replace the phone number (555-01xx is reserved for fiction) in `sections/contact.ts`.
2. Replace the samples in `proof/stories.ts` with documented, permitted client results, then remove the sample labels.
3. Connect `audit/ContactStep.tsx` to a backend and store the SMS consent text and timestamp.
4. Refresh the rates in `calculator/loan.ts` together with `RATE_SOURCE`.
5. Provide the separate written disclosure required by 15 U.S.C. 1679c, copied from the statute. The footer is a summary, not that document.
6. Have a lawyer review the page. State registration and bonding, and the federal Telemarketing Sales Rule for sales made by phone, may add stricter rules.

## Files

`audit/` quiz and shared state, `calculator/`, `overlay/` the mechanic and grid, `portal/`, `proof/`, `motion/` primitives, `sections/`, `brand/`. Logic files have tests beside them. There are no image assets.
