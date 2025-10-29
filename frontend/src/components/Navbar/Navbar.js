// Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShowDropdown(false);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🌿 Jharkhand Tourism
        </Link>

        <div className="navbar-menu">
          <Link to="/destinations" className="navbar-link">
            Destinations
          </Link>
          <Link to="/bookings" className="navbar-link">
            My Bookings
          </Link>
          <Link to="/cultural-hub" className="navbar-link">
            Cultural Hub
          </Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="user-menu">
              <button 
                className="user-button" 
                onClick={toggleDropdown}
              >
                <span className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase() || '👤'}
                </span>
                <span className="user-name">{user?.name || 'User'}</span>
                <span className={`dropdown-arrow ${showDropdown ? 'open' : ''}`}>
                  ▼
                </span>
              </button>

              {showDropdown && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-user-info">
                      <strong>{user?.name}</strong>
                      <small>{user?.email}</small>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="dropdown-icon">👤</span>
                    My Profile
                  </Link>
                  <Link 
                    to="/bookings" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="dropdown-icon">📅</span>
                    My Bookings
                  </Link>
                  <Link 
                    to="/destinations" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="dropdown-icon">⭐</span>
                    Favorites
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button 
                    className="dropdown-item logout-item" 
                    onClick={handleLogout}
                  >
                    <span className="dropdown-icon">🚪</span>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <button 
                className="btn btn-outline"
                onClick={() => navigate('/login')}
              >
                Sign In
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/register')}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;