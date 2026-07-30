import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onSignInClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-yellow-400"
        >
          CINÉVAULT
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <NavLink
            to="/"
            className="text-gray-300 hover:text-white"
          >
            Movies
          </NavLink>

          {user && (
            <NavLink
              to="/my-bookings"
              className="text-gray-300 hover:text-white"
            >
              My Bookings
            </NavLink>
          )}
        </nav>

        {/* Right Side */}
        <div>
          {!user ? (
            <button
              onClick={onSignInClick}
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-5 py-2 rounded-lg"
            >
              Sign In
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-white">
                {user.name}
              </span>

              <button
                onClick={logout}
                className="text-red-400 hover:text-red-300"
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}