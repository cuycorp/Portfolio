import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { projectContent } from './app/projects/vite-plugin.ts'
import { BASE_PATH, GOATCOUNTER, SITE_ORIGIN } from './site.config.ts'

export default defineConfig({
  base: BASE_PATH,
  define: {
    __SITE_URL__: JSON.stringify(SITE_ORIGIN + BASE_PATH),
    __GOATCOUNTER__: JSON.stringify(GOATCOUNTER),
    // The year the prerendered page shows; its script then moves on to the current one.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  plugins: [tailwindcss(), projectContent(), reactRouter()],
})
