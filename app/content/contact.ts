import type { Lang } from '../i18n'

/**
 * How to reach Francesca: the Contact page, and the footer. Never add her phone
 * number.
 */

/** A text in each of the site's languages. */
type Text = Record<Lang, string>

export type Contact = {
  /** What she is looking for, and an invitation to write. */
  intro: Text
  /** The address offered when the form fails. */
  email: string
  /** Where the form sends messages: her form on Formspree, which emails them to her. */
  form: string
  github: string
  linkedin: string
  city: string
}

export const CONTACT: Contact = {
  // From the prototype (branch prototype/hero-scenes), which Francesca settled.
  intro: {
    en: 'I’m looking for a role in robotics or software engineering. If you have one in mind, or want to ask about a project, send me a message.',
    fr: 'Je cherche un poste en robotique ou en génie logiciel. Si vous en avez un à proposer, ou une question sur un projet, écrivez-moi.',
  },
  // Francesca's choice for the public site (2026-12-11).
  email: 'cuycorp@gmail.com',
  form: 'https://formspree.io/f/mjyryqkq',
  github: 'https://github.com/cuycorp',
  // From her CV of 2026-12-12.
  linkedin: 'https://www.linkedin.com/in/francesca-camarena-a26100199/',
  city: 'Paris, France',
}

/** How the Contact page introduces itself in search results and link previews. */
export const CONTACT_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Contact · Francesca Camarena',
    description: 'Write to Francesca Camarena, a mechatronics engineer in Paris looking for a role in robotics or software engineering.',
  },
  fr: {
    title: 'Contact · Francesca Camarena',
    description: 'Écrire à Francesca Camarena, ingénieure mécatronicienne à Paris, à la recherche d’un poste en robotique ou en génie logiciel.',
  },
}
