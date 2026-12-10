// How any Project page is put together, checked on the site built from the fixture
// Projects in tests/content/projects (see fixture-site.ts).
import { BASE_PATH } from '../site.config.ts'
import { FIXTURE_SITE } from './fixture-site.ts'
import { expect, test } from './fixtures'

test.use({ baseURL: FIXTURE_SITE })

test('Story sections appear in Story order, and empty ones are left out', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  const headings = page.locator('main').getByRole('heading', { level: 2 })
  await expect(headings).toHaveText(['Problem', 'Design', 'Results'])
  await expect(page.getByRole('heading', { name: 'Testing' })).toHaveCount(0)
  await expect(page.getByRole('img', { name: 'An orange rectangle' })).toHaveCount(2) // the hero, and beside Problem
})

test('on a wide screen, images alternate sides, even with a section without an image between them', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  const left = async (name: string) => {
    const section = page.getByRole('region', { name })
    const text = (await section.getByRole('heading').boundingBox())!
    const image = (await section.getByRole('img').first().boundingBox())!
    return image.x < text.x
  }
  // Problem and Results have an image; Design, between them, has none.
  expect(await left('Problem')).toBe(false)
  expect(await left('Results')).toBe(true)
})

test('several images in one section all appear beside its text, in the order written', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  const images = page.getByRole('region', { name: 'Results' }).getByRole('img')
  await expect(images).toHaveCount(2)
  await expect(images.nth(0)).toHaveAccessibleName('The same rectangle, at the end')
  await expect(images.nth(1)).toHaveAccessibleName('The same rectangle, once more')
})

test('the facts come first, with Links when there are any', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  for (const [label, value] of [['Role', 'Fixture role'], ['Tools', 'Tool B'], ['Team', '1 person'], ['Year', '2024'], ['School', 'Fixture School']]) {
    await expect(page.getByRole('term').filter({ hasText: label }).locator('xpath=..')).toContainText(value)
  }
  await expect(page.getByRole('link', { name: 'Code' })).toHaveAttribute('href', 'https://example.com/code')
})

test('the TL;DR link leads to the Results', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  await page.getByRole('link', { name: /TL;DR/ }).click()
  await expect(page).toHaveURL(/#results$/)
  await expect(page.getByRole('heading', { name: 'Results' })).toBeInViewport()
})

test('a Project without Results has no TL;DR link', async ({ page }) => {
  await page.goto('en/projects/second-fixture/')
  await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Build'])
  await expect(page.getByRole('link', { name: /TL;DR/ })).toHaveCount(0)
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('a French page is written in French when its text is', async ({ page }) => {
    await page.goto('fr/projects/first-fixture/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Premier test')
    await expect(page.locator('main').getByRole('heading', { level: 2 })).toHaveText(['Problème', 'Conception', 'Résultats'])
    await expect(page.getByRole('link', { name: /En bref/ })).toBeVisible()
  })

  test('a French page without French text shows the English, marked as English', async ({ page }) => {
    const response = await page.goto('fr/projects/second-fixture/')
    expect(response?.status()).toBe(200)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    const title = page.getByRole('heading', { level: 1 })
    await expect(title).toHaveText('Second Fixture')
    await expect(title.locator('xpath=ancestor::*[@lang][1]')).toHaveAttribute('lang', 'en')
    await expect(page.getByText('Another made-up Project, written in English only.')).toBeVisible()
    await expect(page.getByRole('term').filter({ hasText: 'Équipe' }).locator('xpath=..')).toContainText('4 personnes')
    await expect(page).toHaveTitle('Second Fixture · Francesca Camarena')
  })
})

for (const lang of ['en', 'fr'] as const) {
  test(`every Project folder appears in the ${lang} index, in order, with its own page`, async ({ page }) => {
    await page.goto(`${lang}/projects/`)
    const titles = lang === 'en' ? ['First Fixture', 'Second Fixture'] : ['Premier test', 'Second Fixture']
    const entries = page.locator('main').getByRole('listitem')
    await expect(entries).toHaveCount(2)
    for (const [i, title] of titles.entries()) await expect(entries.nth(i)).toContainText(title)

    await page.getByRole('link', { name: /Second Fixture/ }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/projects/second-fixture/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Second Fixture')
  })
}
