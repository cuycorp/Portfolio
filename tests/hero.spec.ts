import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'

const WORDS = {
  en: ['Robotics', 'Automation', 'Software'],
  fr: ['Robotique', 'Automatisation', 'Logiciel'],
} as const

/** The word as a visitor sees it, after the name. */
const shownWord = (page: Page, word: string) =>
  page.getByRole('heading', { level: 1 }).getByText(word, { exact: true }).filter({ visible: true })

test('the homepage opens on the name, followed by a word that keeps changing', async ({ page }) => {
  await page.goto('en/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena.')
  const [first, second, third] = WORDS.en
  for (const [now, before] of [[first, third], [second, first], [third, second], [first, third]]) {
    await expect(shownWord(page, now)).toBeVisible()
    await expect(shownWord(page, before)).toBeHidden()
  }
})

test('the name stays still while the word changes', async ({ page }) => {
  await page.goto('en/')
  await page.evaluate(() => document.fonts.ready)
  const name = page.getByText('Francesca Camarena.', { exact: true })
  const positions = []
  for (const w of WORDS.en) {
    await expect(shownWord(page, w)).toBeVisible()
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
    for (const w of WORDS[lang]) {
      await expect(shownWord(page, w)).toBeVisible()
      await expect(hero).toHaveAccessibleName(heard)
    }
  })
}
