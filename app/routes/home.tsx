import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Scenes } from '../components/Scenes'
import { HOME_META } from '../content/home'
import { langOf, langOfUrl } from '../i18n'
import { pageMeta } from '../meta'
import { loadProjects, viewIn } from '../projects/content.server'
import type { Route } from './+types/home'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...HOME_META[langOf(location.pathname)] })

/** The Featured Projects, in their chosen order: one Scene each. */
export function loader({ request }: Route.LoaderArgs) {
  const lang = langOfUrl(request.url)
  return loadProjects()
    .filter((p) => p.meta.featured)
    .map((project) => {
      const { slug, accent, title, summary, scene, textLang } = viewIn(project, lang)
      return { slug, accent, title, summary, scene, textLang }
    })
}

export default function Home({ loaderData: featured }: Route.ComponentProps) {
  return (
    <main>
      <Hero />
      <Scenes projects={featured} />
      <About />
      <Contact />
    </main>
  )
}
