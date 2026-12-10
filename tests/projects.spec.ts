import { SITE_ORIGIN, BASE_PATH } from '../site.config.ts'
import { expect, test } from './fixtures'

const SITE = SITE_ORIGIN + BASE_PATH

/** The Projects, in the spec's order, as each language names them. */
const PROJECTS = [
  { slug: 'robot-playground', en: 'Robot Playground', fr: 'Robot Playground' },
  { slug: 'textile-inspection', en: 'Textile Inspection', fr: 'Inspection textile' },
  { slug: 'tokenscope', en: 'Tokenscope', fr: 'Tokenscope' },
] as const

for (const lang of ['en', 'fr'] as const) {
  test.describe(`every ${lang} Project page without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    for (const project of PROJECTS) {
      test(`${project.slug} opens by its address, written in ${lang}`, async ({ page }) => {
        const response = await page.goto(`${lang}/projects/${project.slug}/`)
        expect(response?.status()).toBe(200)
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        const title = page.getByRole('heading', { level: 1 })
        await expect(title).toHaveText(project[lang])
        // Every Project has French text: none falls back to English.
        await expect(title.locator('xpath=ancestor::*[@lang][1]')).toHaveAttribute('lang', lang)
        await expect(page).toHaveTitle(`${project[lang]} · Francesca Camarena`)
        expect((await page.locator('meta[name="description"]').getAttribute('content'))?.length).toBeGreaterThan(40)
      })
    }
  })

  for (const project of PROJECTS) {
    test(`${project.slug} opens in ${lang} without console errors, with its pictures and end links`, async ({ page }) => {
      // The fixtures check every page for console errors; here the scripts run too.
      await page.goto(`${lang}/projects/${project.slug}/`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project[lang])
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded()
        await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true)
      }
      await expect(page.getByRole('navigation', { name: lang === 'en' ? 'More projects' : 'Autres projets' }).getByRole('link')).toHaveCount(3)
    })
  }

  test(`the ${lang} index lists the Projects in their chosen order`, async ({ page }) => {
    await page.goto(`${lang}/projects/`)
    const entries = page.locator('main').getByRole('listitem')
    await expect(entries).toHaveCount(PROJECTS.length)
    for (const [i, project] of PROJECTS.entries()) await expect(entries.nth(i)).toContainText(project[lang])
  })
}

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
