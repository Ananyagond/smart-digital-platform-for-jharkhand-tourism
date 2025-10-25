import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import DestinationCard from '../../components/DestinationCard/DestinationCard';
import './Home.css';

const Home = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchFeaturedDestinations();
  }, []);

  const fetchFeaturedDestinations = async () => {
    try {
      const response = await api.get('/destinations?sortBy=rating');
      setDestinations(response.data.destinations.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/destinations?search=${searchQuery}`;
    }
  };

  const categories = [
    { name: 'Eco Tourism', value: 'eco-tourism', icon: '🌿', color: '#4CAF50' },
    { name: 'Cultural', value: 'cultural', icon: '🎭', color: '#FF9800' },
    { name: 'Adventure', value: 'adventure', icon: '⛰️', color: '#F44336' },
    { name: 'Wildlife', value: 'wildlife', icon: '🦁', color: '#8BC34A' },
    { name: 'Waterfall', value: 'waterfall', icon: '💧', color: '#2196F3' },
    { name: 'Heritage', value: 'heritage', icon: '🏛️', color: '#9C27B0' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">Welcome to Jharkhand</div>
          <h1 className="hero-title">
            Discover the Land of <br />
            <span className="gradient-text">Forests & Waterfalls</span>
          </h1>
          <p className="hero-subtitle">
            Experience Natural Beauty, Rich Culture, and Unforgettable Adventures
          </p>
          
          <form className="hero-search" onSubmit={handleSearch}>
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search destinations, activities, places..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                Search
              </button>
            </div>
          </form>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Destinations</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Cultural Sites</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">10k+</div>
              <div className="stat-label">Happy Tourists</div>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll Down</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Explore by Category</h2>
            <p className="section-subtitle">
              Choose your adventure and discover amazing places
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.value}
                to={`/destinations?category=${category.value}`}
                className="category-card"
                style={{ '--category-color': category.color }}
              >
                <div className="category-icon-wrapper">
                  <span className="category-icon">{category.icon}</span>
                </div>
                <h3 className="category-name">{category.name}</h3>
                <div className="category-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Destinations</h2>
            <p className="section-subtitle">
              Hand-picked amazing places you shouldn't miss
            </p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p className="loading-text">Loading amazing destinations...</p>
            </div>
          ) : (
            <>
              <div className="destinations-grid">
                {destinations.map((destination) => (
                  <DestinationCard key={destination._id} destination={destination} />
                ))}
              </div>

              <div className="section-footer">
                <Link to="/destinations" className="btn btn-primary btn-lg">
                  View All Destinations
                  <span className="btn-arrow">→</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Our Platform?</h2>
            <p className="section-subtitle">
              Experience the best tourism services in Jharkhand
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">Smart Recommendations</h3>
              <p className="feature-description">
                AI-powered personalized suggestions based on your preferences and interests
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Eco-Friendly Tourism</h3>
              <p className="feature-description">
                Promoting sustainable practices and responsible tourism for better tomorrow
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3 className="feature-title">Easy Booking</h3>
              <p className="feature-description">
                Seamless booking experience with secure payment and instant confirmation
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3 className="feature-title">Local Guides</h3>
              <p className="feature-description">
                Connect with verified local experts for authentic cultural experiences
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">24/7 Support</h3>
              <p className="feature-description">
                Round-the-clock customer support to help you anytime, anywhere
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3 className="feature-title">Best Rated</h3>
              <p className="feature-description">
                Trusted by thousands with 4.8+ average rating from satisfied tourists
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Explore Jharkhand?</h2>
            <p className="cta-subtitle">
              Join thousands of travelers discovering amazing destinations
            </p>
            <div className="cta-buttons">
              <Link to="/destinations" className="btn btn-primary btn-lg">
                Start Exploring
              </Link>
              <Link to="/cultural-hub" className="btn btn-outline btn-lg">
                Discover Culture
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;