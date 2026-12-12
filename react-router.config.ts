import { cp, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { Config } from '@react-router/dev/config'
import { LANGS } from './app/i18n.ts'
import { aboutPath, contactPath } from './app/paths.ts'
import { loadProjects } from './app/projects/content.server.ts'
import { projectPath } from './app/projects/paths.ts'
import { BASE_PATH, BUILD_DIR } from './site.config.ts'

export default {
  ssr: false, // GitHub Pages only serves files: every page is prerendered at build time
  basename: BASE_PATH,
  buildDirectory: BUILD_DIR,
  // Every page, in every language: one per Project folder, so adding a folder adds a page.
  async prerender() {
    const projects = loadProjects()
    return [
      '/',
      '/404',
      ...LANGS.flatMap((lang) => [
        `/${lang}/`,
        aboutPath(lang),
        contactPath(lang),
        ...projects.map((p) => projectPath(lang, p.slug)),
      ]),
    ]
  },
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
