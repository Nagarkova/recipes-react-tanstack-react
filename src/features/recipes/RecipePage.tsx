import { useLoaderData, Link } from '@tanstack/react-router'
import { Recipe } from '../../api/services/recipes'

export function RecipePage() {
  const { recipe } = useLoaderData({ from: '/$recipeId' as any }) as { recipe: Recipe }
  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-red-600">Recipe not found</div>
        <Link {...({ to: '/' } as any)} className="ml-4 text-blue-600 hover:underline">
          Back to recipes
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          {...({ to: '/' } as any)}
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Back to recipes
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {recipe.image && (
            <div className="w-full h-64 md:h-96 overflow-hidden">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {recipe.name}
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              {recipe.cuisine} • {recipe.difficulty} • ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
            </p>

            <div className="flex gap-6 mb-8 text-sm text-gray-500">
              <div>
                <span className="font-semibold">Prep Time:</span> {recipe.prepTimeMinutes} min
              </div>
              <div>
                <span className="font-semibold">Cook Time:</span> {recipe.cookTimeMinutes} min
              </div>
              <div>
                <span className="font-semibold">Servings:</span> {recipe.servings}
              </div>
              <div>
                <span className="font-semibold">Difficulty:</span> {recipe.difficulty}
              </div>
              <div>
                <span className="font-semibold">Calories:</span> {recipe.caloriesPerServing}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Ingredients
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Instructions
              </h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
