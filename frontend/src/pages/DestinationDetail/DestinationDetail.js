import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import { formatCurrency, formatDate } from '../../utils/helpers';
import './DestinationDetail.css';

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDestination();
  }, [id]);

  const fetchDestination = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/destinations/${id}`);
      setDestination(response.data.destination);
    } catch (error) {
      console.error('Failed to fetch destination:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/destinations/${id}` } });
      return;
    }
    navigate(`/booking/${id}`);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Please login to submit a review');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/reviews', {
        destination: id,
        rating: reviewData.rating,
        comment: reviewData.comment
      });

      alert('Review submitted successfully!');
      setReviewData({ rating: 5, comment: '' });
      setShowReviewForm(false);
      fetchDestination();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading destination details...</p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="error-container">
        <h2>Destination not found</h2>
        <button onClick={() => navigate('/destinations')} className="btn btn-primary">
          Browse Destinations
        </button>
      </div>
    );
  }

  const images = destination.images && destination.images.length > 0
    ? destination.images
    : [{ url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200' }];

  return (
    <div className="destination-detail-page">
      {/* Image Gallery */}
      <section className="gallery-section">
        <div className="main-image-container">
          <img
            src={images[selectedImage]?.url}
            alt={destination.name}
            className="main-image"
          />
          <div className="image-overlay">
            <div className="image-info">
              <span className="image-counter">
                {selectedImage + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>

        {images.length > 1 && (
          <div className="thumbnail-strip">
            {images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image.url} alt={`View ${index + 1}`} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Content */}
      <div className="detail-container">
        <div className="detail-main">
          {/* Header */}
          <div className="destination-header">
            <div className="header-left">
              <h1 className="destination-title">{destination.name}</h1>
              <div className="header-meta">
                <span className="meta-item location">
                  <span className="meta-icon">📍</span>
                  {destination.location}
                </span>
                <span className="meta-item rating">
                  <span className="meta-icon">⭐</span>
                  {destination.avg_rating?.toFixed(1) || '5.0'}
                  <span className="review-count">({destination.review_count || 0} reviews)</span>
                </span>
                <span className={`badge badge-${destination.category}`}>
                  {destination.category}
                </span>
              </div>
            </div>

            <div className="eco-score-display">
              <div className="eco-circle">
                <span className="eco-value">{destination.ecoScore || 0}</span>
              </div>
              <span className="eco-label">Eco Score</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs-container">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({destination.review_count || 0})
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-content">
                {/* Description */}
                <section className="content-section">
                  <h2 className="section-heading">About This Place</h2>
                  <p className="description-text">{destination.description}</p>
                </section>

                {/* Quick Info */}
                <section className="content-section">
                  <h2 className="section-heading">Quick Information</h2>
                  <div className="info-cards">
                    <div className="info-card">
                      <span className="info-icon">💰</span>
                      <div className="info-details">
                        <h4>Entry Fee</h4>
                        <p>{destination.entryFee ? formatCurrency(destination.entryFee) : 'Free'}</p>
                      </div>
                    </div>

                    <div className="info-card">
                      <span className="info-icon">🗓️</span>
                      <div className="info-details">
                        <h4>Best Time to Visit</h4>
                        <p>{destination.bestTime || 'All year round'}</p>
                      </div>
                    </div>

                    <div className="info-card">
                      <span className="info-icon">📍</span>
                      <div className="info-details">
                        <h4>Location</h4>
                        <p>{destination.location}</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Activities */}
                {destination.activities && destination.activities.length > 0 && (
                  <section className="content-section">
                    <h2 className="section-heading">Things to Do</h2>
                    <div className="activities-list">
                      {destination.activities.map((activity, index) => (
                        <div key={index} className="activity-item">
                          <span className="activity-icon">✓</span>
                          {activity}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Facilities */}
                {destination.facilities && destination.facilities.length > 0 && (
                  <section className="content-section">
                    <h2 className="section-heading">Facilities Available</h2>
                    <div className="facilities-list">
                      {destination.facilities.map((facility, index) => (
                        <div key={index} className="facility-item">
                          <span className="facility-icon">•</span>
                          {facility}
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                {/* Add Review Button */}
                {isAuthenticated && !showReviewForm && (
                  <div className="add-review-section">
                    <button
                      className="btn btn-primary"
                      onClick={() => setShowReviewForm(true)}
                    >
                      ✍️ Write a Review
                    </button>
                  </div>
                )}

                {/* Review Form */}
                {showReviewForm && (
                  <div className="review-form-container">
                    <h3>Share Your Experience</h3>
                    <form onSubmit={handleReviewSubmit} className="review-form">
                      <div className="form-group">
                        <label className="form-label">Your Rating</label>
                        <div className="star-rating">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              className={`star-btn ${reviewData.rating >= star ? 'active' : ''}`}
                              onClick={() => setReviewData({ ...reviewData, rating: star })}
                            >
                              {reviewData.rating >= star ? '⭐' : '☆'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Your Review</label>
                        <textarea
                          value={reviewData.comment}
                          onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                          placeholder="Share your experience..."
                          rows="5"
                          required
                          className="form-textarea"
                        />
                      </div>

                      <div className="form-actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setShowReviewForm(false)}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={submitting}
                        >
                          {submitting ? 'Submitting...' : 'Submit Review'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Reviews List */}
                <div className="reviews-list">
                  <h3 className="reviews-heading">Customer Reviews</h3>
                  {destination.reviews && destination.reviews.length > 0 ? (
                    destination.reviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))
                  ) : (
                    <div className="no-reviews">
                      <p>No reviews yet. Be the first to review!</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Booking Sidebar */}
        <aside className="booking-sidebar">
          <div className="booking-card">
            <div className="booking-header">
              <h3>Plan Your Visit</h3>
            </div>

            <div className="price-section">
              <div className="price-label">Entry Fee</div>
              <div className="price-value">
                {destination.entryFee ? formatCurrency(destination.entryFee) : 'Free'}
              </div>
              <div className="price-note">per person</div>
            </div>

            <button
              className="btn btn-primary btn-block btn-lg"
              onClick={handleBookNow}
            >
              Book Now
            </button>

            <div className="booking-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                Instant Confirmation
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                Free Cancellation
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                Local Guide Available
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                Mobile Ticket
              </div>
            </div>

            <div className="help-section">
              <h4>Need Help?</h4>
              <button className="contact-btn">
                📞 Contact Support
              </button>
            </div>
          </div>

          {/* Share Card */}
          <div className="share-card">
            <h4>Share This Place</h4>
            <div className="share-buttons">
              <button className="share-btn facebook">📘</button>
              <button className="share-btn twitter">🐦</button>
              <button className="share-btn whatsapp">💬</button>
              <button className="share-btn link">🔗</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DestinationDetail;