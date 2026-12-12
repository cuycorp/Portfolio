import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { BUILD_DIR } from '../site.config.ts'
import { expect, test } from './fixtures'

/** Everything a PDF says or links to, as text. */
async function contentsOf(file: Buffer): Promise<string> {
  const loading = getDocument({ data: new Uint8Array(file), verbosity: 0 })
  const pdf = await loading.promise
  const contents: string[] = [JSON.stringify((await pdf.getMetadata()).info)]
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n)
    const { items } = await page.getTextContent()
    contents.push(items.map((i) => ('str' in i ? i.str + (i.hasEOL ? '\n' : '') : '')).join(''))
    contents.push(...(await page.getAnnotations()).map((a) => a.unsafeUrl ?? a.url ?? ''))
  }
  await loading.destroy()
  return contents.join('\n')
}

// Nine digits or more on one line, with any few signs or spaces between them. Two years ("2017 - 2022")
// are eight, as is the number in her LinkedIn address. PDF dates are written without
// separators too, so they are set aside first.
const phoneNumbersIn = (text: string) =>
  text.replace(/D:\d{14}/g, '').match(/tel:|\d(?:(?:%20|[^\p{L}\p{N}\n]){0,3}\d){8,}/gu) ?? []

test('no published PDF contains a phone number', async () => {
  const published = (await readdir(join(BUILD_DIR, 'client'), { recursive: true })).filter((f) => /\.pdf$/i.test(f))
  expect(published).toContain('cv/francesca-camarena-cv-en.pdf')
  for (const file of published) {
    const contents = await contentsOf(await readFile(join(BUILD_DIR, 'client', file)))
    expect(contents.length, `characters read in ${file}`).toBeGreaterThan(1000) // a scan would have none
    // Counted, not shown: a failure's message is public, and must not repeat the number.
    expect(phoneNumbersIn(contents).length, `phone numbers in ${file}`).toBe(0)
  }
})

// Without this, a check that reads nothing would pass for ever.
const SPELLINGS = ['+33 6 12 34 56 78', '06.12.34.56.78', '(+51) 912-345-678', '912345678', '06\u202f12\u202f34\u202f56\u202f78', '06·12·34·56·78', '912 / 345 / 678']
for (const written of SPELLINGS) {
  test(`a phone number written ${written} is noticed in a PDF`, async ({ page }) => {
    await page.setContent(`<p>Robotics, 2017 - 2022</p><p>Call ${written}</p>`)
    expect(phoneNumbersIn(await contentsOf(await page.pdf()))).toHaveLength(1)
  })
}

test('a phone number behind a link is noticed in a PDF', async ({ page }) => {
  await page.setContent('<a href="tel:+33612345678">Call me</a>')
  expect(phoneNumbersIn(await contentsOf(await page.pdf())).length).toBeGreaterThan(0)
})
