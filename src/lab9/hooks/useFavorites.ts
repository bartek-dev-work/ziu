import { useCallback, useEffect, useState } from 'react';
import type { Movie } from './useFetchMovies';

const STORAGE_KEY = 'movie-browser-favorites';
const SYNC_EVENT = 'movie-browser-favorites:change';

function loadFavorites(): Movie[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavoritesState] = useState<Movie[]>(loadFavorites);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setFavoritesState(loadFavorites());
    };
    const onSync = () => setFavoritesState(loadFavorites());
    window.addEventListener('storage', onStorage);
    window.addEventListener(SYNC_EVENT, onSync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(SYNC_EVENT, onSync);
    };
  }, []);

  const persist = useCallback((next: Movie[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  const setFavorites = useCallback(
    (next: Movie[]) => {
      setFavoritesState(next);
      persist(next);
    },
    [persist]
  );

  const toggleFavorite = useCallback(
    async (movie: Movie) => {
      setFavoritesState((prev) => {
        const next = prev.some((m) => m.id === movie.id)
          ? prev.filter((m) => m.id !== movie.id)
          : [...prev, movie];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isFavorite = useCallback(
    (id: number) => favorites.some((m) => m.id === id),
    [favorites]
  );

  return { favorites, setFavorites, toggleFavorite, isFavorite };
}
