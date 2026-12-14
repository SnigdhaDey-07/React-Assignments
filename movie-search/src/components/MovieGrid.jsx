
import MovieCard from "./MovieCard";

function MovieGrid({
  movies,
  favorites,
  onFavorite,
  onDetails,
}) {
  if (!movies.length) {
    return (
      <div className="empty-state">
        <span>🎞️</span>
        <h3>No movies to display</h3>
        <p>Try searching for another movie.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={favorites.some(
            (item) => item.imdbID === movie.imdbID
          )}
          onFavorite={() => onFavorite(movie)}
          onDetails={() => onDetails(movie.imdbID)}
        />
      ))}
    </div>
  );
}

export default MovieGrid;
