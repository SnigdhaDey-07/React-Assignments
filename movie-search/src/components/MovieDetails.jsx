
function MovieDetails({ movie, onClose, isFavorite, onFavorite }) {
  if (!movie) return null;

  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="details-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="details-layout">
          <div className="details-poster">
            {hasPoster ? (
              <img src={movie.Poster} alt={movie.Title} />
            ) : (
              <div className="poster-placeholder">🎬</div>
            )}
          </div>

          <div className="details-content">
            <span className="eyebrow">MOVIEMIX COLLECTION</span>

            <h2>{movie.Title}</h2>

            <div className="details-meta">
              <span>{movie.Year}</span>
              <span>{movie.Rated}</span>
              <span>{movie.Runtime}</span>
            </div>

            <div className="imdb-rating">
              <span>★</span>
              <strong>{movie.imdbRating === "N/A" ? "N/A" : movie.imdbRating + "/10"}</strong>
              <small>IMDb Rating</small>
            </div>

            <p className="details-plot">{movie.Plot}</p>

            <div className="detail-row">
              <strong>Genre</strong>
              <span>{movie.Genre}</span>
            </div>

            <div className="detail-row">
              <strong>Director</strong>
              <span>{movie.Director}</span>
            </div>

            <div className="detail-row">
              <strong>Actors</strong>
              <span>{movie.Actors}</span>
            </div>

            <div className="detail-row">
              <strong>Released</strong>
              <span>{movie.Released}</span>
            </div>

            <div className="detail-row">
              <strong>Language</strong>
              <span>{movie.Language}</span>
            </div>

            <button
              className="hero-button favorite-action"
              onClick={onFavorite}
            >
              {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
