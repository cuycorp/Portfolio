import type { Lang } from './i18n'

/**
 * Francesca's CV in a given language, served from public/cv/. The files there are
 * placeholders until ticket 11 swaps in the real ones under the same names. Never
 * publish a CV that shows her phone number.
 */
export const cvUrl = (lang: Lang) => `${import.meta.env.BASE_URL}cv/francesca-camarena-cv-${lang}.pdf`
