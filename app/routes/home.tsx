import { LanguageSwitch } from '../components/LanguageSwitch'
import { HOME_META } from '../content/home'
import { langOf } from '../i18n'
import { pageMeta } from '../meta'
import type { Route } from './+types/home'

export const meta = ({ location }: Route.MetaArgs) =>
  pageMeta({ pathname: location.pathname, ...HOME_META[langOf(location.pathname)] })

export default function Home() {
  return (
    <>
      <header className="flex justify-end p-6">
        <LanguageSwitch />
      </header>
      <main className="grid min-h-[80svh] place-items-center p-8">
        <h1 className="text-4xl font-semibold">Francesca Camarena.</h1>
      </main>
    </>
  )
}
