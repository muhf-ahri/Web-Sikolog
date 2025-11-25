import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Sidebar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sidebar when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleKonsultasiClick = () => {
    if (isAuthenticated) {
      navigate('/konsultasi');
    } else {
      navigate('/login');
    }
  };

  const handleAIChatClick = () => {
    if (isAuthenticated) {
      navigate('/ai-chat');
    } else {
      navigate('/login');
    }
  };

  const menuItems = [
    { path: '/', label: 'Home',  },
    { path: '/psikiater', label: 'Psikiater', },
    { path: '/ai-chat', label: 'AI Chat', onClick: handleAIChatClick },
    { path: '/konsultasi', label: 'Konsultasi', onClick: handleKonsultasiClick },
  ];

  const adminItems = [
    { path: '/psikiater-management', label: 'Management', icon: '⚙️' },
  ];

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg shadow-lg transition-all duration-300 ${
          isScrolled ? 'bg-white text-gray-800' : 'bg-white text-gray-800'
        }`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-white shadow-2xl z-50 transform transition-all duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:shadow-lg
        w-64 flex flex-col
        lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto
        ${isScrolled ? 'lg:shadow-xl' : 'lg:shadow-lg'}
      `}>
        {/* Logo */}
        <div className={`p-6 border-b border-gray-200 transition-all duration-300 ${
          isScrolled ? 'bg-white' : 'bg-white'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">MindCare</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={item.onClick || (() => navigate(item.path))}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                  ${isActivePath(item.path) 
                    ? 'bg-blue-50 text-blue-600 border border-blue-200 shadow-sm' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}

            {/* Admin Menu Items */}
            {isAdmin && adminItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                  ${isActivePath(item.path) 
                    ? 'bg-purple-50 text-purple-600 border border-purple-200 shadow-sm' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* User Section */}
        <div className={`p-4 border-t border-gray-200 transition-all duration-300 ${
          isScrolled ? 'bg-gray-50' : 'bg-white'
        }`}>
          {isAuthenticated ? (
            <div className="space-y-3">
              <div className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                isScrolled ? 'bg-white shadow-sm' : 'bg-gray-50'
              }`}>
                <p className="text-sm font-medium text-gray-800">{user?.name || user?.email}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 rounded-xl hover:bg-red-50 transition-all duration-200"
              >
                <span className="text-xl">🚪</span>
                <span className="font-medium">Keluar</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <Link 
                to="/login" 
                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                <span className="text-xl">🔑</span>
                <span className="font-medium">Masuk</span>
              </Link>
              <Link 
                to="/register" 
                className="w-full flex items-center space-x-3 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <span className="text-xl">📝</span>
                <span className="font-medium">Daftar</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;