import React, { useState } from "react";
import type { Recipe } from "../types/Recipe";

interface RecipeFormProps {
  onAddRecipe: (recipe: Omit<Recipe, "id">) => void;
  onViewSavedRecipes: () => void;
}

const RecipeForm: React.FC<RecipeFormProps> = ({
  onAddRecipe,
  onViewSavedRecipes,
}) => {
  const [newRecipe, setNewRecipe] = useState<Omit<Recipe, "id">>({
    menu: "",
    serving: "",
    ingredient: "",
    howToCook: "",
    comment: "",
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewRecipe({
      ...newRecipe,
      [name]: value,
    });
    setError(null); // clear error while typing
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecipe.menu.trim() || !newRecipe.ingredient.trim()) {
      setError("⚠️ Please fill in the menu and ingredient.");
      return;
    }
    onAddRecipe(newRecipe);
    setNewRecipe({
      menu: "",
      serving: "",
      ingredient: "",
      howToCook: "",
      comment: "",
    });
    setError(null);
  };

  return (
    <form
      className="bg-white p-6 rounded shadow mb-6 max-w-md mx-auto"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col space-y-4">
        {/* Error message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="menu"
            placeholder="Menu"
            value={newRecipe.menu}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300 capitalize"
          />
          <input
            type="text"
            name="serving"
            placeholder="Number of servings"
            value={newRecipe.serving}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
          />
        </div>

        <input
          type="text"
          name="ingredient"
          placeholder="Ingredient"
          value={newRecipe.ingredient}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        />

        <textarea
          name="howToCook"
          placeholder="How to cook"
          rows={5}
          value={newRecipe.howToCook}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300 resize-none"
        />

        <textarea
          name="comment"
          placeholder="Comment"
          rows={2}
          value={newRecipe.comment}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300 resize-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="submit"
            className="w-full bg-indigo-400 text-white px-6 py-2 rounded hover:bg-indigo-600 transition"
          >
            Add Menu
          </button>
          <button
            type="button"
            onClick={onViewSavedRecipes}
            className="w-full bg-green-400 text-white px-6 py-2 rounded hover:bg-green-600 transition"
          >
            View Saved Recipes
          </button>
        </div>
      </div>
    </form>
  );
};

export default RecipeForm;
