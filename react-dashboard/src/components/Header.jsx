
import Menu from "@mui/icons-material/Menu";
import Search from "@mui/icons-material/Search";
import NotificationsNone from "@mui/icons-material/NotificationsNone";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

const Header = ({ onMenuClick, search, setSearch }) => {
  return (
    <header className="topbar">
      <div className="header-left">
        <button
          className="mobile-menu"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu />
        </button>

        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search orders, customers, products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="notification-button" aria-label="Notifications">
          <NotificationsNone />
          <span className="notification-dot" />
        </button>

        <button className="header-profile">
          <div className="header-profile-avatar">JD</div>
          <div className="header-profile-info">
            <strong>James Davis</strong>
            <span>Administrator</span>
          </div>
          <KeyboardArrowDown className="profile-arrow" />
        </button>
      </div>
    </header>
  );
};

export default Header;
