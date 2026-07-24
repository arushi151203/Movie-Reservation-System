import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onSignInClick }) {
  const { user, logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-cine-gold" : "text-cine-muted hover:text-cine-text"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-cine-border bg-cine-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        {/* Logo */}
        <NavLink to="/" className="font-display text-lg tracking-wide text-cine-gold">
          CINÉVAULT
        </NavLink>

        {/* Nav links — change based on role */}
        <nav className="flex items-center gap-6">
          <NavLink to="/films" className={navLinkClass}>
            Films
          </NavLink>

          {user && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          )}
        </nav>

        {/* Right side — auth state */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right leading-tight">
                <p className="text-sm text-cine-text">{user.name}</p>
                <p className="text-xs capitalize text-cine-muted">{user.role}</p>
              </div>
              <button
                onClick={logout}
                className="text-sm text-cine-muted hover:text-cine-text"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={onSignInClick}
              className="rounded-md bg-cine-gold px-4 py-2 text-sm font-medium text-cine-bg hover:bg-cine-goldhover"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
