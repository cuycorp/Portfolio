import { ABOUT, EDUCATION, EXPERIENCE, HONORS } from '../content/profile'
import { useLang } from '../i18n'
import { formatPeriod } from '../period'

/** The ids of the homepage's sections after the Scenes: the navigation leads to About and Education. */
export const ABOUT_ID = 'about'
const EXPERIENCE_ID = 'experience'
export const EDUCATION_ID = 'education'

const LABELS = {
  en: { about: 'About', experience: 'Experience', education: 'Education', honors: 'Honors', skills: 'Skills', languages: 'Languages', photo: 'Photo of Francesca Camarena, coming soon' },
  fr: { about: 'À propos', experience: 'Expérience', education: 'Formation', honors: 'Distinctions', skills: 'Compétences', languages: 'Langues', photo: 'Photo de Francesca Camarena, à venir' },
} as const

/** Each section's heading: a size between the Project page's title and its Story headings. */
const HEADING = 'text-4xl font-semibold tracking-tight md:text-6xl'
const SUBHEADING = 'text-sm font-semibold tracking-wide text-muted uppercase'

/**
 * The homepage after the Scenes, Francesca's profile: who she is (About) and where she
 * has been (Experience, then Education ending with Honors). Its text lives in
 * app/content/profile.ts.
 */
export function Profile() {
  return (
    <>
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
    </>
  )
}

/** One of these sections: a heading, then what it says. */
function Section({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-6xl scroll-mt-8 px-[4vw] py-24 md:py-32">
      <h2 id={`${id}-heading`} className={HEADING}>
        {heading}
      </h2>
      {children}
    </section>
  )
}

function AboutSection() {
  const lang = useLang()
  const t = LABELS[lang]
  return (
    <Section id={ABOUT_ID} heading={t.about}>
      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
        <PhotoPlaceholder label={t.photo} />
        <div className="grid gap-12">
          <div className="grid gap-5 text-lg leading-relaxed text-pretty md:text-xl">
            {ABOUT.paragraphs[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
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
    </Section>
  )
}

function ExperienceSection() {
  const lang = useLang()
  return (
    <Section id={EXPERIENCE_ID} heading={LABELS[lang].experience}>
      <Timeline>
        {EXPERIENCE.map((entry) => (
          <TimelineEntry
            key={entry.company.en + entry.period.from}
            when={formatPeriod(entry.period, lang)}
            title={entry.company[lang]}
            detail={entry.role[lang]}
            place={entry.place?.[lang]}
          >
            <ul className="mt-5 grid list-disc gap-2 pl-5 leading-relaxed text-pretty marker:text-muted">
              {entry.contributions[lang].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </TimelineEntry>
        ))}
      </Timeline>
    </Section>
  )
}

function EducationSection() {
  const lang = useLang()
  const t = LABELS[lang]
  return (
    <Section id={EDUCATION_ID} heading={t.education}>
      <Timeline>
        {EDUCATION.map((entry) => (
          <TimelineEntry
            key={entry.school.en + entry.period.from}
            when={formatPeriod(entry.period, lang)}
            title={entry.school[lang]}
            detail={entry.degree[lang]}
            place={entry.place[lang]}
          >
            {entry.about && <p className="mt-4 max-w-[60ch] leading-relaxed text-pretty text-muted">{entry.about[lang]}</p>}
          </TimelineEntry>
        ))}
      </Timeline>

      {/* Honors are not degrees: below a rule, under their own heading, off the timeline. */}
      <div className="mt-20 grid gap-8 border-t border-muted/30 pt-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
        <h3 className={`${SUBHEADING} pt-1 md:text-right`}>{t.honors}</h3>
        <ul className="grid gap-6">
          {HONORS.map((honor) => (
            <li key={honor.title.en} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4">
              <span className="pt-0.5 text-muted tabular-nums">{honor.year}</span>
              <div>
                <p className="text-lg leading-snug font-semibold text-pretty">{honor.title[lang]}</p>
                <p className="mt-1 text-muted">{honor.from[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/** Entries in order down a vertical line, each marked by a dot, its dates to the left on wide screens. */
function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="mt-12 grid gap-12 md:gap-16">{children}</ol>
}

type EntryProps = {
  when: string
  /** Where: the company or the school. */
  title: string
  /** What: the role or the degree. */
  detail: string
  place?: string
  children?: React.ReactNode
}

function TimelineEntry({ when, title, detail, place, children }: EntryProps) {
  return (
    <li className="grid gap-2 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <p className="pt-1 text-muted tabular-nums md:text-right">{when}</p>
      <div className="relative border-l border-muted/30 pb-2 pl-8">
        <span aria-hidden="true" className="absolute top-2.5 -left-[5px] size-[9px] rounded-full bg-ink" />
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
        <p className="mt-1 text-lg">
          {detail}
          {place && <span className="text-muted"> · {place}</span>}
        </p>
        {children}
      </div>
    </li>
  )
}

/** Stands in for Francesca's photo until she supplies one (spec, "Needed from Francesca"). */
function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="grid aspect-[4/5] w-full max-w-sm place-items-center self-start rounded-[2rem] bg-surface text-7xl font-semibold tracking-tight text-muted/60"
    >
      <span aria-hidden="true">FC</span>
    </div>
  )
}
