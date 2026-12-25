# All Hands: design notes

Dependencies: `npm i lenis`. Everything else is React, Tailwind CSS v4 and plain CSS.

## Concept

"Jack of all trades" is a claim. A staff photo of six identical men is proof you can laugh at. The joke repeats once per section and never needs explaining: photo, credits, org chart, employment record, handshake.

## The man in the pictures

He is AI-generated. His face is always hidden, so the page works for anyone, and the footer says the photos are AI. To use real photographs, shoot one person seven times from a fixed camera, cut them out, and crop them all to the same box.

## Palette (guarded by `scripts/templates.config.ts`)

| Token | Hex | Role |
|---|---|---|
| green | `#2FB457` | the studio backdrop: opening and contact |
| lilac | `#C9B2FF` | his tie, the work section, main actions, selected things |
| ink | `#0E120E` | text, org chart ground |
| paper | `#F6F7F1` | employment record |
| white | `#FFFFFF` | cards |

## Motion

| Element | Enter | Scroll-linked | Hover / focus | Press / state |
|---|---|---|---|---|
| Headline | rises through a mask | swaps to "It's one guy." | none | none |
| Men | pop up in turn | file in, bobbing | hop, show department | none |
| Arms | none | swing out in pairs | wave | label links to the org chart |
| Boards | first one is up on arrival | rise, land, drop | none | none |
| Portraits | rise as the lines arrive | lines draw | open the tool list | toggle |
| Record rows | none | none | lilac sweep, costume change | none |
| Hands | none | reach in | none | keep reaching |
| Buttons | none | none | tilt, label rolls over | shrink |

## Make it yours

Everything on this page is invented: Sam, his employers, his school, his clients and their products. To use it:

1. Edit `profile.ts`: name, email, city, time zone, code link. The card, credits, org chart, structured data and page title all follow. Keep `short` to about five letters so it fits the card.
2. Replace `work/projects.ts` and the matching `work-<id>-700` and `work-<id>-1300` images (1.4:1, AVIF and WebP). Leave out `url` for private work.
3. Replace `record/jobs.ts`, and the school line in `record/Record.tsx`. `as` picks which costume the man at the side puts on.
4. Edit the tool lists in `team.ts`.
5. Remove the "is fictional" note in `contact/Contact.tsx`.

## Images

18 images were generated with Google's `gemini-nano-banana-3`, and 17 are used: the figures, arms, hands and board, and the photographs inside the Tidewright and Fernlens screens. The six product screens were designed in HTML.
