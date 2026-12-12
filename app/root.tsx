import '@fontsource/instrument-sans/latin-400.css'
import '@fontsource/instrument-sans/latin-600.css'
import './app.css'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { Header } from './components/Header'
import { useLang } from './i18n'
import { useCountedVisits } from './visits'

export function Layout({ children }: { children: React.ReactNode }) {
  const lang = useLang()
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="font-sans antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  useCountedVisits()
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
