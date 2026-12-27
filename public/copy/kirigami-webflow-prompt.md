# Webflow MCP Import Prompt: KIRIGAMI (kirigami)

Import the **KIRIGAMI** (Paper-Cut 3D Background) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/kirigami
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/kirigami-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/kirigami

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "kirigami" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "kirigami", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/kirigami-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`KIRIGAMI Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0B0B0B` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F4F0E8` | `static_value` |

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
2. **Images & SVGs:** Create an asset folder named `KIRIGAMI` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `kirigami.webp` (image/webp) — https://www.openlanding.page/gallery/kirigami.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/kirigami/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Layers 0–2 — Sky, Sun, Far Mountains & Ornamental Clouds (`PaperSun.tsx`, `PaperFarMountains`, `PaperClouds.tsx`)** (`section-1`, mode: `native-whtml`): — `Layer 0` renders the sunlit paper sky gradient (`grad-sky-paper`); `Layer 1` places the glowing solar disc (`grad-sun-disc`, `grad-sun-halo`); `Layer 2` pairs pale sage/dusty-blue far ridges (`grad-mt-pale-sage`, `grad-mt-dusty-blue`) with interactive layered cardstock clouds that part when hovered (`interactive` mode).
2. **Layers 3–4 — Mid Mountains, Turquoise River, Terraced Hills, Village & Torii (`PaperMidMountains`, `PaperRiver.tsx`, `PaperVillage.tsx`, `PaperTorii.tsx`)** (`section-2`, mode: `native-whtml`): — `Layer 3` frames olive/forest/pine mountain slopes; `Layer 4` renders the 5-band S-curve river (`riverFlowDash` shimmer over `16s` / `24s`), concentric sage rice terraces, traditional Japanese houses whose folded roofs lift on click to reveal warm `#F8D49A` interior glow, swaying bamboo, and the cinnabar torii gate.
3. **Layers 5–7 — Pines, Foreground Cliffs, Cherry Blossoms & Petals (`PaperTrees.tsx`, `PaperForeground.tsx`, `CherryBlossoms.tsx`)** (`section-3`, mode: `native-whtml`): — `Layer 5` adds valley cypresses and bonsai pines; `Layer 6` frames terracotta/cream cliffs, grasses, reeds, and ferns (`buildGrassBladePath`, `buildFernRosettePath`); `Layer 7` anchors framing pines (`buildPineFanPaths`) and 3 articulated sakura boughs (`BLOSSOM_SPAWN_ANCHORS`: `upper-right`, `mid-left`, `lower-right`) spawning pooled falling 5-petal sakura blossoms (`buildSakuraBlossomPaths`).
4. **Top-Right Collapsible Scene Controls (`SceneControls.tsx`)** (`section-4`, mode: `native-whtml`): — Compact `"Controls"` pill (`bg-[#FCF6EC]/75`, `opacity-45 hover:opacity-100`) expanding into a `w-72` backdrop-blurred drawer (`fps · cameraCategory`) with `Unfold progress` slider (`0–100%`), `Play Unfold` / `Pause Unfold` (`4.2s` sequence), `Reset`, 8 toggles (`Ambient motion`, `Pointer parallax`, `Falling petals`, `Paper shadows`, `Paper texture`, `Interactive objects`, `Layer outlines`, `Depth visualization`), 3 sliders (`Wind intensity`, `Parallax strength`, `Shadow intensity`), and a hide-all button (`'H'` key to toggle/restore).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **KIRIGAMI Scoped Styles** (`kirigami-styles-1`, placement: `head`, 3601 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **KIRIGAMI Interactive Runtime Bridge** (`kirigami-runtime-1`, placement: `footer`, 272 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
