import axios from "axios";
import type { TMDBResponse } from "../types/movie";

// Додаємо параметр page (за замовчуванням 1) та змінюємо тип повернення на TMDBResponse
export const fetchMovies = async (
  query: string,
  page: number = 1,
): Promise<TMDBResponse> => {
  if (!query.trim()) {
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }

  const token = import.meta.env.VITE_TMDB_TOKEN;

  const response = await axios.get<TMDBResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query: query,
        page: page, // Обов'язково передаємо поточну сторінку на бекенд
        include_adult: false,
        language: "uk-UA",
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data; // Тепер повертаємо весь об'єкт відповіді!
};
