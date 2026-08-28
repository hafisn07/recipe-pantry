import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function ProductCard({ id, title, image, description }) {
  const { addToFavourites } = useFavourites();

  return (
    <div
      style={{
        width: "300px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
      }}
    >
      <Link to={`/products/${id}`}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            borderRadius: "8px",
          }}
        />

        <h2>{title}</h2>
      </Link>

      <p>{description}</p>

      <button
        onClick={() => addToFavourites({ id, title, image, description })}
      >
        Add to Favorites
      </button>
    </div>
  );
}

export default ProductCard;
