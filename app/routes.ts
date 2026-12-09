import { type RouteConfig, index, prefix, route } from '@react-router/dev/routes'

export default [
  index('routes/root-redirect.tsx'),
  ...prefix('en', [index('routes/home.tsx', { id: 'home-en' })]),
  ...prefix('fr', [index('routes/home.tsx', { id: 'home-fr' })]),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
