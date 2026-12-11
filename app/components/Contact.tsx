import { useEffect, useState, useSyncExternalStore } from 'react'
import { CONTACT } from '../content/contact'
import { cvUrl } from '../cv'
import { Halftone } from '../halftone/Halftone'
import { HEADING_FACE, type Paint, SPACING, headingFaceLoaded, lettering } from '../halftone/halftone'
import { useLang } from '../i18n'
import { useWide } from '../wide'

const LABELS = {
  en: { contact: 'Contact', cv: 'CV', elsewhere: 'Elsewhere', email: 'Send an email' },
  fr: { contact: 'Contact', cv: 'CV', elsewhere: 'Ailleurs', email: 'Envoyer un e-mail' },
} as const

const LINK = 'underline decoration-2 underline-offset-[0.3em] hover:decoration-4'

/**
 * The colour of the name's dots: the orange the prototype gave them, borrowed from
 * Robot Playground's Accent Colour. The name belongs to no Project, so it stays this
 * orange even if that Project's colour changes.
 */
const NAME_DOTS = '#FF6A2B'

/**
 * The homepage's last section, after nathalytorpoco.com/contact: links on the left, and
 * the heading and introduction on the right, where the form will go (ticket 01). On
 * phones the heading comes first. Below, her name, the year and city, an email link, and
 * her name again in dots across the full width. Its text lives in app/content/contact.ts.
 */
export function Contact() {
  const lang = useLang()
  const t = LABELS[lang]
  const name = useNamePaint()
  // Finer dots on phones, where the name is only a few rows of dots tall.
  const spacing = useWide() ? SPACING : SPACING / 2
  return (
    <section aria-labelledby="contact-heading" className="px-[5vw] pt-[20svh] pb-[3svh] md:px-[3vw]">
      <div className="mx-auto grid max-w-[1500px] gap-[8svh] md:grid-cols-[1fr_1.6fr] md:gap-[4vw]">
        <ul aria-label={t.elsewhere} className="order-2 grid content-start gap-[1.1rem] pt-[0.6rem] text-[1.15rem] md:order-none">
          <li>
            <a href={cvUrl(lang)} type="application/pdf" hrefLang={lang} className={LINK}>
              {t.cv}
            </a>
          </li>
          <li>
            <a href={CONTACT.github} className={LINK}>
              GitHub
            </a>
          </li>
        </ul>
        <div>
          <h2 id="contact-heading" className="mb-[1.4rem] text-[clamp(2.2rem,4vw,4.4rem)] leading-none font-semibold tracking-tight">
            {t.contact}
          </h2>
          <p className="max-w-[46ch] text-[clamp(1.05rem,1.4vw,1.4rem)] text-pretty">{CONTACT.intro[lang]}</p>
        </div>
      </div>
      <footer className="mt-[14svh] flex items-end justify-between gap-6 text-[1.05rem]">
        <p>
          Francesca Camarena © {useYear()}
          <br />
          {CONTACT.city}
        </p>
        <a href={`mailto:${CONTACT.email}`} className={LINK}>
          {t.email}
        </a>
      </footer>
      <Halftone paint={name} accent={NAME_DOTS} spacing={spacing} className="mt-[3svh] mb-[12svh] block h-[16vw] w-full md:mb-[1vw] md:h-[13vw]" />
    </section>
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
