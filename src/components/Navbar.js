/**
 * ============================================
 * NAVBAR COMPONENT
 * ============================================
 * 
 * Professional navigation bar with:
 * - Responsive mobile menu
 * - User profile dropdown
 * - Notification badge
 * - Demo mode indicator
 */

import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiMenu, 
  FiX, 
  FiUser, 
  FiLogOut, 
  FiBell,
  FiHome,
  FiMap,
  FiMessageSquare,
  FiUsers,
  FiInfo,
  FiChevronDown
} from 'react-icons/fi';
import { FaCar } from 'react-icons/fa';

export default function Navbar() {
  const { currentUser, userProfile, isDemoMode, logout, notifications } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);
  
  // Refs for click outside detection
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  // Count unread notifications
  const unreadCount = notifications?.filter(n => !n.read).length || 0;

  // Check if link is active
  const isActive = (path) => location.pathname === path;

  // Navigation links for authenticated users
  const authLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/browse-rides', label: 'Browse', icon: FiMap },
    { path: '/matches', label: 'Matches', icon: FiUsers },
    { path: '/messages', label: 'Messages', icon: FiMessageSquare },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 safe-area-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <FaCar className="text-white text-lg" />
            </div>
            <div className="hidden sm:block">
              <span className="text-sm text-gray-500 font-medium block leading-none">Abbotsford</span>
              <span className="text-lg font-bold text-primary-500 leading-tight">City Carpool</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {currentUser || isDemoMode ? (
              <>
                {/* Main nav links */}
                {authLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                      isActive(link.path)
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <link.icon className="text-lg" />
                    {link.label}
                  </Link>
                ))}

                {/* Notification Bell */}
                <div className="relative" ref={notificationRef}>
                  <button
                    onClick={() => setNotificationDropdownOpen(!notificationDropdownOpen)}
                    className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Notifications"
                  >
                    <FiBell className="text-xl" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notification Dropdown */}
                  {notificationDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-strong border border-gray-100 py-2 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-800">Notifications</h3>
                      </div>
                      {notifications && notifications.length > 0 ? (
                        <div className="max-h-64 overflow-y-auto">
                          {notifications.slice(0, 5).map((notif) => (
                            <div
                              key={notif.id}
                              className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${
                                !notif.read ? 'bg-primary-50/50' : ''
                              }`}
                            >
                              <p className="text-sm font-medium text-gray-800">{notif.title}</p>
                              <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="px-4 py-6 text-center text-gray-500">
                          <FiBell className="text-3xl mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No notifications yet</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative ml-2" ref={profileRef}>
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <img
                      src={userProfile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.email}`}
                      alt="Profile"
                      className="w-9 h-9 rounded-lg object-cover border-2 border-primary-100"
                    />
                    <div className="hidden lg:block text-left">
                      <p className="text-sm font-medium text-gray-800">
                        {userProfile?.firstName || 'User'}
                      </p>
                      {isDemoMode && (
                        <span className="text-xs text-primary-500 font-medium">Demo Mode</span>
                      )}
                    </div>
                    <FiChevronDown className={`text-gray-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Profile Dropdown Menu */}
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-strong border border-gray-100 py-2 animate-fadeIn">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-800">
                          {userProfile?.firstName} {userProfile?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{userProfile?.email}</p>
                        {isDemoMode && (
                          <span className="inline-block mt-2 px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-md">
                            Demo Account
                          </span>
                        )}
                      </div>
                      
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <FiUser className="text-lg" />
                        <span className="font-medium">My Profile</span>
                      </Link>
                      
                      <Link
                        to="/about"
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <FiInfo className="text-lg" />
                        <span className="font-medium">About</span>
                      </Link>
                      
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full"
                        >
                          <FiLogOut className="text-lg" />
                          <span className="font-medium">{isDemoMode ? 'Exit Demo' : 'Logout'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Guest Links */}
                <Link
                  to="/about"
                  className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg font-medium text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2.5 rounded-lg font-semibold bg-primary-500 text-white hover:bg-primary-600 transition-colors shadow-sm hover:shadow-md"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <FiX className="text-2xl" />
            ) : (
              <FiMenu className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slideDown">
          <div className="px-4 py-4 space-y-2">
            {currentUser || isDemoMode ? (
              <>
                {/* User info */}
                <div className="flex items-center gap-3 px-3 py-3 bg-gray-50 rounded-xl mb-4">
                  <img
                    src={userProfile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.email}`}
                    alt="Profile"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-primary-100"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {userProfile?.firstName} {userProfile?.lastName}
                    </p>
                    <p className="text-sm text-gray-500">{userProfile?.email}</p>
                    {isDemoMode && (
                      <span className="text-xs text-primary-500 font-medium">Demo Mode</span>
                    )}
                  </div>
                </div>

                {/* Nav Links */}
                {authLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <link.icon className="text-xl" />
                    {link.label}
                  </Link>
                ))}

                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <FiUser className="text-xl" />
                  Profile
                </Link>

                <Link
                  to="/about"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <FiInfo className="text-xl" />
                  About
                </Link>

                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-colors w-full"
                  >
                    <FiLogOut className="text-xl" />
                    {isDemoMode ? 'Exit Demo' : 'Logout'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/about"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <FiInfo className="text-xl" />
                  About
                </Link>
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-primary-600 border-2 border-primary-500 hover:bg-primary-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold bg-primary-500 text-white hover:bg-primary-600 transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </nav>
  );
}
