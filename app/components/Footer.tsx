import { useEffect, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import { CONTACT } from '../content/contact'
import { Halftone } from '../halftone/Halftone'
import { HEADING_FACE, type Paint, SPACING, headingFaceLoaded, lettering } from '../halftone/halftone'
import { useLang } from '../i18n'
import { contactPath } from '../paths'
import { useWide } from '../wide'

const LABELS = { en: { email: 'Send an email' }, fr: { email: 'Envoyer un e-mail' } } as const

/**
 * How the homepage, About and Contact end, after nathalytorpoco.com: her name, the year
 * and city, "Send an email" (to the Contact page's form), and her name again in dots across the full width.
 */
export function Footer() {
  const lang = useLang()
  const name = useNamePaint()
  // Finer dots on phones, where the name is only a few rows of dots tall.
  const spacing = useWide() ? SPACING : SPACING / 2
  return (
    <footer className="px-[4vw] pt-[14svh] pb-[3svh]">
      <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-3 text-[0.95rem] whitespace-nowrap md:text-[1.05rem]">
        <p>
          Francesca Camarena © {useYear()}
          <br />
          {CONTACT.city}
        </p>
        <Link to={contactPath(lang)} className="underline decoration-2 underline-offset-[0.3em] hover:decoration-4">
          {LABELS[lang].email}
        </Link>
      </div>
      {/* The site's signal orange. The name belongs to no Project, so it keeps this colour
          even if Robot Playground's Accent Colour, where it comes from, changes. */}
      <Halftone paint={name} accent="#FF6A2B" spacing={spacing} className="mt-[3svh] block h-[16vw] w-full md:mb-[1vw] md:h-[13vw]" />
    </footer>
  )
}

/**
 * The current year. The prerendered page shows the year it was built, and the page's
 * script moves it on once it has taken over, so the two never disagree mid-hydration.
 */
function useYear() {
  return useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => __BUILD_YEAR__,
  )
}

/** How the name paints itself, once its typeface has loaded. */
function useNamePaint() {
  const [paint, setPaint] = useState<Paint>()
  useEffect(() => {
    const { family, weight } = HEADING_FACE
    let current = true
    headingFaceLoaded().then(() => current && setPaint(() => lettering('Francesca Camarena', family, weight)))
    return () => {
      current = false
    }
  }, [])
  return paint
}
