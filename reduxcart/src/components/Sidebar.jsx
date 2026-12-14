
import { NavLink } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  Heart,
  Package,
  Sparkles,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-mark">L</span>
        <span>
          LUXORA
          <small>THE STYLE EDIT</small>
        </span>
      </NavLink>

      <div className="side-label">MENU</div>

      <nav className="side-nav">
        <NavLink to="/">
          <Home size={17} /> Discover
        </NavLink>

        <NavLink to="/shop">
          <ShoppingBag size={17} /> Shop all
        </NavLink>

        <NavLink to="/orders">
          <Package size={17} /> My orders
        </NavLink>

        <NavLink to="/cart">
          <Heart size={17} /> Wishlist & bag
        </NavLink>
      </nav>

      <div className="sidebar-note">
        <Sparkles size={18} />
        <strong>Find your signature.</strong>
        <p>Thoughtful pieces. Effortless style.</p>
      </div>

      <div className="side-footer">© 2026 LUXORA</div>
    </aside>
  );
}
