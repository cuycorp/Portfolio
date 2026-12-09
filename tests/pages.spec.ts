import { expect, test } from './fixtures'

test('the English homepage opens directly by its address', async ({ page }) => {
  const response = await page.goto('en/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the bare address leads to the English homepage', async ({ page }) => {
    await page.goto('')
    await expect(page).toHaveURL(/\/Portfolio\/en\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
  })
})

test('the bare address leads to the English homepage', async ({ page }) => {
  await page.goto('')
  await expect(page).toHaveURL(/\/Portfolio\/en\/$/)
})

test('the French homepage opens directly by its address', async ({ page }) => {
  const response = await page.goto('fr/')
  expect(response?.status()).toBe(200)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
})

test('switching language keeps the same page', async ({ page }) => {
  await page.goto('en/')
  await page.getByRole('link', { name: 'Français' }).click()
  await expect(page).toHaveURL(/\/Portfolio\/fr\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/Portfolio\/en\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

const SITE = 'https://cuycorp.github.io/Portfolio/'

for (const [lang, other] of [['en', 'fr'], ['fr', 'en']] as const) {
  test.describe(`the ${lang} homepage without JavaScript`, () => {
    test.use({ javaScriptEnabled: false })

    test('has its own title, description, link preview and other-language pointer', async ({ page }) => {
      await page.goto(`${lang}/`)
      const head = page.locator('head')
      await expect(page).toHaveTitle(/Francesca Camarena/)
      const description = await head.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(20)
      await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', /Francesca Camarena/)
      await expect(head.locator('meta[property="og:description"]')).toHaveAttribute('content', description!)
      await expect(head.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}${lang}/`)
      await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${lang}/`)
      await expect(head.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute('href', `${SITE}${other}/`)
      await expect(head.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${SITE}en/`)
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Francesca Camarena')
    })
  })
}

test('the two homepages describe themselves in their own language', async ({ page }) => {
  await page.goto('en/')
  const en = await page.locator('meta[name="description"]').getAttribute('content')
  await page.goto('fr/')
  const fr = await page.locator('meta[name="description"]').getAttribute('content')
  expect(fr).not.toEqual(en)
})

for (const address of ['no-such-page', 'en/no-such-page/', 'fr/projets/rien']) {
  test(`a bad address (${address}) shows a helpful "not found" page`, async ({ page }) => {
    const response = await page.goto(address)
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await page.getByRole('link', { name: /homepage/i }).click()
    await expect(page).toHaveURL(/\/Portfolio\/en\/$/)
  })
}

test.describe('the "not found" page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('still explains itself in both languages', async ({ page }) => {
    await page.goto('no-such-page')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i)
    await expect(page.getByText(/introuvable/i)).toBeVisible()
    await expect(page.getByRole('link', { name: /homepage/i })).toBeVisible()
  })
})
