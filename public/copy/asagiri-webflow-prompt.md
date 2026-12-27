# Webflow MCP Import Prompt: Asagiri (asagiri)

Import the **Asagiri** (Japanese Scenic Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/asagiri
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/asagiri-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/asagiri

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "asagiri" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "asagiri", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/asagiri-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Asagiri Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Display` | `--font-display` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Asagiri` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `asagiri.webp` (image/webp) — https://www.openlanding.page/gallery/asagiri.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/asagiri/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sky & Celestial Backdrop (`SkyAndSunLayer.tsx`)** (`section-1`, mode: `hybrid-embed`): — Custom GLSL bokashi gradient shader driven by `uZenithColor`, `uMidSkyColor`, `uMistBandColor`, `uHorizonColor`, `uWarmGlowColor`, `uWarmStrength`, `uStarOpacity`, `uSunUv`, and `uTime`. Includes asymmetric right-third celestial bloom, high-altitude FBM cloud wisps, twinkling night stars (`step(0.992, starSeed)`), and subtle washi paper grain to prevent banding.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Layered Mountain Ranges (`MountainRangesLayer.tsx`)** (`section-2`, mode: `native-whtml`): — Multi-depth ridge silhouettes computed via `evaluateRidgeHeight` / `generateRidgeProfile` using Gaussian peaks plus `craterFlatness` volcanic plateau math for the Fuji-inspired sacred peak, plus `leftCalmDip` keeping the left hero text-safe field low and open, and `PINE_HEADLAND_RIDGE` (`PINE_HEADLAND_PARALLAX = 0.24`) anchoring the pagoda headland.
3. **Sculpted Shoreline, Lake & Reflections (`ShorelineTerrainLayer.tsx`, `WaterReflectionLayer.tsx`)** (`section-3`, mode: `hybrid-embed`): — Single source-of-truth terrain (`WATER_LEVEL = -2.18`, `evaluateShorelineX(z)`, `sampleTerrainHeight`) with a 88×56 non-uniform grid concentrated along the eastern bank (`u` focus around `x in [-1, 10]`), plus a custom GLSL water shader (`uTime`, `uWindDir`, `uWindGust`, `uRipples[8]`, `uShoreRocks[6]`, `GLSL_WATER_DEPTH_FN`) rendering low-amplitude lake swell and reflections of the sun, torii, lantern, mountains, and horizon mist.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Sacred Architecture & Botanical Hero Anchors (`ArchitectureLayer.tsx`, `BotanicalLayer.tsx`)** (`section-4`, mode: `native-whtml`): — Procedural Myōjin torii gate at `TORII_ANCHOR` (`x: 2.52, z: -5.18, platformTopY: -1.80, rotationY: -0.15`) with curved `ExtrudeGeometry` kasagi/shimaki lintels and flagstone walkway (`generateToriiWalkwaySlabs`), dressed-stone lantern at `LANTERN_ANCHOR` (`x: 4.58, z: -2.42`) lit by a breathing point light, distant pagoda at `PAGODA_ANCHOR` (`x: 5.75, z: -8.78`), and a `CatmullRomCurve3`-tapered sakura tree at `SAKURA_TRUNK_ANCHOR` (`x: 7.45, z: -1.62`) emitting wind-swayed blossom clusters (`blossomEmittersRef`).
5. **Atmospheric Mist, Petals & Sparkles (`AtmosphereLayer.tsx`, `ScenicStage.tsx`)** (`section-5`, mode: `hybrid-embed`): — FBM mist shader planes (`uTime`, `uSpeed`, `uSeed`, `uOpacity`, `uColor`), deterministic falling/floating/grounded sakura petal simulation (`petal-sim.ts`) that spawns expanding lake ripples (`water-ripples.ts`, `MAX_WATER_RIPPLES = 8`, `MAX_CONCURRENT_ACTIVE_RIPPLES = 2`, `RIPPLE_MIN_COOLDOWN_SECONDS = 2.9`, `RIPPLE_MIN_SPACING = 1.65`) inside `RIPPLE_VISIBLE_BOUNDS`, and 14 golden `Sparkles` motes in the sunlit right air (`#F7E4C8`, hidden in wireframe mode).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
6. **Hero Text-Safe Area Overlay (`TextSafeAreaOverlay.tsx`)** (`section-6`, mode: `native-whtml`): — Optional `data-testid="text-safe-area-overlay"` dashed guide box (`lg:w-[46%]`, `max-w-xl`) on the left-center field (`Safe margin: 6% – 52% X`) with corner registration ticks, `"Hero Text-Safe Area · Quiet Left-Center Field"`, sample headline `"Calm horizons crafted for focused stories"`, `"Primary CTA Slot"`, and `"Secondary Link Slot"`.
7. **Collapsible Debug Controls Dock (`DebugControlsDock.tsx`)** (`section-7`, mode: `native-whtml`): — Fixed bottom-center `<aside aria-label="Scene debug controls">` with `"Hide Controls"` / `"Scene Controls"` toggle (and keyboard `'H'` shortcut) plus `role="toolbar"` buttons for `Motion`, `Parallax`, `Wireframe`, `Safe Area`, `Audio`, and `Reset Camera`, using `aria-pressed` and solid translucent fills (`#16202C/90`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Asagiri Scoped Styles** (`asagiri-styles-1`, placement: `head`, 258 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Asagiri Interactive Runtime Bridge** (`asagiri-runtime-1`, placement: `footer`, 271 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
