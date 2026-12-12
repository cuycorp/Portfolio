// The homepage's Scenes: one per Featured Project, after the hero.
import type { Page, Request } from '@playwright/test'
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
    const names = page.locator('#projects').getByRole('heading', { level: 2 })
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

type Point = { x: number; y: number }

/** The address a click at this point would open, as the browser shows it on hover; null for none. */
const linkAt = (page: Page, { x, y }: Point) =>
  page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href') ?? null, [x, y])

/** The address of a Project's page. */
const projectAddress = (slug: string, lang = 'en') => `${BASE_PATH}${lang}/projects/${slug}/`

/**
 * Brings a Scene into view, and gives a point on it away from its text: where its picture
 * is. On wide screens the dots glide into the picture after the scroll, so this also waits
 * until a click there would open the Scene's Project: as soon as its picture is showing.
 */
async function spotOnPicture(page: Page, scene: (typeof SCENES)[number], lang: 'en' | 'fr' = 'en') {
  const section = sceneOf(page, scene[lang])
  await section.scrollIntoViewIfNeeded()
  const box = (await section.boundingBox())!
  const text = (await section.getByRole('heading').boundingBox())!
  // Wide screens: the side the text is not on. Phones: above the text.
  const textOnLeft = text.x + text.width / 2 < box.x + box.width / 2
  const spot =
    text.width < box.width / 2
      ? { x: box.x + box.width * (textOnLeft ? 0.75 : 0.25), y: box.y + box.height / 2 }
      : { x: box.x + box.width / 2, y: (box.y + text.y) / 2 }
  await expect.poll(() => linkAt(page, spot)).toBe(projectAddress(scene.slug, lang))
  return spot
}

for (const [k, scene] of SCENES.entries()) {
  test(`a click anywhere on Scene ${k + 1} opens ${scene.en}`, async ({ page }) => {
    await page.goto('en/')
    const { x, y } = await spotOnPicture(page, scene)
    await page.mouse.click(x, y)
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/projects/${scene.slug}/$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(scene.en)
  })
}

for (const [k, scene] of SCENES.entries()) {
  if (k === 0) continue
  const before = SCENES[k - 1]
  test(`a click straight after the morph from ${before.en} to ${scene.en} opens ${scene.en}`, async ({ page }) => {
    await page.goto('en/')
    await spotOnPicture(page, before)
    const { x, y } = await spotOnPicture(page, scene)
    await page.mouse.click(x, y)
    await expect(page).toHaveURL(new RegExp(`${projectAddress(scene.slug)}$`))
  })
}

test('scrolling to a later Scene and back, then clicking, opens the earlier one', async ({ page }) => {
  await page.goto('en/')
  await spotOnPicture(page, SCENES[0])
  await spotOnPicture(page, SCENES[2])
  const { x, y } = await spotOnPicture(page, SCENES[0])
  await page.mouse.click(x, y)
  await expect(page).toHaveURL(new RegExp(`${projectAddress(SCENES[0].slug)}$`))
})

test('a click on the hero opens no Project, even with the first Scene on screen', async ({ page }) => {
  await page.goto('en/')
  // Half-way between the hero and the first Scene: the hero's lower part is still on screen.
  const hero = page.locator('main > section').first()
  await page.mouse.wheel(0, (await hero.boundingBox())!.height / 2)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
  const heroBox = (await hero.boundingBox())!
  const onHero = { x: heroBox.x + heroBox.width * 0.1, y: heroBox.y + heroBox.height * 0.9 }
  await expect.poll(() => linkAt(page, onHero)).toBeNull()
  await page.mouse.click(onHero.x, onHero.y)
  await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/$`))
})

test('a modified click on a Scene opens its Project in a new tab, and the homepage stays', async ({ page, context }) => {
  await page.goto('en/')
  const { x, y } = await spotOnPicture(page, SCENES[1])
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
    const { x, y } = await spotOnPicture(page, scene)
    await page.mouse.click(x, y)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(scene.en)
    await page.goBack()
    await expect(sceneOf(page, scene.en)).toBeVisible()
    await expect.poll(() => sceneShowing(page, scene.en)).toBe(true)
  })
}

test('a jump away from the Scenes, to the top or the end of the page, leaves no dots behind', async ({ page }) => {
  await page.goto('en/')
  // How many pixels right of centre are in colour: dots, in any Scene's Accent Colour. The text is not.
  const coloured = async () => {
    const png = await page.screenshot({ clip: { x: 640, y: 200, width: 640, height: 200 } })
    return page.evaluate(async (src) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const ctx = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }).getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const { data } = ctx.getImageData(0, 0, img.width, img.height)
      let count = 0
      for (let i = 0; i < data.length; i += 4) {
        const [r, g, b] = data.subarray(i, i + 3)
        if (Math.max(r, g, b) - Math.min(r, g, b) > 60) count++
      }
      return count
    }, `data:image/png;base64,${png.toString('base64')}`)
  }
  for (const key of ['Home', 'End']) {
    await sceneOf(page, SCENES[0].en).evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect.poll(coloured).toBeGreaterThan(1000)
    await page.keyboard.press(key)
    await expect.poll(coloured).toBe(0)
  }
})

test('each Project\'s page opens on the picture its Scene is drawn from', async ({ page }) => {
  // The pictures the Scenes ask for, by Project.
  const drawn = new Map<string, string>()
  const record = (r: Request) => {
    const slug = SCENES.find((s) => r.url().includes(`/media/${s.slug}/`))?.slug
    if (slug && r.resourceType() === 'image') drawn.set(slug, r.url())
  }
  page.on('request', record)
  await page.goto('en/')
  await expect.poll(() => drawn.size).toBe(SCENES.length)
  page.off('request', record)
  for (const scene of SCENES) {
    await page.goto(`en/projects/${scene.slug}/`)
    const top = page.locator('main').getByRole('img').first()
    await expect.poll(() => top.evaluate((img: HTMLImageElement) => img.currentSrc)).toBe(drawn.get(scene.slug))
  }
})

test('only Featured Projects become Scenes', async ({ page }) => {
  // Of the three fixture Projects, only the first is Featured.
  await page.goto(`${FIXTURE_SITE}en/`)
  await expect(page.locator('#projects').getByRole('heading', { level: 2 })).toHaveText(['First Fixture'])
})

test('on a machine too slow for the morph, the dots spread wider', async ({ page }) => {
  // Losing 50 ms of every frame leaves at most 20 frames a second, however fast the
  // machine running the test: below the 30 the morph asks for.
  await page.addInitScript(() => {
    const busy = () => {
      const start = performance.now()
      while (performance.now() - start < 50);
      requestAnimationFrame(busy)
    }
    requestAnimationFrame(busy)
  })
  await page.goto('en/')
  await sceneOf(page, SCENES[0].en).scrollIntoViewIfNeeded()
  const spacing = () => page.locator('canvas[data-spacing]').getAttribute('data-spacing').then(Number)
  await expect.poll(spacing, { timeout: 20_000 }).toBeGreaterThan(5)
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
    const { x, y } = await spotOnPicture(page, SCENES[2])
    await page.touchscreen.tap(x, y)
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}en/projects/${SCENES[2].slug}/$`))
  })
})
