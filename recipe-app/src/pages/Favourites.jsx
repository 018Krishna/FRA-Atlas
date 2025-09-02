import { useFavorites } from '../hooks/userFavourite';
import RecipeCard from '../components/RecipeCard';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">My Favorite Recipes</h1>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favorites.map(recipe => <RecipeCard key={recipe.idMeal} recipe={recipe} />)}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-500">You haven't saved any favorite recipes yet.</p>
      )}
    </div>
  );
}