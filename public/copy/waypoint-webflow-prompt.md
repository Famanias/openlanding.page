# Webflow MCP Import Prompt: Waypoint (waypoint)

Import the **Waypoint** (Career & Recruiting) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/waypoint
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/waypoint-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/waypoint

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "waypoint" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "waypoint", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/waypoint-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`Waypoint Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Wyp Canvas` | `--color-wyp-canvas` | `#ede6df` | `static_value` |
| `Color / Wyp Hero` | `--color-wyp-hero` | `#f5efeb` | `static_value` |
| `Color / Wyp Surface Tint` | `--color-wyp-surface-tint` | `#e5ddd4` | `static_value` |
| `Color / Wyp Card` | `--color-wyp-card` | `#ffffff` | `static_value` |
| `Color / Wyp Card Subtle` | `--color-wyp-card-subtle` | `#faf8f5` | `static_value` |
| `Color / Wyp Obsidian` | `--color-wyp-obsidian` | `#121417` | `static_value` |
| `Color / Wyp Charcoal` | `--color-wyp-charcoal` | `#2b2f38` | `static_value` |
| `Color / Wyp Slate` | `--color-wyp-slate` | `#666e7d` | `static_value` |
| `Color / Wyp Sage` | `--color-wyp-sage` | `#d8eadf` | `static_value` |
| `Color / Wyp Sky` | `--color-wyp-sky` | `#dbe8fa` | `static_value` |
| `Color / Wyp Apricot` | `--color-wyp-apricot` | `#fce8dc` | `static_value` |
| `Color / Wyp Lavender` | `--color-wyp-lavender` | `#ece6f6` | `static_value` |
| `Color / Wyp Colophon` | `--color-wyp-colophon` | `#16181d` | `static_value` |
| `Color / Wyp Paper` | `--wyp-paper` | `#f5efeb` | `static_value` |
| `Color / Wyp Line` | `--wyp-line` | `#d8d0c5` | `static_value` |
| `Color / Wyp Muted` | `--wyp-muted` | `#666e7d` | `static_value` |
| `Color / Wyp Ink` | `--wyp-ink` | `#121417` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Display` | `--font-display` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / Body` | `--font-body` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |
| `Font / JetBrains Mono` | `--font-jetbrains` | `JetBrains Mono` | Google Font: `JetBrains Mono` |
| `Font / Plus Jakarta Sans` | `--font-jakarta` | `Plus Jakarta Sans` | Google Font: `Plus Jakarta Sans` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `Waypoint` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `waypoint.webp` (image/webp) — https://www.openlanding.page/gallery/waypoint.webp (Gallery preview capture)
- `hero-bg-1920.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/hero-bg-1920.webp (Template media asset)
- `hero-bg.jpg` (image/jpeg) — https://www.openlanding.page/templates/waypoint/hero-bg.jpg (Template media asset)
- `hero-bg.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/hero-bg.webp (Template media asset)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/preview-1600.webp (Template media asset)
- `topographic-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/topographic-1600.webp (Template media asset)
- `topographic-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/topographic-800.webp (Template media asset)
- `waypoint-01-hero-dashboard-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-01-hero-dashboard-1600.webp (Template media asset)
- `waypoint-01-hero-dashboard-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-01-hero-dashboard-800.webp (Template media asset)
- `waypoint-02-pipeline-board-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-02-pipeline-board-1600.webp (Template media asset)
- `waypoint-02-pipeline-board-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-02-pipeline-board-800.webp (Template media asset)
- `waypoint-03-candidate-profile-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-03-candidate-profile-1600.webp (Template media asset)
- `waypoint-03-candidate-profile-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-03-candidate-profile-800.webp (Template media asset)
- `waypoint-04-outreach-workspace-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-04-outreach-workspace-1600.webp (Template media asset)
- `waypoint-04-outreach-workspace-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-04-outreach-workspace-800.webp (Template media asset)
- `waypoint-05-insights-dashboard-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-05-insights-dashboard-1600.webp (Template media asset)
- `waypoint-05-insights-dashboard-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-05-insights-dashboard-800.webp (Template media asset)
- `waypoint-06-ui-fragments-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-06-ui-fragments-1600.webp (Template media asset)
- `waypoint-06-ui-fragments-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-06-ui-fragments-800.webp (Template media asset)
- `waypoint-07-mobile-screens-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-07-mobile-screens-1600.webp (Template media asset)
- `waypoint-07-mobile-screens-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-07-mobile-screens-800.webp (Template media asset)
- `waypoint-08-topographic-background-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-08-topographic-background-1600.webp (Template media asset)
- `waypoint-08-topographic-background-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-08-topographic-background-800.webp (Template media asset)
- `waypoint-09-feature-collage-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-09-feature-collage-1600.webp (Template media asset)
- `waypoint-09-feature-collage-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-09-feature-collage-800.webp (Template media asset)
- `waypoint-10-journal-workspace-1600.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-10-journal-workspace-1600.webp (Template media asset)
- `waypoint-10-journal-workspace-800.webp` (image/webp) — https://www.openlanding.page/templates/waypoint/waypoint-10-journal-workspace-800.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Fixed Glass Header & Mobile Dialog (`SiteHeader.tsx`, `MobileNav.tsx`)** (`section-1`, mode: `native-whtml`): — `fixed top-0 z-40 h-16` blurred bar (`bg-[#F5EFEB]/85`) with `Logo`, 4 nav links (`Features` `#features`, `Pipeline` `#pipeline`, `Pricing` `#pricing`, `FAQ` `#faq`), `"Sign in"` (`#signin`) + `"Start free"` (`#get-started`) dialog triggers, and `MobileNav` (`role="dialog"`, `aria-label="Mobile navigation"`, focus wrap on `Tab` + close on link click).
2. **Pastel Horizon Hero & Concept Deck (`Hero.tsx`)** (`section-2`, mode: `native-whtml`): — Section `#top` with `.wyp-hero-landscape` parallax layer, two-line `[data-hero-line]` headline (`"Pitch with intention."` in `#121417`, `"Land the offer."` in `#836953`), `"Start your pipeline"` & `"Explore the flight deck"` CTAs, and `#pipeline` `.wyp-hero-deck` displaying `SuppliedArtwork` `id={1}` (`waypoint-01-hero-dashboard`).
3. **Concept Artwork Panorama (`ProductPanorama.tsx`)** (`section-3`, mode: `native-whtml`): — Section `#overview` (`"Find your bearings"`, `"Your search, in one place."`) with 4 interactive tabs (`The bigger picture` `id: 9`, `The details, together` `id: 3`, `Small things, considered` `id: 6`, `A change of scenery` `id: 7`), `01 / 04` counter, and Previous/Next concept artwork buttons.
4. **Pinned 4-Beat Workflow Story (`ProductStory.tsx`)** (`section-4`, mode: `hybrid-embed`): — Section `#story` (`"From first pitch to real momentum."`) pinning `.wyp-story-canvas` on `(min-width: 1024px) and (min-height: 720px)` across 4 beats (`01 Prepare` `id: 5`, `02 Navigate` `id: 2`, `03 Connect` `id: 4`, `04 Own it` `id: 6`) with progress selector buttons and `.wyp-mobile-story-visual` inline cards on mobile/reduced motion.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
5. **Topographic Route Interlude (`InterludeSection.tsx`)** (`section-5`, mode: `native-whtml`): — Section `#wpv-interlude` with `WAYPOINT` outline watermark, `"40° 43′ 55.3″ N / THE WAY FORWARD"` marker, chapter HUD, and scroll-scrubbed SVG `strokeDashoffset` + moving `dotRef` along `getPointAtLength(totalLength * progress)`.
6. **Tabbed Feature Bento Lab & Live Pipeline (`BentoGrid.tsx`, `HeroDashboard.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#features` with an accessible 4-tab switcher (`Interview radar`, `Pipeline`, `Privacy`, `Replies` supporting `ArrowLeft`/`ArrowRight`/`Home`/`End` + `"All tools"` reset) over 4 interactive micro-widgets (`CalendarWidget`, `KanbanWidget`, `EncryptionWidget`, `ReplyFeedWidget`) plus the full interactive `HeroDashboard` (`[data-parallax]`, clickable company cards advancing stages + `"Reset"` button).
7. **Scroll-Scrubbed Paper Trail (`PaperTrail.tsx`)** (`section-7`, mode: `hybrid-embed`): — Section `#paper-trail` with word-opacity scrub (`"Every conversation has a next step."`), `[data-route-line]` scaleY timeline across 3 stages (`First pitch` Oct 22, `A real conversation` Oct 28, `The next chapter` Nov 05), stacked notes (`SuppliedArtwork` `id={10}`), and Next/Previous note buttons.
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
8. **Pricing Grid & Rolling Odometer (`PricingSection.tsx`, `PricingCard.tsx`, `OdometerCounter.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#pricing` (`"Transparent while you search."`) with sliding `Monthly Billing` / `Annual Billing` (`Annual savings`) switch driving `OdometerCounter` (`$0` `Starter`, `$28` ↔ `$22` `Professional` in `#836953`, `$58` ↔ `$48` `Studio & Coaching`).
9. **FAQ Accordion, Early Access & Colophon Footer (`FaqSection.tsx`, `ConversionCard.tsx`, `Footer.tsx`, `WorkspaceDialog.tsx`)** (`section-9`, mode: `native-whtml`): — Section `#faq` (4 questions, first open), `#early-access` email validation card (`placeholder="Enter your personal work email"`, `Join early access`, local confirmation + 6 selectable employer pills `Linear`, `Stripe`, `Figma`, `Anthropic`, `Vercel`, `Airbnb`), `#16181D` colophon footer (`Product`/`Company`/`Resources`/`Legal` opening `WorkspaceDialog` info mode + oversized `"waypoint"` watermark), and native `<dialog className="wyp-dialog">` with `containDialogFocus` and `Escape`/backdrop close.

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **Waypoint Scoped Styles (Part 1/2)** (`waypoint-styles-1`, placement: `head`, 44969 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Waypoint Scoped Styles (Part 2/2)** (`waypoint-styles-2`, placement: `head`, 6463 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **Waypoint Interactive Runtime Bridge** (`waypoint-runtime-1`, placement: `footer`, 336 / 45000 chars): Loads gsap in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
