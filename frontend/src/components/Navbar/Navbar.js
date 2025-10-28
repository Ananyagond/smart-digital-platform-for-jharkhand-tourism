import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';  // Correct path (adjust if needed)
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout, loading } = useAuth();  // Added loading
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');  // Changed: Redirect to login (instead of '/')
    setMobileOpen(false);
    setProfileOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  if (loading) {
    return <div className="loading-navbar">Loading...</div>;  // Optional: Show during auth init
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">Jharkhand Tourism</span>
        </Link>

        <div className={`nav-menu ${mobileOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/')}`}
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/destinations" 
            className={`nav-link ${isActive('/destinations')}`}
            onClick={() => setMobileOpen(false)}
          >
            Destinations
          </Link>
          <Link 
            to="/cultural-hub" 
            className={`nav-link ${isActive('/cultural-hub')}`}
            onClick={() => setMobileOpen(false)}
          >
            Cultural Hub
          </Link>
          
          {isAuthenticated ? (
            <>
              {/* New: Quick Logout Link (top-level, before dropdown) */}
              <Link 
                to="/login" 
                className={`nav-link ${isActive('/login')}`}
                onClick={handleLogout}  // Calls logout + redirect
              >
                Logout
              </Link>
              
              {/* Existing Profile Dropdown */}
              <div className="nav-profile">
                <button 
                  className="profile-trigger"
                  onClick={() => setProfileOpen(!profileOpen)}
                  disabled={loading}  // Prevent during loading
                >
                  <div className="profile-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="profile-name">{user?.name}</span>
                  <span className="dropdown-arrow">▼</span>
                </button>

                {profileOpen && (
                  <div className="profile-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-user-info">
                        <div className="dropdown-avatar">
                          {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="dropdown-name">{user?.name}</div>
                          <div className="dropdown-email">{user?.email}</div>
                        </div>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link 
                      to="/profile" 
                      className="dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      <span className="dropdown-icon">👤</span>
                      My Profile
                    </Link>
                    <Link 
                      to="/profile?tab=bookings" 
                      className="dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      <span className="dropdown-icon">📋</span>
                      My Bookings
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button 
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                      disabled={loading}
                    >
                      <span className="dropdown-icon">🚪</span>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="nav-auth">
              <Link 
                to="/login" 
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="nav-btn"
                onClick={() => setMobileOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          disabled={loading}  // Prevent during loading
        >
          <span className={`hamburger ${mobileOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;