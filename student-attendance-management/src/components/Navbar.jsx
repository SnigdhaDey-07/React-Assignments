
import { Bell, Menu, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ onMenu, title }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/students?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="topbar">
      <button className="mobile-menu icon-btn" onClick={onMenu}>
        <Menu size={21} />
      </button>

      <div className="topbar-title">
        <strong>{title}</strong>
        <span>Here's what's happening at your institution today.</span>
      </div>

      <div className="topbar-actions">
        <form className="top-search" onSubmit={handleSearch}>
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
          />
        </form>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>

        <div className="avatar">AD</div>
      </div>
    </header>
  );
}
