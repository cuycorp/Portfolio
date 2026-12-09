import { type RouteConfig, index, prefix, route } from '@react-router/dev/routes'
import { NOT_FOUND_ROUTE } from './i18n'

export default [
  index('routes/root-redirect.tsx'),
  ...prefix('en', [index('routes/home.tsx', { id: 'home-en' })]),
  ...prefix('fr', [index('routes/home.tsx', { id: 'home-fr' })]),
  route('*', 'routes/not-found.tsx', { id: NOT_FOUND_ROUTE }),
] satisfies RouteConfig
