import { createRouter, createRoute } from '@tanstack/react-router'
import { Root } from './root'
import { Index } from './routes/index'

const rootRoute = Root

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
})

const routeTree = rootRoute.addChildren([indexRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
