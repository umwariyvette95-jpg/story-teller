import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-gray-900 px-6 py-4 text-white shadow-md border-b border-gray-700">
      <h1 className="text-xl font-bold text-indigo-400"> Story App</h1>
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/" className="text-gray-300 hover:text-white hover:underline">Stories</Link>
        {isAuthenticated && (
          <Link to="/add-story" className="rounded bg-indigo-600 px-3 py-1 font-semibold text-white hover:bg-indigo-500"> Add Story</Link>
        )}
        {isAuthenticated ? (
          <>
            <span className="text-sm text-gray-400">{user.name}</span>
            <button
              onClick={logout}
              className="rounded border border-gray-600 px-3 py-1 font-semibold text-gray-300 hover:bg-gray-700"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-300 hover:text-white hover:underline">Sign In</Link>
            <Link to="/register" className="rounded bg-indigo-600 px-3 py-1 font-semibold text-white hover:bg-indigo-500">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
