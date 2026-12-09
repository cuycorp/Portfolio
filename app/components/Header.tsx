import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { cvUrl } from '../cv'
import { useIsNotFound, useLang } from '../i18n'
import { LanguageSwitch } from './LanguageSwitch'

const LABELS = {
  en: { nav: 'Main', menu: 'Menu', cv: 'CV' },
  fr: { nav: 'Principale', menu: 'Menu', cv: 'CV' },
} as const

const MENU_ID = 'site-menu'

/**
 * The header every page shares: the name (to the top of the homepage), then the
 * navigation. Below 760px the navigation folds behind a Menu button. The fold uses the
 * browser's popover, which opens and closes by mouse, touch and keyboard (Escape, or a
 * click outside), and works before any script has loaded. From 760px up the same list
 * is simply shown in the bar.
 *
 * Projects, Education and About join the navigation with the tickets that build them.
 */
export function Header() {
  const lang = useLang()
  const t = LABELS[lang]
  const notFound = useIsNotFound()
  const menu = useRef<HTMLElement>(null)
  const { key } = useLocation()

  // A link inside the open menu leads somewhere new: fold the menu away.
  useEffect(() => {
    if (menu.current?.matches(':popover-open')) menu.current.hidePopover()
  }, [key])

  return (
    <header className="flex items-center justify-between gap-6 px-[4vw] py-5">
      <Link to={`/${lang}/`} className="text-xl font-semibold tracking-tight">
        Francesca Camarena
      </Link>
      <button type="button" popoverTarget={MENU_ID} className="cursor-pointer font-semibold md:hidden">
        {t.menu}
      </button>
      <nav
        ref={menu}
        id={MENU_ID}
        popover="auto"
        aria-label={t.nav}
        className={[
          // Phones: a panel under the header, when open.
          'inset-auto top-16 right-[4vw] m-0 min-w-48 flex-col items-start gap-5 rounded-xl border border-muted bg-page p-6 text-ink',
          'open:flex',
          // From 760px up: always shown, in the bar.
          'md:static md:flex md:min-w-0 md:flex-row md:items-center md:gap-8 md:overflow-visible md:border-0 md:bg-transparent md:p-0',
        ].join(' ')}
      >
        <a href={cvUrl(lang)} type="application/pdf" hrefLang={lang} className="underline underline-offset-4">
          {t.cv}
        </a>
        {!notFound && <LanguageSwitch />}
      </nav>
    </header>
  )
}
