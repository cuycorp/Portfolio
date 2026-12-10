// Every Project, Featured or not, in their chosen order.
import { Link } from 'react-router'
import { langOf, langOfUrl, useLang } from '../i18n'
import { pageMeta } from '../meta'
import { loadProjects, viewIn } from '../projects/content.server'
import { Media, Placeholder } from '../projects/Media'
import { projectPath } from '../projects/paths'
import type { Route } from './+types/projects'

const TEXT = {
  en: {
    title: 'Projects',
    description: 'Every Project by Francesca Camarena, from robotics and automation to software, each told from problem to results.',
  },
  fr: {
    title: 'Projets',
    description: 'Tous les projets de Francesca Camarena, de la robotique et l’automatisation au logiciel, racontés du problème aux résultats.',
  },
} as const

export function loader({ request }: Route.LoaderArgs) {
  const lang = langOfUrl(request.url)
  return loadProjects().map((project) => {
    const { slug, accent, title, summary, year, hero, textLang } = viewIn(project, lang)
    return { slug, accent, title, summary, year, hero, textLang }
  })
}

export const meta = ({ location }: Route.MetaArgs) => {
  const t = TEXT[langOf(location.pathname)]
  return pageMeta({ pathname: location.pathname, title: `${t.title} · Francesca Camarena`, description: t.description })
}

export default function Projects({ loaderData: projects }: Route.ComponentProps) {
  const lang = useLang()
  return (
    <main className="mx-auto max-w-6xl px-[4vw] pt-8 pb-32">
      <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">{TEXT[lang].title}</h1>
      <ul className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug} style={{ '--accent': p.accent } as React.CSSProperties}>
            <Link to={projectPath(lang, p.slug)} className="group grid gap-5">
              {/* The title says it all: the picture is decorative here. */}
              {p.hero ? (
                <Media
                  slug={p.slug}
                  item={{ ...p.hero, alt: '' }}
                  className="aspect-[4/3] w-full rounded-3xl object-cover ring-(--accent) transition group-hover:ring-4"
                />
              ) : (
                <Placeholder title={p.title} className="aspect-[4/3] w-full rounded-3xl ring-(--accent) transition group-hover:ring-4" />
              )}
              <span lang={p.textLang === lang ? undefined : p.textLang} className="grid gap-2">
                <span className="flex items-center gap-3 text-2xl font-semibold md:text-3xl">
                  <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-(--accent)" />
                  <span className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-(--accent)">
                    {p.title}
                  </span>
                </span>
                <span className="text-lg">{p.summary}</span>
                <span className="text-muted">{p.year}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
