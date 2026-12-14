
import GridView from "@mui/icons-material/GridView";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import Close from "@mui/icons-material/Close";
import Logout from "@mui/icons-material/Logout";

const menuItems = [
  { label: "Overview", icon: <GridView /> },
  { label: "Orders", icon: <ShoppingBagOutlined /> },
  { label: "Products", icon: <Inventory2Outlined /> },
  { label: "Payments", icon: <PaymentsOutlined /> },
  { label: "Customers", icon: <PeopleAltOutlined /> },
  { label: "Analytics", icon: <BarChartOutlined /> }
];

const Sidebar = ({ open, onClose, activePage, onNavigate }) => {
  const handleNavigation = (page) => {
    onNavigate(page);
    if (onClose) onClose();
  };

  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-icon">
            <GridView />
          </span>
          <span>ORDERLY</span>

          <button
            className="mobile-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <Close />
          </button>
        </div>

        <p className="sidebar-section-label">MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activePage === item.label ? "active" : ""
              }`}
              onClick={() => handleNavigation(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="sidebar-section-label">SUPPORT</p>

          <div className="sidebar-profile">
            <div className="profile-avatar">JD</div>

            <div className="profile-info">
              <strong>James Davis</strong>
              <span>Administrator</span>
            </div>

            <button
              className="logout-button"
              title="Log out"
              onClick={() => alert("Logout is not connected in this demo.")}
            >
              <Logout />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
