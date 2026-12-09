// The bare address has no page of its own: it sends every visitor to English,
// with or without JavaScript.
import { Link } from 'react-router'

const target = `${import.meta.env.BASE_URL}en/`

export const meta = () => [
  { title: 'Francesca Camarena' },
  { httpEquiv: 'refresh', content: `0; url=${target}` },
  { tagName: 'link', rel: 'canonical', href: `${__SITE_URL__}en/` },
]

export default function RootRedirect() {
  return (
    <main className="p-8">
      <Link to="/en/">Francesca Camarena</Link>
    </main>
  )
}
