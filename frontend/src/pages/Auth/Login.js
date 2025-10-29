// Login.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const from = location.state?.from || '/destinations';

  if (isAuthenticated) {
    navigate(from, { replace: true });
    return null;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || formData.password.length < 6) {
      setError('Email and password (min 6 chars) are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', formData);
      if (response.data.success) {
        login(response.data.user, response.data.token);
        navigate(from, { replace: true });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Social authentication handlers
  const handleGoogleLogin = () => {
    // For now, show alert - replace with actual OAuth flow
    alert('Google OAuth integration coming soon! This will redirect to Google sign-in.');
    
    // When implementing, use something like:
    // window.location.href = `${process.env.REACT_APP_API_URL}/auth/google`;
  };

  const handleFacebookLogin = () => {
    // For now, show alert - replace with actual OAuth flow
    alert('Facebook OAuth integration coming soon! This will redirect to Facebook sign-in.');
    
    // When implementing, use something like:
    // window.location.href = `${process.env.REACT_APP_API_URL}/auth/facebook`;
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to your account</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📧</span>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">🔒</span>
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="form-input"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block auth-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-small"></span>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="auth-toggle">
            <p>
              Don't have an account?{' '}
              <button 
                type="button" 
                onClick={() => navigate('/register')} 
                className="toggle-link"
              >
                Sign up
              </button>
            </p>
          </div>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="social-auth">
            <button 
              type="button" 
              className="btn btn-outline social-btn"
              onClick={handleGoogleLogin}
            >
              <span className="social-icon">🔗</span>
              Continue with Google
            </button>
            <button 
              type="button" 
              className="btn btn-outline social-btn"
              onClick={handleFacebookLogin}
            >
              <span className="social-icon">📘</span>
              Continue with Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;