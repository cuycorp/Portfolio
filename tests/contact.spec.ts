import type { Page } from '@playwright/test'
import { FORM_SERVICE, expect, test } from './fixtures'

const WRITTEN = { name: 'Ada', email: 'ada@example.com', message: 'Hello from a test' }

const form = (page: Page) => ({
  name: page.getByLabel('Your name'),
  email: page.getByLabel('Your email'),
  message: page.getByLabel('Your message'),
  send: page.getByRole('main').getByRole('button'),
  status: page.getByRole('status'),
})
const write = async (page: Page) => {
  await form(page).name.fill(WRITTEN.name)
  await form(page).email.fill(WRITTEN.email)
  await form(page).message.fill(WRITTEN.message)
}

test.describe('the Contact page', () => {
  test('opens from the header of a Project’s page', async ({ page }) => {
    await page.goto('projects/textile-inspection/')
    await page.getByRole('banner').getByRole('link', { name: 'Contact', exact: true }).click()
    await expect(page).toHaveURL(/\/contact\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact')
  })

  test('sends the message, says so, and empties the form', async ({ page }) => {
    let sent = ''
    let answer = () => {}
    const answered = new Promise<void>((resolve) => (answer = resolve))
    await page.route(FORM_SERVICE, async (route) => {
      expect(route.request().method()).toBe('POST')
      expect(route.request().headers().accept).toBe('application/json')
      sent = route.request().postData()!
      await answered
      await route.fulfill({ json: { ok: true } })
    })
    await page.goto('contact/')
    await write(page)
    await form(page).send.click()
    await expect(form(page).send).toHaveAttribute('aria-disabled', 'true') // sending
    answer()
    await expect(form(page).status).toHaveText(/on its way/)
    for (const text of Object.values(WRITTEN)) expect(sent).toContain(text)
    await expect(form(page).message).toHaveValue('')
    await expect(form(page).send).toHaveText('Send')
  })

  for (const [trouble, fail] of [
    ['the service refuses it', (page: Page) => page.route(FORM_SERVICE, (r) => r.fulfill({ status: 500, json: { errors: [] } }))],
    ['there is no connection', (page: Page) => page.route(FORM_SERVICE, (r) => r.abort())],
  ] as const) {
    test(`keeps the message and offers an email link when ${trouble}`, async ({ page }) => {
      await fail(page)
      await page.goto('contact/')
      await write(page)
      await form(page).send.click()
      await expect(form(page).status).toHaveText(/could not be sent/)
      await expect(form(page).status.getByRole('link', { name: 'send me an email' })).toHaveAttribute('href', 'mailto:cuycorp@gmail.com')
      await expect(form(page).name).toHaveValue(WRITTEN.name)
      await expect(form(page).message).toHaveValue(WRITTEN.message)
    })
  }

  test('sends nothing while a field is empty or the email is not one', async ({ page }) => {
    let requests = 0
    await page.route(FORM_SERVICE, (route) => (requests++, route.fulfill({ json: { ok: true } })))
    await page.goto('contact/')
    for (const [field, bad] of [['name', ''], ['email', ''], ['email', 'ada'], ['message', '']] as const) {
      await write(page)
      await form(page)[field].fill(bad)
      await form(page).send.click()
      await expect(form(page)[field]).toBeFocused() // the browser points at what is missing
    }
    expect(requests).toBe(0)
  })
})

test.describe('the Contact page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('links to the CV, LinkedIn and GitHub; its form still has somewhere to go', async ({ page, request }) => {
    expect((await page.goto('contact/'))!.status()).toBe(200)
    const main = page.getByRole('main')
    const cv = main.getByRole('link', { name: 'CV', exact: true })
    const file = await request.get(new URL((await cv.getAttribute('href'))!, page.url()).href)
    expect(file.status()).toBe(200)
    expect(file.headers()['content-type']).toBe('application/pdf')
    expect((await file.body()).length).toBeGreaterThan(50_000) // the real CV, not a placeholder
    await expect(main.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', 'https://www.linkedin.com/in/francesca-camarena-a26100199/')
    await expect(main.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/cuycorp')
    await expect(main.locator('form')).toHaveAttribute('action', 'https://formspree.io/f/mjyryqkq')
    await expect(main.locator('form')).toHaveAttribute('method', 'post')
    await expect(page.locator('input[name="_gotcha"]')).toBeHidden()
  })
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 740 } })

  test('the introduction comes first, then the links, then the form', async ({ page }) => {
    await page.goto('contact/')
    const tops = []
    for (const item of [page.getByRole('heading', { level: 1 }), page.getByRole('link', { name: 'LinkedIn' }), page.getByLabel('Your name')]) {
      tops.push((await item.boundingBox())!.y)
    }
    expect(tops).toEqual([...tops].sort((a, b) => a - b))
  })

  for (const address of ['contact/', 'about/']) {
    test(`${address} never scrolls sideways`, async ({ page }) => {
      await page.goto(address)
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }))
      expect(scroll).toBeLessThanOrEqual(client)
    })
  }
})
