import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { searchRecipes } from '../api/mealdb';
import RecipeCard from '../components/RecipeCard';
import Loader from '../components/Loader';

export default function SearchResults() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const { query } = useParams();

  useEffect(() => {
    const fetchAndSetRecipes = async () => {
      setLoading(true);
      try {
        const results = await searchRecipes(query);
        setRecipes(results);
      } catch (error) {
        console.error("Failed to search recipes", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAndSetRecipes();
  }, [query]);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Search Results for "{query}"</h1>
      {loading ? (
        <Loader />
      ) : recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {recipes.map(recipe => <RecipeCard key={recipe.idMeal} recipe={recipe} />)}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-500">No recipes found.</p>
      )}
    </div>
  );
}