import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const FavoritesContext = createContext(null);
const STORAGE_KEY = 'favoriteTaskIds';

export function FavoritesProvider({ children }) {

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  function addFavorite(id) {
    setFavoriteIds(prev => (prev.includes(id) ? prev : [...prev, id]));
  }

  function removeFavorite(id) {
    setFavoriteIds(prev => prev.filter(favId => favId !== id));
  }

  function isFavorite(id) {
    return favoriteIds.includes(id);
  }

  function toggleFavorite(id) {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  }

  const value = useMemo(
    () => ({ favoriteIds, addFavorite, removeFavorite, toggleFavorite, isFavorite }),
    [favoriteIds]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}


export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites должен вызываться внутри FavoritesProvider');
  }
  return context;
}