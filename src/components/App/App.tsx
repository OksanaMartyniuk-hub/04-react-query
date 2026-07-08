import { useState, useEffect } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Toaster, toast } from "react-hot-toast";

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

// Імпортуємо функцію та інтерфейс відповіді з сервісу
import { fetchMovies } from "../../services/movieService";
import type { TMDBResponse } from "../../services/movieService";
import type { Movie } from "../../types/movie";

import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";
import type { ComponentType } from "react";
import css from "./App.module.css";

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

const App = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Додаємо деструктуризацію поля isSuccess з useQuery
  const { data, isLoading, isError, isSuccess } = useQuery<TMDBResponse, Error>(
    {
      queryKey: ["movies", searchQuery, page],
      queryFn: () => fetchMovies(searchQuery, page),
      enabled: searchQuery.trim() !== "",
      placeholderData: keepPreviousData,
    },
  );

  const totalPages = data?.total_pages || 0;
  const movies = data?.results || [];

  // Ефект для виведення toast, якщо запит успішний, але результатів 0
  useEffect(() => {
    if (isSuccess && movies.length === 0 && searchQuery.trim() !== "") {
      toast.error("No movies found for your request.");
    }
  }, [isSuccess, movies.length, searchQuery]);

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />

      <SearchBar onSubmit={handleSearchSubmit} />

      {isError && (
        <ErrorMessage message="Сталася помилка при завантаженні даних з сервера TMDB." />
      )}

      {isLoading && <Loader />}

      {!isLoading && !isError && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={setSelectedMovie} />
      )}

      {!isLoading && !isError && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default App;
