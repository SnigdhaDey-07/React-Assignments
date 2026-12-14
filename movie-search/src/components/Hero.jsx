
function Hero({ featuredMovie, onExplore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">✦ YOUR PERSONAL MOVIE UNIVERSE</span>

        <h1>
          Find your next
          <br />
          <span>favorite story.</span>
        </h1>

        <p>
          From timeless classics to hidden gems.
          Discover movies worth remembering.
        </p>

        <button className="hero-button" onClick={onExplore}>
          Explore Movies <span>→</span>
        </button>
      </div>

      <div className="hero-visual">
        {featuredMovie ? (
          <div className="featured-poster">
            <img
              src={featuredMovie.Poster}
              alt={featuredMovie.Title}
            />
            <div className="featured-caption">
              <span>FEATURED MOVIE</span>
              <h3>{featuredMovie.Title}</h3>
              <p>{featuredMovie.Year}</p>
            </div>
          </div>
        ) : (
          <div className="hero-decoration">
            <span className="decor-star">✦</span>
            <div className="decor-card">MOVIE<br />MAGIC</div>
            <span className="decor-circle">✧</span>
          </div>
        )}
      </div>

      <div className="hero-bottom-label">
        STORIES • CINEMA • DISCOVERY
      </div>
    </section>
  );
}

export default Hero;
