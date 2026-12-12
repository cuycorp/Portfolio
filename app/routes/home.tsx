import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Scenes } from '../components/Scenes'
import { HOME_META } from '../content/home'
import { pageMeta } from '../meta'
import { loadProjects, viewOf } from '../projects/content.server'
import type { Route } from './+types/home'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...HOME_META })

/** The Featured Projects, in their chosen order: one Scene each. */
export const loader = () =>
  loadProjects()
    .filter((p) => p.meta.featured)
    .map((project) => {
      const { slug, accent, title, summary, scene } = viewOf(project)
      return { slug, accent, title, summary, scene }
    })

export default function Home({ loaderData: featured }: Route.ComponentProps) {
  return (
    <>
      <main>
        <Hero />
        <Scenes projects={featured} />
      </main>
      <Footer />
    </>
  )
}
