# Prompt: rebuild "weft" (a deterministic AI workflow agent platform with interactive control plane & approval gates)

Paste everything below the line into your AI coding agent.

---

Build a self-contained **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** AI workflow agent platform showcase at `/weft` inside `src/app/(weft)/`, using **Motion (`motion/react`)** and **Lucide icons (`lucide-react`)**. Install `npm i next react react-dom motion lucide-react`. Keep all files, state, and tests self-contained inside `src/app/(weft)/` with zero external API dependencies.

**Central visual concept:** A crisp daylight engineering aesthetic for **weft** (`"Deterministic AI Workflow Agents for Production Work"`) pairing pure white `#FFFFFF` and pale ice-blue `#F9FAFD` / `#F4F6FB` surfaces with crisp `#E6E9F2` hairlines, deep slate `#11131A` / `#606575` inks, ambient iris `#E0E7FF` and pearl-apricot `#FFF7F2` / `#F6D6C2` blurs, and beveled indigo CTAs (`#6B6FF6` → `#4B43E2` / `#4F46E5`). Features a sticky backdrop-blurred `Navbar`, an interactive 3-preset live workflow pipeline canvas (`HeroCanvas`) with human-in-the-loop approval gates, an 8-connector `StackStrip`, a 3-tab `ControlPlaneSection` (`Model Routing`, `Guardrails`, `Human Approvals`), a runtime `ComparisonSection`, a filterable 6-card `PlaybooksSection` with detail/clone drawers, a scroll-driven `ReliabilitySection` governance timeline, an annual/monthly `PricingSection`, `WorkspaceModal` + `WalkthroughModal`, and a parallax wordmark `FooterSection`.

## Brand & Tokens

- **Positioning & Metadata (`layout.tsx`):** Title `"weft — Deterministic AI Workflow Agents for Production Work"`, description `"AI workflow agent platform for building, governing, and running deterministic multi-step AI agents with scoped tool calls, idempotent retries, and human-in-the-loop approval gates."`, viewport `themeColor: "#FFFFFF"`, `body` `font-sans bg-white text-[#11131A] antialiased selection:bg-[#E0E7FF] selection:text-[#11131A]`.
- **Palette (`weft.css` & components):**
  - Surfaces & borders: `#FFFFFF` base, `#F9FAFD` / `#FAFBFD` / `#F4F6FB` / `#F8FAFF` tinted bands, `#E6E9F2` / `#E5E8F2` / `#EAEDF6` / `#CBD5E1` hairlines
  - Indigo / iris brand ramp: `#4F46E5` primary focus/brand indigo, `#6B6FF6` / `#4B43E2` / `#6C70F8` / `#5B58F0` / `#4840E0` / `#6366F1` / `#818CF8` button & badge gradients, `#A5B4FC` / `#C7D2FE` / `#E0E7FF` / `#F5F7FF` active tints, `#3730A3` deep accent
  - Ink & warm callout tones: `#11131A` primary ink, `#3C4152` / `#4C5266` / `#606575` / `#666D80` / `#9AA0B4` slate ramp, `#FFF7F2` / `#F6D6C2` variance/apricot pills
- **Typography (`layout.tsx` & `weft.css`):** Load `Manrope` (`--font-manrope`, `--font-sans`) and `IBM_Plex_Mono` (`400`, `500`, `--font-ibm-plex-mono`, `--font-mono`) via `next/font/google` and map via `@theme inline`. Enforce `focus-visible` `2px solid #4F46E5`.

## Layout & Architecture

- **Root Shell (`WeftLandingPage.tsx` inside `WeftApp.tsx`):** Wrapped in `MotionProvider`, manages `modalIntent` (`mode: 'start' | 'demo' | 'signin'`, optional `planName` and `clonedPlaybook`) for `WorkspaceModal` and `walkthroughOpen` for `WalkthroughModal`. Cloning any playbook in `PlaybooksSection` opens `WorkspaceModal` pre-mapped to its operational category (`Finance Ops`, `Engineering Automation`, `Customer Operations`).

## Sections

1. **Sticky Backdrop Navbar & Mobile Drawer (`Navbar.tsx`, `WeftLogo.tsx`)** — `sticky top-0 z-40` `64px` bar over `bg-white/85 backdrop-blur-md` with `WeftLogo`, 4 animated-underline links (`Control Plane`, `Playbooks`, `Reliability`, `Pricing`), `"Sign in"` button, beveled `MagneticButton` `"Start Building"` CTA, and `Escape`-dismissible mobile menu.
2. **Hero & Live Multi-Step Agent Canvas (`HeroCanvas.tsx`)** — Ambient drifting iris/apricot glow backdrop framing `BlurRevealWords` H1 (`"AI Agents Built for / Production [GitBranch badge] Work."`), `"Typed tool calls, deterministic retries, and human sign-off before every write."`, `"Start Building"` + `"90s Walkthrough"` buttons, and a live 3-stage pipeline simulator cycling or manually switching 3 `WORKFLOW_PRESETS` (`Invoices` `stripe.invoice.overdue` `tr_94a8c1`, `PR Security` `github.pr.opened` `tr_71d3e9`, `Support` `zendesk.ticket.p1` `tr_52f0b4`) with `Run`/`Auto-Play` controls, animated `liveMs` counter, and `"Approve & Dispatch"` gate transitioning from `awaiting_approval` to `completed` (`#WF-8841`–`#WF-8843`).
3. **Native Stack Connectors (`StackStrip.tsx`)** — 8-cell hairline grid (`PostgreSQL`, `Stripe`, `Linear`, `GitHub`, `Slack`, `Supabase`, `Notion`, `Webhook`) on `#F9FAFD`.
4. **Typed Control Plane Workbench (`ControlPlaneSection.tsx`)** — Section `#control-plane` (`"Every step typed, gated, and observable."`) with `layoutId="control-tab"` segmented control switching `Model Routing` (`standard` vs `ambiguous` confidence paths), `Guardrails` (`strictSchema` toggle), and `Human Approvals` (`pending` / `approved` / `revision` interactive sign-off states).
5. **Prompt Chains vs Weft Runtime Matrix (`ComparisonSection.tsx`)** — 4-row table (`Retries`, `Tool calls`, `Debugging`, `Permissions`) contrasting ad-hoc prompt chains against Weft Runtime (`#F5F7FF` / `#F8F9FF` highlighted column).
6. **Production Playbooks Library (`PlaybooksSection.tsx`)** — Section `#playbooks` filtering 6 `PLAYBOOKS` across `All`, `Engineering`, `Finance`, and `Operations` (`AR Split-Term Collector`, `Vendor Invoice Matching`, `PR Security Auditor`, `Incident Rollback`, `VIP Ticket Escalation`, `CRM Account Dedup`) with bespoke mini-UI stage headers, guardrails, SLA targets, detail inspection, and `"Clone"` handoff to `WorkspaceModal`.
7. **Reliability Metrics & Governance Spine (`ReliabilitySection.tsx`)** — Section `#reliability` (`"Engineered like backend infrastructure."`) pairing a sticky left column with a `2x2` `AnimatedNumber` KPI block (`99.95%` Workflow SLA, `100%` Typed Tool Calls, `< 120ms` Routing Overhead, `SOC2` Audit Ready) against a scroll-driven `useSpring(scrollYProgress)` vertical spine linking `01 Idempotent Keys`, `02 Time-Travel Replay`, `03 Ephemeral Credentials`, and `04 Append-Only Ledger`.
8. **Pricing, Action Modals & Parallax Footer (`PricingSection.tsx`, `ActionModals.tsx`, `FooterSection.tsx`)** — Section `#pricing` (`"Predictable pricing at any scale."`) toggling `Monthly` vs `Annual (-20%)` via `layoutId="pricing-billing-thumb"` across `Builder` (`$0`), `Team` (`$149/mo` or `$119/mo` `"Save $360/yr"`), and `Enterprise` (`Custom`), followed by `"Ship agents your ops team can trust."` CTA band, locally validated footer email subscription, and scroll-parallax oversized `"weft"` wordmark (`useTransform` `'30%'` → `'16%'`).

## Interactive Mechanics & Logic

- **Workflow & Pricing State Engine (`lib/workflow-engine.ts`):**
  - `createInitialRunState`, `startWorkflowRun`, `advanceRunPhase`, `approveWorkflowGate`, `switchWorkflowPreset`, `getNextPresetId`, and `getStepStatus` implement a deterministic 3-step execution state machine (`idle` → `step1` → `step2` → `awaiting_approval` → `completed`), locking step 3 in `paused` until explicit `approveWorkflowGate` adds `approval.latencyMs`.
  - `filterPlaybooks` filters by `'All' | 'Engineering' | 'Finance' | 'Operations'`; `formatTierPrice` computes monthly, `-20%` annual savings, `$0`, and `Custom` tiers; `validateEmail` and `validateWorkspaceSubmission` validate work email and `USE_CASE_OPTIONS` (`Finance Ops`, `Engineering Automation`, `Customer Operations`, `Custom Stack`).

## Motion & Fallbacks

- **Motion Primitives (`MotionPrimitives.tsx`):** Defines `EASE_PRECISION = [0.22, 1, 0.36, 1]` and `SPRING_TACTILE = { type: 'spring', stiffness: 420, damping: 30, mass: 0.6 }` powering `MagneticButton` (capped `±4px` fine-pointer spring pull + diagonal sheen), `BlurRevealWords`, and `ScrollProgressBar`.
- **Reduced Motion & Pointer Guards:** `useReducedMotion()` disables ambient orbital drift, auto-play loop cycling in `HeroCanvas`, `MagneticButton` pointer offsets and sheen, `AnimatedNumber` count-up interpolation, and `ScrollProgressBar` / footer parallax transforms; `weft.css` sets `scroll-behavior: auto` under `@media (prefers-reduced-motion: reduce)`.

## Assets, Structure & Verification

- **Files (`src/app/(weft)/`):** `layout.tsx`, `weft/{page.tsx,WeftApp.tsx,weft.css,assets.tsx,assets.generated.ts,icon.svg,opengraph-image.tsx}`, `weft/components/{ActionModals,ComparisonSection,ControlPlaneSection,FooterSection,HeroCanvas,MotionPrimitives,MotionProvider,Navbar,PlaybooksSection,PricingSection,ReliabilitySection,StackStrip,WeftLandingPage,WeftLogo}.tsx`, `weft/lib/{workflow-engine,workflow-engine.test}.ts`.
- **Unit & E2E Tests:** `src/app/(weft)/weft/lib/workflow-engine.test.ts` tests `createInitialRunState`, `startWorkflowRun`, `advanceRunPhase`, `approveWorkflowGate`, `switchWorkflowPreset`, `getNextPresetId`, `getStepStatus`, `filterPlaybooks`, `formatTierPrice`, `validateEmail`, and `validateWorkspaceSubmission`; `tests/e2e/weft.spec.ts` verifies `/templates/weft` rendering, `390x844` mobile `scrollWidth <= 390`, and `reducedMotion: "reduce"` visibility.
