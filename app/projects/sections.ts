import type { Lang } from '../i18n'

/** A Story's sections, in the order every Project page shows them. */
export const SECTION_KEYS = ['problem', 'constraints', 'design', 'build', 'testing', 'results'] as const
export type SectionKey = (typeof SECTION_KEYS)[number]

/** Each section's heading: what the Markdown files use, and what the page shows. */
export const SECTION_HEADINGS: Record<Lang, Record<SectionKey, string>> = {
  en: { problem: 'Problem', constraints: 'Constraints', design: 'Design', build: 'Build', testing: 'Testing', results: 'Results' },
  fr: { problem: 'Problème', constraints: 'Contraintes', design: 'Conception', build: 'Réalisation', testing: 'Tests', results: 'Résultats' },
}
