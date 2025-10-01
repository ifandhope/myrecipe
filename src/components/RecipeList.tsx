import React from "react";
import type { Recipe } from "../types/Recipe";

interface RecipeListProps {
  recipes: Recipe[];
  onEditClick: (recipe: Recipe) => void;
  onDeleteClick: (id: number) => void;
}

const RecipeList: React.FC<RecipeListProps> = ({
  recipes,
  onEditClick,
  onDeleteClick,
}) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">How to Cook</h2>
      {recipes.length === 0 ? (
        <p className="text-gray-600">No menu yet.</p>
      ) : (
        <ul className="space-y-4 bg-white">
          {recipes.map((recipe) => (
            <li
              key={recipe.id}
              className="p-4 border border-gray-300 rounded shadow hover:shadow-md transition"
            >
              <div>
                <strong className="text-md text-gray-500">{recipe.menu}</strong>{" "}
                for <span className="italic">{recipe.serving}</span>
              </div>
              <div>
                <p>🧂Ingredient: {recipe.ingredient}</p>
                <p>{recipe.howToCook}</p>
              </div>

              {recipe.comment && (
                <p className="mt-2 text-gray-700 italic">💬 {recipe.comment}</p>
              )}

              <div className="mt-3">
                <button
                  onClick={() => onEditClick(recipe)}
                  className="mr-4 text-indigo-600 hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteClick(recipe.id)}
                  className="text-red-500 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecipeList;
