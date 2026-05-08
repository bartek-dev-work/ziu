import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { tmdbClient } from '../api/tmdbClient';
import { TMDB_ENDPOINTS } from '../api/endpoints';
import { QUERY_KEYS } from '../constants/queryKeys';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export function useFetchMovies(page = 1, query = '') {
  const trimmed = query.trim();
  const isSearch = trimmed.length > 0;

  return useQuery({
    queryKey: isSearch
      ? QUERY_KEYS.movies.search(trimmed, page)
      : QUERY_KEYS.movies.popular(page),
    queryFn: async () => {
      const endpoint = isSearch ? TMDB_ENDPOINTS.search : TMDB_ENDPOINTS.popular;
      const params: Record<string, string | number> = { page };
      if (isSearch) params.query = trimmed;
      const { data } = await tmdbClient.get<MoviesResponse>(endpoint, {
        params,
      });
      return data;
    },
    enabled: !isSearch || trimmed.length >= 2,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 3,
  });
}
