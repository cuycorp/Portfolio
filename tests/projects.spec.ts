import { SITE_ORIGIN, BASE_PATH } from '../site.config.ts'
import { expect, test } from './fixtures'

const SITE = SITE_ORIGIN + BASE_PATH

const TEXTILE = {
  en: { name: 'Textile Inspection', results: 'Results' },
  fr: { name: 'Inspection textile', results: 'Résultats' },
} as const

for (const lang of ['en', 'fr'] as const) {
  test.describe(`the ${lang} Textile Inspection page without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('opens by its address with its own title, description and link preview', async ({ page }) => {
      const address = `${lang}/projects/textile-inspection/`
      const response = await page.goto(address)
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(TEXTILE[lang].name)
      await expect(page).toHaveTitle(`${TEXTILE[lang].name} · Francesca Camarena`)

      const head = page.locator('head')
      const description = await head.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(40)
      await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', new RegExp(TEXTILE[lang].name))
      await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE + address)
      const image = await head.locator('meta[property="og:image"]').getAttribute('content')
      expect(image).toMatch(new RegExp(`^${SITE}.+\\.jpg$`))
      const other = lang === 'en' ? 'fr' : 'en'
      await expect(head.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute(
        'href',
        `${SITE}${other}/projects/textile-inspection/`,
      )
    })
  })
}

for (const lang of ['en', 'fr'] as const) {
  test(`the ${lang} header's Projects link leads to the index, which opens Textile Inspection`, async ({ page }) => {
    await page.goto(`${lang}/`)
    await page.getByRole('banner').getByRole('link', { name: lang === 'en' ? 'Projects' : 'Projets' }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/projects/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'en' ? 'Projects' : 'Projets')
    await page.getByRole('link', { name: new RegExp(TEXTILE[lang].name) }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/projects/textile-inspection/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TEXTILE[lang].name)
    await expect(page.getByRole('heading', { level: 2, name: TEXTILE[lang].results })).toBeVisible()
  })
}
