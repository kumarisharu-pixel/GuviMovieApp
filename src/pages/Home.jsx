// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchMovies } from "../services/omdb.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

const TYPES = [
  { label: "All", value: "" },
  { label: "Movies", value: "movie" },
  { label: "Series", value: "series" },
  { label: "Episodes", value: "episode" },
];

function Home() {
  const [query, setQuery] = useState("guardians");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, type]);

  async function handleSearch(e) {
    if (e) e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a movie title.");
      setMovies([]);
      setTotalResults(0);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await searchMovies(query, page, type);

      if (data.Response === "False") {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error || "No results found.");
      } else {
        setMovies(data.Search || []);
        setTotalResults(Number(data.totalResults || 0));
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.max(1, Math.ceil(totalResults / 10));

  function goToPage(newPage) {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  }

  function toggleFavorite(movie) {
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  }

  return (
    <div>

<div className="header-poster">
  <img 
    src="/wicked.jpg"   
    alt="Header Poster" 
  />
</div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <button type="submit">Search</button>

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </form>

      {/* Status messages */}
      {loading && <p>Loading...</p>}
      {error && !loading && <p className="error">{error}</p>}

      {/* Results */}
      <div className="movies-grid">
        {!loading &&
          !error &&
          movies
            .filter((movie) => movie.Poster && movie.Poster !== "N/A")
            .map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src ="https://via.placeholder.com/300x450?text=No+Image";
                    
                  }}
                  className="w-full h-40 object-cover rounded"
                />

                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                <p>{movie.Type}</p>

                <div className="card-actions">
                  <Link to={`/movie/${movie.imdbID}`}>Details</Link>
                  <button type="button" onClick={() => toggleFavorite(movie)}>
                    {isFavorite(movie.imdbID)
                      ? "Remove Favorite"
                      : "Add Favorite"}
                  </button>
                </div>
              </div>
            ))}
      </div>

      {/* Pagination */}
      {totalResults > 0 && (
        <div className="pagination">
          <button onClick={() => goToPage(page - 1)} disabled={page === 1}>
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
