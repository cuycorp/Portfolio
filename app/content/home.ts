import type { Lang } from '../i18n'

/**
 * How the homepage introduces itself in search results and link previews: what a
 * recruiter sees when someone pastes the address into LinkedIn or a chat.
 * Both texts must mention "Francesca Camarena" in the title; a description of
 * roughly 120 to 160 characters shows in full on most previews.
 */
export const HOME_META: Record<Lang, { title: string; description: string }> = {
  // Condensed from Francesca's About text (see ticket 09).
  en: {
    title: 'Francesca Camarena · Robotics & Software Engineer',
    description:
      'Mechatronics engineer in Paris, building at the intersection of robotics, software and AI: robot learning, sim-to-real, and systems that work in the real world.',
  },
  fr: {
    title: 'Francesca Camarena · Ingénieure robotique et logiciel',
    description:
      'Ingénieure mécatronicienne à Paris, à la croisée de la robotique, du logiciel et de l’IA : apprentissage robotique, sim-to-real et systèmes fiables.',
  },
}

/**
 * The words that take turns after the name in the hero, in the order they appear.
 * Each is drawn in its own typeface (see Hero.tsx), so there must be exactly three.
 */
export const HERO_WORDS: Record<Lang, readonly [string, string, string]> = {
  en: ['Robotics', 'Automation', 'Software'],
  fr: ['Robotique', 'Automatisation', 'Logiciel'],
}
