import { apiInstance } from '../apiInstance'

export interface Recipe {
  id: number
  name: string
  ingredients: string[]
  instructions: string[]
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  cuisine: string
  caloriesPerServing: number
  tags: string[]
  userId: number
  image: string
  rating: number
  reviewCount: number
  mealType: string[]
}

export interface RecipesResponse {
  recipes: Recipe[]
  total: number
  skip: number
  limit: number
}

export interface RecipeResponse {
  id: number
  name: string
  ingredients: string[]
  instructions: string[]
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  cuisine: string
  caloriesPerServing: number
  tags: string[]
  userId: number
  image: string
  rating: number
  reviewCount: number
  mealType: string[]
}

export async function getRecipes(): Promise<Recipe[]> {
  const response = await apiInstance.get<RecipesResponse>('')
  return response.recipes
}

export async function getRecipe(id: string): Promise<Recipe> {
  const response = await apiInstance.get<RecipeResponse>(`/${id}`)
  return response
}

export async function searchRecipes(query: string): Promise<Recipe[]> {
  const response = await apiInstance.get<RecipesResponse>(`/search?q=${encodeURIComponent(query)}`)
  return response.recipes
}
