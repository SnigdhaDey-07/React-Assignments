
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LockKeyhole } from "lucide-react";

import { loginUser } from "../slices/auth";
import Navbar from "../components/Navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { status, error } = useSelector(
    (state) => state.auth
  );

  const submit = async (event) => {
    event.preventDefault();

    const result = await dispatch(
      loginUser({ email, password })
    );

    if (loginUser.fulfilled.match(result)) {
      navigate(location.state?.from || "/orders", {
        replace: true,
      });
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <main className="login-wrap">
        <div className="login-card">
          <div className="login-icon">
            <LockKeyhole size={22} />
          </div>

          <span className="eyebrow">WELCOME BACK</span>

          <h1>Sign in to LUXORA</h1>

          <p>
            Access your orders and keep your style journey close.
          </p>

          <form onSubmit={submit}>
            <label>
              Email address

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Password

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 4 characters"
                minLength={4}
                required
              />
            </label>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <button
              className="primary-button full-button"
              disabled={status === "loading"}
            >
              {status === "loading"
                ? "Signing in..."
                : "Sign in"}
            </button>
          </form>

          <small className="login-hint">
            Demo sign-in: use any valid email and a password
            of 4+ characters.
          </small>

          <Link to="/shop" className="back-link centered">
            Continue browsing
          </Link>
        </div>
      </main>
    </div>
  );
}
