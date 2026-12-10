'use client';

import { FlyleafLanding } from './components/FlyleafLanding';
import type { AvailableFlowAssets } from './components/FlowAssetContext';

const AVAILABLE_FLOW_ASSETS: AvailableFlowAssets = {
  '/templates/flyleaf/aistudio/hero_pine_canopy_57d8844f.mp4': true,
  '/templates/flyleaf/aistudio/footer_pine_dusk_mist_b58b2fb5.mp4': true,
  '/templates/flyleaf/aistudio/showcase_quiet_inbox_reel_poster_0d98e7af.jpg': true,
  '/templates/flyleaf/aistudio/demo_behavioral_flow_poster_f62a0922.jpg': true,
  '/templates/flyleaf/aistudio/demo_deliverability_pulse_poster_09dee88b.jpg': true,
  '/templates/flyleaf/aistudio/demo_editorial_craft_poster_ab0606bb.jpg': true,
  '/templates/flyleaf/aistudio/prefooter_morning_correspondence_21978779.jpg': true,
  '/templates/flyleaf/template_milestone_header.jpg': true,
};

export default function FlyleafApp() {
  return <FlyleafLanding availableAssets={AVAILABLE_FLOW_ASSETS} />;
}
