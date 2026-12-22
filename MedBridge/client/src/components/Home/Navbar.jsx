import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn: loggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">💙</span>
          <h1 className="text-2xl font-bold text-blue-600">MedBridge</h1>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <a href="#home" className="hover:text-blue-600 transition">Home</a>
          <a href="#how-it-works" className="hover:text-blue-600 transition">How It Works</a>
          <a href="#safety" className="hover:text-blue-600 transition">Safety</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
        </div>

        <div className="flex gap-3">
          {loggedIn ? (
            <>
              <Link to="/dashboard" className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
                Login
              </Link>
              <Link to="/register" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;