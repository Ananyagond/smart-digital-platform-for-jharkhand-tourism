import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { formatCurrency, formatDate } from '../../utils/helpers';
import './Booking.css';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [bookingData, setBookingData] = useState({
    visitDate: '',
    numberOfPeople: 1,
    includeGuide: false,
    includeTransport: false,
    specialRequests: ''
  });

  const [pricing, setPricing] = useState({
    basePrice: 0,
    guidePrice: 0,
    transportPrice: 0,
    total: 0
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/booking/${id}` } });
      return;
    }
    fetchDestination();
  }, [id, isAuthenticated]);

  useEffect(() => {
    calculatePricing();
  }, [bookingData, destination]);

  const fetchDestination = async () => {
    try {
      const response = await api.get(`/destinations/${id}`);
      setDestination(response.data.destination);
    } catch (error) {
      console.error('Failed to fetch destination:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculatePricing = () => {
    if (!destination) return;

    const basePrice = (destination.entryFee || 0) * bookingData.numberOfPeople;
    const guidePrice = bookingData.includeGuide ? 500 * bookingData.numberOfPeople : 0;
    const transportPrice = bookingData.includeTransport ? 1000 : 0;
    const total = basePrice + guidePrice + transportPrice;

    setPricing({ basePrice, guidePrice, transportPrice, total });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!bookingData.visitDate) {
      alert('Please select a visit date');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    if (bookingData.visitDate < today) {
      alert('Visit date cannot be in the past');
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.post('/bookings', {
        destination: id,
        visitDate: bookingData.visitDate,
        numberOfPeople: bookingData.numberOfPeople,
        totalAmount: pricing.total,
        includeGuide: bookingData.includeGuide,
        includeTransport: bookingData.includeTransport,
        specialRequests: bookingData.specialRequests
      });

      if (response.data.success) {
        alert('Booking successful! Redirecting...');
        navigate('/profile?tab=bookings');
      }
    } catch (error) {
      console.error('Booking failed:', error);
      alert(error.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading booking details...</p>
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

  return (
    <div className="booking-page">
      <div className="booking-header">
        <div className="container">
          <h1 className="page-title">Complete Your Booking</h1>
          <p className="page-subtitle">You're booking: <strong>{destination.name}</strong></p>
        </div>
      </div>

      <div className="booking-container">
        <form onSubmit={handleSubmit} className="booking-form">
          {/* Visit Details */}
          <div className="form-section">
            <h2 className="section-title">Visit Details</h2>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">📅</span>
                Select Visit Date *
              </label>
              <input
                type="date"
                name="visitDate"
                value={bookingData.visitDate}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                required
                className="form-input"
              />
              {destination.bestTime && (
                <small className="form-hint">
                  💡 Best time to visit: {destination.bestTime}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon">👥</span>
                Number of People *
              </label>
              <input
                type="number"
                name="numberOfPeople"
                value={bookingData.numberOfPeople}
                onChange={handleInputChange}
                min="1"
                max="50"
                required
                className="form-input"
              />
            </div>
          </div>

          {/* Additional Services */}
          <div className="form-section">
            <h2 className="section-title">Additional Services</h2>

            <div className="checkbox-card">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="includeGuide"
                  checked={bookingData.includeGuide}
                  onChange={handleInputChange}
                  className="checkbox-input"
                />
                <div className="checkbox-content">
                  <div className="checkbox-header">
                    <span className="checkbox-icon">👨‍🏫</span>
                    <strong>Local Guide</strong>
                  </div>
                  <p className="checkbox-description">
                    Professional guide who knows the area ({formatCurrency(500)} per person)
                  </p>
                </div>
              </label>
            </div>

            <div className="checkbox-card">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="includeTransport"
                  checked={bookingData.includeTransport}
                  onChange={handleInputChange}
                  className="checkbox-input"
                />
                <div className="checkbox-content">
                  <div className="checkbox-header">
                    <span className="checkbox-icon">🚗</span>
                    <strong>Transportation</strong>
                  </div>
                  <p className="checkbox-description">
                    Round trip from nearest city ({formatCurrency(1000)})
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Special Requests */}
          <div className="form-section">
            <h2 className="section-title">Special Requests</h2>
            <div className="form-group">
              <textarea
                name="specialRequests"
                value={bookingData.specialRequests}
                onChange={handleInputChange}
                placeholder="Any special requirements or requests..."
                rows="4"
                className="form-textarea"
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="form-section">
            <h2 className="section-title">Contact Information</h2>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={user?.name || ''}
                disabled
                className="form-input disabled"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="form-input disabled"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block submit-btn"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="spinner-small"></span>
                Processing...
              </>
            ) : (
              <>
                Proceed to Payment
                <span className="btn-arrow">→</span>
              </>
            )}
          </button>
        </form>

        {/* Booking Summary */}
        <aside className="booking-summary">
          <div className="summary-card">
            <h3 className="summary-title">Booking Summary</h3>

            <div className="destination-preview">
              <img
                src={destination.images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'}
                alt={destination.name}
                className="preview-image"
              />
              <div className="preview-info">
                <h4>{destination.name}</h4>
                <p className="preview-location">📍 {destination.location}</p>
              </div>
            </div>

            {bookingData.visitDate && (
              <div className="summary-details">
                <div className="detail-row">
                  <span>Visit Date</span>
                  <strong>{formatDate(bookingData.visitDate)}</strong>
                </div>
                <div className="detail-row">
                  <span>Number of People</span>
                  <strong>{bookingData.numberOfPeople}</strong>
                </div>
              </div>
            )}

            <div className="price-breakdown">
              <h4>Price Breakdown</h4>

              <div className="breakdown-item">
                <span>Entry Fee ({bookingData.numberOfPeople} × {formatCurrency(destination.entryFee || 0)})</span>
                <span>{formatCurrency(pricing.basePrice)}</span>
              </div>

              {bookingData.includeGuide && (
                <div className="breakdown-item">
                  <span>Local Guide</span>
                  <span>{formatCurrency(pricing.guidePrice)}</span>
                </div>
              )}

              {bookingData.includeTransport && (
                <div className="breakdown-item">
                  <span>Transportation</span>
                  <span>{formatCurrency(pricing.transportPrice)}</span>
                </div>
              )}

              <div className="breakdown-divider"></div>

              <div className="breakdown-total">
                <strong>Total Amount</strong>
                <strong className="total-value">{formatCurrency(pricing.total)}</strong>
              </div>
            </div>

            <div className="booking-benefits">
              <h4>Your Booking Includes</h4>
              <ul>
                <li>✓ Instant confirmation</li>
                <li>✓ Free cancellation up to 24 hours</li>
                <li>✓ Mobile ticket</li>
                <li>✓ 24/7 customer support</li>
              </ul>
            </div>

            <div className="safety-badge">
              <span className="badge-icon">🛡️</span>
              <div>
                <strong>Safety First</strong>
                <p>All tours follow COVID-19 safety guidelines</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Booking;