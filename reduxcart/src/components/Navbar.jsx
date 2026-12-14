
import { Search, ShoppingBag, UserRound, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { selectCartCount } from "../slices/cart";
import { logout } from "../slices/auth";

export default function Navbar({ searchValue = "", onSearch }) {
  const count = useSelector(selectCartCount);
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="mobile-brand">LUXORA</div>

      <label className="search-box">
        <Search size={17} />

        <input
          value={searchValue}
          onChange={(e) => onSearch?.(e.target.value)}
          placeholder="Search pieces, styles, collections..."
        />
      </label>

      <div className="top-actions">
        {user ? (
          <button
            className="text-action"
            onClick={() => {
              dispatch(logout());
              navigate("/");
            }}
          >
            <LogOut size={16} />
            Sign out
          </button>
        ) : (
          <Link className="text-action" to="/login">
            <UserRound size={17} />
            Sign in
          </Link>
        )}

        <Link className="bag-link" to="/cart">
          <ShoppingBag size={19} />
          <span>Bag</span>
          <b>{count}</b>
        </Link>
      </div>
    </header>
  );
}
