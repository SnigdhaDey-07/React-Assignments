
function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search for movies, titles..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchTerm && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearchTerm("")}
        >
          ×
        </button>
      )}

      <button type="submit" className="search-button">
        Search <span>→</span>
      </button>
    </form>
  );
}

export default SearchBar;
