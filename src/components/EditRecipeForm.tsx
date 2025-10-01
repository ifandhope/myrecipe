import React, { useState } from "react";
import type { Recipe } from "../types/Recipe";

interface EditRecipeFormProps {
  recipe: Recipe;
  onUpdateRecipe: (updatedRecipe: Recipe) => void;
  onCancel: () => void;
}

const EditRecipeForm: React.FC<EditRecipeFormProps> = ({
  recipe,
  onUpdateRecipe,
  onCancel,
}) => {
  const [editedRecipe, setEditedRecipe] = useState<Recipe>({ ...recipe });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditedRecipe({
      ...editedRecipe,
      [name]: name === "year" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedRecipe.menu.trim() || !editedRecipe.ingredient.trim()) {
      alert("Please fill in the menu and ingredient.");
      return;
    }
    onUpdateRecipe(editedRecipe);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mb-6 max-w-md mx-auto"
    >
      <input
        type="text"
        name="menu"
        value={editedRecipe.menu}
        onChange={handleChange}
        className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Menu"
      />
      <input
        type="text |number"
        name="serving"
        value={editedRecipe.serving}
        onChange={handleChange}
        className="block w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Serving"
      />
      <input
        type="text"
        name="ingredient"
        value={editedRecipe.ingredient}
        onChange={handleChange}
        className="block w-32 p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300"
        placeholder="Ingredient"
      />
      <textarea
        name="comment"
        value={editedRecipe.comment}
        onChange={handleChange}
        placeholder="Edit Comment"
        className="block w-full p-3 mb-6 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-1 focus:ring-indigo-300"
        rows={4}
      />
      <div className="flex justify-between gap-4">
        <button
          type="submit"
          className="flex-grow bg-indigo-400 text-white py-3 rounded-md hover:bg-indigo-500 transition"
        >
          Update Recipe
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-grow bg-gray-300 text-gray-700 py-3 rounded-md hover:bg-gray-400 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditRecipeForm;
