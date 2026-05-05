import React from "react";
import { useBooking } from "../../context/BookingContext";
import { movies } from "../../data/movies";

export const MovieListStep: React.FC = () => {
  const { setMovie, language } = useBooking();

  const filtered =
    language && language !== "English"
      ? movies.filter((m) => m.language === language)
      : movies;

  return (
    <div>
      <p className="step-title">Choose a movie</p>
      <div className="movies-grid">
        {filtered.map((movie) => (
          <button
            key={movie.id}
            type="button"
            className="movie-card"
            onClick={() => setMovie(movie)}
          >
            <div
              className="movie-poster"
              style={{ backgroundImage: `url(${movie.posterUrl})` }}
            />
            <div className="movie-info">
              <h2 className="movie-title">{movie.title}</h2>
              <p className="movie-meta">
                {movie.language} • {movie.rating}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

