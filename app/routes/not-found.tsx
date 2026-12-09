// Any address that matches no page. Prerendered once and published as 404.html,
// which GitHub Pages serves for every missing address, so it speaks both languages.
import { Link } from 'react-router'

export const meta = () => [
  { title: 'Page not found · Francesca Camarena' },
  { name: 'robots', content: 'noindex' },
]

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-svh max-w-xl content-center gap-6 p-8">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p>This address does not lead to a page. It may have moved, or contain a typo.</p>
      <p>
        <Link to="/en/" className="underline underline-offset-4">Back to the homepage</Link>
      </p>
      <div lang="fr" className="grid gap-2 border-t pt-6">
        <p className="font-semibold">Page introuvable</p>
        <p>Cette adresse ne mène à aucune page.</p>
        <p>
          <Link to="/fr/" className="underline underline-offset-4">Retour à l’accueil</Link>
        </p>
      </div>
    </main>
  )
}
