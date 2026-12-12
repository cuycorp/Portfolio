import { BASE_PATH } from '../site.config.ts'
import { expect, test } from './fixtures'

const PHONE = { width: 375, height: 740 }

for (const address of ['', 'no-such-page']) {
  test(`the header on "/${address}" offers About and Contact only, and its name leads home`, async ({ page }) => {
    await page.goto(address)
    const header = page.getByRole('banner')
    await expect(header.getByRole('link')).toHaveText([/Francesca Camarena/, /About/, /Contact/])
    const nav = header.getByRole('navigation').getByRole('link')
    await expect(nav.nth(0)).toHaveAccessibleName('About')
    await expect(nav.nth(1)).toHaveAccessibleName('Contact')

    await header.getByRole('link', { name: 'Francesca Camarena' }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}$`))
  })
}

test.describe('for a visitor in New York', () => {
  test.use({ timezoneId: 'America/New_York' })

  test('the header tells the time in Paris, and keeps up with it', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-12-12T14:01:00Z') })
    await page.goto('')
    const header = page.getByRole('banner')
    await expect(header.getByText('Paris')).toBeVisible()
    await expect(header.getByRole('time')).toHaveText(/^3:01\sPM$/)
    await page.clock.runFor(60_000)
    await expect(header.getByRole('time')).toHaveText(/^3:02\sPM$/)
  })
})

test.describe('on a phone', () => {
  test.use({ viewport: PHONE, hasTouch: true })

  for (const address of ['', 'no-such-page']) {
    test(`"/${address}" never scrolls sideways`, async ({ page }) => {
      await page.goto(address)
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      expect(scroll).toBeLessThanOrEqual(client)
    })
  }

  test('the whole header shows, without a menu to open', async ({ page }) => {
    await page.goto('')
    const header = page.getByRole('banner')
    await expect(header.getByRole('button')).toHaveCount(0)
    const { y, height } = (await header.boundingBox())!
    for (const item of [...(await header.getByRole('link').all()), header.getByRole('time')]) {
      const box = (await item.boundingBox())!
      expect(box.y).toBeGreaterThanOrEqual(y)
      expect(box.y + box.height).toBeLessThanOrEqual(y + height)
    }
  })
})

test('every header link can be reached by keyboard', async ({ page }) => {
  await page.goto('')
  for (const name of ['Francesca Camarena', 'About', 'Contact']) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('banner').getByRole('link', { name })).toBeFocused()
  }
})
