import { useLocation } from 'react-router'

export const LANGS = ['en', 'fr'] as const
export type Lang = (typeof LANGS)[number]

/** The language of the bare address, of paths outside a language, and for search engines' x-default. */
export const DEFAULT_LANG: Lang = 'en'

export const otherLangs = (lang: Lang) => LANGS.filter((l) => l !== lang)

/** Each language's name, written in that language: how the switch offers it. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français' }

/** The language a path belongs to. Paths outside a language prefix get the default. */
export function langOf(pathname: string): Lang {
  const first = pathname.split('/')[1]
  return LANGS.find((l) => l === first) ?? DEFAULT_LANG
}

/** The same page in another language: "/en/projects/x" becomes "/fr/projects/x". */
export function inLanguage(pathname: string, lang: Lang): string {
  const [, first, ...rest] = pathname.split('/')
  const tail = LANGS.some((l) => l === first) ? rest : [first, ...rest]
  return `/${lang}/${tail.join('/')}`.replace(/\/{2,}/g, '/')
}

export const useLang = () => langOf(useLocation().pathname)
