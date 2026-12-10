import { Hero } from '../components/Hero'
import { HOME_META } from '../content/home'
import { langOf } from '../i18n'
import { pageMeta } from '../meta'
import type { Route } from './+types/home'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...HOME_META[langOf(location.pathname)] })

export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  )
}
