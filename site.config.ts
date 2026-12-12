// Where the site is published. A custom domain later means changing these two values
// (or setting SITE_ORIGIN and BASE_PATH when building), nothing else: the site, the
// local preview server and the tests all read them from here.
export const SITE_ORIGIN = process.env.SITE_ORIGIN ?? 'https://cuycorp.github.io'
export const BASE_PATH = process.env.BASE_PATH ?? '/Portfolio/'

/** The site's full public address. */
export const SITE_URL = SITE_ORIGIN + BASE_PATH

/**
 * Francesca's code at GoatCounter, which counts visits without cookies: the "xyz" of
 * xyz.goatcounter.com. While it is empty, visits are not counted.
 */
export const GOATCOUNTER = process.env.GOATCOUNTER ?? ''

/** Port of the local server that serves the build as GitHub Pages would. */
export const PREVIEW_PORT = 4173

/**
 * The folder holding one folder per Project, and the folder the build writes to. Tests
 * override both to build the site from fixture Projects without touching the real one.
 */
export const PROJECTS_DIR = process.env.PROJECTS_DIR ?? 'content/projects'
export const BUILD_DIR = process.env.BUILD_DIR ?? 'build'
