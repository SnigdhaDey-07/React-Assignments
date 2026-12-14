
export default function FilterBar({ filters, onChange }) {
  return (
    <div className="filter-row">
      <input
        className="control search-control"
        placeholder="Search by student name or ID..."
        value={filters.search}
        onChange={(e) => onChange("search", e.target.value)}
      />

      <select
        className="control"
        value={filters.department}
        onChange={(e) => onChange("department", e.target.value)}
      >
        <option value="">All departments</option>
        <option>Computer Science</option>
        <option>Information Technology</option>
        <option>Electronics</option>
        <option>Mechanical</option>
        <option>Business Administration</option>
      </select>

      <select
        className="control"
        value={filters.semester}
        onChange={(e) => onChange("semester", e.target.value)}
      >
        <option value="">All semesters</option>
        {["1", "2", "3", "4", "5", "6", "7", "8"].map((v) => (
          <option key={v} value={v}>Semester {v}</option>
        ))}
      </select>

      <select
        className="control"
        value={filters.section}
        onChange={(e) => onChange("section", e.target.value)}
      >
        <option value="">All sections</option>
        <option>A</option>
        <option>B</option>
        <option>C</option>
      </select>
    </div>
  );
}
