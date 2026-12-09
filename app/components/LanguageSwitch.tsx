import { Link, useLocation } from 'react-router'
import { LANG_NAMES, LANGS, inLanguage, langOf } from '../i18n'

/** Links to the page being read, in each other language. */
export function LanguageSwitch() {
  const { pathname, hash } = useLocation()
  const current = langOf(pathname)
  return (
    <nav aria-label={current === 'fr' ? 'Langue' : 'Language'}>
      {LANGS.filter((l) => l !== current).map((l) => (
        <Link key={l} to={inLanguage(pathname, l) + hash} lang={l} hrefLang={l} className="underline underline-offset-4">
          {LANG_NAMES[l]}
        </Link>
      ))}
    </nav>
  )
}
