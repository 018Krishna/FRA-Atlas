import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getRecipeById } from '../api/mealdb';
import Loader from '../components/Loader';
import { useFavorites } from '../hooks/userFavourite';
import { Heart } from 'lucide-react';

export default function RecipeDetail() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      try {
        const data = await getRecipeById(id);
        setRecipe(data);
      } catch (error) {
        console.error("Failed to fetch recipe details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) return <Loader />;
  if (!recipe) return <p className="text-center text-xl text-gray-500 p-8">Recipe not found.</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => i + 1)
    .map(i => {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      return (ingredient && measure) ? `${measure} ${ingredient}` : null;
    })
    .filter(Boolean);

  const isFav = isFavorite(recipe.idMeal);

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">{recipe.strMeal}</h1>
      <div className="flex items-center mb-6 space-x-4 text-gray-500">
        <span>{recipe.strCategory}</span>
        <span>|</span>
        <span>{recipe.strArea}</span>
        <button onClick={handleFavoriteClick} className="flex items-center space-x-1">
          <Heart className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"} />
          <span>{isFav ? 'Remove from Favorites' : 'Add to Favorites'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full rounded-lg shadow-lg" />
        </div>
        <div className="md:col-span-2">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Ingredients</h2>
            <ul className="list-disc list-inside space-y-2">
              {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-3">Instructions</h2>
            <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">{recipe.strInstructions}</p>
          </div>
        </div>
      </div>
       {recipe.strYoutube && (
        <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-3">Video Tutorial</h2>
            <div className="aspect-w-16 aspect-h-9">
                <iframe 
                    src={`https://www.youtube.com/embed/${recipe.strYoutube.split("=")[1]}`}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full rounded-lg"
                    title={recipe.strMeal}
                ></iframe>
            </div>
        </div>
       )}
    </div>
  );
}