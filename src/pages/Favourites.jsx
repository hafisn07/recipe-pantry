import { useFavourites } from "../context/FavouritesContext";
import ProductCard from "../components/ProductCard";

export default function Favourites() {
  const { faviorates } = useFavourites();

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {faviorates.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          image={product.image}
          description={product.description}
        />
      ))}
    </div>
  );
}
