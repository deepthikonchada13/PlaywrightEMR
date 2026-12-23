import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run only StaffDashboard.spec.js
  testMatch: '**/StaffDashboard.spec.js',

  workers: 1,

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  
});