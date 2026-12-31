import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 180000,

  retries: 1,

  expect: { timeout: 10000 },

  // Run only StaffDashboard.spec.js
  testMatch: '**/StaffDashboard.spec.js',

  workers: 1,

  use: {
    headless: true,
    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  
});