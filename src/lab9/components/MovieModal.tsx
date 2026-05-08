import { useEffect } from 'react';
import { useMovieDetails } from '../hooks/useMovieDetails';
import { TMDB_IMG_BASE } from '../api/tmdbClient';
import { ErrorBanner } from './ErrorBanner';

interface Props {
  movieId: number | null;
  onClose: () => void;
}

export function MovieModal({ movieId, onClose }: Props) {
  const { data, isLoading, isError, error, refetch } = useMovieDetails(movieId);

  useEffect(() => {
    if (movieId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [movieId, onClose]);

  if (movieId === null) return null;

  return (
    <div
      className='modal-backdrop'
      role='dialog'
      aria-modal='true'
      onClick={onClose}
    >
      <div className='modal-card' onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          aria-label='Zamknij'
          className='modal-close'
        >
          ✕
        </button>

        {isLoading && (
          <div className='modal-body'>
            <div className='skeleton-title shimmer' style={{ width: '60%' }} />
            <div className='skeleton-meta shimmer' style={{ marginTop: 14 }} />
            <div className='skeleton-meta shimmer' />
            <div className='skeleton-meta shimmer' />
          </div>
        )}

        {isError && (
          <div className='modal-body'>
            <ErrorBanner
              message={(error as Error)?.message ?? 'Nie udało się pobrać danych.'}
              onRetry={() => refetch()}
            />
          </div>
        )}

        {data && (
          <>
            {data.backdrop_path && (
              <img
                src={`${TMDB_IMG_BASE}${data.backdrop_path}`}
                alt=''
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  objectFit: 'cover',
                }}
              />
            )}
            <div className='modal-body'>
              <h2>{data.title}</h2>
              {data.tagline && <p className='tagline'>"{data.tagline}"</p>}
              <div className='meta'>
                <span>📅 {data.release_date || '—'}</span>
                {data.runtime > 0 && <span>⏱ {data.runtime} min</span>}
                <span>
                  ⭐ {data.vote_average?.toFixed(1)} ({data.vote_count} głosów)
                </span>
                {data.status && <span>● {data.status}</span>}
              </div>
              {data.genres?.length > 0 && (
                <div className='genres'>
                  {data.genres.map((g) => (
                    <span key={g.id} className='genre-tag'>
                      {g.name}
                    </span>
                  ))}
                </div>
              )}
              <p>{data.overview || 'Brak opisu.'}</p>
              {data.homepage && (
                <p style={{ marginTop: 14 }}>
                  <a href={data.homepage} target='_blank' rel='noreferrer'>
                    Strona oficjalna →
                  </a>
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
