import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

// ✅ Load environment variables from .env
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',

  /* Longer timeout for slow UAT environment */
  timeout: 120000,

  /* Run tests in sequence for debugging */
  fullyParallel: false,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter to use. */
  reporter: [['html', { open: 'never' }]],

  /* Shared settings for all tests */
  use: {
    /* Run in headed mode for debugging */
    headless: false,

    /* Base URL */
    baseURL: 'https://uat.thelifedao.io',

    /* Default viewport */
    viewport: { width: 1280, height: 720 },

    /* Ignore HTTPS errors (important for UAT/staging) */
    ignoreHTTPSErrors: true,

    /* Automatically download needed browsers */
    launchOptions: {
      slowMo: 1000,
    },

    /* Collect trace for debugging */
    trace: 'on-first-retry',

    /* Save video on failure */
    video: 'retain-on-failure',

    /* Increase action timeout globally */
    actionTimeout: 15000,

    /* Add screenshot capture */
    screenshot: 'only-on-failure',
  },

  /* Configure browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
