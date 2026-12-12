import { useSyncExternalStore } from 'react'
import { Link, NavLink } from 'react-router'
import { ABOUT_PATH, CONTACT_PATH, HOME_PATH } from '../paths'

/**
 * The header every page shares, after nathalytorpoco.com: the name (to the top of the
 * homepage), "About" above "Contact" (the one being read is underlined), and Paris above
 * the time there. On phones the name takes a line of its own and the rest sits below it,
 * so nothing hides behind a menu button.
 */
export function Header() {
  return (
    <header className="flex h-(--header-height) flex-wrap content-center items-start gap-x-8 gap-y-3 px-[4vw] text-[1.0625rem] leading-normal md:items-center md:gap-x-16">
      <Link to={HOME_PATH} className="w-full text-xl font-semibold tracking-tight md:mr-auto md:w-auto">
        Francesca Camarena
      </Link>
      <nav aria-label="Main" className="grid justify-items-start">
        <RollingLink to={ABOUT_PATH}>About</RollingLink>
        <RollingLink to={CONTACT_PATH}>Contact</RollingLink>
      </nav>
      <p className="text-muted">
        Paris
        <br />
        <ParisTime />
      </p>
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

/** Writes the time in Paris, wherever the visitor is: "3:01 PM". */
const PARIS_TIME = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'Europe/Paris' })

/**
 * The time in Paris, to the minute. The prerendered page cannot know it, so its place
 * stays empty until the page's script takes over. The clock is read every second, but
 * the page only changes when the text does.
 */
function ParisTime() {
  const time = useSyncExternalStore(
    everySecond,
    () => PARIS_TIME.format(new Date()),
    () => '',
  )
  // Wide enough for the longest time, so that nothing beside it moves.
  return <time className="inline-block min-w-[4.6em] whitespace-nowrap tabular-nums">{time}</time>
}

function everySecond(changed: () => void) {
  const id = setInterval(changed, 1000)
  return () => clearInterval(id)
}
