import { useFavourites } from "../context/FavouritesContext";
import RecipeCard from "../components/RecipeCard";

export default function Favourites() {
  const { saved } = useFavourites();

  if (saved.length === 0) {
    return <p className="p-6 text-gray-500">No favourites saved yet.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {saved.map((meal) => (
        <RecipeCard key={meal.id} recipe={meal} />
      ))}
    </div>
  );
}
