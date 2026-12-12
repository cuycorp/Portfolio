import { BASE_PATH, SITE_URL as SITE } from '../site.config.ts'
import { expect, test } from './fixtures'

/** Matches the browser's address when it shows this path inside the site, e.g. at('about/'). */
const at = (path: string) => new RegExp(`${(BASE_PATH + path).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)

const PAGES = ['', 'about/', 'contact/']

for (const path of PAGES) {
  test.describe(`the page at "/${path}" without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('opens directly by its address, in English, with its own title, description and link preview', async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page).toHaveURL(at(path)) // no detour on the way
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)

      const head = page.locator('head')
      await expect(page).toHaveTitle(/Francesca Camarena/)
      const description = await head.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(20)
      await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', /Francesca Camarena/)
      await expect(head.locator('meta[property="og:description"]')).toHaveAttribute('content', description!)
      await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE + path)
      await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE + path)
    })
  })
}

// The site was once in French too: Francesca keeps it in English only (2026-12-12).
for (const path of [...PAGES, 'projects/textile-inspection/', 'no-such-page']) {
  test(`the page at "/${path}" offers no other language`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeAttached()
    await expect(page.locator('a[hreflang], link[hreflang], [lang="fr"]')).toHaveCount(0)
    await expect(page.getByRole('link', { name: /^(EN|FR)\b|English|Français/ })).toHaveCount(0)
  })
}

// Addresses the site once had, before it was published, lead nowhere either.
for (const address of ['no-such-page', 'no-such-page/', 'projects/', 'en/', 'fr/']) {
  test(`a bad address (${address}) shows a helpful "not found" page`, async ({ page }) => {
    const response = await page.goto(address)
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await page.getByRole('link', { name: /homepage/i }).click()
    await expect(page).toHaveURL(at(''))
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
  })
}

test.describe('the "not found" page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('still explains itself', async ({ page }) => {
    await page.goto('no-such-page')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await expect(page.getByRole('link', { name: /homepage/i })).toBeVisible()
  })
})
