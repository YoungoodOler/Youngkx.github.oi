import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const port = 8788;
const projectRoot = path.resolve(__dirname, '..');

export default defineConfig({
  testDir: path.join(projectRoot, 'tests/e2e'),
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 30_000,
  expect: { timeout: 8_000 },
  reporter: 'line',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    actionTimeout: 8_000,
    navigationTimeout: 15_000,
    locale: 'zh-CN',
    timezoneId: 'Asia/Shanghai',
    channel: process.env.CI ? undefined : 'msedge',
    permissions: ['clipboard-read', 'clipboard-write'],
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'mobile-chromium',
      use: {
        ...devices['Pixel 5'],
        viewport: { width: 390, height: 844 },
      },
    },
  ],
  webServer: {
    command:
      'node node_modules/wrangler/bin/wrangler.js d1 migrations apply ARTICLE_INTERACTIONS --local --persist-to .wrangler/e2e-state && node node_modules/wrangler/bin/wrangler.js dev --local --ip 127.0.0.1 --port 8788 --local-upstream 127.0.0.1:8788 --upstream-protocol http --persist-to .wrangler/e2e-state --var LINKS_LOCAL_PREVIEW:true --log-level error',
    cwd: projectRoot,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
