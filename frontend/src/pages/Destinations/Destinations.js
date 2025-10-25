import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../services/api';
import DestinationCard from '../../components/DestinationCard/DestinationCard';
import './Destinations.css';

const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
    search: searchParams.get('search') || '',
    sortBy: 'rating'
  });

  useEffect(() => {
    fetchDestinations();
  }, [filters]);

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.location) params.location = filters.location;
      if (filters.search) params.search = filters.search;
      if (filters.sortBy) params.sortBy = filters.sortBy;

      const response = await api.get('/destinations', { params });
      setDestinations(response.data.destinations);
    } catch (error) {
      console.error('Failed to fetch destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Update URL params
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      location: '',
      search: '',
      sortBy: 'rating'
    });
    setSearchParams({});
  };

  const categories = [
    'eco-tourism',
    'cultural',
    'adventure',
    'wildlife',
    'waterfall',
    'heritage'
  ];

  const locations = [
    'Ranchi',
    'Jamshedpur',
    'Dhanbad',
    'Netarhat',
    'Deoghar',
    'Hazaribagh',
    'Latehar'
  ];

  return (
    <div className="destinations-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-overlay"></div>
        <div className="header-content">
          <h1 className="page-title">Explore Destinations</h1>
          <p className="page-subtitle">
            Discover {destinations.length} amazing places in Jharkhand
          </p>
        </div>
      </div>

      <div className="container">
        <div className="destinations-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-header">
              <h3>Filters</h3>
              {(filters.category || filters.location || filters.search) && (
                <button onClick={clearFilters} className="clear-filters-btn">
                  Clear All
                </button>
              )}
            </div>

            {/* Search Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <span className="filter-icon">🔍</span>
                Search
              </label>
              <input
                type="text"
                placeholder="Search destinations..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="filter-input"
              />
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <span className="filter-icon">📂</span>
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="filter-select"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <span className="filter-icon">📍</span>
                Location
              </label>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="filter-select"
              >
                <option value="">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="filter-group">
              <label className="filter-label">
                <span className="filter-icon">⚡</span>
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="filter-select"
              >
                <option value="rating">Highest Rated</option>
                <option value="name">Name (A-Z)</option>
                <option value="eco_score">Eco Score</option>
              </select>
            </div>

            {/* Active Filters */}
            {(filters.category || filters.location || filters.search) && (
              <div className="active-filters">
                <h4>Active Filters:</h4>
                <div className="filter-tags">
                  {filters.category && (
                    <span className="filter-tag">
                      {filters.category}
                      <button onClick={() => handleFilterChange('category', '')}>×</button>
                    </span>
                  )}
                  {filters.location && (
                    <span className="filter-tag">
                      {filters.location}
                      <button onClick={() => handleFilterChange('location', '')}>×</button>
                    </span>
                  )}
                  {filters.search && (
                    <span className="filter-tag">
                      "{filters.search}"
                      <button onClick={() => handleFilterChange('search', '')}>×</button>
                    </span>
                  )}
                </div>
              </div>
            )}
          </aside>

          {/* Destinations Content */}
          <div className="destinations-content">
            <div className="content-header">
              <h2 className="results-count">
                {loading ? 'Loading...' : `${destinations.length} Destinations Found`}
              </h2>
            </div>

            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Finding amazing destinations...</p>
              </div>
            ) : destinations.length === 0 ? (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No destinations found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button onClick={clearFilters} className="btn btn-primary">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="destinations-grid">
                {destinations.map((destination) => (
                  <DestinationCard key={destination._id} destination={destination} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destinations;