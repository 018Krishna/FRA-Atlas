import { Link } from "react-router-dom";
import { Home, Heart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-amber-600 tracking-wide hover:text-amber-700 transition duration-300"
        >
          Recipe Ideas
        </Link>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <Link
            to="/"
            className="flex items-center text-gray-700 font-medium hover:text-amber-600 transition duration-300"
          >
            <Home className="w-5 h-5 mr-2" /> Home
          </Link>
          <Link
            to="/favorites"
            className="flex items-center text-gray-700 font-medium hover:text-amber-600 transition duration-300"
          >
            <Heart className="w-5 h-5 mr-2" /> Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
