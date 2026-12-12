import type { Page } from '@playwright/test'
import { SITE_ORIGIN, SITE_URL } from '../site.config.ts'
import { FIXTURE_GOATCOUNTER, FIXTURE_SITE } from './fixture-site'
import { VISIT_COUNTER, expect, test } from './fixtures'

/** Opens the fixture site at its public address, as a visitor has it once published. */
async function servePublicAddress(page: Page) {
  await page.route(`${SITE_ORIGIN}/**`, async (route) => {
    // Fetched apart from the page, which may move on (the bare address does) before the answer.
    const file = await fetch(route.request().url().replace(SITE_URL, FIXTURE_SITE))
    const contentType = file.headers.get('content-type') ?? undefined
    await route.fulfill({ status: file.status, contentType, body: Buffer.from(await file.arrayBuffer()) })
  })
}

/** Browsers say when a test drives them; a visitor's does not. */
const asVisitor = (page: Page) =>
  page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }))

/** The visits reported to GoatCounter from now on. */
async function visitsOf(page: Page) {
  const visits: { path: string | null; title: string | null }[] = []
  await page.route(VISIT_COUNTER, (route) => {
    const url = new URL(route.request().url())
    expect(url.origin + url.pathname).toBe(`https://${FIXTURE_GOATCOUNTER}.goatcounter.com/count`)
    visits.push({ path: url.searchParams.get('p'), title: url.searchParams.get('t') })
    return route.fulfill({ status: 200, body: '' })
  })
  return visits
}

test('each page a visitor opens is counted once, without cookies', async ({ page, context }) => {
  const visits = await visitsOf(page)
  await servePublicAddress(page)
  await asVisitor(page)
  await page.goto(`${SITE_URL}en/`)
  await expect.poll(() => visits.map((v) => v.path)).toEqual(['/en/'])
  await page.getByRole('banner').getByRole('link', { name: 'About' }).click()
  await expect.poll(() => visits.map((v) => v.path)).toEqual(['/en/', '/en/about/'])
  await page.getByRole('link', { name: 'Français' }).click()
  await expect.poll(() => visits.map((v) => v.path)).toEqual(['/en/', '/en/about/', '/fr/about/'])
  expect(visits[1].title).toMatch(/About/)
  expect(visits[2].title).toMatch(/À propos/)
  expect(await context.cookies()).toEqual([])
})

/** Goes through two pages, so that anything counted on the way has been sent. */
async function lookAround(page: Page, home: string) {
  await page.goto(home)
  await page.getByRole('banner').getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveTitle(/About/)
  await page.waitForLoadState('networkidle')
}

test('a test run is never counted, even at the public address', async ({ page }) => {
  const visits = await visitsOf(page)
  await servePublicAddress(page)
  await lookAround(page, `${SITE_URL}en/`)
  expect(visits).toEqual([])
})

test('a local preview is never counted', async ({ page }) => {
  const visits = await visitsOf(page)
  await asVisitor(page)
  await lookAround(page, `${FIXTURE_SITE}en/`)
  expect(visits).toEqual([])
})

test('the bare address counts as the homepage it leads to, not as a page of its own', async ({ page }) => {
  const visits = await visitsOf(page)
  await servePublicAddress(page)
  await asVisitor(page)
  await page.goto(SITE_URL)
  await expect(page).toHaveURL(`${SITE_URL}en/`)
  await expect.poll(() => visits.map((v) => v.path)).toEqual(['/en/'])
})
