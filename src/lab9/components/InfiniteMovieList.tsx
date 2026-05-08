import { useEffect, useRef } from 'react';
import { useInfiniteMovies } from '../hooks/useInfiniteMovies';
import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';
import { ErrorBanner } from './ErrorBanner';
import { EmptyState } from './EmptyState';

interface Props {
  query?: string;
  onSelect?: (id: number) => void;
}

export function InfiniteMovieList({ query = '', onSelect }: Props) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useInfiniteMovies(query);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return (
      <div className='mb-grid'>
        {Array.from({ length: 12 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorBanner
        message={(error as Error)?.message ?? 'Nie udało się pobrać filmów.'}
        onRetry={() => refetch()}
      />
    );
  }

  const movies = data?.pages.flatMap((p) => p.results) ?? [];
  if (movies.length === 0) return <EmptyState />;

  return (
    <>
      <div className='mb-grid'>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
        ))}
        {isFetchingNextPage &&
          Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={`sk-${i}`} />
          ))}
      </div>
      <div
        ref={sentinelRef}
        style={{ height: 1 }}
        aria-hidden='true'
      />
      {!hasNextPage && (
        <p
          style={{
            textAlign: 'center',
            padding: 24,
            color: 'var(--mb-muted, #65707d)',
          }}
        >
          To wszystko, koniec listy 🎬
        </p>
      )}
    </>
  );
}
