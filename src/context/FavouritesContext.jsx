import { createContext, useState, useEffect, useContext } from "react";

// step 1 create a context
export const FavouritesContext = createContext();

// step 2 intialize the function
function FavouritesProvider({ children }) {
  const [faviorates, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem("favourites");
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(faviorates));
  }, [faviorates]);

  function addToFavourites(mealItem) {
    setFavourites((prev) => [...prev, mealItem]);
  }

  return (
    <FavouritesContext.Provider value={{ faviorates, addToFavourites }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouritesContext);
}

// step 3 export a provider
export default FavouritesProvider;
