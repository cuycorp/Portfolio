import { BASE_PATH } from '../site.config.ts'
import { expect, test } from './fixtures'

const PHONE = { width: 375, height: 740 }

for (const [lang, address] of [['en', 'en/'], ['fr', 'fr/'], ['en', 'no-such-page']] as const) {
  test(`the header on ${address} offers About and Contact only, and its name leads home`, async ({ page }) => {
    await page.goto(address)
    const header = page.getByRole('banner')
    const about = { en: 'About', fr: 'À propos' }[lang]
    const nav = header.getByRole('navigation').getByRole('link')
    await expect(nav).toHaveCount(2)
    await expect(nav.nth(0)).toHaveAccessibleName(about)
    await expect(nav.nth(1)).toHaveAccessibleName('Contact')

    await header.getByRole('link', { name: 'Francesca Camarena' }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/$`))
  })
}

test.describe('for a visitor in New York', () => {
  test.use({ timezoneId: 'America/New_York' })

  for (const [lang, before, after] of [['en', /^3:01\sPM$/, /^3:02\sPM$/], ['fr', /^15:01$/, /^15:02$/]] as const) {
    test(`the ${lang} header tells the time in Paris, and keeps up with it`, async ({ page }) => {
      await page.clock.install({ time: new Date('2026-12-12T14:01:00Z') })
      await page.goto(`${lang}/`)
      const header = page.getByRole('banner')
      await expect(header.getByText('Paris')).toBeVisible()
      await expect(header.getByRole('time')).toHaveText(before)
      await page.clock.runFor(60_000)
      await expect(header.getByRole('time')).toHaveText(after)
    })
  }
})

test.describe('on a phone', () => {
  test.use({ viewport: PHONE, hasTouch: true })

  for (const address of ['en/', 'fr/', 'no-such-page']) {
    test(`${address} never scrolls sideways`, async ({ page }) => {
      await page.goto(address)
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      expect(scroll).toBeLessThanOrEqual(client)
    })
  }

  for (const lang of ['en', 'fr'] as const) {
    test(`the whole ${lang} header shows, without a menu to open`, async ({ page }) => {
      await page.goto(`${lang}/`)
      const header = page.getByRole('banner')
      await expect(header.getByRole('button')).toHaveCount(0)
      const { y, height } = (await header.boundingBox())!
      for (const item of [...(await header.getByRole('link').all()), header.getByRole('time')]) {
        const box = (await item.boundingBox())!
        expect(box.y).toBeGreaterThanOrEqual(y)
        expect(box.y + box.height).toBeLessThanOrEqual(y + height)
      }
    })
  }
})

test('every header link can be reached by keyboard', async ({ page }) => {
  await page.goto('en/')
  for (const name of ['Francesca Camarena', 'About', 'Contact', /Français/]) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('banner').getByRole('link', { name })).toBeFocused()
  }
})
