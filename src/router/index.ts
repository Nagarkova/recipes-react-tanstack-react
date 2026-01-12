import { createRouter } from '@tanstack/react-router'
import { Root } from './root'
import { recipesRoutes } from '../features/recipes/routes'
import { authRoutes } from '../features/auth/routes'

const routeTree = Root.addChildren([
  ...recipesRoutes,
  authRoutes,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
