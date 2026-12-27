# Webflow MCP Import Prompt: VoxVault (voxvault)

Import the **VoxVault** (Cybersecurity & Privacy) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/voxvault
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/voxvault-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/voxvault

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "voxvault" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "voxvault", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/voxvault-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`VoxVault Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Vv Obsidian` | `--vv-obsidian` | `#07090C` | `static_value` |
| `Color / Vv Obsidian Card` | `--vv-obsidian-card` | `#0B0F14` | `static_value` |
| `Color / Vv Obsidian Elev` | `--vv-obsidian-elev` | `#111720` | `static_value` |
| `Color / Vv Forest` | `--vv-forest` | `#1E3B2F` | `static_value` |
| `Color / Vv Forest Mid` | `--vv-forest-mid` | `#172E25` | `static_value` |
| `Color / Vv Forest Deep` | `--vv-forest-deep` | `#10211A` | `static_value` |
| `Color / Vv Forest Deep Hover` | `--vv-forest-deep-hover` | `#142A21` | `static_value` |
| `Color / Vv Emerald Vivid` | `--vv-emerald-vivid` | `#10B981` | `static_value` |
| `Color / Vv Emerald Glow` | `--vv-emerald-glow` | `#34D399` | `static_value` |
| `Color / Vv Emerald Soft` | `--vv-emerald-soft` | `#A7F3D0` | `static_value` |
| `Color / Vv White` | `--vv-white` | `#FFFFFF` | `static_value` |
| `Color / Vv White Soft` | `--vv-white-soft` | `#F3F7F5` | `static_value` |
| `Color / Vv Ink Muted` | `--vv-ink-muted` | `#94A3B8` | `static_value` |
| `Color / Vv Ink Forest Muted` | `--vv-ink-forest-muted` | `rgba(236, 247, 241, 0.72)` | `static_value` |
| `Color / Vv Ink Dark` | `--vv-ink-dark` | `#07090C` | `static_value` |
| `Color / Vv Ink Dark Muted` | `--vv-ink-dark-muted` | `#475569` | `static_value` |
| `Color / Vv Line Dark` | `--vv-line-dark` | `rgba(255, 255, 255, 0.09)` | `static_value` |
| `Color / Vv Line Forest` | `--vv-line-forest` | `rgba(255, 255, 255, 0.12)` | `static_value` |
| `Color / Vv Line Emerald` | `--vv-line-emerald` | `rgba(52, 211, 153, 0.34)` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Instrument Serif` | `--font-vv-serif` | `Instrument Serif` | Google Font: `Instrument Serif` |
| `Font / JetBrains Mono` | `--font-vv-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |
| `Font / Plus Jakarta Sans` | `--font-vv-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Vv Radius Sharp` | `--vv-radius-sharp` | `3px` | `static_value` |
| `Size / Vv Radius Card` | `--vv-radius-card` | `4px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `VoxVault` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `voxvault.webp` (image/webp) — https://www.openlanding.page/gallery/voxvault.webp (Gallery preview capture)
- `bento-cipher.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/bento-cipher.webp (Template media asset)
- `bento-gate.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/bento-gate.webp (Template media asset)
- `footer-bg.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/footer-bg.webp (Template media asset)
- `hero-bg.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/hero-bg.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/preview-1600.webp (Template media asset)
- `vault-arch.webp` (image/webp) — https://www.openlanding.page/templates/voxvault/vault-arch.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Floating frosted-glass navbar** (`section-1`, mode: `native-whtml`): brand shield mark, pulsing `OFFLINE · 0 NET` status pill, numbered scroll-spy section links (`01 Architecture`, `02 Air-Gap`, `03 Lifecycle`), and `Air-Gap Check` / `Get VoxVault` CTAs.
2. **Hero (`#hero`)** (`section-2`, mode: `hybrid-embed`): centered headline ("Your face, gesture, and voice only.") above a dedicated breathing stage for a bottom-middle **Three.js 3D geodesic vault core** wrapped in twin gyroscopic rings and floating emerald embers. Mouse movement tilts the core; scroll velocity boosts ring rotation and zooms the camera slightly.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Security ticker marquee** (`section-3`, mode: `native-whtml`): infinite obsidian strip separated by luminous emerald diamonds highlighting offline guarantees (pauses on hover).
4. **Forest asymmetric bento studio (`#bento`)** (`section-4`, mode: `native-whtml`): background inline SVG vault dial whose outer and inner rings counter-rotate on scroll, pointer-tracking ambient emerald wash, and 5 interactive cards:
5. **Air-Gap audit band (`#airgap`)** (`section-5`, mode: `native-whtml`): monumental right-edge archway backdrop, interactive `verifyReleaseMergedManifest` terminal checking 6 manifest/security rows with live progress bar and verdict badge, plus a high-contrast 2-column editorial pair (obsidian peekable login row + crisp white `.env` / BIP-39 recovery card).
6. **Scroll-scrubbed lifecycle timeline (`#steps`)** (`section-6`, mode: `native-whtml`): bespoke topographic contour SVG with rotating reticle, sticky left column with live step counter and jump pills (`01`–`04`), and a vertical emerald rail filling across four step cards.
7. **Full-bleed cinematic footer (`#download`)** (`section-7`, mode: `native-whtml`): emerald CTA, toast notification, and compact footer navigation.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **VoxVault Scoped Styles** (`voxvault-styles-1`, placement: `head`, 37754 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **VoxVault Interactive Runtime Bridge** (`voxvault-runtime-1`, placement: `footer`, 498 / 45000 chars): Loads three, gsap, lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
