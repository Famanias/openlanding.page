import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

const offlineFontMock = path.resolve(process.cwd(), "tests/fixtures/font-mocks.cjs");
const port = Number(process.env.PLAYWRIGHT_PORT ?? "3100");
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PLAYWRIGHT_PORT must be a valid port number");
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // Several Chromium pages render WebGL at once; cap parallelism so shared machines don't run out of memory.
  workers: 3,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL } }],
  webServer: {
    // Reuse the package build command so browser and release builds share compiler settings.
    command: `npm run build && node node_modules/next/dist/bin/next start --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
    env: {
      VOTES_ALLOW_MEMORY: "1",
      NODE_OPTIONS: "--max-old-space-size=8192",
      NEXT_FONT_GOOGLE_MOCKED_RESPONSES: offlineFontMock,
    },
    timeout: 900_000,
  },
});
