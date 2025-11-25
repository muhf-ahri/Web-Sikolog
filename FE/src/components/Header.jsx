import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-800">
                  PsikiaterPro
                </h1>
                <p className="text-sm text-gray-600">
                  Kesehatan Mental Anda Prioritas Kami
                </p>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-6 items-center">
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Beranda
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600">
              Tentang
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600">
              Kontak
            </Link>

            {user && user.role === "admin" && (
              <Link
                to="/psikiater"
                className="text-gray-600 hover:text-blue-600"
              >
                Kelola Psikiater
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">
                  Halo, <strong>{user.nama}</strong>
                  {user.role === "admin" && (
                    <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Admin
                    </span>
                  )}
                </span>
                <button
                  onClick={logout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition duration-200"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
