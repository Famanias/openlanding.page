# Webflow MCP Import Prompt: PANCHRO (panchro)

Import the **PANCHRO** (Analog Film Lab & Darkroom) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/panchro
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/panchro-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/panchro

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "panchro" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "panchro", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/panchro-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`PANCHRO Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Pn Paper` | `--pn-paper` | `#F6F3EC` | `static_value` |
| `Color / Pn Sheet` | `--pn-sheet` | `#EFECE3` | `static_value` |
| `Color / Pn White` | `--pn-white` | `#FCFBF7` | `static_value` |
| `Color / Pn Ink` | `--pn-ink` | `#120E0D` | `static_value` |
| `Color / Pn Slate` | `--pn-slate` | `#574F4B` | `static_value` |
| `Color / Pn Rule` | `--pn-rule` | `#D4CEC2` | `static_value` |
| `Color / Pn Safelight` | `--pn-safelight` | `#C82114` | `static_value` |
| `Color / Pn Safelight Ink` | `--pn-safelight-ink` | `#9F180E` | `static_value` |
| `Color / Pn Darkroom` | `--pn-darkroom` | `#180605` | `static_value` |
| `Color / Pn Darkroom Mid` | `--pn-darkroom-mid` | `#2B0A07` | `static_value` |
| `Color / Pn Ember` | `--pn-ember` | `#F28C28` | `static_value` |
| `Color / Pn Amber Ink` | `--pn-amber-ink` | `#9A530B` | `static_value` |
| `Color / Pn Fixer` | `--pn-fixer` | `#176A63` | `static_value` |
| `Color / Pn Fog` | `--pn-fog` | `#BDB4AE` | `static_value` |
| `Color / Pn Error Dark` | `--pn-error-dark` | `#F26B5E` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Big Shoulders` | `--font-pn-display` | `Big Shoulders` | Google Font: `Big Shoulders` |
| `Font / IBM Plex Mono` | `--font-pn-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / IBM Plex Sans` | `--font-pn-sans` | `IBM Plex Sans` | Google Font: `IBM Plex Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `PANCHRO` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `panchro.webp` (image/webp) — https://www.openlanding.page/gallery/panchro.webp (Gallery preview capture)
- `bath-01-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-01-1280.webp (Template media asset)
- `bath-01-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-01-640.webp (Template media asset)
- `bath-02-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-02-1280.webp (Template media asset)
- `bath-02-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-02-640.webp (Template media asset)
- `bath-03-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-03-1280.webp (Template media asset)
- `bath-03-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-03-640.webp (Template media asset)
- `bath-04-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-04-1280.webp (Template media asset)
- `bath-04-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-04-640.webp (Template media asset)
- `bath-05-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-05-1280.webp (Template media asset)
- `bath-05-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-05-640.webp (Template media asset)
- `bath-06-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-06-1280.webp (Template media asset)
- `bath-06-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-06-640.webp (Template media asset)
- `bath-07-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-07-1280.webp (Template media asset)
- `bath-07-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-07-640.webp (Template media asset)
- `bath-08-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-08-1280.webp (Template media asset)
- `bath-08-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-08-640.webp (Template media asset)
- `bath-09-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-09-1280.webp (Template media asset)
- `bath-09-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-09-640.webp (Template media asset)
- `bath-10-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-10-1280.webp (Template media asset)
- `bath-10-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-10-640.webp (Template media asset)
- `bath-11-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-11-1280.webp (Template media asset)
- `bath-11-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-11-640.webp (Template media asset)
- `bath-12-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-12-1280.webp (Template media asset)
- `bath-12-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-12-640.webp (Template media asset)
- `bath-13-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-13-1280.webp (Template media asset)
- `bath-13-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-13-640.webp (Template media asset)
- `bath-14-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-14-1280.webp (Template media asset)
- `bath-14-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-14-640.webp (Template media asset)
- `bath-15-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-15-1280.webp (Template media asset)
- `bath-15-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-15-640.webp (Template media asset)
- `bath-16-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-16-1280.webp (Template media asset)
- `bath-16-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-16-640.webp (Template media asset)
- `bath-17-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-17-1280.webp (Template media asset)
- `bath-17-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-17-640.webp (Template media asset)
- `bath-18-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-18-1280.webp (Template media asset)
- `bath-18-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-18-640.webp (Template media asset)
- `bath-19-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-19-1280.webp (Template media asset)
- `bath-19-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-19-640.webp (Template media asset)
- `bath-20-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-20-1280.webp (Template media asset)
- `bath-20-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-20-640.webp (Template media asset)
- `bath-21-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-21-1280.webp (Template media asset)
- `bath-21-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-21-640.webp (Template media asset)
- `bath-22-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-22-1280.webp (Template media asset)
- `bath-22-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-22-640.webp (Template media asset)
- `bath-23-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-23-1280.webp (Template media asset)
- `bath-23-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-23-640.webp (Template media asset)
- `bath-24-1280.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-24-1280.webp (Template media asset)
- `bath-24-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/bath-24-640.webp (Template media asset)
- `closing-bench-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/closing-bench-1600.avif (Template media asset)
- `closing-bench-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/closing-bench-1600.webp (Template media asset)
- `closing-bench-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/closing-bench-800.avif (Template media asset)
- `closing-bench-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/closing-bench-800.webp (Template media asset)
- `cutout-canister-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-canister-320.avif (Template media asset)
- `cutout-canister-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-canister-320.webp (Template media asset)
- `cutout-canister-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-canister-640.avif (Template media asset)
- `cutout-canister-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-canister-640.webp (Template media asset)
- `cutout-loupe-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-loupe-320.avif (Template media asset)
- `cutout-loupe-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-loupe-320.webp (Template media asset)
- `cutout-loupe-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-loupe-640.avif (Template media asset)
- `cutout-loupe-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-loupe-640.webp (Template media asset)
- `cutout-reel-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-reel-320.avif (Template media asset)
- `cutout-reel-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-reel-320.webp (Template media asset)
- `cutout-reel-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-reel-640.avif (Template media asset)
- `cutout-reel-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-reel-640.webp (Template media asset)
- `cutout-strip-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-strip-320.avif (Template media asset)
- `cutout-strip-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-strip-320.webp (Template media asset)
- `cutout-strip-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-strip-640.avif (Template media asset)
- `cutout-strip-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-strip-640.webp (Template media asset)
- `cutout-thermometer-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-thermometer-320.avif (Template media asset)
- `cutout-thermometer-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-thermometer-320.webp (Template media asset)
- `cutout-thermometer-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-thermometer-640.avif (Template media asset)
- `cutout-thermometer-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-thermometer-640.webp (Template media asset)
- `cutout-tongs-320.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-tongs-320.avif (Template media asset)
- `cutout-tongs-320.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-tongs-320.webp (Template media asset)
- `cutout-tongs-640.avif` (image/avif) — https://www.openlanding.page/templates/panchro/cutout-tongs-640.avif (Template media asset)
- `cutout-tongs-640.webp` (image/webp) — https://www.openlanding.page/templates/panchro/cutout-tongs-640.webp (Template media asset)
- `pp-bw-0-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-0-1600.avif (Template media asset)
- `pp-bw-0-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-0-1600.webp (Template media asset)
- `pp-bw-0-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-0-800.avif (Template media asset)
- `pp-bw-0-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-0-800.webp (Template media asset)
- `pp-bw-m1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-m1-1600.avif (Template media asset)
- `pp-bw-m1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-m1-1600.webp (Template media asset)
- `pp-bw-m1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-m1-800.avif (Template media asset)
- `pp-bw-m1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-m1-800.webp (Template media asset)
- `pp-bw-p1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-p1-1600.avif (Template media asset)
- `pp-bw-p1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-p1-1600.webp (Template media asset)
- `pp-bw-p1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-p1-800.avif (Template media asset)
- `pp-bw-p1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-p1-800.webp (Template media asset)
- `pp-bw-p2-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-p2-1600.avif (Template media asset)
- `pp-bw-p2-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-p2-1600.webp (Template media asset)
- `pp-bw-p2-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-bw-p2-800.avif (Template media asset)
- `pp-bw-p2-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-bw-p2-800.webp (Template media asset)
- `pp-c41-0-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-0-1600.avif (Template media asset)
- `pp-c41-0-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-0-1600.webp (Template media asset)
- `pp-c41-0-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-0-800.avif (Template media asset)
- `pp-c41-0-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-0-800.webp (Template media asset)
- `pp-c41-m1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-m1-1600.avif (Template media asset)
- `pp-c41-m1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-m1-1600.webp (Template media asset)
- `pp-c41-m1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-m1-800.avif (Template media asset)
- `pp-c41-m1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-m1-800.webp (Template media asset)
- `pp-c41-p1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-p1-1600.avif (Template media asset)
- `pp-c41-p1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-p1-1600.webp (Template media asset)
- `pp-c41-p1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-p1-800.avif (Template media asset)
- `pp-c41-p1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-p1-800.webp (Template media asset)
- `pp-c41-p2-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-p2-1600.avif (Template media asset)
- `pp-c41-p2-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-p2-1600.webp (Template media asset)
- `pp-c41-p2-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-c41-p2-800.avif (Template media asset)
- `pp-c41-p2-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-c41-p2-800.webp (Template media asset)
- `pp-ecn2-0-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-0-1600.avif (Template media asset)
- `pp-ecn2-0-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-0-1600.webp (Template media asset)
- `pp-ecn2-0-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-0-800.avif (Template media asset)
- `pp-ecn2-0-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-0-800.webp (Template media asset)
- `pp-ecn2-m1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-m1-1600.avif (Template media asset)
- `pp-ecn2-m1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-m1-1600.webp (Template media asset)
- `pp-ecn2-m1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-m1-800.avif (Template media asset)
- `pp-ecn2-m1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-m1-800.webp (Template media asset)
- `pp-ecn2-p1-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-p1-1600.avif (Template media asset)
- `pp-ecn2-p1-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-p1-1600.webp (Template media asset)
- `pp-ecn2-p1-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-p1-800.avif (Template media asset)
- `pp-ecn2-p1-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-p1-800.webp (Template media asset)
- `pp-ecn2-p2-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-p2-1600.avif (Template media asset)
- `pp-ecn2-p2-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-p2-1600.webp (Template media asset)
- `pp-ecn2-p2-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/pp-ecn2-p2-800.avif (Template media asset)
- `pp-ecn2-p2-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/pp-ecn2-p2-800.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/preview-1600.webp (Template media asset)
- `sheet-01-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-01-1600.avif (Template media asset)
- `sheet-01-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-01-1600.webp (Template media asset)
- `sheet-01-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-01-800.avif (Template media asset)
- `sheet-01-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-01-800.webp (Template media asset)
- `sheet-02-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-02-1600.avif (Template media asset)
- `sheet-02-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-02-1600.webp (Template media asset)
- `sheet-02-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-02-800.avif (Template media asset)
- `sheet-02-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-02-800.webp (Template media asset)
- `sheet-03-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-03-1600.avif (Template media asset)
- `sheet-03-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-03-1600.webp (Template media asset)
- `sheet-03-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-03-800.avif (Template media asset)
- `sheet-03-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-03-800.webp (Template media asset)
- `sheet-04-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-04-1600.avif (Template media asset)
- `sheet-04-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-04-1600.webp (Template media asset)
- `sheet-04-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-04-800.avif (Template media asset)
- `sheet-04-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-04-800.webp (Template media asset)
- `sheet-05-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-05-1600.avif (Template media asset)
- `sheet-05-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-05-1600.webp (Template media asset)
- `sheet-05-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-05-800.avif (Template media asset)
- `sheet-05-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-05-800.webp (Template media asset)
- `sheet-06-1600.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-06-1600.avif (Template media asset)
- `sheet-06-1600.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-06-1600.webp (Template media asset)
- `sheet-06-800.avif` (image/avif) — https://www.openlanding.page/templates/panchro/sheet-06-800.avif (Template media asset)
- `sheet-06-800.webp` (image/webp) — https://www.openlanding.page/templates/panchro/sheet-06-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Lab Header & Beat Rail** (`section-1`, mode: `native-whtml`): Shifts seamlessly from darkroom ruby to 5000K lightbox paper based on scroll polarity. Includes inline SVG film-frame aperture mark + `PANCHRO` wordmark, live status indicator dot (`safelight` → `fixer` teal), anchor links (`Push/Pull`, `Contact Sheet`, `Mail a Roll`), `Slip (00)` drawer button, and hairline beat jump rail (`00A LOAD` | `01A DEVELOP` | `02A WASH` | `03A SCAN`).
2. **Pinned 24-Frame Darkroom-to-Lightbox Stage (`520svh`)** (`section-2`, mode: `hybrid-embed`): Scroll scrubs 24 cohesive real studio photographs on a DPR-capped `<canvas>` backed by an instant SSR poster, accompanied by a right-edge 35mm sprocket rail, directional protective scrims transitioning dark→light, and live DOM-ref telemetry (`TEMP`, `TIME`, `FRAME`). Beat 0 holds semantic `<h1>` and `Mail a roll` / `Test push/pull` CTAs.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Interactive Push / Pull Exposure Bench (`#lab`)** (`section-3`, mode: `native-whtml`): Bright 5000K lightbox paper with sliding underline tabs (`C-41 Color`, `HP5 B&W`, `ECN-2 Cinema`) and four exposure detents (`-1 PULL`, `0 BOX`, `+1 PUSH`, `+2 PUSH`) swapping 12 genuine matched studio plates. Includes a pointer-tracking 8× circular magnifying loupe on fine-pointer desktops, transparent loupe cutout prop, chemistry ledger, and `Use this recipe` shortcut synced to the roll builder.
4. **Archival Contact Sheet (`#sheet`)** (`section-4`, mode: `native-whtml`): 3×2 dark acetate proof board with sprocket strips and six cohesive Chicago analog frames. Clicking the frame number draws a red grease-pencil oval loop (`stroke-dashoffset`) and adds/removes an 8×10 rag print on the slip. Clicking a photo opens a keyboard-accessible lightbox modal (`←`/`→`, `Escape`).
5. **Mail-In Order Slip & Closing Bench (`#order`)** (`section-5`, mode: `native-whtml`): Moody walnut darkroom closing photograph left unobstructed across the right half (while the neutral-lit 35mm canister, spiral reel, thermometer, loupe, strip, and print-tong cutouts live harmoniously on the bright 5000K paper benches above). Live roll builder (`35mm`/`120`, chemistry, push/pull stop, `Web JPEG`/`16-Bit TIFF`, `Cut & sleeved`/`Uncut`, optional 4×6 prints, quantity stepper) with dynamic price and turnaround readout, `Add to slip`, and client-validated email reservation stamping a deterministic local demo mailer code (`PN-XXXX`) with zero network calls.
6. **Footer & Slide-Over Slip Drawer** (`section-6`, mode: `native-whtml`): Monumental `PANCHRO` dark colophon footer with showcase notice, plus accessible slide-over slip drawer (`aria-modal="true"`, Escape/backdrop dismissal, focus return) managing rolls and prints.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **PANCHRO Scoped Styles** (`panchro-styles-1`, placement: `head`, 37020 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **PANCHRO Interactive Runtime Bridge** (`panchro-runtime-1`, placement: `footer`, 344 / 45000 chars): Loads lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
