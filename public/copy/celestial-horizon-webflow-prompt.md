# Webflow MCP Import Prompt: Celestial Horizon (celestial-horizon)

Import the **Celestial Horizon** (Space WebGL Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/celestial-horizon
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/celestial-horizon-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/celestial-horizon

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "celestial-horizon" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "celestial-horizon", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/celestial-horizon-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Celestial Horizon Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Plus Jakarta Sans` | `--font-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / JetBrains Mono` | `--font-mono` | `JetBrains Mono` | Google Font: `JetBrains Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Celestial Horizon` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `celestial-horizon.webp` (image/webp) — https://www.openlanding.page/gallery/celestial-horizon.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/celestial-horizon/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Deep Backdrop & Starfield (`DeepBackdropLayer`, `StarfieldLayer`)** (`section-1`, mode: `native-whtml`): — Full-bleed `SKY_BACKDROP_FRAGMENT` plane (`128×76` at `z = -38`) rendering a linear-space deep void gradient with an asymmetric horizon lift behind the planet (`vec2(0.71, 0.43)`), extra-dark velvet pocket over the left safe zone, and anti-banding `hash12` dither, layered beneath deterministic depth-stratified stars (`generateStarFieldData`, `z` in `[-36, -18]`) attenuated inside `HERO_SAFE_ZONE_NDC` via `safeZoneClearanceFactor`.
2. **Domain-Warped Nebula Clouds (`NebulaCloudLayers`)** (`section-2`, mode: `native-whtml`): — Layered procedural planes running `NEBULA_CLOUD_FRAGMENT` (4-octave rotated FBM with `uTime`, `uColorPrimary`, `uColorSecondary`, `uOpacity`, `uSeed`) with feathered edges for soft atmospheric depth.
3. **Hero Ringed Planet & Companion Moon (`HeroPlanetAssembly`, `CompanionMoonLayer`)** (`section-3`, mode: `native-whtml`): — Procedural PBR gas-giant/terrestrial sphere (`createHeroPlanetTextures`) at `HERO_PLANET_CENTER` paired with a Rayleigh + twilight Fresnel scattering shell (`ATMOSPHERE_RIM_VERTEX` / `ATMOSPHERE_RIM_FRAGMENT`), an outer corona (`OUTER_CORONA_FRAGMENT`), multi-band planetary rings (`PLANETARY_RING_FRAGMENT`) with analytical sphere-shadow projection, and a floating companion moon (`Float` from `@react-three/drei` + `createCompanionMoonTextures`).
4. **Foreground Asteroid Silhouettes & Cosmic Dust (`AsteroidSilhouetteLayer`, `CosmicDustLayer`)** (`section-4`, mode: `native-whtml`): — Deterministic sculpted asteroids (`generateAsteroidFieldData` + `createSculptedAsteroidGeometry`) kept strictly outside the left `HERO_SAFE_ZONE_NDC`, plus slow-drifting bokeh dust (`generateDustFieldData`, `z` in `[-4.5, 5.0]`, `COSMIC_DUST_FRAGMENT`).
5. **HDR EffectComposer & UnrealBloom (`SpacePostProcessing.tsx`)** (`section-5`, mode: `native-whtml`): — Priority-1 R3F render pass pipeline: `RenderPass` into a `THREE.HalfFloatType` target (`samples: 4` on hardware, `0` on software GL) -> `SanitizeHDRShader` pass (clamping NaNs/Infs to `[0, 32.0]`) -> `UnrealBloomPass` (`DEFAULT_BLOOM_CONFIG`: `strength: 0.52`, `radius: 0.74`, `threshold: 0.58`; half-res pass on software GL) -> `OutputPass` (ACES Filmic + sRGB).
6. **Text-Safe Hero Zone Visualizer (`TextSafeZoneOverlay.tsx`)** (`section-6`, mode: `native-whtml`): — AnimatePresence-mounted `data-testid="text-safe-zone-overlay"` dashed guide box (`max-w-[580px]`, `"Text-Safe Hero Zone"`, `"Max 580px · Left 52% Clear"`) with corner registration marks, wireframe typography bars, and `"High-contrast dark field · Focal planet balanced right"` caption.
7. **Collapsible Scene Debug Dock (`SceneDebugDock.tsx`)** (`section-7`, mode: `native-whtml`): — Fixed bottom-center `<aside aria-label="Scene controls">` with `"Hide Controls"` / `"Show Controls"` toggle (`'H'` keyboard shortcut) and a `motion.div` toolbar containing `Motion`, `Parallax`, `Bloom`, `Wireframe`, `Safe Area`, and `Reset Camera` buttons with `aria-pressed` states and `40px` min touch height.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Celestial Horizon Interactive Runtime Bridge** (`celestial-horizon-runtime-1`, placement: `footer`, 362 / 45000 chars): Loads three, motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
