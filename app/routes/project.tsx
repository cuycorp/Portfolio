// One Project's page, built from its folder (see app/projects/content.server.ts).
import { Link, data } from 'react-router'
import { langOfUrl, useLang } from '../i18n'
import { pageMeta } from '../meta'
import { loadProjects, neighboursOf, viewIn } from '../projects/content.server'
import { Media, Placeholder } from '../projects/Media'
import { isVideo, mediaPath, projectPath } from '../projects/paths'
import { SECTION_HEADINGS } from '../projects/sections'
import type { Route } from './+types/project'

const LABELS = {
  en: {
    role: 'Role', tools: 'Tools', team: 'Team', year: 'Year', company: 'Company', school: 'School', links: 'Links',
    people: (n: number) => (n === 1 ? '1 person' : `${n} people`),
    tldr: 'TL;DR: skip to the results',
    gallery: 'Gallery',
    more: 'More projects', top: 'Back to top', previous: 'Previous project', next: 'Next project',
  },
  fr: {
    role: 'Rôle', tools: 'Outils', team: 'Équipe', year: 'Année', company: 'Entreprise', school: 'École', links: 'Liens',
    people: (n: number) => (n === 1 ? '1 personne' : `${n} personnes`),
    tldr: 'En bref : aller aux résultats',
    gallery: 'Galerie',
    more: 'Autres projets', top: 'Haut de page', previous: 'Projet précédent', next: 'Projet suivant',
  },
} as const

export function loader({ params, request }: Route.LoaderArgs) {
  const projects = loadProjects()
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) throw data('No such Project', { status: 404 })
  const lang = langOfUrl(request.url)
  return { ...viewIn(project, lang), neighbours: neighboursOf(projects, project.slug, lang) }
}

export const meta = ({ loaderData: p, location }: Route.MetaArgs) =>
  // No data means no such Project: the "not found" page says the rest.
  p
    ? pageMeta({
        pathname: location.pathname,
        title: `${p.title} · Francesca Camarena`,
        description: p.summary,
        // A link preview needs a picture: a video or a placeholder can't be one.
        image: p.hero && !isVideo(p.hero.file) ? mediaPath(p.slug, p.hero.file) : undefined,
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
      {p.hero ? (
        <Media slug={p.slug} item={p.hero} lazy={false} className="aspect-[4/3] w-full rounded-[2rem] object-cover md:aspect-[16/9]" />
      ) : (
        <Placeholder title={p.title} className="aspect-[4/3] w-full rounded-[2rem] md:aspect-[16/9]" />
      )}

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
                  <Media
                    key={image.file}
                    slug={p.slug}
                    item={image}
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

      {p.gallery.length > 0 && (
        <section id="gallery" aria-labelledby="gallery-heading" className="mt-24 scroll-mt-8 md:mt-32">
          <h2 id="gallery-heading" className="flex items-center gap-3 text-3xl font-semibold md:text-4xl">
            <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-(--accent)" />
            {t.gallery}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {p.gallery.map((item) => (
              <li key={item.file}>
                <Media slug={p.slug} item={item} className="w-full rounded-2xl" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label={t.more} className="mt-24 grid gap-8 border-t-2 border-(--accent) pt-8 md:mt-32">
        <a href="#top" className="justify-self-start font-semibold underline decoration-(--accent) decoration-2 underline-offset-4">
          ↑ {t.top}
        </a>
        {p.neighbours && (
          <div className="grid gap-8 md:grid-cols-2">
            {(['previous', 'next'] as const).map((which) => (
              <Link
                key={which}
                to={projectPath(lang, p.neighbours![which].slug)}
                className={`group grid gap-1 ${which === 'next' ? 'md:text-right' : ''}`}
              >
                <span className="text-sm text-muted">
                  {which === 'previous' ? `← ${t.previous}` : `${t.next} →`}
                </span>
                <span
                  lang={p.neighbours![which].textLang === lang ? undefined : p.neighbours![which].textLang}
                  className="text-2xl font-semibold underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-(--accent) md:text-3xl">
                  {p.neighbours![which].title}
                </span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </main>
  )
}
