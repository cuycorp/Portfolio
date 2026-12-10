import { expect, test } from './fixtures'

const WORDS = {
  en: ['Robotics', 'Automation', 'Software'],
  fr: ['Robotique', 'Automatisation', 'Logiciel'],
} as const

test('the homepage opens on the name, followed by a word that keeps changing', async ({ page }) => {
  await page.goto('en/')
  const hero = page.getByRole('heading', { level: 1 })
  await expect(hero).toContainText('Francesca Camarena.')
  const word = page.getByTestId('hero-word')
  for (const w of [...WORDS.en, WORDS.en[0]]) await expect(word).toHaveText(w)
})

test('the name stays still while the word changes', async ({ page }) => {
  await page.goto('en/')
  await page.evaluate(() => document.fonts.ready)
  const name = page.getByText('Francesca Camarena.', { exact: true })
  const word = page.getByTestId('hero-word')
  const positions = []
  for (const w of WORDS.en) {
    await expect(word).toHaveText(w)
    positions.push(await name.boundingBox())
  }
  expect(positions[1]).toEqual(positions[0])
  expect(positions[2]).toEqual(positions[0])
})

for (const lang of ['en', 'fr'] as const) {
  test(`a screen reader hears the name and all three ${lang} words once, not every change`, async ({ page }) => {
    await page.goto(`${lang}/`)
    const hero = page.getByRole('heading', { level: 1 })
    const heard = `Francesca Camarena. ${WORDS[lang].join(', ')}`
    const word = page.getByTestId('hero-word')
    for (const w of WORDS[lang]) {
      await expect(word).toHaveText(w)
      await expect(hero).toHaveAccessibleName(heard)
    }
  })
}
