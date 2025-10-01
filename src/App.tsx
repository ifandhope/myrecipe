import React, { useState } from "react";
import type { Recipe } from "./types/Recipe";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import EditRecipeForm from "./components/EditRecipeForm";

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [showList, setShowList] = useState(false);

  const handleAddRecipe = (newRecipe: Omit<Recipe, "id">) => {
    const newId =
      recipes.length > 0 ? Math.max(...recipes.map((r) => r.id)) + 1 : 1;
    const recipeToAdd: Recipe = { id: newId, ...newRecipe };
    setRecipes([...recipes, recipeToAdd]);
    // Stay on the form after adding
  };

  const handleEditClick = (recipe: Recipe) => {
    setEditingRecipe(recipe);
  };

  const handleDeleteRecipe = (id: number) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  const handleCancelEdit = () => {
    setEditingRecipe(null);
  };

  const handleUpdateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(
      recipes.map((recipe) =>
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
      )
    );
    setEditingRecipe(null);
  };

  return (
    <main className="relative bg-cover bg-center h-screen text-neutral-500 flex items-center justify-center">
      {/* Wooden Background Form */}
      <div
        className="relative w-[80%] md:w-[70%] p-12 rounded-lg shadow-lg flex flex-col items-center"
        style={{
          backgroundImage: "url('/cuttingboard.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      >
        {/* Corner Images */}
        <img
          src="kimch.png"
          alt="kimch"
          className="absolute -top-10 -left-6 w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] md:w-[100px] md:h-[100px]"
        />

        <img
          src="forbaking.png"
          alt="forbaking"
          className="absolute -top-8 -right-8 w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] md:w-[100px] md:h-[100px]"
        />

        {/* Title */}
        <h1 className="text-4xl font-bold mb-8 text-center">My Recipes</h1>

        {/* Conditional Content */}
        {editingRecipe ? (
          <EditRecipeForm
            recipe={editingRecipe}
            onUpdateRecipe={handleUpdateRecipe}
            onCancel={handleCancelEdit}
          />
        ) : showList ? (
          <>
            <RecipeList
              recipes={recipes}
              onEditClick={handleEditClick}
              onDeleteClick={handleDeleteRecipe}
            />
            <button
              onClick={() => setShowList(false)}
              className="mt-6 bg-indigo-400 text-white px-4 py-2 rounded hover:bg-indigo-600 transition cursor-pointer"
            >
              Add Another Menu
            </button>
          </>
        ) : (
          <RecipeForm
            onAddRecipe={handleAddRecipe}
            onViewSavedRecipes={() => setShowList(true)}
          />
        )}
      </div>
    </main>
  );
};

export default App;
