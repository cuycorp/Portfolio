import { BASE_PATH, SITE_ORIGIN } from '../site.config.ts'
import { expect, test } from './fixtures'

/** Matches the browser's address when it shows this path inside the site, e.g. at('en/'). */
const at = (path: string) => new RegExp(`${(BASE_PATH + path).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)
const SITE = SITE_ORIGIN + BASE_PATH

for (const lang of ['en', 'fr']) {
  test(`the ${lang} homepage opens directly by its address`, async ({ page }) => {
    const response = await page.goto(`${lang}/`)
    expect(response?.status()).toBe(200)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
  })
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the bare address leads to the English homepage', async ({ page }) => {
    await page.goto('')
    await expect(page).toHaveURL(at('en/'))
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
  })
})

test('the bare address leads to the English homepage', async ({ page }) => {
  await page.goto('')
  await expect(page).toHaveURL(at('en/'))
})

test('switching language keeps the same page', async ({ page }) => {
  await page.goto('en/')
  await page.getByRole('link', { name: 'Français' }).click()
  await expect(page).toHaveURL(at('fr/'))
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(at('en/'))
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

for (const [lang, other] of [['en', 'fr'], ['fr', 'en']] as const) {
  test.describe(`the ${lang} homepage without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('has its own title, description, link preview and other-language pointer', async ({ page }) => {
      await page.goto(`${lang}/`)
      const head = page.locator('head')
      await expect(page).toHaveTitle(/Francesca Camarena/)
      const description = await head.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(20)
      await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', /Francesca Camarena/)
      await expect(head.locator('meta[property="og:description"]')).toHaveAttribute('content', description!)
      await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}${lang}/`)
      await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${lang}/`)
      await expect(head.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute('href', `${SITE}${lang}/`)
      await expect(head.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute('href', `${SITE}${other}/`)
      await expect(head.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${SITE}en/`)
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
    })
  })
}

test('the two homepages describe themselves in their own language', async ({ page }) => {
  await page.goto('en/')
  const en = await page.locator('meta[name="description"]').getAttribute('content')
  await page.goto('fr/')
  const fr = await page.locator('meta[name="description"]').getAttribute('content')
  expect(fr).not.toEqual(en)
})

// en/projects/ was once an index of every Project: Francesca dropped it, as the Scenes show them.
for (const address of ['no-such-page', 'en/no-such-page/', 'fr/projets/rien', 'en/projects/']) {
  test(`a bad address (${address}) shows a helpful "not found" page`, async ({ page }) => {
    const response = await page.goto(address)
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await page.getByRole('link', { name: /homepage/i }).click()
    await expect(page).toHaveURL(at('en/'))
  })
}

test.describe('the "not found" page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('still explains itself in both languages', async ({ page }) => {
    await page.goto('no-such-page')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await expect(page.getByText(/introuvable/i)).toBeVisible()
    await expect(page.getByRole('link', { name: /homepage/i })).toBeVisible()
  })
})
