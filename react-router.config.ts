import { cp, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { Config } from '@react-router/dev/config'
import { BASE_PATH } from './site.config.ts'

export default {
  ssr: false, // GitHub Pages only serves files: every page is prerendered at build time
  basename: BASE_PATH,
  prerender: ['/', '/en/', '/fr/', '/404'],
  // Prerendered pages land in a folder named after the base path while assets do not.
  // GitHub Pages serves the uploaded folder at the base path already, so lift them up.
  // The "not found" page becomes 404.html, which GitHub Pages serves for missing addresses.
  async buildEnd({ reactRouterConfig: { buildDirectory } }) {
    const client = join(buildDirectory, 'client')
    if (BASE_PATH !== '/') {
      const nested = join(client, BASE_PATH)
      await cp(nested, client, { recursive: true, force: true })
      await rm(nested, { recursive: true })
    }
    await rename(join(client, '404', 'index.html'), join(client, '404.html'))
    await rm(join(client, '404'), { recursive: true })
    // Every page is prerendered, so React Router's fallback for unknown pages is never used.
    await rm(join(client, '__spa-fallback.html'), { force: true })
  },
} satisfies Config
