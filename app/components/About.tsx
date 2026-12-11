import { ABOUT } from '../content/about'
import photo from '../content/francesca-camarena.jpg'
import { useLang } from '../i18n'

/** The id of the About section: the navigation's "About" leads to it. */
export const ABOUT_ID = 'about'

const LABELS = {
  en: { about: 'About', skills: 'Skills', languages: 'Languages', photo: 'Francesca Camarena, smiling, in a dark jacket' },
  fr: { about: 'À propos', skills: 'Compétences', languages: 'Langues', photo: 'Francesca Camarena, souriante, en veste sombre' },
} as const

const SUBHEADING = 'text-sm font-semibold tracking-wide text-muted uppercase'

/**
 * The homepage after the Scenes: who Francesca is, with her photo, one paragraph, her
 * skills and her languages. Her history is in her CV. Its text lives in app/content/about.ts.
 */
export function About() {
  const lang = useLang()
  const t = LABELS[lang]
  return (
    <section id={ABOUT_ID} aria-labelledby="about-heading" className="mx-auto max-w-6xl scroll-mt-8 px-[4vw] py-24 md:py-32">
      <h2 id="about-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
        {t.about}
      </h2>
      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
        <img
          src={photo}
          alt={t.photo}
          width={800}
          height={988}
          loading="lazy"
          className="h-auto w-full max-w-sm self-start rounded-[2rem]"
        />
        <div className="grid content-start gap-12">
          <p className="text-lg leading-relaxed text-pretty md:text-xl">{ABOUT.summary[lang]}</p>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className={SUBHEADING}>{t.skills}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {ABOUT.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-muted/40 px-3 py-1">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={SUBHEADING}>{t.languages}</h3>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                {ABOUT.languages.map(({ name, level }) => (
                  <div key={name.en} className="contents">
                    <dt className="font-semibold">{name[lang]}</dt>
                    <dd className="text-muted">{level[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
