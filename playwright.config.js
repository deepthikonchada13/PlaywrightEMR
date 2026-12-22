
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  testMatch: '**/StaffDashboard.spec.js',

  workers: 1,

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
