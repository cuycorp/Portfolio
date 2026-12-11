import type { Lang } from '../i18n'

/**
 * How to reach Francesca: the homepage's Contact section, its last. Never add her phone
 * number. LinkedIn is added once she supplies its address (ticket 11).
 */
export const CONTACT = {
  // From the prototype (branch prototype/hero-scenes), which Francesca settled.
  intro: {
    en: 'I’m looking for a role in robotics or software engineering. If you have one in mind, or want to ask about a project, send me a message.',
    fr: 'Je cherche un poste en robotique ou en génie logiciel. Si vous en avez un à proposer, ou une question sur un projet, écrivez-moi.',
  } satisfies Record<Lang, string>,
  // Francesca's choice for the public site (2026-12-11).
  email: 'cuycorp@gmail.com',
  github: 'https://github.com/cuycorp',
  city: 'Paris, France',
}
