// src/context/FavoritesContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // load from localStorage once
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  // save whenever it changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function addFavorite(movie) {
    // avoid duplicates
    const exists = favorites.some((m) => m.imdbID === movie.imdbID);
    if (exists) return;
    setFavorites((prev) => [...prev, movie]);
  }

  function removeFavorite(id) {
    // IMPORTANT: do not use array.filter() (assignment rule)
    setFavorites((prev) => {
      const copy = [...prev];
      const index = copy.findIndex((m) => m.imdbID === id);
      if (index === -1) return prev;
      copy.splice(index, 1);
      return copy;
    });
  }

  function isFavorite(id) {
    return favorites.some((m) => m.imdbID === id);
  }

  const value = { favorites, addFavorite, removeFavorite, isFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
