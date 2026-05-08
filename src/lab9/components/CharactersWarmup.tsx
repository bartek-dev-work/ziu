import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useCharacters } from '../hooks/useCharacters';
import { SkeletonCard } from './SkeletonCard';
import { ErrorBanner } from './ErrorBanner';
import { EmptyState } from './EmptyState';

export function CharactersWarmup() {
  const [page, setPage] = useState(1);
  const [name, setName] = useState('');
  const debouncedName = useDebounce(name, 300);

  const { data, isLoading, isError, error, isPlaceholderData, refetch } =
    useCharacters(page, debouncedName);

  const totalPages = data?.info.pages ?? 1;
  const results = data?.results ?? [];

  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>
        Warm-up — Rick & Morty API
      </h2>
      <p style={{ margin: '0 0 14px', color: 'var(--mb-muted, #65707d)' }}>
        Publiczne API bez klucza. Strona {data?.info ? page : '—'} z{' '}
        {data?.info ? totalPages : '—'}.
      </p>

      <div className='mb-toolbar'>
        <input
          className='mb-search'
          type='search'
          placeholder='Szukaj postaci (np. rick)...'
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {isError && (
        <ErrorBanner
          message={(error as Error)?.message ?? 'Błąd pobierania.'}
          onRetry={() => refetch()}
        />
      )}

      {isLoading ? (
        <div className='warmup-grid'>
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : results.length === 0 && !isError ? (
        <EmptyState
          icon='👽'
          title='Brak wyników'
          hint='Zmień zapytanie lub wyczyść pole.'
        />
      ) : (
        <div
          className='warmup-grid'
          style={{ opacity: isPlaceholderData ? 0.5 : 1 }}
        >
          {results.map((c) => (
            <div key={c.id} className='character-card'>
              <img src={c.image} alt={c.name} loading='lazy' />
              <div className='body'>
                <h4>{c.name}</h4>
                <span>
                  {c.species} • {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className='pagination'>
        <button
          disabled={page <= 1 || isLoading}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          ← Poprzednia
        </button>
        <span>
          {page} / {totalPages || '—'}
        </span>
        <button
          disabled={page >= totalPages || isLoading}
          onClick={() => setPage((p) => p + 1)}
        >
          Następna →
        </button>
      </div>
    </section>
  );
}
