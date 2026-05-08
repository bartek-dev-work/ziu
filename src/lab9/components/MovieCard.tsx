import { useCallback, useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import type { Movie } from '../hooks/useFetchMovies';
import { TMDB_IMG_BASE } from '../api/tmdbClient';

interface Props {
  movie: Movie;
  onSelect?: (id: number) => void;
}

export function MovieCard({ movie, onSelect }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [optimisticFav, setOptimisticFav] = useState<boolean | null>(null);

  const displayedFav = optimisticFav ?? isFavorite(movie.id);

  const handleToggle = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      setOptimisticFav(!displayedFav);
      try {
        await toggleFavorite(movie);
        setOptimisticFav(null);
      } catch {
        setOptimisticFav(null);
      }
    },
    [displayedFav, toggleFavorite, movie]
  );

  return (
    <div
      className='movie-card'
      onClick={() => onSelect?.(movie.id)}
      role='button'
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(movie.id);
        }
      }}
    >
      {movie.poster_path ? (
        <img
          src={`${TMDB_IMG_BASE}${movie.poster_path}`}
          alt={movie.title}
          loading='lazy'
        />
      ) : (
        <div className='no-poster'>Brak plakatu</div>
      )}
      <button
        onClick={handleToggle}
        aria-label={displayedFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        className={`fav-btn ${displayedFav ? 'active' : ''}`}
      >
        {displayedFav ? '❤' : '♡'}
      </button>
      <div className='body'>
        <h3>{movie.title}</h3>
        <p>
          {movie.release_date?.slice(0, 4) || '—'} • ⭐{' '}
          {movie.vote_average?.toFixed(1) ?? '0.0'}
        </p>
      </div>
    </div>
  );
}
