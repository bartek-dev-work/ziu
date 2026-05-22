import { useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import type { Movie } from '../hooks/useFetchMovies';
import { TMDB_IMG_BASE } from '../api/tmdbClient';

interface Props {
  movie: Movie;
  onSelect?: (id: number) => void;
  onFavoriteChange?: (movie: Movie, nextIsFav: boolean) => void;
  asMotion?: boolean;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const reducedVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function MovieCard({ movie, onSelect, onFavoriteChange, asMotion = false }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [optimisticFav, setOptimisticFav] = useState<boolean | null>(null);
  const shouldReduce = useReducedMotion();

  const displayedFav = optimisticFav ?? isFavorite(movie.id);

  const handleToggle = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      const next = !displayedFav;
      setOptimisticFav(next);
      try {
        await toggleFavorite(movie);
        setOptimisticFav(null);
        onFavoriteChange?.(movie, next);
      } catch {
        setOptimisticFav(null);
      }
    },
    [displayedFav, toggleFavorite, movie, onFavoriteChange]
  );

  const inner = (
    <>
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
    </>
  );

  const commonProps = {
    className: 'movie-card',
    onClick: () => onSelect?.(movie.id),
    role: 'button',
    tabIndex: 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect?.(movie.id);
      }
    },
  };

  if (asMotion) {
    return (
      <motion.div
        {...commonProps}
        variants={shouldReduce ? reducedVariants : itemVariants}
      >
        {inner}
      </motion.div>
    );
  }

  return <div {...commonProps}>{inner}</div>;
}
