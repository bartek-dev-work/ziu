import { useState } from 'react';
import { useFetchMovies } from '../hooks/useFetchMovies';
import { useDebounce } from '../hooks/useDebounce';
import { useFavorites } from '../hooks/useFavorites';
import { TMDB_HAS_KEY } from '../api/tmdbClient';
import { MovieCard } from './MovieCard';
import { MovieModal } from './MovieModal';
import { SkeletonCard } from './SkeletonCard';
import { ErrorBanner } from './ErrorBanner';
import { EmptyState } from './EmptyState';
import { CharactersWarmup } from './CharactersWarmup';
import { InfiniteMovieList } from './InfiniteMovieList';
import '../styles/movies.css';

type Mode = 'pagination' | 'infinite' | 'favorites';

export function MovieBrowser() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<Mode>('pagination');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const debouncedQuery = useDebounce(query, 300);
  const { favorites } = useFavorites();

  const { data, isLoading, isError, error, isPlaceholderData, refetch } =
    useFetchMovies(page, debouncedQuery);

  const movies = data?.results ?? [];
  const totalPages = Math.min(data?.total_pages ?? 1, 500);

  return (
    <div className='mb-root'>
      <div className='mb-header'>
        <h1>🎬 Movie Browser — Lab 9</h1>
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
            hint='Kliknij ikonę serca na filmie, aby dodać go tutaj.'
          />
        ) : (
          <div className='mb-grid'>
            {favorites.map((m) => (
              <MovieCard key={m.id} movie={m} onSelect={setSelectedId} />
            ))}
          </div>
        )
      ) : mode === 'infinite' ? (
        <InfiniteMovieList query={debouncedQuery} onSelect={setSelectedId} />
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
          <div className={`mb-grid ${isPlaceholderData ? 'is-stale' : ''}`}>
            {movies.map((m) => (
              <MovieCard key={m.id} movie={m} onSelect={setSelectedId} />
            ))}
          </div>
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

      <MovieModal
        movieId={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
