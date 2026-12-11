import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { projectContent } from './app/projects/vite-plugin.ts'
import { BASE_PATH, SITE_ORIGIN } from './site.config.ts'

export default defineConfig({
  base: BASE_PATH,
  define: {
    __SITE_URL__: JSON.stringify(SITE_ORIGIN + BASE_PATH),
    // Fixed when the site is built, so the prerendered page and its script agree.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  plugins: [tailwindcss(), projectContent(), reactRouter()],
})
