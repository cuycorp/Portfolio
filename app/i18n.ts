import { useLocation, useMatches } from 'react-router'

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

/** The language of a requested address, which includes the site's base path. */
export function langOfUrl(url: string): Lang {
  const { pathname } = new URL(url)
  const base = import.meta.env.BASE_URL
  return langOf(pathname.startsWith(base) ? '/' + pathname.slice(base.length) : pathname)
}

/** The same page in another language: "/en/projects/x" becomes "/fr/projects/x". */
export function inLanguage(pathname: string, lang: Lang): string {
  const [, first, ...rest] = pathname.split('/')
  const tail = LANGS.some((l) => l === first) ? rest : [first, ...rest]
  return `/${lang}/${tail.join('/')}`.replace(/\/{2,}/g, '/')
}

/** Route id of the "not found" page (see routes.ts). */
export const NOT_FOUND_ROUTE = 'not-found'

/**
 * Whether the "not found" page is showing. It is prerendered once and served at every bad
 * address, so it cannot follow the address's language: it stays in the default one, and
 * its own text offers both.
 */
export const useIsNotFound = () => useMatches().some((m) => m.id === NOT_FOUND_ROUTE)

/** The language of the page being shown. */
export function useLang(): Lang {
  const { pathname } = useLocation()
  return useIsNotFound() ? DEFAULT_LANG : langOf(pathname)
}
