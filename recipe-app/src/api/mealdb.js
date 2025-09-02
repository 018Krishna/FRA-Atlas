import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

export const searchRecipes = async (query) => {
  const response = await axios.get(`${API_URL}/search.php?s=${query}`);
  return response.data.meals || [];
};

export const getRandomRecipe = async () => {
  const response = await axios.get(`${API_URL}/random.php`);
  return response.data.meals[0];
};

export const getRecipeById = async (id) => {
  const response = await axios.get(`${API_URL}/lookup.php?i=${id}`);
  return response.data.meals[0];
};