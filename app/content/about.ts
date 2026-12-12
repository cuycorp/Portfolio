import type { Lang } from '../i18n'

/**
 * Who Francesca is: the About page. Her history
 * (Experience, Education, Honors) is left to her CV (her decision, 2026-12-11). Every text
 * exists in both languages, so the types require both. Never add her phone number.
 */

/** A text in each of the site's languages. */
type Text = Record<Lang, string>

export type About = {
  /** One sentence, shown large: how the page opens. */
  opening: Text
  /** One paragraph, which goes on from the opening. */
  summary: Text
  /** As on her CV: names of languages and tools, the same in English and French. */
  skills: string[]
  languages: { name: Text; level: Text }[]
}

export const ABOUT: About = {
  // Condensed from Francesca's text (ticket 09, 2026-12-09) into one paragraph, as she
  // asked; its first sentence opens the page.
  opening: {
    en: 'I’m a mechatronics engineer in Paris, building at the intersection of robotics, software and AI.',
    fr: 'Ingénieure mécatronicienne à Paris, je construis à la croisée de la robotique, du logiciel et de l’IA.',
  },
  summary: {
    en: 'My background in automation, consulting and innovation projects taught me to approach complex systems from both a technical and a user-centered perspective. Today I’m building a modern robot learning platform, and a collaborative platform that helps engineering teams understand and optimize their LLM spending. I’m particularly interested in robot learning, sim-to-real deployment, and systems that move from experimentation to reliable execution in the real world.',
    fr: 'Mon parcours dans l’automatisation, le conseil et des projets d’innovation m’a appris à aborder les systèmes complexes sous un angle à la fois technique et centré sur l’utilisateur. Aujourd’hui, je développe une plateforme moderne d’apprentissage robotique, ainsi qu’une plateforme collaborative qui aide les équipes d’ingénierie à comprendre et à optimiser leurs dépenses en LLM. Je m’intéresse particulièrement à l’apprentissage robotique, au passage de la simulation au réel (sim-to-real) et aux systèmes qui vont de l’expérimentation à une exécution fiable dans le monde réel.',
  },
  // The CV's "Programming" list.
  skills: ['Python', 'C++', 'C', 'TypeScript', 'Nest.js', 'Bash', 'Linux', 'Docker', 'ROS', 'Path planning', 'SLAM', 'Signal processing'],
  languages: [
    { name: { en: 'Spanish', fr: 'Espagnol' }, level: { en: 'Native', fr: 'Langue maternelle' } },
    { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Bilingual', fr: 'Bilingue' } },
    { name: { en: 'French', fr: 'Français' }, level: { en: 'Proficient', fr: 'Courant' } },
  ],
}

/** How the About page introduces itself in search results and link previews. */
export const ABOUT_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'About · Francesca Camarena',
    description: 'Francesca Camarena is a mechatronics engineer in Paris, interested in robot learning, sim-to-real deployment and systems that work in the real world.',
  },
  fr: {
    title: 'À propos · Francesca Camarena',
    description: 'Francesca Camarena, ingénieure mécatronicienne à Paris : apprentissage robotique, passage de la simulation au réel et systèmes fiables dans le monde réel.',
  },
}
