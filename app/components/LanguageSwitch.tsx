import { Link, useLocation } from 'react-router'
import { LANG_NAMES, inLanguage, langOf, otherLangs } from '../i18n'

/**
 * "EN / FR": the language being read, then a link to the page being read in each other
 * language. Screen readers hear each link's full language name.
 */
export function LanguageSwitch() {
  const { pathname, hash } = useLocation()
  const current = langOf(pathname)
  return (
    <span className="flex gap-2">
      <span aria-hidden="true" className="font-semibold">{current.toUpperCase()}</span>
      {otherLangs(current).map((l) => (
        <span key={l} className="contents">
          <span aria-hidden="true" className="text-muted">/</span>
          <Link to={inLanguage(pathname, l) + hash} lang={l} hrefLang={l} className="underline underline-offset-4">
            {l.toUpperCase()}
            <span className="sr-only"> {LANG_NAMES[l]}</span>
          </Link>
        </span>
      ))}
    </span>
  )
}
