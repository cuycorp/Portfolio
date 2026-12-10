// One Project's page, built from its folder (see app/projects/content.server.ts).
import { data } from 'react-router'
import { langOfUrl, useLang } from '../i18n'
import { pageMeta } from '../meta'
import { loadProjects, viewIn } from '../projects/content.server'
import { mediaPath, mediaSrc } from '../projects/paths'
import { SECTION_HEADINGS } from '../projects/sections'
import type { Route } from './+types/project'

const LABELS = {
  en: {
    role: 'Role', tools: 'Tools', team: 'Team', year: 'Year', company: 'Company', school: 'School', links: 'Links',
    people: (n: number) => (n === 1 ? '1 person' : `${n} people`),
    tldr: 'TL;DR: skip to the results',
  },
  fr: {
    role: 'Rôle', tools: 'Outils', team: 'Équipe', year: 'Année', company: 'Entreprise', school: 'École', links: 'Liens',
    people: (n: number) => (n === 1 ? '1 personne' : `${n} personnes`),
    tldr: 'En bref : aller aux résultats',
  },
} as const

export function loader({ params, request }: Route.LoaderArgs) {
  const project = loadProjects().find((p) => p.slug === params.slug)
  if (!project) throw data('No such Project', { status: 404 })
  return viewIn(project, langOfUrl(request.url))
}

export const meta = ({ loaderData: p, location }: Route.MetaArgs) =>
  // No data means no such Project: the "not found" page says the rest.
  p
    ? pageMeta({
        pathname: location.pathname,
        title: `${p.title} · Francesca Camarena`,
        description: p.summary,
        image: mediaPath(p.slug, p.hero.file),
      })
    : [{ title: 'Page not found · Francesca Camarena' }]

export default function ProjectPage({ loaderData: p }: Route.ComponentProps) {
  const lang = useLang()
  const t = LABELS[lang]
  // A Story not yet written in this language is shown in English, and marked as such.
  const fallbackLang = p.textLang === lang ? undefined : p.textLang
  const headings = SECTION_HEADINGS[p.textLang]
  const hasResults = p.sections.some((s) => s.key === 'results')
  const imagesOnLeft = new Set(p.sections.filter((s) => s.images.length > 0).filter((_, i) => i % 2 === 1).map((s) => s.key))

  const facts: [string, React.ReactNode[]][] = [
    [t.role, [p.role]],
    [t.tools, p.tools],
    [t.team, [t.people(p.team)]],
    [t.year, [p.year]],
  ]
  if (p.company) facts.push([t.company, [p.company]])
  if (p.school) facts.push([t.school, [p.school]])
  if (p.links.length > 0) {
    facts.push([
      t.links,
      p.links.map((l) => (
        <a href={l.url} className="underline decoration-(--accent) decoration-2 underline-offset-4">
          {l.label}
        </a>
      )),
    ])
  }

  return (
    <main className="mx-auto max-w-6xl px-[4vw] pb-32" style={{ '--accent': p.accent } as React.CSSProperties}>
      <img
        src={mediaSrc(p.slug, p.hero.file)}
        alt={p.hero.alt}
        className="aspect-[4/3] w-full rounded-[2rem] object-cover md:aspect-[16/9]"
      />

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t-2 border-(--accent) pt-6 md:grid-cols-3 lg:grid-cols-6">
        {facts.map(([label, values]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            {values.map((v, i) => (
              <dd key={i}>{v}</dd>
            ))}
          </div>
        ))}
      </dl>

      <div lang={fallbackLang} className="mt-20 max-w-3xl">
        <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">{p.title}</h1>
        <p className="mt-6 text-xl leading-relaxed md:text-2xl">{p.summary}</p>
      </div>
      {hasResults && (
        <p className="mt-8">
          <a href="#results" className="font-semibold underline decoration-(--accent) decoration-2 underline-offset-4">
            {t.tldr} ↓
          </a>
        </p>
      )}

      <div lang={fallbackLang} className="mt-24 grid gap-24 md:gap-32">
        {p.sections.map((s) => (
          <section
            key={s.key}
            id={s.key}
            aria-labelledby={`${s.key}-heading`}
            className="grid scroll-mt-8 items-center gap-8 md:grid-cols-2 md:gap-16"
          >
            <div>
              <h2 id={`${s.key}-heading`} className="flex items-center gap-3 text-3xl font-semibold md:text-4xl">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-(--accent)" />
                {headings[s.key]}
              </h2>
              <div className="story mt-6 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: s.html }} />
            </div>
            {s.images.length > 0 && (
              // On wider screens, images alternate sides: every other section's go on the left.
              // Several images in one section share a grid, in order; an odd last one spans it.
              <figure
                className={[
                  s.images.length > 1 ? 'grid grid-cols-2 gap-3' : '',
                  imagesOnLeft.has(s.key) ? 'md:order-first' : '',
                ].join(' ')}
              >
                {s.images.map((image, i) => (
                  <img
                    key={image.file}
                    src={mediaSrc(p.slug, image.file)}
                    alt={image.alt}
                    loading="lazy"
                    className={
                      s.images.length === 1
                        ? 'w-full rounded-2xl'
                        : i === s.images.length - 1 && i % 2 === 0
                          ? 'col-span-2 aspect-[3/2] w-full rounded-xl object-cover'
                          : 'aspect-square w-full rounded-xl object-cover'
                    }
                  />
                ))}
              </figure>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
