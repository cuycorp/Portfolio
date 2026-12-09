import { defineConfig, devices } from '@playwright/test'
import { BASE_PATH, PREVIEW_PORT } from './site.config.ts'

const url = `http://localhost:${PREVIEW_PORT}${BASE_PATH}`

// One seam: the production build, served as GitHub Pages serves it.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: url },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run preview',
    url,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
