import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => setMeal(data.meals[0]));
  }, [id]);

  if (!meal) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: "16px" }}>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <h2>{meal.strMeal}</h2>
      <p>Category: {meal.strCategory}</p>
      <p>Area: {meal.strArea}</p>
      <p>{meal.strInstructions}</p>
    </div>
  );
};

export default ProductDetails;
