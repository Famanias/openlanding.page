# OpenLandingPage (Open Landing Page): free landing page templates, from header to footer

> **Landing Pages your Agent can build.**
> An open-source collection of landing page templates engineered for all to use.

**Live gallery: [www.openlanding.page](https://www.openlanding.page)** · [About](https://www.openlanding.page/about)

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)
![Bun](https://img.shields.io/badge/Bun-1.3+-fbf0df)

**OpenLandingPage (Open Landing Page) is a free, MIT-licensed gallery of 100+ complete landing page templates.** Each one is designed from header to footer, not just a hero section, and comes with a live page, its Next.js source, and an AI rebuild prompt you can paste into Claude Code, Cursor, Codex or Antigravity.

| | | |
| --- | --- | --- |
| [![Orrery template](public/gallery/orrery.webp)](https://www.openlanding.page/templates/orrery) | [![Tolvar Earthworks template](public/gallery/tolvar.webp)](https://www.openlanding.page/templates/tolvar) | [![KEYTU template](public/gallery/keytu.webp)](https://www.openlanding.page/templates/keytu) |
| [Orrery](https://www.openlanding.page/templates/orrery): AI agent orchestration keynote | [Tolvar Earthworks](https://www.openlanding.page/templates/tolvar): excavation contractor | [KEYTU](https://www.openlanding.page/templates/keytu): showcase landing page |
| [![KŌJI template](public/gallery/koji.webp)](https://www.openlanding.page/templates/koji) | [![Calder & Rowe template](public/gallery/calder.webp)](https://www.openlanding.page/templates/calder) | [![Aubade template](public/gallery/aubade.webp)](https://www.openlanding.page/templates/aubade) |
| [KŌJI](https://www.openlanding.page/templates/koji): 3D-focused landing page | [Calder & Rowe](https://www.openlanding.page/templates/calder): law firm | [Aubade](https://www.openlanding.page/templates/aubade): overnight sleeper train |

**Using a template:** open it at `https://www.openlanding.page/templates/<slug>`, copy its prompt from `https://www.openlanding.page/copy/<slug>-prompt.md` (or the copy button in the gallery), or download the standalone HTML where offered. A machine-readable index of every template is at [`/llms.txt`](https://www.openlanding.page/llms.txt), with full prompts at [`/llms-full.txt`](https://www.openlanding.page/llms-full.txt).

---

## What is OpenLandingPage?

**OpenLandingPage** is a gallery of production-ready, highly tailored landing page templates built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, and modern web animation libraries.

- **Strict isolated route architecture:** Every template lives independently in its own route group (`src/app/(template_name)/`) with zero cross-contamination.
- **Bespoke motion systems:** Fluid transitions using CSS-first animations, Motion, GSAP (ScrollTrigger &amp; Observer), and Lenis smooth scrolling.
- **Advanced graphics &amp; 3D:** Interactive Three.js (WebGPU/TSL) procedural rendering and scroll-scrubbed video engines.
- **AI-Agent Ready:** Each template includes full prompt files (`docs/prompts/` and `public/copy/`) and design specifications so AI coding agents (Claude Code, Antigravity, Cursor, Codex) or developers can rebuild, adapt, or one-shot them from scratch.
- **Built-in accessibility:** Automatic fallbacks and adaptations for `prefers-reduced-motion` across every template.
- **Agent Skill:** this repository also has an agent skill located in  `skills/create-landing-template`.
- **Discoverable:** sitemap, robots, `llms.txt`, JSON-LD and canonical URLs are generated from the template registry. See [docs/seo.md](docs/seo.md).
- **Neon Postgres persistence:** OAuth users, cross-provider identities, template download events, and UTM/AI referral attribution are persisted in Neon Serverless Postgres (optional; silent no-op without `DATABASE_URL`). See [docs/neon-persistence.md](docs/neon-persistence.md) for the migration runbook and Console SQL queries, including the power-downloaders query.

---

## Tech Stack

Templates open at `https://www.openlanding.page/templates/orrery` (locally,
`http://localhost:3000/templates/orrery`). Legacy `/orrery` URLs permanently
redirect with HTTP 308, preserving queries and browser fragments. Registered
templates receive these routes automatically when the app is built.

The source remains at `src/app/(orrery)/orrery/`. Media under
`/templates/orrery/`, previews under `/gallery/`, and copy bundles under `/copy/`
keep their existing locations; standalone HTML downloads are served via auth-gated
`/api/downloads/<slug>` backed by private Cloudflare R2 (see [docs/r2-downloads.md](docs/r2-downloads.md)).
A push to `master` publishes the site to Cloudflare (see [docs/publishing.md](docs/publishing.md)).

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Server Components)
- **Runtime &amp; Package Manager:** [Bun](https://bun.sh) (`1.3.11`+)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animation &amp; Motion:** [Motion](https://motion.dev), [GSAP](https://gsap.com) (ScrollTrigger, Observer), [Lenis](https://lenis.darkroom.engineering)
- **3D &amp; Shaders:** [Three.js](https://threejs.org) (`three/webgpu`, TSL)
- **Icons:** [@phosphor-icons/react](https://phosphoricons.com)
- **Testing:** [Vitest](https://vitest.dev) &amp; [Playwright](https://playwright.dev)

---

## Getting Started

### Prerequisites

Ensure you have [**Bun**](https://bun.sh) installed (`v1.3.11` or later).

### Installation

```bash
# Clone the repository
git clone https://github.com/Famanias/openlanding.page.git
cd openlanding.page

# Install dependencies
bun install
```

### Running Locally

```bash
# Start the local development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the gallery index and navigate between templates.

### Verification &amp; Testing

```bash
# Run architecture isolation and color palette checks
bun run check

# Run unit tests
bun run test

# Run end-to-end tests (templates & gallery)
bun run test:e2e

# Run Community UI end-to-end tests
bun run test:e2e:community

# Run linter
bun run lint

# Build for production
bun run build
```

---

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting pull requests.

---

## License &amp; Community Scope

Repository source code, built-in gallery templates (`src/app/(template_name)/` and their standalone HTML downloads), and optional standalone HTML templates explicitly contributed through the Community submission workflow are licensed under the [MIT License](LICENSE).

- **Curated Templates &amp; Contributed HTML:** Licensed under the [MIT License](LICENSE) for personal and commercial use, modification, and redistribution with preserved copyright and permission notices.
- **Community Website Listings:** External websites listed in the **Community** tab retain their own copyright, branding, and terms of service. Submitting or displaying a website link and preview screenshot in the Community gallery does **not** grant an MIT license over the linked website.
- **Community Terms &amp; Privacy:** See `/community-terms` and `/community-privacy` in the application for consent versions, moderation rules, data retention, and takedown contact details.

### Third-Party Notices &amp; GSAP License

This repository includes dependencies and integrations that are subject to their own respective licenses:

- **GSAP (GreenSock Animation Platform):** GSAP is developed by GreenSock, Inc. ([https://gsap.com](https://gsap.com)). The code in this repository uses standard public GSAP modules (`gsap`, `gsap/ScrollTrigger`, `gsap/Observer`), which are subject to the [GreenSock Standard License](https://gsap.com/standard-license/).
  - GSAP is free to use for websites and digital products that do not charge users access fees.
  - If you use these templates to build a commercial product, SaaS application, or digital product that charges multiple end-users, you may require a paid commercial license from GreenSock ([Club GreenSock Business License](https://gsap.com/pricing/)).
  - This repository does **not** bundle or distribute proprietary Club GreenSock plugins (such as `SplitText`, `MorphSVG`, or `ScrollSmoother`).
- **Three.js, Motion, Lenis, &amp; Phosphor Icons:** Licensed under their respective MIT/ISC licenses.
- **Fonts:** Loaded via `next/font/google` and licensed under the SIL Open Font License (OFL) or Apache 2.0.
