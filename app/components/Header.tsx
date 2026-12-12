import { useSyncExternalStore } from 'react'
import { Link, NavLink } from 'react-router'
import { type Lang, useIsNotFound, useLang } from '../i18n'
import { aboutPath, contactPath } from '../paths'
import { LanguageSwitch } from './LanguageSwitch'

const LABELS = {
  en: { nav: 'Main', about: 'About', contact: 'Contact' },
  fr: { nav: 'Principale', about: 'À propos', contact: 'Contact' },
} as const

/**
 * The header every page shares, after nathalytorpoco.com: the name (to the top of the
 * homepage), "About" above "Contact" (the one being read is underlined),
 * Paris above the time there, and the language switch. On phones the name takes a line
 * of its own and the rest sits below it, so nothing hides behind a menu button.
 */
export function Header() {
  const lang = useLang()
  const t = LABELS[lang]
  const notFound = useIsNotFound()
  return (
    <header className="flex h-(--header-height) flex-wrap content-center items-start gap-x-8 gap-y-3 px-[4vw] text-[1.0625rem] leading-normal md:items-center md:gap-x-16">
      <Link to={`/${lang}/`} className="w-full text-xl font-semibold tracking-tight md:mr-auto md:w-auto">
        Francesca Camarena
      </Link>
      <nav aria-label={t.nav} className="grid justify-items-start">
        <RollingLink to={aboutPath(lang)}>{t.about}</RollingLink>
        <RollingLink to={contactPath(lang)}>{t.contact}</RollingLink>
      </nav>
      <p className="text-muted">
        Paris
        <br />
        <ParisTime lang={lang} />
      </p>
      {!notFound && (
        <div className="ml-auto md:ml-0">
          <LanguageSwitch />
        </div>
      )}
    </header>
  )
}

/** A link whose text rolls up under the cursor, a copy of it following from below. */
function RollingLink({ to, children }: { to: string; children: string }) {
  return (
    <NavLink to={to} className="group block overflow-hidden underline-offset-4 aria-[current=page]:underline">
      <span className="relative block transition-transform duration-300 group-hover:-translate-y-full">
        {children}
        <span aria-hidden className="absolute top-full left-0">
          {children}
        </span>
      </span>
    </NavLink>
  )
}

/** How each language writes the time in Paris, wherever the visitor is: "3:01 PM", "15:01". */
const PARIS_TIME: Record<Lang, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'Europe/Paris' }),
  fr: new Intl.DateTimeFormat('fr-FR', { timeStyle: 'short', timeZone: 'Europe/Paris' }),
}

/**
 * The time in Paris, to the minute. The prerendered page cannot know it, so its place
 * stays empty until the page's script takes over. The clock is read every second, but
 * the page only changes when the text does.
 */
function ParisTime({ lang }: { lang: Lang }) {
  const time = useSyncExternalStore(
    everySecond,
    () => PARIS_TIME[lang].format(new Date()),
    () => '',
  )
  // Wide enough for the longest time, so that nothing beside it moves.
  return <time className="inline-block min-w-[4.6em] whitespace-nowrap tabular-nums">{time}</time>
}

function everySecond(changed: () => void) {
  const id = setInterval(changed, 1000)
  return () => clearInterval(id)
}
