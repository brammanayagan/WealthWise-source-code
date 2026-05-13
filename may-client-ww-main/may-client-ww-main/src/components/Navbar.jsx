

import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth.js";

function Navbar() {
  
  
  
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <Link to="/" className="text-2xl font-bold tracking-tight text-indigo-600">
        WealthWise
      </Link>

      <div className="flex items-center gap-6">
        {!user ? (
          <>
            <Link
              to="/login"
              className="text-base font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-base font-medium hover:bg-indigo-700 transition-colors"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/dashboard"
              className="text-base font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Dashboard
            </Link>

            <Link
              to="/portfolio"
              className="text-base font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Portfolio
            </Link>

            <Link
              to="/profile-summary"
              className="text-base font-medium text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Profile
            </Link>

            <span className="text-slate-500 font-medium hidden md:block border-l border-slate-200 pl-6">
              Hi, {user.name}
            </span>

            <button
              onClick={logout}
              className="bg-slate-100 text-slate-700 px-5 py-2 rounded-lg text-base font-medium hover:bg-slate-200 transition-colors"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;