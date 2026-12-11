import { expect, test } from './fixtures'

// After the Scenes, the homepage gives a sense of the person in an About section. The
// rest of her history is in her CV (Francesca's decision, 2026-12-11).
const LABELS = {
  en: { about: 'About', skills: 'Skills', languages: 'Languages', engineer: 'mechatronics engineer', spoken: ['English', 'French', 'Spanish'] },
  fr: { about: 'À propos', skills: 'Compétences', languages: 'Langues', engineer: 'mécatronicienne', spoken: ['Anglais', 'Français', 'Espagnol'] },
} as const

for (const lang of ['en', 'fr'] as const) {
  const t = LABELS[lang]

  test(`the ${lang} homepage goes on after the Scenes with About, and nothing from the CV's history`, async ({ page }) => {
    await page.goto(`${lang}/`)
    const headings = page.locator('main').getByRole('heading', { level: 2 })
    await expect(headings.last()).toHaveText(t.about)
    expect(await headings.count()).toBeGreaterThan(1) // the Scenes come first
    await expect(page.locator('main')).not.toContainText(/Management Solutions|Newton College|Harvard/)
  })

  test(`the ${lang} header's "${t.about}" leads to About, from a Project's page`, async ({ page }) => {
    await page.goto(`${lang}/projects/textile-inspection/`)
    await page.getByRole('banner').getByRole('link', { name: t.about, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/${lang}/#about$`))
    await expect(page.getByRole('heading', { level: 2, name: t.about, exact: true })).toBeInViewport()
  })

  test.describe(`the ${lang} homepage without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('has an About section with her photo, one paragraph, skills and languages', async ({ page }) => {
      await page.goto(`${lang}/`)
      const about = page.getByRole('region', { name: t.about, exact: true })
      await expect(about).toBeVisible()
      const photo = about.getByRole('img', { name: /Francesca Camarena/ })
      await expect(photo).toBeVisible()
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0)
      await expect(about.getByRole('paragraph')).toHaveCount(1)
      await expect(about.getByRole('paragraph')).toContainText(t.engineer)
      await expect(about.getByRole('heading', { name: t.skills })).toBeVisible()
      await expect(about).toContainText('Python')
      await expect(about.getByRole('heading', { name: t.languages })).toBeVisible()
      for (const language of t.spoken) {
        await expect(about.getByText(language, { exact: true })).toBeVisible()
      }
    })
  })
}
