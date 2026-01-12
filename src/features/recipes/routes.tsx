import { createRoute } from '@tanstack/react-router'
import { Root } from '../../router/root'
import { RecipesPage } from './RecipesPage'
import { RecipePage } from './RecipePage'
import { getRecipe } from '../../api/services/recipes'

export const recipesRoute = createRoute({
  getParentRoute: () => Root,
  path: '/',
  component: RecipesPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      q: (search.q as string) || '',
    }
  },
})

export const recipeRoute = createRoute({
  getParentRoute: () => Root,
  path: '/$recipeId',
  component: RecipePage,
  loader: async ({ params }) => {
    const recipe = await getRecipe(params.recipeId)
    return { recipe }
  },
})

export const recipesRoutes = [recipesRoute, recipeRoute]
