import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* About Section */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="footer-logo-icon">🌿</span>
              <span className="footer-logo-text">Jharkhand Tourism</span>
            </div>
            <p className="footer-description">
              Discover the natural beauty and rich cultural heritage of Jharkhand. 
              Your gateway to unforgettable adventures and experiences.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>📘</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>📷</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>🐦</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>📺</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/cultural-hub">Cultural Hub</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="footer-section">
            <h4 className="footer-title">Popular Destinations</h4>
            <ul className="footer-links">
              <li><Link to="/destinations?category=waterfall">Waterfalls</Link></li>
              <li><Link to="/destinations?category=wildlife">Wildlife Parks</Link></li>
              <li><Link to="/destinations?category=heritage">Heritage Sites</Link></li>
              <li><Link to="/destinations?category=eco-tourism">Eco Tourism</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📧</span>
                <span>info@jharkhandt ourism.gov.in</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>+91 651-2490860</span>
              </li>
              <li>
                <span className="contact-icon">📍</span>
                <span>Tourism Department, Ranchi, Jharkhand</span>
              </li>
              <li>
                <span className="contact-icon">🕐</span>
                <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; {currentYear} Jharkhand Tourism. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <span className="separator">•</span>
              <Link to="/terms">Terms of Service</Link>
              <span className="separator">•</span>
              <Link to="/sitemap">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;