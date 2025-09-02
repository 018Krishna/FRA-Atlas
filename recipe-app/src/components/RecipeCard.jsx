import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/recipe/${recipe.idMeal}`}
      className="group relative block rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Image with overlay */}
      <div className="relative w-full h-56 overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition duration-300"></div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 w-full p-4 text-white z-10">
        <h3 className="text-xl font-bold truncate group-hover:text-amber-400 transition-colors duration-300">
          {recipe.strMeal}
        </h3>
        {recipe.strArea && (
          <p className="text-sm opacity-80 group-hover:opacity-100">
            {recipe.strArea}
          </p>
        )}
      </div>
    </Link>
  );
}
