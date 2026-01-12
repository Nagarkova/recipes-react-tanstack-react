import { createRoute } from '@tanstack/react-router'
import { Root } from '../../router/root'
import { LoginPage } from './LoginPage'

export const loginRoute = createRoute({
  getParentRoute: () => Root,
  path: '/login',
  component: LoginPage,
})

export const authRoutes = loginRoute
