import { useEffect, useState } from "react";
import { searchUrl, toMeal } from "../api/meals";
import RecipeCard from "../components/RecipeCard";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(searchUrl("chicken"), { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals ? data.meals.map(toMeal) : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-500">Loading recipes...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">Error: {error}</p>;
  }

  if (meals.length === 0) {
    return <p className="p-6 text-gray-500">No recipes found.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {meals.map((meal) => (
        <RecipeCard key={meal.id} recipe={meal} />
      ))}
    </div>
  );
}
