import { expect, test } from './fixtures'

// The homepage, About and Contact all end the same way, after nathalytorpoco.com.
for (const address of ['en/', 'fr/', 'en/about/', 'fr/about/', 'en/contact/', 'fr/contact/']) {
  test.describe(`${address} without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('ends with her name, the year and city, and a link to the Contact page; no phone number', async ({ page }) => {
      await page.goto(address)
      const footer = page.getByRole('contentinfo')
      await expect(footer).toContainText(`Francesca Camarena © ${new Date().getFullYear()}`)
      await expect(footer).toContainText('Paris, France')
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
      const email = address.startsWith('en') ? 'Send an email' : 'Envoyer un e-mail'
      await footer.getByRole('link', { name: email }).click()
      await expect(page).toHaveURL(new RegExp(`/${address.slice(0, 2)}/contact/$`))
      await expect(page.getByRole('main').locator('form')).toBeVisible()
    })
  })
}

test('the footer ends with "Francesca Camarena" in dots, across the full width', async ({ page }) => {
  await page.goto('en/')
  const footer = page.getByRole('contentinfo')
  const dots = footer.locator('canvas')
  await dots.scrollIntoViewIfNeeded()
  const [box, whole] = [await dots.boundingBox(), await footer.boundingBox()]
  // Across the footer, less its margins (4vw a side).
  expect(box!.width).toBeGreaterThan(whole!.width * 0.9)
  // Dots drawn at both ends: the name fills the width, not just a corner of it.
  const inked = () =>
    dots.evaluate((canvas: HTMLCanvasElement) => {
      const { data, width, height } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)
      const inkedColumn = (x: number) => Array.from({ length: height }, (_, y) => data[(y * width + x) * 4 + 3]).some((a) => a > 0)
      const columns = Array.from({ length: width }, (_, x) => x).filter(inkedColumn)
      return columns.length ? (columns.at(-1)! - columns[0]) / width : 0
    })
  await expect.poll(inked).toBeGreaterThan(0.9)
})

test('the year moves on with the calendar, without waiting for the site to be rebuilt', async ({ page }) => {
  const later = new Date().getFullYear() + 3
  await page.clock.setFixedTime(new Date(`${later}-01-01T12:00:00`))
  await page.goto('en/')
  await expect(page.getByRole('contentinfo')).toContainText(`Francesca Camarena © ${later}`)
})
