import { BASE_PATH, PREVIEW_PORT } from '../site.config.ts'

/**
 * A second build of the site, made from the fixture Projects in tests/content/projects
 * instead of the real ones, with a made-up GoatCounter code, and served beside it. Tests of how a Project page is put
 * together and of how visits are counted use it, so they never depend on (or ship) made-up
 * content.
 */
export const FIXTURE_PROJECTS_DIR = 'tests/content/projects'
export const FIXTURE_BUILD_DIR = 'build-fixtures'
export const FIXTURE_PORT = PREVIEW_PORT + 1
export const FIXTURE_SITE = `http://localhost:${FIXTURE_PORT}${BASE_PATH}`

/** The GoatCounter code the fixture build counts with, so no test needs Francesca's own. */
export const FIXTURE_GOATCOUNTER = 'fixture-site'
