import { useState, useEffect } from 'react';

const getFavoritesFromStorage = () => {
    try {
        const favorites = localStorage.getItem("favorites");
        return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
        console.error("Failed to parse favorites from localStorage", error);
        return [];
    }
};

export const useFavorites = () => {
    const [favorites, setFavorites] = useState(getFavoritesFromStorage);

    useEffect(() => {
        try {
            localStorage.setItem("favorites", JSON.stringify(favorites));
        } catch (error) {
            console.error("Failed to save favorites to localStorage", error);
        }
    }, [favorites]);

    const addFavorite = (recipe) => {
        setFavorites((prevFavorites) => {
            if (prevFavorites.find(fav => fav.idMeal === recipe.idMeal)) {
                return prevFavorites; // Already a favorite
            }
            return [...prevFavorites, recipe];
        });
    };

    const removeFavorite = (recipeId) => {
        setFavorites((prevFavorites) => prevFavorites.filter(fav => fav.idMeal !== recipeId));
    };

    const isFavorite = (recipeId) => {
        return favorites.some(fav => fav.idMeal === recipeId);
    };

    return { favorites, addFavorite, removeFavorite, isFavorite };
};