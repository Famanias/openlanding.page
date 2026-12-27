# Webflow MCP Import Prompt: weft (weft)

Import the **weft** (AI Agent Workflow SaaS) landing page template from OpenLandingPage into the user's active Webflow site using the official **Webflow MCP** tools.

- **Live Reference:** https://www.openlanding.page/templates/weft
- **Structured Webflow Manifest (JSON):** https://www.openlanding.page/copy/weft-webflow.json
- **Standalone HTML Export (DOM & CSS source of truth):** https://www.openlanding.page/api/downloads/weft

## 0. Retrieve the Template Data (OpenLanding MCP or Direct Fetch)

1. **If the `openlanding` MCP server is connected in your environment:**
   - Call `get_webflow_manifest({ slug: "weft" })` to load the structured token, asset, and section manifest.
   - As you build each section below, call `get_webflow_section({ slug: "weft", sectionId: "section-1" })` (and so on) to pull that section's scoped CSS and custom-code blocks one section at a time.
2. **If only the official `webflow` MCP server is connected:**
   - Fetch `https://www.openlanding.page/copy/weft-webflow.json` for the structured JSON manifest and use the token and section specifications embedded below.
   - Always call `webflow_guide_tool` once at the start of the session before calling other Webflow MCP tools.

---

## 1. Webflow Variables (`data_variable_tool`)

Create or select a Variable Collection named **`weft Tokens`**, then create these native Webflow variables so the user can restyle colors, fonts, and spacing globally in the Webflow Designer:

### Color Variables (`create_color_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Color / Palette 1` | `--color-palette-1` | `#FFFFFF` | `static_value` |
| `Color / Palette 2` | `--color-palette-2` | `#11131A` | `static_value` |
| `Color / Palette 3` | `--color-palette-3` | `#E0E7FF` | `static_value` |

### Font Family Variables (`create_font_family_variable`)
| Variable Name | CSS Token | Primary Family | Source |
|---|---|---|---|
| `Font / Sans` | `--font-sans` | `Manrope` | Google Font: `Manrope` |
| `Font / Mono` | `--font-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |
| `Font / Manrope` | `--font-manrope` | `Manrope` | Google Font: `Manrope` |
| `Font / IBM Plex Mono` | `--font-ibm-plex-mono` | `IBM Plex Mono` | Google Font: `IBM Plex Mono` |

### Size Variables (`create_size_variable`)
| Variable Name | CSS Token | Value | Mode |
|---|---|---|---|
| `Size / Max Width` | `--max-width` | `1280px` | `static_value` |

---

## 2. Fonts & Site Assets (`data_fonts_tool` & `data_assets_tool`)

1. **Fonts:** Load the Google Fonts listed above in the page/site `<head>` (or upload custom `.woff2` files via `data_fonts_tool` > `create_font`) and bind the font family variables to your base `Body`, heading, and mono classes.
2. **Images & SVGs:** Create an asset folder named `weft` with `data_assets_tool` > `create_asset_folder`, upload the template's media assets via `create_asset`, and attach them to native Webflow `Image` elements so the user can double-click any image on the canvas to swap it:
- `weft.webp` (image/webp) — https://www.openlanding.page/gallery/weft.webp (Gallery preview capture)
- `preview-1600.webp` (image/webp) — https://www.openlanding.page/templates/weft/preview-1600.webp (Template media asset)

---

## 3. Section-by-Section Build Plan (`data_whtml_builder`, `data_element_builder`, `data_style_tool`)

Build all text, headings, buttons, links, cards, and forms as **native editable Webflow elements** styled with reusable classes via `data_style_tool` (including `main`, `medium`, `small`, and `tiny` breakpoints plus `hover` and `focus-visible` pseudo-states). Only place WebGL/Three.js canvases, procedural shaders, or pinned scroll-scrub tracks inside scoped `HtmlEmbed` islands (`hybrid-embed`).

1. **Sticky Backdrop Navbar & Mobile Drawer (`Navbar.tsx`, `WeftLogo.tsx`)** (`section-1`, mode: `native-whtml`): — `sticky top-0 z-40` `64px` bar over `bg-white/85 backdrop-blur-md` with `WeftLogo`, 4 animated-underline links (`Control Plane`, `Playbooks`, `Reliability`, `Pricing`), `"Sign in"` button, beveled `MagneticButton` `"Start Building"` CTA, and `Escape`-dismissible mobile menu.
2. **Hero & Live Multi-Step Agent Canvas (`HeroCanvas.tsx`)** (`section-2`, mode: `hybrid-embed`): — Ambient drifting iris/apricot glow backdrop framing `BlurRevealWords` H1 (`"AI Agents Built for / Production [GitBranch badge] Work."`), `"Typed tool calls, deterministic retries, and human sign-off before every write."`, `"Start Building"` + `"90s Walkthrough"` buttons, and a live 3-stage pipeline simulator cycling or manually switching 3 `WORKFLOW_PRESETS` (`Invoices` `stripe.invoice.overdue` `tr_94a8c1`, `PR Security` `github.pr.opened` `tr_71d3e9`, `Support` `zendesk.ticket.p1` `tr_52f0b4`) with `Run`/`Auto-Play` controls, animated `liveMs` counter, and `"Approve & Dispatch"` gate transitioning from `awaiting_approval` to `completed` (`#WF-8841`–`#WF-8843`).
   - *Custom-code island note:* Contains interactive 3D/WebGL, procedural canvas, or pinned scroll-scrubbed stage requiring an HtmlEmbed + page footer script.
3. **Native Stack Connectors (`StackStrip.tsx`)** (`section-3`, mode: `native-whtml`): — 8-cell hairline grid (`PostgreSQL`, `Stripe`, `Linear`, `GitHub`, `Slack`, `Supabase`, `Notion`, `Webhook`) on `#F9FAFD`.
4. **Typed Control Plane Workbench (`ControlPlaneSection.tsx`)** (`section-4`, mode: `native-whtml`): — Section `#control-plane` (`"Every step typed, gated, and observable."`) with `layoutId="control-tab"` segmented control switching `Model Routing` (`standard` vs `ambiguous` confidence paths), `Guardrails` (`strictSchema` toggle), and `Human Approvals` (`pending` / `approved` / `revision` interactive sign-off states).
5. **Prompt Chains vs Weft Runtime Matrix (`ComparisonSection.tsx`)** (`section-5`, mode: `native-whtml`): — 4-row table (`Retries`, `Tool calls`, `Debugging`, `Permissions`) contrasting ad-hoc prompt chains against Weft Runtime (`#F5F7FF` / `#F8F9FF` highlighted column).
6. **Production Playbooks Library (`PlaybooksSection.tsx`)** (`section-6`, mode: `native-whtml`): — Section `#playbooks` filtering 6 `PLAYBOOKS` across `All`, `Engineering`, `Finance`, and `Operations` (`AR Split-Term Collector`, `Vendor Invoice Matching`, `PR Security Auditor`, `Incident Rollback`, `VIP Ticket Escalation`, `CRM Account Dedup`) with bespoke mini-UI stage headers, guardrails, SLA targets, detail inspection, and `"Clone"` handoff to `WorkspaceModal`.
7. **Reliability Metrics & Governance Spine (`ReliabilitySection.tsx`)** (`section-7`, mode: `native-whtml`): — Section `#reliability` (`"Engineered like backend infrastructure."`) pairing a sticky left column with a `2x2` `AnimatedNumber` KPI block (`99.95%` Workflow SLA, `100%` Typed Tool Calls, `< 120ms` Routing Overhead, `SOC2` Audit Ready) against a scroll-driven `useSpring(scrollYProgress)` vertical spine linking `01 Idempotent Keys`, `02 Time-Travel Replay`, `03 Ephemeral Credentials`, and `04 Append-Only Ledger`.
8. **Pricing, Action Modals & Parallax Footer (`PricingSection.tsx`, `ActionModals.tsx`, `FooterSection.tsx`)** (`section-8`, mode: `native-whtml`): — Section `#pricing` (`"Predictable pricing at any scale."`) toggling `Monthly` vs `Annual (-20%)` via `layoutId="pricing-billing-thumb"` across `Builder` (`$0`), `Team` (`$149/mo` or `$119/mo` `"Save $360/yr"`), and `Enterprise` (`Custom`), followed by `"Ship agents your ops team can trust."` CTA band, locally validated footer email subscription, and scroll-parallax oversized `"weft"` wordmark (`useTransform` `'30%'` → `'16%'`).

---

## 4. Native Webflow IX3 Interactions (`data_interactions_tool`)

- Recreate section entrance reveals (fade-in, slide-up, staggered card entrances) and simple click/hover toggles with `data_interactions_tool` > `create_interaction`.
- Always animate opacity under `wf:transform` (e.g. `{"wf:transform": {"opacity": ["0%", "100%"]}}`), never `wf:style`.
- Include `conditionalPlayback: [{ type: "prefers-reduced-motion", behavior: "skip-to-end" }]` on every entrance interaction.

---

## 5. Custom-Code Islands & Page Scripts (`data_scripts_tool` & `HtmlEmbed`)

Keep every custom-code block under Webflow's 50,000-character limit (pre-chunked at 45000 chars in the manifest). Apply head styles and footer runtime bridges via `data_scripts_tool` > `set_page_freeform_code`:

- **weft Scoped Styles** (`weft-styles-1`, placement: `head`, 836 / 45000 chars): Authored custom CSS variables, pseudo-elements, and keyframe rules that supplement native Webflow styles.
- **weft Interactive Runtime Bridge** (`weft-runtime-1`, placement: `footer`, 268 / 45000 chars): Loads motion in page footer custom code with prefers-reduced-motion guard. It does not include this template's own scene or scroll controllers: take those scripts from the standalone HTML export, or use a still image in their place.
