import { expect, test } from './fixtures'

// The About page gives a sense of the person. The rest of her history is in her CV
// (Francesca's decision, 2026-12-11).
const LABELS = {
  en: { about: 'About', skills: 'Skills', languages: 'Languages', engineer: 'mechatronics engineer', spoken: ['English', 'French', 'Spanish'] },
  fr: { about: 'À propos', skills: 'Compétences', languages: 'Langues', engineer: 'mécatronicienne', spoken: ['Anglais', 'Français', 'Espagnol'] },
} as const

for (const lang of ['en', 'fr'] as const) {
  const t = LABELS[lang]

  test(`the ${lang} header's "${t.about}" opens the About page, from a Project's page`, async ({ page }) => {
    await page.goto(`${lang}/projects/textile-inspection/`)
    const link = page.getByRole('banner').getByRole('link', { name: t.about, exact: true })
    await link.click()
    await expect(page).toHaveURL(new RegExp(`/${lang}/about/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.about)
    await expect(link).toHaveAttribute('aria-current', 'page')
  })

  test.describe(`the ${lang} About page without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('has her photo, who she is, skills and languages, and nothing from the CV’s history', async ({ page }) => {
      expect((await page.goto(`${lang}/about/`))!.status()).toBe(200)
      const main = page.getByRole('main')
      const photo = main.getByRole('img', { name: /Francesca Camarena/ })
      await expect(photo).toBeVisible()
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0)
      await expect(main).toContainText(t.engineer)
      await expect(main.getByRole('region', { name: t.skills })).toContainText('Python')
      const languages = main.getByRole('region', { name: t.languages })
      for (const language of t.spoken) await expect(languages.getByText(language, { exact: true })).toBeVisible()
      await expect(main).not.toContainText(/Management Solutions|Newton College|Harvard/)
    })
  })
}
