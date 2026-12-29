import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "api.spec.ts",
  workers: 1,
  retries: 0,
  reporter: "line",
  globalTeardown: "./global-teardown.ts",
  use: {
    baseURL: "http://127.0.0.1:4174",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node server.mjs",
    url: "http://127.0.0.1:4174/health",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
