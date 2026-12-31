const { defineConfig } = require('@playwright/test');
const {
  createAzurePlaywrightConfig,
  ServiceOS
} = require('@azure/playwright');
const { DefaultAzureCredential } = require('@azure/identity');

const config = require('./playwright.config');

export default defineConfig(
  config,
  createAzurePlaywrightConfig(config, {
    exposeNetwork: '<loopback>',
    connectTimeout: 3 * 60 * 1000,
    os: ServiceOS.LINUX,
    credential: new DefaultAzureCredential(),
  }),
  {
    timeout: 180000,
    expect: { timeout: 10000 },
    retries: 1,
    reporter: [
      ['html', { open: 'never' }],
      ['@azure/playwright/reporter'],
    ],
  }
);