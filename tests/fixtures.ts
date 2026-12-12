import { expect, test as base } from '@playwright/test'

/** The form service behind the Contact page. */
export const FORM_SERVICE = 'https://formspree.io/**'

/** The service that counts visits. */
export const VISIT_COUNTER = 'https://*.goatcounter.com/**'

// Every test fails if the page logs an error or throws, so a broken page can't pass quietly.
export const test = base.extend<{ quietConsole: void; noRealMessages: void; noRealVisits: void }>({
  // No test ever sends Francesca a real message: a test of the form fakes the service's
  // answer with a route of its own, which comes before this one.
  noRealMessages: [
    async ({ page }, use) => {
      await page.route(FORM_SERVICE, (route) => route.abort())
      await use()
    },
    { auto: true },
  ],
  // Nor does any test add to a visitor count: a test of the counter answers for it the same way.
  noRealVisits: [
    async ({ page }, use) => {
      await page.route(VISIT_COUNTER, (route) => route.abort())
      await use()
    },
    { auto: true },
  ],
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
        if (m.text().startsWith('Failed to load resource') && m.location().url.startsWith('https://formspree.io/')) return // faked failures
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
