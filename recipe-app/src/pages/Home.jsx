import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRandomRecipe } from "../api/mealdb";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [randomRecipe, setRandomRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${searchTerm}`);
    }
  };

  const handleSurpriseMe = async () => {
    setLoading(true);
    setRandomRecipe(null);
    try {
      const recipe = await getRandomRecipe();
      setRandomRecipe(recipe);
    } catch (error) {
      console.error("Failed to fetch random recipe", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl font-extrabold text-amber-600 mb-4 drop-shadow-lg animate-fadeIn">
          Find Your Next Meal 🍴
        </h1>
        <p className="text-xl text-gray-700 mb-10 animate-fadeIn delay-150">
          Search for delicious recipes or let us surprise you!
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="w-full max-w-2xl mb-10 animate-fadeIn delay-200"
      >
        <div className="flex items-center bg-white border-2 border-amber-400 rounded-full shadow-lg overflow-hidden transition focus-within:ring-4 focus-within:ring-amber-200">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for a recipe..."
            className="w-full px-6 py-4 text-lg border-none focus:outline-none"
          />
          <button
            type="submit"
            className="bg-amber-500 text-white px-8 py-4 text-lg font-semibold hover:bg-amber-600 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Surprise Me Button */}
      <button
        onClick={handleSurpriseMe}
        className="bg-gradient-to-r from-pink-500 to-amber-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fadeIn delay-300"
      >
        🎲 Surprise Me!
      </button>

      {/* Random Recipe Section */}
      <div className="mt-16 w-full flex justify-center animate-fadeIn delay-500">
        {loading && <Loader />}
        {randomRecipe && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Your Random Recipe
            </h2>
            <div className="max-w-xs mx-auto">
              <RecipeCard recipe={randomRecipe} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
