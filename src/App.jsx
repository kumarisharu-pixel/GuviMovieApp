// src/App.jsx
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Movies Search App</h1>
        <nav>
          <Link to="/">Search</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
