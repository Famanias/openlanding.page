# OpenLandingPage — Open-Source MIT Landing Page Templates

> **Open-source MIT Next.js & standalone HTML source for 156 complete landing page templates — from header to footer.**

**Live hosted gallery: [www.openlanding.page](https://www.openlanding.page)** (live demos, interactive AI rebuild prompts, Webflow / WordPress / Elementor / Shopify exports, MCP server, and hosted downloads)

**Star this repo on GitHub:** [github.com/Famanias/openlanding.page](https://github.com/Famanias/openlanding.page)

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)
![Bun](https://img.shields.io/badge/Bun-1.3+-fbf0df)

This repository (`Famanias/openlanding.page`) is the **open-source MIT template source** containing all **156 complete landing page templates**:

- **142 isolated Next.js 16 / React 19 / Tailwind CSS v4 templates** in `src/app/(<slug>)/`
- **14 standalone MIT HTML templates** committed directly in `imported-html/<slug>.html`

It runs completely offline with a minimal local template picker — **zero environment variables, zero database, and zero external backend required**. For live hosted demos, one-click AI prompt copying, multi-platform exports (Webflow, WordPress, Elementor, Shopify), and the hosted MCP server, visit **[www.openlanding.page](https://www.openlanding.page)**. If these templates help you ship faster, consider giving **[Famanias/openlanding.page](https://github.com/Famanias/openlanding.page)** a star on GitHub.

| | | |
| --- | --- | --- |
| [![Orrery template](public/gallery/orrery.webp)](https://www.openlanding.page/templates/orrery) | [![Tolvar Earthworks template](public/gallery/tolvar.webp)](https://www.openlanding.page/templates/tolvar) | [![KEYTU template](public/gallery/keytu.webp)](https://www.openlanding.page/templates/keytu) |
| [Orrery](https://www.openlanding.page/templates/orrery): AI agent orchestration keynote | [Tolvar Earthworks](https://www.openlanding.page/templates/tolvar): excavation contractor | [KEYTU](https://www.openlanding.page/templates/keytu): showcase landing page |
| [![KŌJI template](public/gallery/koji.webp)](https://www.openlanding.page/templates/koji) | [![Calder & Rowe template](public/gallery/calder.webp)](https://www.openlanding.page/templates/calder) | [![Aubade template](public/gallery/aubade.webp)](https://www.openlanding.page/templates/aubade) |
| [KŌJI](https://www.openlanding.page/templates/koji): 3D-focused landing page | [Calder & Rowe](https://www.openlanding.page/templates/calder): law firm | [Aubade](https://www.openlanding.page/templates/aubade): overnight sleeper train |

---

## Quick Start (Zero Env Vars, Offline Local Preview)

Requires [**Bun**](https://bun.sh) (`v1.3.11` or later).

```bash
git clone https://github.com/Famanias/openlanding.page.git
cd openlanding.page
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the minimal local template index and preview all 156 templates offline:

- Standard templates open at `/templates/<slug>` (for example, `http://localhost:3000/templates/orrery` or `http://localhost:3000/templates/velora`).
- Custom-routed templates open directly at `/loyly-and-alder` and `/mega-city`.
- Legacy `/<slug>` paths permanently redirect (HTTP 308) to their canonical path.

---

## Repository Layout

- `src/app/(<slug>)/` — 142 strictly isolated Next.js App Router templates (each self-contained with its own layout, scoped Tailwind v4 CSS, components, tests, and `PROMPT.md`).
- `imported-html/<slug>.html` — 14 standalone MIT-licensed HTML templates served directly by `src/lib/imported-html.ts`.
- `src/app/(index)/` — Minimal zero-backend local template picker and template registry (`data/templates.ts`).
- `public/templates/`, `public/assets/`, `public/gallery/` — Static template media and WebP gallery thumbnails.

### Open-Source Extras

- **[`skills/create-landing-template/`](skills/create-landing-template/)** — Agent skill for designing and building original isolated landing page templates from scratch.
- **[`figma-plugin/`](figma-plugin/)** — Local-first MIT HTML-to-Figma plugin for converting standalone HTML templates or raw markup into editable Figma Auto Layout frames and Local Styles.

---

## Verification & Testing

```bash
# Run template isolation, palette, media, and favicon checks
bun run check

# Run unit tests (templates, local runner, scripts, and Figma plugin)
bun run test

# Run ESLint
bun run lint

# Build for production (zero env vars required)
bun run build

# Run Playwright end-to-end tests
bun run test:e2e
```

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, React 19)
- **Runtime & Package Manager:** [Bun](https://bun.sh) (`1.3.11`+)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animation & Motion:** [Motion](https://motion.dev), [GSAP](https://gsap.com) (ScrollTrigger, Observer), [Lenis](https://lenis.darkroom.engineering)
- **3D & Shaders:** [Three.js](https://threejs.org) (`three/webgpu`, TSL)
- **Icons:** [@phosphor-icons/react](https://phosphoricons.com), [Lucide](https://lucide.dev)
- **Testing:** [Vitest](https://vitest.dev) & [Playwright](https://playwright.dev)

---

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before opening a pull request.

---

## License

All repository source code, React templates (`src/app/(<slug>)/`), standalone HTML templates (`imported-html/`), the `create-landing-template` skill, and `figma-plugin/` are licensed under the **[MIT License](LICENSE)** for personal and commercial use, modification, and redistribution with preserved copyright and permission notices.

### Third-Party Notices & GSAP License

This repository includes dependencies subject to their own respective licenses:

- **GSAP (GreenSock Animation Platform):** Developed by GreenSock, Inc. / Webflow ([https://gsap.com](https://gsap.com)). Under the [GSAP Standard License](https://gsap.com/standard-license/), **GSAP (including all former Club plugins) is 100% free for commercial websites, client projects, and SaaS applications**; the main restriction is using it in no-code animation tools or website builders that compete with Webflow.
- **Three.js, Motion, Lenis, Lucide, & Phosphor Icons:** Licensed under their respective MIT/ISC licenses.
- **Fonts:** Loaded via `next/font/google` and licensed under the SIL Open Font License (OFL) or Apache 2.0.
