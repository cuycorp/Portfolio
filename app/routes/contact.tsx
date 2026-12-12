// How to reach Francesca, after nathalytorpoco.com/contact. Its text: app/content/contact.ts.
import { ContactForm } from '../components/ContactForm'
import { Footer } from '../components/Footer'
import { CONTACT, CONTACT_META } from '../content/contact'
import { CV_LANG, CV_URL } from '../cv'
import { langOf, useLang } from '../i18n'
import { pageMeta } from '../meta'
import type { Route } from './+types/contact'

const LABELS = {
  en: { contact: 'Contact', elsewhere: 'Elsewhere', cv: 'CV' },
  fr: { contact: 'Contact', elsewhere: 'Ailleurs', cv: 'CV (en anglais)' },
} as const

const LINK = 'underline decoration-2 underline-offset-[0.3em] hover:decoration-4'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...CONTACT_META[langOf(location.pathname)] })

/**
 * The heading, an introduction and the form on the right, with links beside the form. On
 * phones it is one column, the links in a row between the introduction and the form.
 */
export default function ContactPage() {
  const lang = useLang()
  const t = LABELS[lang]
  return (
    <>
      <main className="mx-auto grid max-w-[1500px] gap-x-[4vw] gap-y-10 px-[4vw] pt-[8svh] md:grid-cols-[1fr_1.6fr_0.2fr] md:pt-[16svh]">
        <div className="md:col-start-2">
          <h1 className="mb-[1.4rem] text-[clamp(2.2rem,4vw,4.4rem)] leading-none font-semibold tracking-tight">{t.contact}</h1>
          <p className="max-w-[46ch] text-[clamp(1.05rem,1.4vw,1.4rem)] text-pretty">{CONTACT.intro[lang]}</p>
        </div>
        <ul aria-label={t.elsewhere} className="flex flex-wrap content-start gap-x-8 gap-y-[1.1rem] text-[1.15rem] md:col-start-1 md:flex-col">
          <li>
            <a href={CV_URL} type="application/pdf" hrefLang={CV_LANG} className={LINK}>
              {t.cv}
            </a>
          </li>
          <li>
            <a href={CONTACT.linkedin} className={LINK}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={CONTACT.github} className={LINK}>
              GitHub
            </a>
          </li>
        </ul>
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
