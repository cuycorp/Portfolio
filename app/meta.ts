import type { MetaDescriptor } from 'react-router'
import { LANGS, inLanguage, langOf } from './i18n'

const OG_LOCALE = { en: 'en_GB', fr: 'fr_FR' } as const

/** Full public address of a path inside the site, e.g. "/en/" -> https://.../Portfolio/en/ */
export const absolute = (pathname: string) => __SITE_URL__ + pathname.replace(/^\//, '')

/**
 * Everything a page needs in its <head>: title, description, the link preview shown
 * when the address is pasted into LinkedIn or a chat, and pointers to its versions in
 * the other languages.
 */
export function pageMeta({ pathname, title, description }: { pathname: string; title: string; description: string }): MetaDescriptor[] {
  const lang = langOf(pathname)
  const url = absolute(pathname)
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Francesca Camarena' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: OG_LOCALE[lang] },
    { name: 'twitter:card', content: 'summary' },
    { tagName: 'link', rel: 'canonical', href: url },
    ...LANGS.filter((l) => l !== lang).map((l) => ({ tagName: 'link', rel: 'alternate', hrefLang: l, href: absolute(inLanguage(pathname, l)) })),
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: absolute(inLanguage(pathname, 'en')) },
  ]
}
