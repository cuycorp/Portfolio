/**
 * How the homepage introduces itself in search results and link previews: what a
 * recruiter sees when someone pastes the address into LinkedIn or a chat.
 * The title must mention "Francesca Camarena"; a description of
 * roughly 120 to 160 characters shows in full on most previews.
 */
export const HOME_META = {
  // Condensed from Francesca's About text (see ticket 09).
  title: 'Francesca Camarena · Robotics & Software Engineer',
  description:
    'Mechatronics engineer in Paris, building at the intersection of robotics, software and AI: robot learning, sim-to-real, and systems that work in the real world.',
}

/**
 * The words that take turns after the name in the hero, in the order they appear.
 * Each is drawn in its own typeface (see Hero.tsx), so there must be exactly three.
 */
export const HERO_WORDS: readonly [string, string, string] = ['Robotics', 'Automation', 'Software']
