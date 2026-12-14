
function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, i) => {
      let start = Math.max(1, page - 2);
      start = Math.min(start, Math.max(1, totalPages - 4));
      return start + i;
    }
  );

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Previous
      </button>

      {pages.map((number) => (
        <button
          key={number}
          className={page === number ? "page-number active" : "page-number"}
          onClick={() => onPageChange(number)}
        >
          {number}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;
