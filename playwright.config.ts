import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: 'http://localhost:4321',
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
  },
  webServer: { command: 'npm run preview', url: 'http://localhost:4321', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'laptop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 820 } } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'small phone', use: { ...devices['Pixel 7'], viewport: { width: 320, height: 640 } } },
  ],
});
