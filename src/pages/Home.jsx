import { searchUrl, filterUrl } from "../api/meals";
import { useMealSearch } from "../hooks/useMealSearch";
import RecipeCard from "../components/RecipeCard";

function RecipeSection({ title, url }) {
  const { meals, loading, error } = useMealSearch(url);

  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
      {loading && <p className="text-gray-500">Loading recipes...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {!loading && !error && meals.length === 0 && (
        <p className="text-gray-500">No recipes found.</p>
      )}
      {!loading && !error && meals.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {meals.map((meal) => (
            <RecipeCard key={meal.id} recipe={meal} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <div className="p-6 flex flex-col gap-10">
      <RecipeSection title="Chicken" url={searchUrl("chicken")} />
      <RecipeSection title="Seafood" url={filterUrl("Seafood")} />
    </div>
  );
}
