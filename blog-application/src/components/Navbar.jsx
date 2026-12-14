
function Navbar({ onCreate }) {
  return (
    <nav className="navbar">
      <a href="/" className="nav-brand">
        <span className="brand-mark">B.</span>
        <span className="brand-name">The Blog Journal</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#stories">Explore Stories</a>
      </div>

      <button className="primary-btn nav-btn" onClick={onCreate}>
        Write a Story <span>↗</span>
      </button>
    </nav>
  );
}

export default Navbar;
