import { defineConfig, devices } from '@playwright/test'
import { BASE_PATH, PREVIEW_PORT } from './site.config.ts'
import { FIXTURE_BUILD_DIR, FIXTURE_GOATCOUNTER, FIXTURE_PORT, FIXTURE_PROJECTS_DIR, FIXTURE_SITE } from './tests/fixture-site.ts'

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
  webServer: [
    {
      command: 'npm run preview',
      url,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      // The same site, built from fixture Projects (see tests/fixture-site.ts).
      command: `npm run build && node scripts/serve-pages.mjs ${FIXTURE_BUILD_DIR}/client ${FIXTURE_PORT}`,
      env: { PROJECTS_DIR: FIXTURE_PROJECTS_DIR, BUILD_DIR: FIXTURE_BUILD_DIR, GOATCOUNTER: FIXTURE_GOATCOUNTER },
      url: FIXTURE_SITE,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
})
