import { expect, test as base } from '@playwright/test'

// Every test fails if the page logs an error or throws, so a broken page can't pass quietly.
export const test = base.extend<{ quietConsole: void }>({
  quietConsole: [
    async ({ page }, use) => {
      const errors: string[] = []
      // A "not found" page is served with status 404, and Chrome logs that as an error.
      // Only that is expected: a missing script, style or font still fails the test.
      const navigatedUrls = new Set<string>()
      page.on('response', (r) => r.request().isNavigationRequest() && navigatedUrls.add(r.url()))
      page.on('console', (m) => {
        if (m.type() !== 'error') return
        if (m.text().startsWith('Failed to load resource') && navigatedUrls.has(m.location().url)) return
        errors.push(m.text())
      })
      page.on('pageerror', (e) => errors.push(e.message))
      await use()
      expect(errors, 'console errors').toEqual([])
    },
    { auto: true },
  ],
})
export { expect }
