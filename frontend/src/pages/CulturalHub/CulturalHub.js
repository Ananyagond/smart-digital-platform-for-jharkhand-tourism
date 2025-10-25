import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './CulturalHub.css';

const CulturalHub = () => {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');

  useEffect(() => {
    fetchCulturalContent();
  }, [selectedType]);

  const fetchCulturalContent = async () => {
    setLoading(true);
    try {
      const params = selectedType ? { type: selectedType } : {};
      const response = await api.get('/cultural', { params });
      setContents(response.data.content || []);
    } catch (error) {
      console.error('Failed to fetch cultural content:', error);
      setContents([]);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: '', label: 'All', icon: '🎭' },
    { value: 'festival', label: 'Festivals', icon: '🎪' },
    { value: 'art', label: 'Art & Craft', icon: '🎨' },
    { value: 'cuisine', label: 'Cuisine', icon: '🍲' },
    { value: 'music', label: 'Music', icon: '🎵' },
    { value: 'dance', label: 'Dance', icon: '💃' },
    { value: 'folklore', label: 'Folklore', icon: '📖' }
  ];

  return (
    <div className="cultural-hub-page">
      {/* Hero Section */}
      <section className="cultural-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Cultural Heritage of Jharkhand</h1>
          <p className="hero-subtitle">
            Explore the rich traditions, art, and culture of tribal communities
          </p>
        </div>
      </section>

      <div className="container">
        {/* Category Filter */}
        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`category-btn ${selectedType === cat.value ? 'active' : ''}`}
              onClick={() => setSelectedType(cat.value)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Content Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading cultural content...</p>
          </div>
        ) : contents.length === 0 ? (
          <div className="no-content">
            <h3>No content found</h3>
            <p>Check back later for more cultural insights</p>
          </div>
        ) : (
          <div className="cultural-grid">
            {contents.map((content) => (
              <div key={content._id} className="cultural-card">
                {content.images && content.images.length > 0 && (
                  <div className="cultural-image">
                    <img src={content.images[0].url} alt={content.title} />
                    <span className="type-badge">{content.type}</span>
                  </div>
                )}
                
                <div className="cultural-content">
                  <h3 className="cultural-title">{content.title}</h3>
                  <p className="cultural-region">📍 {content.region}</p>
                  <p className="cultural-description">
                    {content.description}
                  </p>
                  
                  {content.tags && content.tags.length > 0 && (
                    <div className="cultural-tags">
                      {content.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="cultural-footer">
                    <span className="views">👁️ {content.views || 0} views</span>
                    <span className="likes">❤️ {content.likes || 0} likes</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CulturalHub;