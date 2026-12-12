import { expect, test } from './fixtures'

// The About page gives a sense of the person. The rest of her history is in her CV
// (Francesca's decision, 2026-12-11).
test('the header\'s "About" opens the About page, from a Project\'s page', async ({ page }) => {
  await page.goto('projects/textile-inspection/')
  const link = page.getByRole('banner').getByRole('link', { name: 'About', exact: true })
  await link.click()
  await expect(page).toHaveURL(/\/about\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About')
  await expect(link).toHaveAttribute('aria-current', 'page')
})

test.describe('the About page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('has her photo, who she is, skills and languages, and nothing from the CV’s history', async ({ page }) => {
    expect((await page.goto('about/'))!.status()).toBe(200)
    const main = page.getByRole('main')
    const photo = main.getByRole('img', { name: /Francesca Camarena/ })
    await expect(photo).toBeVisible()
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0)
    await expect(main).toContainText('mechatronics engineer')
    await expect(main.getByRole('region', { name: 'Skills' })).toContainText('Python')
    const languages = main.getByRole('region', { name: 'Languages' })
    for (const language of ['English', 'French', 'Spanish']) await expect(languages.getByText(language, { exact: true })).toBeVisible()
    await expect(main).not.toContainText(/Management Solutions|Newton College|Harvard/)
  })
})
