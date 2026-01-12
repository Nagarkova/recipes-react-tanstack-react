import { useQuery } from '@tanstack/react-query'
import { Link, useSearch } from '@tanstack/react-router'
import { getRecipes, searchRecipes } from '../../api/services/recipes'

export function RecipesPage() {
  const { q: searchQuery = '' } = useSearch({ from: '/' as any }) as { q?: string }

  const { data: recipes, isLoading, error } = useQuery({
    queryKey: ['recipes', searchQuery],
    queryFn: () => (searchQuery ? searchRecipes(searchQuery) : getRecipes()),
  })
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-gray-600">Loading recipes...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-lg text-red-600">Error loading recipes</div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Recipes</h1>
          <p className="text-gray-600">
            {searchQuery
              ? `Search results for "${searchQuery}" (${recipes?.length || 0} found)`
              : 'Discover delicious recipes'}
          </p>
        </div>

        {recipes && recipes.length === 0 && searchQuery ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No recipes found matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes?.map((recipe) => (
            <Link
              key={recipe.id}
              {...({
                to: '/$recipeId',
                params: { recipeId: recipe.id.toString() },
              } as any)}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
            >
              {recipe.image && (
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {recipe.name}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {recipe.cuisine} • {recipe.difficulty}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                  <span>{recipe.servings} servings</span>
                </div>
                {recipe.rating && (
                  <div className="mt-3 flex items-center gap-1 text-sm">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-gray-600">{recipe.rating}</span>
                    <span className="text-gray-400">({recipe.reviewCount})</span>
                  </div>
                )}
              </div>
            </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
