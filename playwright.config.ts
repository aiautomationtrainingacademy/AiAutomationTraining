import { defineConfig, devices } from '@playwright/test';

const projects = [
  {
    name: 'chrome',
    use: {
      ...devices['Desktop Chrome'],
      channel: 'chrome',
      headless: false,
    },
  },
  {
    name: 'firefox',
    use: {
      ...devices['Desktop Firefox'],
      headless: false,
    },
  },
  {
    name: 'webkit',
    use: {
      ...devices['Desktop Safari'],
      headless: false,
    },
  },
];

/**
 * Day 3 trainer project config.
 * Covers S3.2 topics: baseURL, trace/screenshot capture, retries,
 * the assertion timeout default, and multi-browser projects.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,  // S3.6 — run tests in the same worker sequentially (default is true)
  workers: 1,
  retries: 1,
  timeout: 30_000,          // S3.6 — test-level timeout (30s default, shown explicitly here)
  expect: {
    timeout: 5_000,          // S3.6 — assertion timeout default
  },
  reporter: [['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'https://automationexercise.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
  },
  projects,
});
