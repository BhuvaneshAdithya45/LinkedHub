import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md py-3 px-6 flex justify-between items-center">
      <Link
        to={token ? "/feed" : "/"}
        className="text-2xl font-extrabold text-blue-600 tracking-tight"
      >
        LinkedHub
      </Link>

      <div className="flex items-center gap-5">
        {token ? (
          <>
            <Link
              to="/feed"
              className="text-gray-800 dark:text-white hover:text-blue-600 transition"
            >
              Feed
            </Link>
            <Link
              to="/create"
              className="text-gray-800 dark:text-white hover:text-blue-600 transition"
            >
              Create
            </Link>
            <Link
              to="/profile"
              className="text-gray-800 dark:text-white hover:text-blue-600 transition"
            >
              {user?.name || "Profile"}
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-800 dark:text-white hover:text-blue-600"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-gray-800 dark:text-white hover:text-blue-600"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
