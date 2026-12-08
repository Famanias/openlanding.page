# Webflow MCP Import Prompt: Meridian (meridian)

Import the **Meridian** (Digital Experience & Technology) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/meridian
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/meridian-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/downloads/meridian.html

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "meridian" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "meridian", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/meridian-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Meridian Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#06090F` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#0C121E` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#0F1726` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#F1F5F9` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#94A3B8` | `static_value` |
| `Color / Palette 6` | `--color-palette-6` | `#64748B` | `static_value` |
| `Color / Palette 7` | `--color-palette-7` | `#22D3EE` | `static_value` |
| `Color / Palette 8` | `--color-palette-8` | `#06B6D4` | `static_value` |
| `Color / Palette 9` | `--color-palette-9` | `#F87171` | `static_value` |
| `Color / Palette 10` | `--color-palette-10` | `#041017` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `system-ui` | System font stack |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Meridian` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `meridian.webp` (image/webp) — https://www.openlanding.page/gallery/meridian.webp (Gallery preview capture)
- `cta-summit-twilight_f0ec46d0.jpg` (image/jpeg) — https://www.openlanding.page/templates/meridian/cta-summit-twilight_f0ec46d0.jpg (Template media asset)
- `hero-dusk-ridges_4fca77fb.jpg` (image/jpeg) — https://www.openlanding.page/templates/meridian/hero-dusk-ridges_4fca77fb.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/meridian/preview-1600.webp (Template media asset)
- `testimonial-mist-horizon_a9d2b9a3.jpg` (image/jpeg) — https://www.openlanding.page/templates/meridian/testimonial-mist-horizon_a9d2b9a3.jpg (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Scenic Twilight Ridge Hero & Live 3-Pane Workspace (`#hero-stage`)** (`section-1`, mode: `native-whtml`): — Full-bleed dusk backdrop combining `hero-dusk-ridges_4fca77fb.jpg` and ambient loop `hero-dusk-loop_3588290a.gif` over 3 mouse/scroll-parallaxed SVG ridge strata (`data-parallax-depth="0.14|0.30|0.52"`), `34` golden-ratio distributed twinkling stars (`#hero-stars`), and dual drifting mist layers (`fogDriftA`/`fogDriftB`). Foregrounds staggered word-revealed `<h1>` (`"Parallel agents. Isolated worktrees."`), subtitle (`"Run Claude, Codex, and local models in dedicated git worktrees—main stays untouched."`), `"Download"` + `"Watch demo"` pills, and `#hero-mockup` (`meridian — ~/repos/vanguard-core`, `"Pause live"` toggle): 3 clickable `.agent-pane` worktrees (`wt/auth-passkeys` / `Claude 4.5 Sonnet`, `wt/pg-vector-idx` / `Codex-o3`, `wt/edge-cache-fix` / `Qwen3-Coder (Local)`) cycling status pills (`Building`, `Testing`, `Ready`, `Merged`), streaming terminal output with blinking cursor, inline `+`/`-` diff blocks, and `"Merge branch"` actions incrementing `#mockup-merge-count` (`14 worktrees merged today`+).
2. **Teams Strip (`logo-band`)** (`section-2`, mode: `native-whtml`): — Caption `"Trusted by teams"` above a 6-column monochrome SVG mark strip (`Kestrel`, `HeliosDB`, `Northstar`, `Strata`, `Aether`, `Vanguard`) with hover brighten and staggered scroll entrance.
3. **Asymmetric 6-Card Feature Bento (`#features`)** (`section-3`, mode: `hybrid-embed`): — Section `"Six primitives. Zero branch collisions."` renders a 6-column responsive grid of interactive `[data-bento-card]` tiles with `+` pin/disclosure toggles (`data-pinned`):
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Interactive Agent Swarm Visualizer (`#swarm`)** (`section-4`, mode: `hybrid-embed`): — Section `"Fork. Build. Merge."` pairs a telemetry toolbar (`Active worktrees`, `Merged into main` `24`+, `Concurrency ratio`) and `Spawn agent` / `Burst 3x` / `Pause` controls with an HTML5 `<canvas id="swarm-canvas" data-testid="swarm-canvas">` (DPR `<= 2`, over `swarm-ambient-loop_23abd026.gif`). Renders a scrolling `main` commit spine, 4 parallel Bezier branch lanes (`-2, -1, 1, 2`), energized `#22D3EE` progress arcs (`Forking`, `Building`, `Testing`, `Merging`), merge ripple rings, click-to-spawn lane targeting, and `#swarm-tooltip` node inspection on hover.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **5-Stage Scroll-Linked Workflow (`#workflow`)** (`section-5`, mode: `native-whtml`): — Section `"Five stages to main."` pairs a 5-step button rail (`01. Prompt`, `02. Plan`, `03. Parallel build`, `04. Review`, `05. Merge`) with animated `#timeline-rail-fill` and a sticky monospace artifact viewer (`#timeline-preview-code`) updated via click, pointer hover, or IntersectionObserver.
6. **Pricing & Testimonial Carousel (`#pricing`)** (`section-6`, mode: `native-whtml`): — Section `"Free locally. Scales with teams."` switches between `Monthly` and `Annual · Save 20%` via a sliding pill indicator (`positionBillingSlider`) and `.flipping` numbers across `Solo` (`$0`, forever free, `3 concurrent worktrees`), featured `Pro` (`$29` / `$23`, `14-day trial`, `Unlimited worktrees`), and `Enterprise` (`$79` / `$63`, air-gapped policy, SAML SSO, private gateways). Below, `#testimonial-carousel` (`01 / 04` counter, prev/next buttons, dots, `ArrowLeft`/`ArrowRight` navigation, `6500ms` auto-advance pausing on hover) overlays `testimonial-mist-horizon_a9d2b9a3.jpg` with quotes from `Kestrel`, `HeliosDB`, `Northstar`, and `Strata`.
7. **Summit Final CTA, Footer & Live Status Bar (`#final-cta`, `.live-status-bar`)** (`section-7`, mode: `native-whtml`): — Summit dusk stage (`cta-summit-twilight_f0ec46d0.jpg` + `cta-summit-loop_227a4604.gif` + `22` stars in `#footer-stars` + dual SVG ridges) presenting `"Ship parallel. Stay clean."`, `Download` + `Watch demo` CTAs, and `© 2026 Meridian Labs, Inc.` navigation links. Anchored by a fixed `38px` bottom telemetry bar with pulsing `All systems operational` dot, bounded `1,180–1,860` fluctuating `#live-agents-count` (`1,428` initial), hover-pausing commit ticker (`#live-ticker`, `3500ms`), and live `HH:MM:SS` clock (`#live-clock`).
8. **Download & Interactive Demo Modals (`#download-modal`, `#demo-modal`)** (`section-8`, mode: `native-whtml`): — Dismissible via `Escape`, close button, or backdrop click:

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- No external JS runtime blocks required; all layout and styling fit inside native Webflow styles.
