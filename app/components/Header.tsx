import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { cvUrl } from '../cv'
import { useIsNotFound, useLang } from '../i18n'
import { homeSectionPath, scenesPath } from '../projects/paths'
import { ABOUT_ID, EDUCATION_ID } from './Background'
import { LanguageSwitch } from './LanguageSwitch'

const LABELS = {
  en: { nav: 'Main', menu: 'Menu', projects: 'Projects', education: 'Education', about: 'About', cv: 'CV' },
  fr: { nav: 'Principale', menu: 'Menu', projects: 'Projets', education: 'Formation', about: 'À propos', cv: 'CV' },
} as const

const MENU_ID = 'site-menu'
/** Where the links leave the menu for the bar: Tailwind's md breakpoint, set in app.css. */
const WIDE = '(min-width: 47.5rem)'

/**
 * The header every page shares: the name (to the top of the homepage), then the
 * navigation, whose "Projects", "Education" and "About" lead to those parts of the
 * homepage, from any page. Below 760px the navigation folds behind a Menu button. The fold uses the
 * browser's popover, which opens and closes by mouse, touch and keyboard (Escape, or a
 * click outside), and works before any script has loaded. From 760px up the same list
 * is simply shown in the bar.
 */
export function Header() {
  const lang = useLang()
  const t = LABELS[lang]
  const notFound = useIsNotFound()
  const menuPanel = useRef<HTMLElement>(null)
  const { key } = useLocation()
  const foldMenu = () => {
    if (menuPanel.current?.matches(':popover-open')) menuPanel.current.hidePopover()
  }

  // A link inside the open menu leads somewhere new: fold the menu away.
  useEffect(foldMenu, [key])

  // An open menu would float over the bar once the window is wide enough to show the
  // links in it (a rotated tablet, a widened window), so fold it away then too.
  useEffect(() => {
    const wide = matchMedia(WIDE)
    wide.addEventListener('change', foldMenu)
    return () => wide.removeEventListener('change', foldMenu)
  }, [])

  return (
    <header className="flex h-(--header-height) items-center justify-between gap-6 px-[4vw]">
      <Link to={`/${lang}/`} className="text-xl font-semibold tracking-tight">
        Francesca Camarena
      </Link>
      <button type="button" popoverTarget={MENU_ID} className="cursor-pointer font-semibold md:hidden">
        {t.menu}
      </button>
      <nav
        ref={menuPanel}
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
        <Link to={scenesPath(lang)} className="underline underline-offset-4">
          {t.projects}
        </Link>
        <Link to={homeSectionPath(lang, EDUCATION_ID)} className="underline underline-offset-4">
          {t.education}
        </Link>
        <Link to={homeSectionPath(lang, ABOUT_ID)} className="underline underline-offset-4">
          {t.about}
        </Link>
        <a href={cvUrl(lang)} type="application/pdf" hrefLang={lang} className="underline underline-offset-4">
          {t.cv}
        </a>
        {!notFound && <LanguageSwitch />}
      </nav>
    </header>
  )
}
