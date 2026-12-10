// The homepage's Scenes: one per Featured Project, after the hero.
import type { Page } from '@playwright/test'
import { BASE_PATH } from '../site.config.ts'
import { FIXTURE_SITE } from './fixture-site.ts'
import { expect, test } from './fixtures'

/** The Featured Projects, in their chosen order, as each language names them. */
const SCENES = [
  { slug: 'robot-playground', en: 'Robot Playground', fr: 'Robot Playground' },
  { slug: 'textile-inspection', en: 'Textile Inspection', fr: 'Inspection textile' },
  { slug: 'tokenscope', en: 'Tokenscope', fr: 'Tokenscope' },
] as const

const VIEW = { en: 'View project', fr: 'Voir le projet' } as const

for (const lang of ['en', 'fr'] as const) {
  test(`the ${lang} Scenes follow the hero, one per Featured Project, in order`, async ({ page }) => {
    await page.goto(`${lang}/`)
    const names = page.locator('main').getByRole('heading', { level: 2 })
    await expect(names).toHaveText(SCENES.map((s) => s[lang]))
    for (const scene of SCENES) {
      await expect(page.getByRole('link', { name: `${VIEW[lang]}: ${scene[lang]}` })).toHaveAttribute(
        'href',
        new RegExp(`/${lang}/projects/${scene.slug}/$`),
      )
    }
  })
}

/** A Scene, found by its Project's name. */
const sceneOf = (page: Page, name: string) => page.getByRole('region', { name })

/** Brings a Scene into view, and gives a point on it away from its text: where its picture is. */
async function spotOnPicture(page: Page, name: string) {
  const scene = sceneOf(page, name)
  await scene.scrollIntoViewIfNeeded()
  const box = (await scene.boundingBox())!
  const text = (await scene.getByRole('heading').boundingBox())!
  // Wide screens: the side the text is not on. Phones: above the text.
  const textOnLeft = text.x + text.width / 2 < box.x + box.width / 2
  return text.width < box.width / 2
    ? { x: box.x + box.width * (textOnLeft ? 0.75 : 0.25), y: box.y + box.height / 2 }
    : { x: box.x + box.width / 2, y: (box.y + text.y) / 2 }
}

for (const [k, scene] of SCENES.entries()) {
  test(`a click anywhere on Scene ${k + 1} opens ${scene.en}`, async ({ page }) => {
    await page.goto('en/')
    const { x, y } = await spotOnPicture(page, scene.en)
    await page.mouse.click(x, y)
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/projects/${scene.slug}/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(scene.en)
  })
}

test('a modified click on a Scene opens its Project in a new tab, and the homepage stays', async ({ page, context }) => {
  await page.goto('en/')
  const { x, y } = await spotOnPicture(page, SCENES[1].en)
  await page.mouse.move(x, y)
  const [tab] = await Promise.all([
    context.waitForEvent('page'),
    (async () => {
      await page.keyboard.down('ControlOrMeta')
      await page.mouse.down()
      await page.mouse.up()
      await page.keyboard.up('ControlOrMeta')
    })(),
  ])
  await expect(tab).toHaveURL(new RegExp(`en/projects/${SCENES[1].slug}/$`))
  await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/$`))
})

test('each "View project" link is reached by keyboard, in Scene order, and opens its Project', async ({ page }) => {
  await page.goto('en/')
  for (const scene of SCENES) {
    const link = page.getByRole('link', { name: `${VIEW.en}: ${scene.en}` })
    for (let presses = 0; presses < 20 && !(await link.evaluate((a) => a === document.activeElement)); presses++) {
      await page.keyboard.press('Tab')
    }
    await expect(link).toBeFocused()
    await expect(link).toBeInViewport()
  }
  await page.keyboard.press('Shift+Tab') // back to the second Scene
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/projects/${SCENES[1].slug}/$`))
})

/** Whether a Scene fills the middle of the screen: the one the visitor is looking at. */
async function sceneShowing(page: Page, name: string) {
  const box = (await sceneOf(page, name).boundingBox())!
  const middle = page.viewportSize()!.height / 2
  return box.y <= middle && box.y + box.height >= middle
}

for (const [k, scene] of SCENES.entries()) {
  test(`going back from ${scene.en} lands on Scene ${k + 1}`, async ({ page }) => {
    await page.goto('en/')
    const { x, y } = await spotOnPicture(page, scene.en)
    await page.mouse.click(x, y)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(scene.en)
    await page.goBack()
    await expect(sceneOf(page, scene.en)).toBeVisible()
    await expect.poll(() => sceneShowing(page, scene.en)).toBe(true)
  })
}

test('a link to every Project follows the Scenes', async ({ page }) => {
  await page.goto('fr/')
  const all = page.getByRole('link', { name: /Tous les projets/ })
  const lastScene = (await sceneOf(page, SCENES[2].fr).boundingBox())!
  expect((await all.boundingBox())!.y).toBeGreaterThan(lastScene.y + lastScene.height)
  await all.click()
  await expect(page).toHaveURL(new RegExp(`${BASE_PATH}fr/projects/$`))
})

test('only Featured Projects become Scenes', async ({ page }) => {
  // Of the three fixture Projects, only the first is Featured.
  await page.goto(`${FIXTURE_SITE}en/`)
  await expect(page.locator('main').getByRole('heading', { level: 2 })).toHaveText(['First Fixture'])
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 740 }, hasTouch: true })

  test('the Scenes never scroll sideways', async ({ page }) => {
    await page.goto('en/')
    for (const scene of SCENES) {
      await sceneOf(page, scene.en).scrollIntoViewIfNeeded()
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      expect(scroll).toBeLessThanOrEqual(client)
    }
  })

  test('a tap on a Scene\'s picture opens its Project', async ({ page }) => {
    await page.goto('en/')
    const { x, y } = await spotOnPicture(page, SCENES[2].en)
    await page.touchscreen.tap(x, y)
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/projects/${SCENES[2].slug}/$`))
  })
})
