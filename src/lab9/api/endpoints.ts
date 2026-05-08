export const TMDB_ENDPOINTS = {
  popular: '/movie/popular',
  search: '/search/movie',
  detail: (id: number) => `/movie/${id}`,
  genres: '/genre/movie/list',
} as const;

export const RAM_BASE = 'https://rickandmortyapi.com/api';
