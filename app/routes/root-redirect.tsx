// The bare address has no page of its own: it sends every visitor to the default
// language, with or without JavaScript.
import { Link } from 'react-router'
import { DEFAULT_LANG } from '../i18n'
import { absoluteUrl } from '../meta'

const home = `/${DEFAULT_LANG}/`

export const meta = () => [
  { title: 'Francesca Camarena' },
  { httpEquiv: 'refresh', content: `0; url=${import.meta.env.BASE_URL}${DEFAULT_LANG}/` },
  { tagName: 'link', rel: 'canonical', href: absoluteUrl(home) },
]

export default function RootRedirect() {
  return (
    <main className="p-8">
      <Link to={home}>Francesca Camarena</Link>
    </main>
  )
}
