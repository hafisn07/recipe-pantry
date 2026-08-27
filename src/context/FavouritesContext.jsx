import { createContext, useContext, useState } from "react";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [saved, setSaved] = useState([]);

  function toggle(recipe) {
    setSaved((prev) =>
      prev.some((r) => r.id === recipe.id)
        ? prev.filter((r) => r.id !== recipe.id)
        : [...prev, recipe]
    );
  }

  function isSaved(id) {
    return saved.some((r) => r.id === id);
  }

  return (
    <FavouritesContext.Provider value={{ saved, toggle, isSaved }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
}
