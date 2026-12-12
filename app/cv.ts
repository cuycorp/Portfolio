import type { Lang } from './i18n'

/**
 * Francesca's CV, served from public/cv/. She has one, in English, for both languages of
 * the site (2026-12-12). Never publish a CV that shows her phone number.
 */
export const CV_LANG: Lang = 'en'
export const CV_URL = `${import.meta.env.BASE_URL}cv/francesca-camarena-cv-${CV_LANG}.pdf`
