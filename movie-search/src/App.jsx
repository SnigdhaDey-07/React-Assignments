
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";

import { searchMovies, getMovieDetails } from "./services/api";
import useDebounce from "./hooks/useDebounce";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("home");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moviemix-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 500);

  // Search movies whenever the debounced query or page changes.
  useEffect(() => {
    let ignore = false;

    async function fetchMovies() {
      const query = debouncedSearch.trim();

      if (!query) {
        setMovies([]);
        setTotalPages(0);
        setError("");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(query, page);

        if (ignore) return;

        setMovies(data.Search || []);
        setTotalPages(
          Math.min(100, Math.ceil(Number(data.totalResults) / 10))
        );
      } catch (err) {
        if (ignore) return;

        setMovies([]);
        setTotalPages(0);
        setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchMovies();

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, page]);

  // Save favorites in LocalStorage.
  useEffect(() => {
    localStorage.setItem(
      "moviemix-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Add or remove favorites.
  function toggleFavorite(movie) {
    setFavorites((previous) => {
      const exists = previous.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (exists) {
        return previous.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...previous, movie];
    });
  }

  // Open complete movie details.
  async function openDetails(imdbID) {
    setSelectedMovie(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      const data = await getMovieDetails(imdbID);
      setSelectedMovie(data);
    } catch (err) {
      setDetailsError(err.message);
    } finally {
      setDetailsLoading(false);
    }
  }

  function handleSearch() {
    setActiveTab("home");
    setPage(1);
  }

  function handlePageChange(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const isSelectedFavorite = selectedMovie
    ? favorites.some(
        (item) => item.imdbID === selectedMovie.imdbID
      )
    : false;

  return (
    <div className="app">
      <div className="container">
        <Navbar
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          favoritesCount={favorites.length}
        />

        {activeTab === "home" && (
          <>
            <Hero
              featuredMovie={movies[0]}
              onExplore={() =>
                document.getElementById("movie-section")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            />

            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={(value) => {
                setSearchTerm(value);
                setPage(1);
              }}
              onSearch={handleSearch}
            />
          </>
        )}

        <main className="movie-section" id="movie-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                {activeTab === "favorites"
                  ? "YOUR PERSONAL COLLECTION"
                  : "CURATED FOR YOUR DISCOVERY"}
              </span>

              <h2>
                {activeTab === "favorites"
                  ? "My Favorites"
                  : "Explore Movies"}
                <span className="heading-star"> ✦</span>
              </h2>

              <p>
                {activeTab === "favorites"
                  ? "All your saved movies in one place."
                  : "Discover stories that deserve your attention."}
              </p>
            </div>

            <span className="results-count">
              {activeTab === "favorites"
                ? `${favorites.length} SAVED`
                : movies.length > 0
                  ? `${movies.length} MOVIES`
                  : ""}
            </span>
          </div>

          {activeTab === "home" && loading && (
            <div className="status-message">
              <div className="loader"></div>
              <p>Finding your movies...</p>
            </div>
          )}

          {activeTab === "home" && !loading && error && (
            <div className="status-message error-message">
              <span>✦</span>
              <h3>Oops! No movies found.</h3>
              <p>{error}</p>
              <button
                className="hero-button"
                onClick={() => setSearchTerm("Batman")}
              >
                Try Again
              </button>
            </div>
          )}

          {activeTab === "home" &&
            !loading &&
            !error &&
            !debouncedSearch.trim() && (
              <div className="empty-state">
                <span>🔍</span>
                <h3>Start your movie search</h3>
                <p>Enter a movie title above to discover movies.</p>
              </div>
            )}

          {activeTab === "favorites" && favorites.length === 0 && (
            <div className="empty-state">
              <span>♡</span>
              <h3>Your collection is waiting</h3>
              <p>Add your favorite movies to see them here.</p>
              <button
                className="hero-button"
                onClick={() => handleTabChange("home")}
              >
                Discover Movies
              </button>
            </div>
          )}

          {activeTab === "home" && !loading && !error && movies.length > 0 && (
            <MovieGrid
              movies={movies}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onDetails={openDetails}
            />
          )}

          {activeTab === "favorites" && favorites.length > 0 && (
            <MovieGrid
              movies={favorites}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onDetails={openDetails}
            />
          )}

          {activeTab === "home" &&
            !loading &&
            !error &&
            movies.length > 0 && (
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
        </main>

        <footer className="footer">
          <a href="#" className="footer-logo">MovieMix ✦</a>
          <p>Made for movie lovers, one story at a time.</p>
          <span>POWERED BY OMDb API</span>
        </footer>
      </div>

      {detailsLoading && (
        <div className="modal-overlay">
          <div className="details-loading">
            <div className="loader"></div>
            <p>Loading movie details...</p>
          </div>
        </div>
      )}

      {detailsError && (
        <div className="modal-overlay" onClick={() => setDetailsError("")}>
          <div className="details-loading" onClick={(e) => e.stopPropagation()}>
            <h3>Unable to load movie</h3>
            <p>{detailsError}</p>
            <button
              className="hero-button"
              onClick={() => setDetailsError("")}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          isFavorite={isSelectedFavorite}
          onFavorite={() => toggleFavorite(selectedMovie)}
        />
      )}
    </div>
  );
}

export default App;
