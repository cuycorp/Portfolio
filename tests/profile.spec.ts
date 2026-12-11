import { expect, test } from './fixtures'

// After the Scenes, the homepage gives a sense of the person: About, Experience, and
// Education ending with Honors. The facts below come from the spec, not from the code.
const HEADINGS = {
  en: { about: 'About', experience: 'Experience', education: 'Education', honors: 'Honors', skills: 'Skills', languages: 'Languages' },
  fr: { about: 'À propos', experience: 'Expérience', education: 'Formation', honors: 'Distinctions', skills: 'Compétences', languages: 'Langues' },
} as const

for (const lang of ['en', 'fr'] as const) {
  const t = HEADINGS[lang]

  test(`the ${lang} homepage goes on after the Scenes with About, Experience, then Education`, async ({ page }) => {
    await page.goto(`${lang}/`)
    const headings = page.locator('main').getByRole('heading', { level: 2 })
    await expect(headings.last()).toHaveText(t.education)
    const all = await headings.allTextContents()
    expect(all.slice(-3)).toEqual([t.about, t.experience, t.education])
    expect(all.length).toBeGreaterThan(3) // the Scenes come first
  })

  for (const section of ['education', 'about'] as const) {
    test(`the ${lang} header's "${t[section]}" leads to its section, from a Project's page`, async ({ page }) => {
      await page.goto(`${lang}/projects/textile-inspection/`)
      await page.getByRole('banner').getByRole('link', { name: t[section], exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`/${lang}/#${section}$`))
      await expect(page.getByRole('heading', { level: 2, name: t[section], exact: true })).toBeInViewport()
    })
  }

  test.describe(`the ${lang} homepage without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('has an About section with a photo, a paragraph, skills and languages', async ({ page }) => {
      await page.goto(`${lang}/`)
      const about = page.getByRole('region', { name: t.about, exact: true })
      await expect(about).toBeVisible()
      await expect(about.getByRole('img')).toBeVisible()
      await expect(about).toContainText(lang === 'en' ? 'mechatronics engineer' : 'ingénieure mécatronicienne')
      await expect(about.getByRole('heading', { name: t.skills })).toBeVisible()
      await expect(about).toContainText('Python')
      await expect(about.getByRole('heading', { name: t.languages })).toBeVisible()
      for (const language of lang === 'en' ? ['English', 'French', 'Spanish'] : ['Anglais', 'Français', 'Espagnol']) {
        await expect(about.getByText(language, { exact: true })).toBeVisible()
      }
    })

    test('has an Experience timeline, most recent first, with dates and key contributions', async ({ page }) => {
      await page.goto(`${lang}/`)
      const experience = page.getByRole('region', { name: t.experience, exact: true })
      const entries = experience.getByRole('listitem').filter({ has: page.getByRole('heading') })
      await expect(entries.getByRole('heading')).toContainText([
        'Management Solutions',
        lang === 'en' ? 'UN World Food Programme' : 'Programme alimentaire mondial',
        'Creditex',
        'Andes Technology',
      ])
      await expect(entries.nth(0)).toContainText(lang === 'en' ? 'Dec 2023 – Jul 2024' : 'déc. 2023 – juil. 2024')
      await expect(entries.nth(1)).toContainText('2022')
      await expect(entries.nth(1)).not.toContainText('2022 – 2022')
      // Francesca's correction: the CV's 2019–2020 is wrong.
      await expect(entries.nth(2)).toContainText('2021 – 2022')
      await expect(entries.nth(3)).toContainText('2020 – 2021')
      for (const entry of await entries.all()) {
        expect(await entry.getByRole('list').getByRole('listitem').count()).toBeGreaterThan(1)
      }
      await expect(experience.getByRole('link')).toHaveCount(0)
    })

    test('has an Education timeline that ends with Honors, kept apart from the degrees', async ({ page }) => {
      await page.goto(`${lang}/`)
      const education = page.getByRole('region', { name: t.education, exact: true })
      const [degrees, honors] = [education.getByRole('list').first(), education.getByRole('list').last()]
      await expect(degrees.getByRole('listitem').getByRole('heading')).toContainText([
        'École 42',
        lang === 'en' ? 'Pontifical Catholic University of Peru' : 'Université pontificale catholique du Pérou',
        'Newton College',
      ])
      await expect(degrees.getByRole('listitem')).toContainText([
        lang === 'en' ? '2024 – now' : '2024 – aujourd’hui',
        '2017 – 2022',
        '2015 – 2016',
      ])
      await expect(degrees).not.toContainText(/Harvard|United World/)

      // Honors come after the degrees, under their own heading.
      const heading = education.getByRole('heading', { name: t.honors, exact: true })
      await expect(heading).toBeVisible()
      expect((await heading.boundingBox())!.y).toBeGreaterThan((await degrees.boundingBox())!.y)
      await expect(honors.getByRole('listitem')).toContainText(['2015', '2013'])
      await expect(honors).toContainText('United World College')
      await expect(honors).toContainText('500')
      await expect(honors).toContainText('Harvard Model United Nations')
      await expect(education.getByRole('link')).toHaveCount(0)
    })
  })
}
