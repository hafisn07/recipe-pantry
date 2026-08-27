import { useFavourites } from "../context/FavouritesContext";

export default function RecipeCard({ recipe }) {
  const { toggle, isSaved } = useFavourites();
  const saved = isSaved(recipe.id);

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
      <img src={recipe.thumb} alt={recipe.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-gray-800">{recipe.name}</h3>
        <p className="text-sm text-gray-500">{recipe.area}</p>
        <button
          onClick={() => toggle(recipe)}
          className={`mt-auto px-3 py-2 rounded-md text-sm font-medium ${
            saved
              ? "bg-orange-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}
