import { type RouteConfig, index, prefix, route } from '@react-router/dev/routes'
import { LANGS, NOT_FOUND_ROUTE } from './i18n'

// Every page exists once per language, under its prefix: /en/..., /fr/...
export default [
  index('routes/root-redirect.tsx'),
  ...LANGS.flatMap((lang) =>
    prefix(lang, [
      index('routes/home.tsx', { id: `home-${lang}` }),
      route('about', 'routes/about.tsx', { id: `about-${lang}` }),
      route('contact', 'routes/contact.tsx', { id: `contact-${lang}` }),
      route('projects/:slug', 'routes/project.tsx', { id: `project-${lang}` }),
    ]),
  ),
  route('*', 'routes/not-found.tsx', { id: NOT_FOUND_ROUTE }),
] satisfies RouteConfig
