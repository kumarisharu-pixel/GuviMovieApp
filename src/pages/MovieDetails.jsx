// src/pages/MovieDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/omdb.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await getMovieDetails(id);
        if (data.Response === "False") {
          setError(data.Error || "Movie not found.");
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch (err) {
        console.error(err);
        setError("Could not load movie details.");
        setMovie(null);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  function toggleFavorite() {
    if (!movie) return;
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
    } else {
      // keep only the main fields for favorites page
      const basicMovie = {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Type: movie.Type,
        Poster: movie.Poster,
      };
      addFavorite(basicMovie);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!movie) return null;

  return (
    <div className="details">
      <Link to="/">← Back to search</Link>

      <div className="details-content">
        <img
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
        />

        <div className="details-text">
          <h2>
            {movie.Title} ({movie.Year})
          </h2>
          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>
          <p>
            <strong>Rated:</strong> {movie.Rated}
          </p>
          <p>
            <strong>Runtime:</strong> {movie.Runtime}
          </p>
          <p>
            <strong>Released:</strong> {movie.Released}
          </p>
          <p>
            <strong>Director:</strong> {movie.Director}
          </p>
          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>
          <p>
            <strong>Plot:</strong> {movie.Plot}
          </p>
          <p>
            <strong>IMDB Rating:</strong> {movie.imdbRating}
          </p>

          <button type="button" onClick={toggleFavorite}>
            {isFavorite(movie.imdbID) ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
