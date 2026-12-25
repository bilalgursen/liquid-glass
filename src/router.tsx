import { createRouter as createTanStackRouter } from '@tanstack/react-router'

import { loadOpenPage } from './docs/parts'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    // What a route loads was written with the site and never goes stale.
    defaultStaleTime: Infinity,
    defaultPreloadStaleTime: Infinity,
    hydrate: loadOpenPage,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
