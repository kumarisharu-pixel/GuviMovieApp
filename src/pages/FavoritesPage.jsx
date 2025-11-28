// src/pages/FavoritesPage.jsx
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  if (!favorites.length) {
    return (
      <div>
        <h2>Favorites</h2>
        <p>You have no favorite movies yet.</p>
        <Link to="/">Go search some movies</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Favorites</h2>
      <div className="movies-grid">
        {favorites.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img
              src={
                movie.Poster && movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={movie.Title}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <p>{movie.Type}</p>

            <div className="card-actions">
              <Link to={`/movie/${movie.imdbID}`}>Details</Link>
              <button
                type="button"
                onClick={() => removeFavorite(movie.imdbID)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;
