# Webflow MCP Import Prompt: The Last Light (thelastlight)

Import the **The Last Light** (3D Coastal Simulation) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/thelastlight
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/thelastlight-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/thelastlight

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "thelastlight" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "thelastlight", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/thelastlight-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`The Last Light Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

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
2. **Images & SVGs:** Create an asset folder named `The Last Light` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `thelastlight.webp` (image/webp) — https://www.openlanding.page/gallery/thelastlight.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/thelastlight/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Atmospheric Sky & 30s Storm Lighting (`shaders.ts`, `timeOfDay.ts`, `weatherEffects.ts`)** (`section-1`, mode: `native-whtml`): — Custom `createSkyMaterial` dome synchronized with `evaluateTimeOfDay` (`Sunrise` `6.4h`, `Day` `12.5h`, `Sunset` `18.65h`, `Night` `22.8h`; default `18.65h` `THUNDERSTORM`), directional sun & moon lights, `HemisphereLight`, `RoomEnvironment` PMREM (`scene.environmentIntensity = 0.42`), exponential fog (`0.0075` base), wind-driven rain streaks, sea spray, cloud coverage, and dual-pulse lightning flashes.
2. **6-Wave Gerstner Ocean & Shoreline SDF (`ocean.ts`, `shaders.ts`, `island.ts`)** (`section-2`, mode: `native-whtml`): — `GERSTNER_WAVES` defines 6 non-harmonic irrational wavelengths (`31.3`, `19.7`, `12.1`, `7.9`, `4.85`, `3.05`) shared identically between CPU `sampleOceanSurface` and `createOceanMaterial` GLSL vertex/fragment shaders, computing analytical normals, Fresnel sky reflection, beacon/lightning glints, and cellular foam hugging `islandShoreSDF`.
3. **Coastal Island, Lighthouse & Architectural Inspection (`islandMesh.ts`, `lighthouse.ts`)** (`section-3`, mode: `native-whtml`): — Sculpted coastal headland (`islandHeightAt`) supporting the stone lighthouse tower (`cutaway` interior inspection, `doorOpen` toggle, `interiorLights`, rotating volumetric beacon with `beaconSpeed`, `beamIntensity`, `beamSoftness`, `beamRange`) and separated keeper's cottage linked by a walkway, plus debug helpers (`showBuildingBounds`, `showFoundations`, `showWalkwayGuides`).
4. **Moored Boat & 5-Point Buoyancy (`boatMesh.ts`, `buoyancy.ts`)** (`section-4`, mode: `native-whtml`): — Wooden boat and orange mooring buoy tethered in the lower-left cove (`DEFAULT_BOAT_ANCHOR`), stepped via `stepBoatPhysics` across 5 hull sample points (`bow`, `stern`, `port`, `starboard`, `center`), computing pitch, roll, heave, horizontal drift, and rock-collision repulsion (`clampToSafeWater`), with optional `showBoatSamplePoints`, `showWaterNormal`, and click-to-reposition raycasting (`repositionBoatMode`).
5. **7-Tab Bottom Developer Dock (`ControlDock.tsx`)** (`section-5`, mode: `native-whtml`): — Collapsible bottom toolbar (`Storm Sequence` Play/Pause, `Hide` / `Show Controls` via `'H'` key) expanding into 7 tabs (`Weather`, `Sky`, `Ocean`, `Boat`, `Lighthouse`, `Arch & Cam`, `Cinematic`) with live telemetry (`fps`, `timeOfDay`, `windSpeedKts`), 4 weather presets (`CLEAR`, `CLOUDY`, `RAIN`, `THUNDERSTORM`), 4 time presets, 5 main camera modes (`cinematic`, `orbit`, `ground`, `ocean`, `beacon` via keys `1`–`5`) + 4 architectural views (`front`, `side`, `elevated`, `topdown` via keys `6`–`9`), quality presets (`low`, `medium`, `high`), wireframe, and collision/particle toggles.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **The Last Light Scoped Styles** (`thelastlight-styles-1`, placement: `head`, 1254 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **The Last Light Interactive Runtime Bridge** (`thelastlight-runtime-1`, placement: `footer`, 278 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
