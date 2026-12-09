import { BASE_PATH } from '../site.config.ts'
import { expect, test } from './fixtures'

const PHONE = { width: 375, height: 740 }

for (const [lang, address] of [['en', 'en/'], ['fr', 'fr/'], ['en', 'no-such-page']] as const) {
  test(`the header on ${address} leads home and to the ${lang} CV`, async ({ page, request }) => {
    await page.goto(address)
    const header = page.getByRole('banner')
    const cv = header.getByRole('link', { name: 'CV' })
    const href = await cv.getAttribute('href')
    expect(href).toBe(`${BASE_PATH}cv/francesca-camarena-cv-${lang}.pdf`)
    const file = await request.get(href!)
    expect(file.status()).toBe(200)
    expect(file.headers()['content-type']).toBe('application/pdf')

    await header.getByRole('link', { name: 'Francesca Camarena' }).click()
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}${lang}/$`))
  })
}

test.describe('on a phone', () => {
  test.use({ viewport: PHONE, hasTouch: true })

  for (const lang of ['en', 'fr']) {
    test(`the ${lang} homepage never scrolls sideways`, async ({ page }) => {
      await page.goto(`${lang}/`)
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      expect(scroll).toBeLessThanOrEqual(client)
    })
  }

  test('the navigation folds behind a Menu button that opens and closes by touch', async ({ page }) => {
    await page.goto('en/')
    const cv = page.getByRole('link', { name: 'CV' })
    await expect(cv).toBeHidden()
    await page.getByRole('button', { name: 'Menu' }).tap()
    await expect(cv).toBeVisible()
    await expect(page.getByRole('link', { name: /Français/ })).toBeVisible()
    await page.getByRole('heading', { level: 1 }).tap() // anywhere outside the menu
    await expect(cv).toBeHidden()
  })

  test('the menu opens and closes by keyboard', async ({ page }) => {
    await page.goto('en/')
    const menu = page.getByRole('button', { name: 'Menu' })
    await page.keyboard.press('Tab') // the name
    await page.keyboard.press('Tab')
    await expect(menu).toBeFocused()
    await page.keyboard.press('Enter')
    const cv = page.getByRole('link', { name: 'CV' })
    await expect(cv).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(cv).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(cv).toBeHidden()
  })

  test('the menu folds away after switching language', async ({ page }) => {
    await page.goto('en/')
    await page.getByRole('button', { name: 'Menu' }).tap()
    await page.getByRole('link', { name: /Français/ }).tap()
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('link', { name: 'CV' })).toBeHidden()
  })
})

test('on a wide screen every header link can be reached by keyboard', async ({ page }) => {
  await page.goto('en/')
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden()
  for (const name of ['Francesca Camarena', 'CV', /Français/]) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name })).toBeFocused()
  }
})
