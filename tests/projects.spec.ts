import { SITE_URL as SITE } from '../site.config.ts'
import { expect, test } from './fixtures'

/** The Projects, in the spec's order. */
const PROJECTS = [
  { slug: 'robot-playground', name: 'Robot Playground' },
  { slug: 'textile-inspection', name: 'Textile Inspection' },
  { slug: 'tokenscope', name: 'Tokenscope' },
] as const

test.describe('every Project page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const { slug, name } of PROJECTS) {
    test(`${slug} opens by its address with its own title, description and link preview`, async ({ page }) => {
      const address = `projects/${slug}/`
      const response = await page.goto(address)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
      await expect(page).toHaveTitle(`${name} · Francesca Camarena`)

      const head = page.locator('head')
      const description = await head.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(40)
      await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', new RegExp(name))
      await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE + address)
      const image = await head.locator('meta[property="og:image"]').getAttribute('content')
      expect(image).toMatch(new RegExp(`^${SITE}.+\\.(jpg|png)$`))
    })
  }
})

for (const { slug, name } of PROJECTS) {
  test(`${slug} opens without console errors, with its pictures and end links`, async ({ page }) => {
    // The fixtures check every page for console errors; here the scripts run too.
    await page.goto(`projects/${slug}/`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
    for (const img of await page.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded()
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true)
    }
    await expect(page.getByRole('navigation', { name: 'More projects' }).getByRole('link')).toHaveCount(3)
  })
}
