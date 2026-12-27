# Webflow MCP Import Prompt: Baro (baro)

Import the **Baro** (Espresso Machine DTC) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/baro
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/baro-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/baro

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "baro" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "baro", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/baro-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Baro Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Bg Limestone` | `--bg-limestone` | `#F7F3EB` | `static_value` |
| `Color / Bg Linen` | `--bg-linen` | `#ECE6DA` | `static_value` |
| `Color / Bg Oxblood` | `--bg-oxblood` | `#2C0E16` | `static_value` |
| `Color / Bg Espresso` | `--bg-espresso` | `#171110` | `static_value` |
| `Color / Ink Primary` | `--ink-primary` | `#171110` | `static_value` |
| `Color / Ink Cream` | `--ink-cream` | `#FAF6EE` | `static_value` |
| `Color / Ink Muted` | `--ink-muted` | `#665B53` | `static_value` |
| `Color / Accent Brass` | `--accent-brass` | `#B98332` | `static_value` |
| `Color / Accent Sage` | `--accent-sage` | `#2A5E4B` | `static_value` |
| `Color / Accent Crimson` | `--accent-crimson` | `#C23B2B` | `static_value` |
| `Color / Rule Hairline` | `--rule-hairline` | `rgba(23, 18, 14, 0.13)` | `static_value` |
| `Color / Rule Hairline Dark` | `--rule-hairline-dark` | `rgba(250, 246, 238, 0.14)` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `var(--font-display)` | Fallback: `DM Serif Display, Georgia, serif` |
| `Font / Sans` | `--font-sans` | `var(--font-sans)` | Fallback: `Figtree, system-ui, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-mono)` | Fallback: `Fragment Mono, ui-monospace, monospace` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Baro` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `baro.webp` (image/webp) — https://www.openlanding.page/gallery/baro.webp (Gallery preview capture)
- `hero_baro_countertop.jpg` (image/jpeg) — https://www.openlanding.page/templates/baro/hero_baro_countertop.jpg (Template media asset)
- `owner_austin_onyx.jpg` (image/jpeg) — https://www.openlanding.page/templates/baro/owner_austin_onyx.jpg (Template media asset)
- `owner_chicago_inox.jpg` (image/jpeg) — https://www.openlanding.page/templates/baro/owner_chicago_inox.jpg (Template media asset)
- `owner_seattle_oxblood.jpg` (image/jpeg) — https://www.openlanding.page/templates/baro/owner_seattle_oxblood.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/baro/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header & Brand (`Header.tsx` & `BaroLogo.tsx`)** (`section-1`, mode: `native-whtml`): Sticky minimal navigation with custom `BaroLogo`, anchor links, and live Bag Drawer trigger with item badge.
2. **Flagship Hero (`HeroSection.tsx` & `MagneticButton.tsx`)** (`section-2`, mode: `native-whtml`): Editorial product showcase highlighting the Model 01 silhouette, 180-second heat-up, 9-bar rotary pump, and magnetic primary configurator CTA.
3. **Dual-Boiler Architecture (`DualBoilerSection.tsx` & `ScrollEngine.tsx`)** (`section-3`, mode: `native-whtml`): Scroll-choreographed breakdown of independent brew and steam boilers, PID thermal stability, and brass group-head engineering.
4. **Interactive Shot Profiler (`ShotProfilerSection.tsx` & `lib/extraction.ts`)** (`section-4`, mode: `native-whtml`): Pure, unit-tested extraction curve simulator (`extraction.ts`) letting visitors adjust pre-infusion, brew temperature, and pressure profile to inspect flow rate, yield, and extraction balance live.
5. **Model 01 Configurator & Bag Drawer (`ConfiguratorSection.tsx`, `BagDrawer.tsx`, `lib/cart.ts`)** (`section-5`, mode: `native-whtml`): Interactive colorway, trim, and accessory configurator wired to a client-side shopping bag drawer with live subtotal calculation and demo checkout state (`cart.ts`).
6. **Comparison, Reviews, Care FAQ & Footer (`ComparisonSection.tsx`, `ReviewsSection.tsx`, `CareFaqSection.tsx`, `FooterSection.tsx`)** (`section-6`, mode: `native-whtml`): Spec comparison matrix, owner reviews, descaling/warranty FAQ accordion, and quiet footer.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Baro Scoped Styles** (`baro-styles-1`, placement: `head`, 12075 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Baro Interactive Runtime Bridge** (`baro-runtime-1`, placement: `footer`, 268 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
