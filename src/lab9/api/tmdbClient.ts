import axios from 'axios';

const baseURL =
  (import.meta.env.VITE_TMDB_BASE_URL as string | undefined) ??
  'https://api.themoviedb.org/3';
const apiKey = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

export const TMDB_HAS_KEY = Boolean(apiKey);

export const tmdbClient = axios.create({
  baseURL,
  params: {
    api_key: apiKey,
    language: 'pl-PL',
  },
});

export const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p/w500';
