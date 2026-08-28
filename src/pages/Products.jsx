import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then((res) => res.json())
      .then((data) => setProducts(data.meals));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {products.map((product) => (
        <ProductCard
          key={product.idMeal}
          id={product.idMeal}
          title={product.strMeal}
          image={product.strMealThumb}
          description={product.strArea}
        />
      ))}
    </div>
  );
}
