import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInfiniteMovies } from '../hooks/useInfiniteMovies';
import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';
import { ErrorBanner } from './ErrorBanner';
import { EmptyState } from './EmptyState';
import type { Movie } from '../hooks/useFetchMovies';

interface Props {
  query?: string;
  onSelect?: (id: number) => void;
  onFavoriteChange?: (movie: Movie, nextIsFav: boolean) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
};

const reducedContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

export function InfiniteMovieList({ query = '', onSelect, onFavoriteChange }: Props) {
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
  const shouldReduce = useReducedMotion();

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
      <motion.div
        className='mb-grid'
        variants={shouldReduce ? reducedContainerVariants : containerVariants}
        initial='hidden'
        animate='visible'
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onSelect}
            onFavoriteChange={onFavoriteChange}
            asMotion
          />
        ))}
        {isFetchingNextPage &&
          Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={`sk-${i}`} />
          ))}
      </motion.div>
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
