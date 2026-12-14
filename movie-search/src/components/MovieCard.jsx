
function MovieCard({ movie, isFavorite, onFavorite, onDetails }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <article className="movie-card">
      <div className="poster-wrapper" onClick={onDetails}>
        {hasPoster ? (
          <img src={movie.Poster} alt={movie.Title} loading="lazy" />
        ) : (
          <div className="poster-placeholder">
            <span>🎬</span>
            <p>No Poster Available</p>
          </div>
        )}

        <span className="poster-year">{movie.Year}</span>
      </div>

      <button
        className={`heart-button ${isFavorite ? "selected" : ""}`}
        onClick={onFavorite}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        title={isFavorite ? "Remove favorite" : "Add favorite"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <div className="movie-info">
        <h3 title={movie.Title}>{movie.Title}</h3>

        <div className="movie-meta">
          <span>🎬 Movie</span>
          <button onClick={onDetails}>View Details ↗</button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
