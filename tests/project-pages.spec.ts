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

  test('a video is already silent and set to play by itself, inline, in a loop', async ({ page }) => {
    // Browsers only start a video on their own if the page's HTML says it is muted.
    await page.goto('en/projects/third-fixture/')
    const video = page.getByRole('region', { name: 'Gallery' }).getByLabel('A short test clip')
    for (const attribute of ['muted', 'autoplay', 'loop', 'playsinline']) await expect(video).toHaveAttribute(attribute)
    await expect(video).not.toHaveAttribute('controls')
  })

  test('the gallery and the end links are in the French page too', async ({ page }) => {
    await page.goto('fr/projects/third-fixture/')
    await expect(page.locator('main').getByRole('heading', { level: 2 })).toHaveText(['Résultats', 'Galerie'])
    await expect(page.getByRole('img', { name: 'Un petit rectangle, dans la galerie' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Haut de page' })).toBeVisible()
  })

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

test('a gallery follows the Results when there are gallery items, in the order given', async ({ page }) => {
  await page.goto('en/projects/third-fixture/')
  const headings = page.locator('main').getByRole('heading', { level: 2 })
  await expect(headings).toHaveText(['Results', 'Gallery'])
  const gallery = page.getByRole('region', { name: 'Gallery' })
  await expect(gallery.getByRole('listitem')).toHaveCount(2)
  await expect(gallery.getByRole('img', { name: 'A small rectangle, in the gallery' })).toBeVisible()
  await expect(gallery.getByLabel('A short test clip')).toBeVisible()
})

test('a Project without gallery items has no gallery', async ({ page }) => {
  for (const slug of ['first-fixture', 'second-fixture']) {
    await page.goto(`en/projects/${slug}/`)
    await expect(page.getByRole('heading', { name: 'Gallery' })).toHaveCount(0)
  }
})

test('a video plays by itself, silently, in a loop, inside the page', async ({ page }) => {
  await page.goto('en/projects/third-fixture/')
  for (const video of [
    page.getByRole('region', { name: 'Results' }).getByLabel('The test clip, beside the results'),
    page.getByRole('region', { name: 'Gallery' }).getByLabel('A short test clip'),
  ]) {
    await video.scrollIntoViewIfNeeded()
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBe(true)
    expect(await video.evaluate((v: HTMLVideoElement) => [v.muted, v.loop, v.playsInline, v.controls])).toEqual([true, true, true, false])
  }
})

test('a Project without a picture shows its name in large letters where the picture would be', async ({ page }) => {
  // How the placeholder looks (the shape in the Accent Colour) is for Francesca to judge by eye.
  await page.goto('en/projects/third-fixture/')
  const main = page.locator('main')
  const title = main.getByRole('heading', { level: 1 })
  const standIn = main.getByText('Third Fixture', { exact: true }).first()
  await expect(standIn).toBeInViewport()
  const facts = (await main.getByRole('term').first().boundingBox())!
  expect((await standIn.boundingBox())!.y).toBeLessThan(facts.y)
  expect((await standIn.boundingBox())!.height).toBeGreaterThan((await title.boundingBox())!.height)
  // It repeats the name written below, so screen readers hear the name once, and no picture.
  await expect(main.getByRole('heading', { name: 'Third Fixture' })).toHaveCount(1)
  await expect(main.getByRole('img')).toHaveCount(1) // only the gallery's picture

  await page.goto('en/projects/')
  const entry = page.getByRole('link', { name: /Third Fixture/ })
  await expect(entry).toBeVisible()
  await expect(entry.getByText('Third Fixture', { exact: true }).first()).toBeVisible()
})

test('previous and next lead through the Projects in order, wrapping around at both ends', async ({ page }) => {
  // The fixtures, in order: First, Second, Third.
  await page.goto('en/projects/first-fixture/')
  const end = page.getByRole('navigation', { name: 'More projects' })
  await expect(end.getByRole('link', { name: /Previous project/ })).toContainText('Third Fixture')
  await end.getByRole('link', { name: /Next project/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Second Fixture')

  await page.goto('en/projects/third-fixture/')
  await end.getByRole('link', { name: /Next project/ }).click()
  await expect(page).toHaveURL(/\/en\/projects\/first-fixture\/$/)
  await end.getByRole('link', { name: /Previous project/ }).click()
  await expect(page).toHaveURL(/\/en\/projects\/third-fixture\/$/)
})

test('previous and next stay in the page’s language', async ({ page }) => {
  await page.goto('fr/projects/second-fixture/')
  const end = page.getByRole('navigation', { name: 'Autres projets' })
  await expect(end.getByRole('link', { name: /Projet précédent/ })).toContainText('Premier test')
  await end.getByRole('link', { name: /Projet suivant/ }).click()
  await expect(page).toHaveURL(/\/fr\/projects\/third-fixture\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Troisième test')
})

test('Back to top returns to the top of the page', async ({ page }) => {
  await page.goto('en/projects/first-fixture/')
  const backToTop = page.getByRole('link', { name: 'Back to top' })
  await backToTop.scrollIntoViewIfNeeded()
  await expect(page.getByRole('banner')).not.toBeInViewport()
  await backToTop.click()
  await expect(page.getByRole('banner')).toBeInViewport()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

for (const lang of ['en', 'fr'] as const) {
  test(`every Project folder appears in the ${lang} index, in order, with its own page`, async ({ page }) => {
    await page.goto(`${lang}/projects/`)
    const titles = lang === 'en' ? ['First Fixture', 'Second Fixture', 'Third Fixture'] : ['Premier test', 'Second Fixture', 'Troisième test']
    const entries = page.locator('main').getByRole('listitem')
    await expect(entries).toHaveCount(3)
    for (const [i, title] of titles.entries()) await expect(entries.nth(i)).toContainText(title)

    await page.getByRole('link', { name: /Second Fixture/ }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/projects/second-fixture/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Second Fixture')
  })
}
