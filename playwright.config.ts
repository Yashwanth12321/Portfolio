import { defineConfig } from "@playwright/test";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: {
    baseURL: url,
    // Set CHROMIUM_PATH to use an installed browser instead of Playwright's own.
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: { command: "next start -p 3100", url },
});
