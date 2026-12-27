# Webflow MCP Import Prompt: Kurotaki Foundry (kurotakifoundry)

Import the **Kurotaki Foundry** (Architectural Metalwork) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/kurotakifoundry
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/kurotakifoundry-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/kurotakifoundry

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "kurotakifoundry" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "kurotakifoundry", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/kurotakifoundry-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Kurotaki Foundry Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#0C0B0A` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#F2EDE4` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#C46A2B` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#161412` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#F3F0EA` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `var(--font-cormorant)` | Fallback: `Georgia, serif` |
| `Font / Sans` | `--font-sans` | `var(--font-jakarta)` | Fallback: `system-ui, sans-serif` |
| `Font / Mono` | `--font-mono` | `var(--font-ibm-mono)` | Fallback: `ui-monospace, monospace` |
| `Font / Cormorant Garamond` | `--font-cormorant-garamond` | `Cormorant Garamond` | Google Font: `Cormorant Garamond` |
| `Font / Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Kurotaki Foundry` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `kurotakifoundry.webp` (image/webp) — https://www.openlanding.page/gallery/kurotakifoundry.webp (Gallery preview capture)
- `acoustic-temple-bell.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/acoustic-temple-bell.jpg (Template media asset)
- `artisan-sand-mold.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/artisan-sand-mold.jpg (Template media asset)
- `coastal-residence-facade.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/coastal-residence-facade.jpg (Template media asset)
- `foundry-molten-pour.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/foundry-molten-pour.jpg (Template media asset)
- `hero-bronze-louvers.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/hero-bronze-louvers.jpg (Template media asset)
- `museum-daylight-gallery.jpg` (image/jpeg) — https://www.openlanding.page/templates/kurotakifoundry/museum-daylight-gallery.jpg (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/kurotakifoundry/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Header (`SiteHeader.tsx`)** (`section-1`, mode: `native-whtml`): sticky architectural header with the Kurotaki Foundry wordmark, section links (`Craft`, `Aperture`, `Patina`, `Archive`), and a `Request Dossier` button that opens the slide-over dossier drawer.
2. **Hero (`HeroSection.tsx`)** (`section-2`, mode: `native-whtml`): full-bleed dark hero showcasing bronze louvers illuminated by a warm shaft of daylight (`hero-bronze-louvers.jpg`), Kanazawa 1928 eyebrow, serif headline ("Cast metal tuned for daylight."), primary `Enter the Aperture` button, secondary `Sample plates` trigger, and coordinate footer line (`36.5613° N, 136.6562° E`).
3. **Craft Prelude (`CraftPrelude.tsx`)** (`section-3`, mode: `native-whtml`): introduces the fourth-generation foundry ethos and key metrics (`FOUNDRY_METRICS`).
4. **Kinetic Aperture (`KineticAperture.tsx`)** (`section-4`, mode: `native-whtml`): scroll-driven three-chapter narrative powered by pure math in `computeApertureState`:
5. **Patina & Daylight Simulator (`PatinaSimulator.tsx`)** (`section-5`, mode: `native-whtml`): interactive architectural sample lab switching between four patinas (`PATINA_FINISHES`):
6. **Commission Archive (`CommissionArchive.tsx`)** (`section-6`, mode: `native-whtml`): filterable index (`all`, `facade`, `acoustic`, `residence`) powered by `filterCommissions`, featuring:
7. **Proof & Testimonial (`ProofAndTestimonial.tsx`)** (`section-7`, mode: `native-whtml`): architectural validation and studio quote.
8. **Water Reflection Footer (`WaterReflectionFooter.tsx`)** (`section-8`, mode: `hybrid-embed`): interactive water-ripple canvas/physics driven by `addWaterRipple`, `stepWaterRipples`, and `sampleRippleDisplacement`, live Kanazawa time (`formatKanazawaTime`), and a validated dispatch email signup (`validateDispatchEmail`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
9. **Dossier Drawer (`DossierDrawer.tsx`)** (`section-9`, mode: `native-whtml`): accessible slide-over form for requesting bronze sample plates and technical dossiers (`fullName`, `email`, `practice`, `projectType`, `patinaId`, `timeline`, `notes`), validated via `validateDossierForm` with deterministic reference IDs from `generateDossierRef`. Clearly states the submission is stored locally for demonstration only.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Kurotaki Foundry Scoped Styles** (`kurotakifoundry-styles-1`, placement: `head`, 1726 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Kurotaki Foundry Interactive Runtime Bridge** (`kurotakifoundry-runtime-1`, placement: `footer`, 280 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
