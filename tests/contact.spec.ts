import { expect, test } from './fixtures'

// The homepage ends with a way to get in touch (ticket 10). Until the form lands
// (ticket 01), the email link is the way to write.
const LABELS = {
  en: { contact: 'Contact', about: 'About', email: 'Send an email' },
  fr: { contact: 'Contact', about: 'À propos', email: 'Envoyer un e-mail' },
} as const

for (const lang of ['en', 'fr'] as const) {
  const t = LABELS[lang]

  test.describe(`the ${lang} homepage without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('ends with Contact, after About', async ({ page }) => {
      await page.goto(`${lang}/`)
      const headings = page.locator('main').getByRole('heading', { level: 2 })
      await expect(headings.last()).toHaveText(t.contact)
      await expect(headings.nth(-2)).toHaveText(t.about)
    })

    test('links to the CV in the page’s language, and to GitHub; not yet to LinkedIn', async ({ page, request }) => {
      await page.goto(`${lang}/`)
      const contact = page.getByRole('region', { name: t.contact, exact: true })
      const cv = contact.getByRole('link', { name: 'CV', exact: true })
      await expect(cv).toHaveAttribute('href', new RegExp(`/cv/francesca-camarena-cv-${lang}\\.pdf$`))
      expect((await request.get(new URL((await cv.getAttribute('href'))!, page.url()).href)).ok()).toBe(true)
      await expect(contact.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/cuycorp')
      await expect(contact.getByRole('link', { name: /LinkedIn/ })).toHaveCount(0)
    })

    test('ends with her name, the year and city, and an email link; no phone number', async ({ page }) => {
      await page.goto(`${lang}/`)
      const contact = page.getByRole('region', { name: t.contact, exact: true })
      await expect(contact).toContainText(`Francesca Camarena © ${new Date().getFullYear()}`)
      await expect(contact).toContainText('Paris, France')
      await expect(contact.getByRole('link', { name: t.email })).toHaveAttribute('href', 'mailto:cuycorp@gmail.com')
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
    })
  })
}

test('the homepage ends with "Francesca Camarena" in dots, across the full width', async ({ page }) => {
  await page.goto('en/')
  const contact = page.getByRole('region', { name: 'Contact', exact: true })
  const dots = contact.locator('canvas')
  await dots.scrollIntoViewIfNeeded()
  const [box, section] = [await dots.boundingBox(), await contact.boundingBox()]
  // Across the section, less its margins (3vw a side, from 760px up).
  expect(box!.width).toBeGreaterThan(section!.width * 0.9)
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
  const contact = page.getByRole('region', { name: 'Contact', exact: true })
  await expect(contact).toContainText(`Francesca Camarena © ${later}`)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('Contact’s heading and introduction come before its links', async ({ page }) => {
    await page.goto('en/')
    const contact = page.getByRole('region', { name: 'Contact', exact: true })
    const heading = await contact.getByRole('heading', { name: 'Contact' }).boundingBox()
    const cv = await contact.getByRole('link', { name: 'CV', exact: true }).boundingBox()
    expect(cv!.y).toBeGreaterThan(heading!.y)
  })
})
