# Webflow MCP Import Prompt: Metal TV (metal-tv)

Import the **Metal TV** (Game Clip Recorder) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/metal-tv
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/metal-tv-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/metal-tv

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "metal-tv" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "metal-tv", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/metal-tv-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Metal TV Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Tv` | `--color-tv` | `#f5820b` | `static_value` |
| `Color / Glow` | `--color-glow` | `#ffc23d` | `static_value` |
| `Color / Iron` | `--color-iron` | `#23282d` | `static_value` |
| `Color / Steel` | `--color-steel` | `#aeb8c0` | `static_value` |
| `Color / Plate` | `--color-plate` | `#e9eef2` | `static_value` |
| `Color / Rust` | `--color-rust` | `#a33f00` | `static_value` |
| `Color / White` | `--color-white` | `#ffffff` | `static_value` |
| `Color / Palette 4` | `--color-palette-4` | `#3A4249` | `static_value` |
| `Color / Palette 5` | `--color-palette-5` | `#59636C` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Body` | `--font-body` | `Anybody` | Google Font: `Anybody` |
| `Font / Anybody` | `--font-mt` | `Anybody` | Google Font: `Anybody` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Size` | `--size` | `clamp(7.5rem, 22vmin, 12rem)` | `custom_value` |
| `Size / Head` | `--head` | `5.5rem` | `static_value` |
| `Size / Tools` | `--tools` | `min(84rem, 100%, calc((100svh - var(--head) - 7.4rem) * 1.48))` | `custom_value` |
| `Size / W` | `--w` | `min(17rem, 64vw)` | `custom_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Metal TV` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `metal-tv.webp` (image/webp) — https://www.openlanding.page/gallery/metal-tv.webp (Gallery preview capture)
- `auto-league.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/auto-league.webp (Template media asset)
- `auto-rivals-1.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/auto-rivals-1.webp (Template media asset)
- `auto-rivals-2.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/auto-rivals-2.webp (Template media asset)
- `auto-valorant.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/auto-valorant.webp (Template media asset)
- `ball.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/ball.webp (Template media asset)
- `cut-close.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/cut-close.webp (Template media asset)
- `cut.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/cut.webp (Template media asset)
- `discord-clip.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/discord-clip.webp (Template media asset)
- `find-close.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/find-close.webp (Template media asset)
- `find.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/find.webp (Template media asset)
- `hide-close.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/hide-close.webp (Template media asset)
- `hide.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/hide.webp (Template media asset)
- `icon-192.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/icon-192.webp (Template media asset)
- `phone-drive.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/phone-drive.webp (Template media asset)
- `phone-library.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/phone-library.webp (Template media asset)
- `phone-player.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/phone-player.webp (Template media asset)
- `player-strip.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/player-strip.webp (Template media asset)
- `player.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/player.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/preview-1600.webp (Template media asset)
- `robot-alarmed.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/robot-alarmed.webp (Template media asset)
- `robot-calm.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/robot-calm.webp (Template media asset)
- `robot-proud.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/robot-proud.webp (Template media asset)
- `rubble-tall.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/rubble-tall.webp (Template media asset)
- `rubble.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/rubble.webp (Template media asset)
- `send-close.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/send-close.webp (Template media asset)
- `send.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/send.webp (Template media asset)
- `toast-auto.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/toast-auto.webp (Template media asset)
- `toast.webp` (image/webp) — https://www.openlanding.page/templates/metal-tv/toast.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **The stage** (`section-1`, mode: `hybrid-embed`): A pinned 3D crash that scrolling rewinds. Headline over the rubble and a "Rewind" key that scrolls for you. "Not" and "anymore." on either side of the standing tower. A steel F8 key. The app with "It was already recording."
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
2. **Find, Cut, Hide, Send** (`section-2`, mode: `native-whtml`): Four huge words as tabs over one large screenshot. The chosen word stretches from 50% to 122% width, and scrolling pins and steps through all four tools. One short line per tool.
3. **Or press nothing (Auto Clips)** (`section-3`, mode: `hybrid-embed`): Dark iron section with a scroll-pinned reel: four gameplay highlights wipe in full-bleed and settle into a 2x2 grid while showing the auto-saved notification.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
4. **Then it sends itself (Drive, Phone, Discord)** (`section-4`, mode: `native-whtml`): Split showcase on plate steel: sticky visual rail on desktop (stacked on smaller screens) covering Google Drive sync, the upcoming Android companion app, and Discord webhook posting.
5. **No account, no watermark, no telemetry, no injection** (`section-5`, mode: `native-whtml`): Chrome balls roll through the rows and knock the letters over. "No" stays standing.
6. **Next time, press F8** (`section-6`, mode: `native-whtml`): The robot stands on a big F8 key and jumps when you press it. "Download for Windows", one honest note with a link to the code, done.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Metal TV Scoped Styles** (`metal-tv-styles-1`, placement: `head`, 24897 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Metal TV Interactive Runtime Bridge** (`metal-tv-runtime-1`, placement: `footer`, 426 / 45000 chars): Loads three, lenis in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
