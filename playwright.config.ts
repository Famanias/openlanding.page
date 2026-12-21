import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
import path from "node:path";

const offlineFontMock = path.resolve(process.cwd(), ".openlanding-page/volume-zero/scratch/font-mocks.cjs");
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
    // Tailwind is wired through turbopack.rules in next.config.ts, so build with Turbopack: `--webpack` skips
    // it and drops every utility class (overflow-hidden, overflow-x-auto, ...) from templates that use them.
    command: `bun run build && node node_modules/next/dist/bin/next start --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
    env: {
      VOTES_ALLOW_MEMORY: "1",
      DOWNLOADS_STORAGE_MODE: process.env.DOWNLOADS_STORAGE_MODE ?? "local",
      DOWNLOADS_LOCAL_DIR: process.env.DOWNLOADS_LOCAL_DIR ?? path.resolve(process.cwd(), ".local-downloads"),
      DOWNLOADS_ALLOW_FIXTURE_FALLBACK: process.env.DOWNLOADS_ALLOW_FIXTURE_FALLBACK ?? "1",
      AUTH_SESSION_SECRET: process.env.AUTH_SESSION_SECRET ?? "playwright-local-test-secret-32-bytes-min",
      AUTH_URL: process.env.AUTH_URL ?? baseURL,
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? "playwright-dummy-google-client-id",
      GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ?? "playwright-dummy-google-client-secret",
      GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID ?? "playwright-dummy-github-client-id",
      GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET ?? "playwright-dummy-github-client-secret",
      NODE_OPTIONS: "--max-old-space-size=4096",
      ...(existsSync(offlineFontMock) ? { NEXT_FONT_GOOGLE_MOCKED_RESPONSES: offlineFontMock } : {}),
    },
    timeout: 300_000,
  },
});
