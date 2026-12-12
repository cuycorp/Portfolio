/** A Story's sections, in the order every Project page shows them. */
export const SECTION_KEYS = ['problem', 'constraints', 'design', 'build', 'testing', 'results'] as const
export type SectionKey = (typeof SECTION_KEYS)[number]

/** Each section's heading: what story.md uses, and what the page shows. */
export const SECTION_HEADINGS: Record<SectionKey, string> = {
  problem: 'Problem',
  constraints: 'Constraints',
  design: 'Design',
  build: 'Build',
  testing: 'Testing',
  results: 'Results',
}
