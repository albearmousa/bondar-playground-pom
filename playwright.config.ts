import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

if (existsSync(".env")) process.loadEnvFile(".env");

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  // Fail the CI build if a test.only was left in the code.
  forbidOnly: isCI,
  // Retry on CI only; locally a flaky test should be visible at once.
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : 4,
  // CI writes blob reports, which the workflow merges into one HTML report.
  reporter: isCI
    ? [["blob"], ["github"], ["list"]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL || "https://playground.bondaracademy.com",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
