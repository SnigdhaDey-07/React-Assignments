
function Navbar({ activeTab, setActiveTab, favoritesCount }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo" onClick={(e) => {
        e.preventDefault();
        setActiveTab("home");
      }}>
        <span className="logo-icon">M</span>
        Movie<span>Mix</span>
      </a>

      <div className="nav-links">
        <button
          className={activeTab === "home" ? "nav-link active" : "nav-link"}
          onClick={() => setActiveTab("home")}
        >
          Discover
        </button>

        <button
          className={activeTab === "favorites" ? "nav-link active" : "nav-link"}
          onClick={() => setActiveTab("favorites")}
        >
          My Favorites
          <span className="favorite-count">{favoritesCount}</span>
        </button>
      </div>

      <div className="nav-right">
        <span className="nav-tag">YOUR CINEMA SPACE ✦</span>
      </div>
    </nav>
  );
}

export default Navbar;
