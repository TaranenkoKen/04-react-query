import axios from 'axios';
import type { Movie } from '../types/movie';

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

interface FetchMoviesParams {
  query: string;
  include_adult: boolean;
  language: string;
  page: number;
}

const apiClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
});

export const fetchMovies = async (
  query: string,
  page: number = 1,
): Promise<MoviesResponse> => {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  const params: FetchMoviesParams = {
    query,
    include_adult: false,
    language: 'en-US',
    page,
  };

  const response = await apiClient.get<MoviesResponse>('/search/movie', {
    params,
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  });

  return response.data;
};
