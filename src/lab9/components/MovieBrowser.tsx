import { useState } from 'react';
import { AnimatePresence, motion, Reorder, useReducedMotion } from 'framer-motion';
import { useFetchMovies } from '../hooks/useFetchMovies';
import { useDebounce } from '../hooks/useDebounce';
import { useFavorites } from '../hooks/useFavorites';
import { useToasts } from '../hooks/useToasts';
import { TMDB_HAS_KEY } from '../api/tmdbClient';
import { MovieCard } from './MovieCard';
import { MovieModal } from './MovieModal';
import { SkeletonCard } from './SkeletonCard';
import { ErrorBanner } from './ErrorBanner';
import { EmptyState } from './EmptyState';
import { CharactersWarmup } from './CharactersWarmup';
import { InfiniteMovieList } from './InfiniteMovieList';
import { ToastContainer } from './ToastContainer';
import type { Movie } from '../hooks/useFetchMovies';
import '../styles/movies.css';

type Mode = 'pagination' | 'infinite' | 'favorites';

const pageVariants = {
  initial: { opacity: 0, x: -16 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: { duration: 0.18, ease: 'easeIn' as const },
  },
};

const reducedPageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const reducedContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

export function MovieBrowser() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<Mode>('pagination');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  const debouncedQuery = useDebounce(query, 300);
  const { favorites, setFavorites } = useFavorites();
  const { toasts, push, dismiss } = useToasts();

  const { data, isLoading, isError, error, isPlaceholderData, refetch } =
    useFetchMovies(page, debouncedQuery);

  const movies = data?.results ?? [];
  const totalPages = Math.min(data?.total_pages ?? 1, 500);

  const handleFavoriteChange = (movie: Movie, nextIsFav: boolean) => {
    push(
      nextIsFav
        ? `Dodano "${movie.title}" do ulubionych`
        : `Usunięto "${movie.title}" z ulubionych`,
      nextIsFav ? 'success' : 'info'
    );
  };

  const pageVars = shouldReduce ? reducedPageVariants : pageVariants;
  const listVars = shouldReduce ? reducedContainerVariants : containerVariants;

  return (
    <div className='mb-root'>
      <div className='mb-header'>
        <h1>🎬 Movie Browser — Lab 11</h1>
        <div className='mb-mode-toggle' role='tablist'>
          <button
            className={mode === 'pagination' ? 'active' : ''}
            onClick={() => setMode('pagination')}
          >
            Paginacja
          </button>
          <button
            className={mode === 'infinite' ? 'active' : ''}
            onClick={() => setMode('infinite')}
          >
            Infinite scroll
          </button>
          <button
            className={mode === 'favorites' ? 'active' : ''}
            onClick={() => setMode('favorites')}
          >
            Ulubione ({favorites.length})
          </button>
        </div>
      </div>

      {!TMDB_HAS_KEY && (
        <ErrorBanner
          message={
            'Brak klucza VITE_TMDB_API_KEY w pliku .env. Sekcja TMDB nie zwróci danych — sekcja Rick & Morty (warm-up) działa bez klucza.'
          }
        />
      )}

      <CharactersWarmup />

      <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>
        TMDB — popularne filmy
      </h2>
      <p style={{ margin: '0 0 14px', color: 'var(--mb-muted, #65707d)' }}>
        Wpisz min. 2 znaki, aby przeszukiwać filmy. Debouncing 300 ms
        ogranicza ilość żądań HTTP.
      </p>

      <AnimatePresence mode='wait'>
        <motion.section
          key={mode}
          variants={pageVars}
          initial='initial'
          animate='animate'
          exit='exit'
        >
          {mode !== 'favorites' && (
            <div className='mb-toolbar'>
              <input
                className='mb-search'
                type='search'
                placeholder='Wyszukaj film... (min. 2 znaki)'
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 8,
                    border: '1px solid var(--mb-border, #d0d7de)',
                    background: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  Wyczyść
                </button>
              )}
            </div>
          )}

          {mode === 'favorites' ? (
            favorites.length === 0 ? (
              <EmptyState
                icon='💔'
                title='Brak ulubionych'
                hint='Kliknij ikonę serca na filmie, aby dodać go tutaj. Następnie przeciągnij elementy, aby zmienić ich kolejność.'
              />
            ) : (
              <Reorder.Group
                axis='y'
                values={favorites}
                onReorder={setFavorites}
                className='mb-favorites-list'
                style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}
              >
                {favorites.map((m) => (
                  <Reorder.Item
                    key={m.id}
                    value={m}
                    style={{
                      cursor: 'grab',
                      background: 'var(--mb-card-bg, #fff)',
                      border: '1px solid var(--mb-border, #e3e6ea)',
                      borderRadius: 12,
                      padding: 12,
                      display: 'flex',
                      gap: 12,
                      alignItems: 'center',
                    }}
                    whileDrag={{ scale: shouldReduce ? 1 : 1.02, boxShadow: '0 12px 28px rgba(0,0,0,0.15)' }}
                  >
                    <span aria-hidden='true' style={{ fontSize: 18, color: '#888' }}>⠿</span>
                    <MovieCard movie={m} onSelect={setSelectedId} onFavoriteChange={handleFavoriteChange} />
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )
          ) : mode === 'infinite' ? (
            <InfiniteMovieList
              query={debouncedQuery}
              onSelect={setSelectedId}
              onFavoriteChange={handleFavoriteChange}
            />
          ) : isError ? (
            <ErrorBanner
              message={(error as Error)?.message ?? 'Nie udało się pobrać filmów.'}
              onRetry={() => refetch()}
            />
          ) : isLoading ? (
            <div className='mb-grid'>
              {Array.from({ length: 12 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : movies.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <motion.div
                className={`mb-grid ${isPlaceholderData ? 'is-stale' : ''}`}
                variants={listVars}
                initial='hidden'
                animate='visible'
                key={`grid-${page}-${debouncedQuery}`}
              >
                {movies.map((m) => (
                  <MovieCard
                    key={m.id}
                    movie={m}
                    onSelect={setSelectedId}
                    onFavoriteChange={handleFavoriteChange}
                    asMotion
                  />
                ))}
              </motion.div>
              <div className='pagination'>
                <button
                  disabled={page <= 1 || isLoading}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  ← Poprzednia
                </button>
                <span>
                  {page} / {totalPages}
                </span>
                <button
                  disabled={page >= totalPages || isLoading}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Następna →
                </button>
              </div>
            </>
          )}
        </motion.section>
      </AnimatePresence>

      <MovieModal
        movieId={selectedId}
        onClose={() => setSelectedId(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
