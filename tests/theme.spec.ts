import { expect, test } from './fixtures'

// The site has one look, Night: light lettering on near-black, whatever the system says.
for (const system of ['light', 'dark'] as const) {
  test.describe(`a visitor whose system is ${system}`, () => {
    test.use({ colorScheme: system })

    test('sees light lettering on near-black', async ({ page }) => {
      await page.goto('en/')
      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(5, 6, 7)')
      await expect(page.locator('body')).toHaveCSS('color', 'rgb(243, 244, 242)')
    })
  })
}
