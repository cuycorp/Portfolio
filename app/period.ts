import type { Lang } from './i18n'

/** A year, "2022", or a month, "2023-12". */
export type Point = `${number}` | `${number}-${number}`

/**
 * When something started and ended. Without `to`, it is still going on. A period within
 * one year has the same `from` and `to`.
 */
export type Period = { from: Point; to?: Point }

/** What a period still going on ends with: "2024 – now". */
const ONGOING: Record<Lang, string> = { en: 'now', fr: 'aujourd’hui' }

/** A month as a reader of this language writes it, "Dec 2023", "déc. 2023"; a year as it is. */
function formatPoint(point: Point, lang: Lang): string {
  const [year, month] = point.split('-').map(Number)
  if (!month) return String(year)
  // UTC both when prerendering and in the browser, so the month never slips by a day.
  return new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(year, month - 1))
}

/**
 * How a period reads on a timeline, e.g. "Dec 2023 – Jul 2024", "2017 – 2022",
 * "2024 – now", or just "2022" for a period within one year.
 */
export function formatPeriod({ from, to }: Period, lang: Lang): string {
  if (from === to) return formatPoint(from, lang)
  return `${formatPoint(from, lang)} – ${to ? formatPoint(to, lang) : ONGOING[lang]}`
}
