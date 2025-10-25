import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { formatDate, formatCurrency } from '../../utils/helpers';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (activeTab === 'bookings') {
      fetchBookings();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, activeTab]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/bookings/user/${user.id}`);
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'success';
      case 'completed': return 'info';
      case 'pending': return 'warning';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="container">
          <div className="profile-banner">
            <div className="profile-avatar-large">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h1>{user?.name}</h1>
              <p>{user?.email}</p>
              <span className="user-role">{user?.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="profile-container">
          {/* Tabs */}
          <div className="profile-tabs">
            <button
              className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              👤 My Profile
            </button>
            <button
              className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              📋 My Bookings
            </button>
          </div>

          {/* Tab Content */}
          <div className="profile-content">
            {activeTab === 'profile' && (
              <div className="profile-tab">
                <div className="info-section">
                  <h2>Personal Information</h2>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Full Name</label>
                      <p>{user?.name}</p>
                    </div>
                    <div className="info-item">
                      <label>Email Address</label>
                      <p>{user?.email}</p>
                    </div>
                    <div className="info-item">
                      <label>Phone Number</label>
                      <p>{user?.phone || 'Not provided'}</p>
                    </div>
                    <div className="info-item">
                      <label>Member Since</label>
                      <p>{formatDate(user?.createdAt)}</p>
                    </div>
                  </div>
                </div>

                <div className="actions-section">
                  <button className="btn btn-outline">Edit Profile</button>
                  <button className="btn btn-outline">Change Password</button>
                  <button className="btn btn-danger" onClick={logout}>Logout</button>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="bookings-tab">
                {loading ? (
                  <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading bookings...</p>
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="no-bookings">
                    <div className="no-bookings-icon">📋</div>
                    <h3>No Bookings Yet</h3>
                    <p>Start exploring and book your first destination!</p>
                    <button className="btn btn-primary" onClick={() => navigate('/destinations')}>
                      Browse Destinations
                    </button>
                  </div>
                ) : (
                  <div className="bookings-list">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="booking-card">
                        <div className="booking-header">
                          <h3>{booking.destination_name}</h3>
                          <span className={`status-badge ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        </div>
                        
                        <div className="booking-details">
                          <div className="detail">
                            <span className="detail-icon">📍</span>
                            <span>{booking.location}</span>
                          </div>
                          <div className="detail">
                            <span className="detail-icon">📅</span>
                            <span>{formatDate(booking.visit_date)}</span>
                          </div>
                          <div className="detail">
                            <span className="detail-icon">👥</span>
                            <span>{booking.number_of_people} people</span>
                          </div>
                          <div className="detail">
                            <span className="detail-icon">💰</span>
                            <span>{formatCurrency(booking.total_amount)}</span>
                          </div>
                        </div>

                        <div className="booking-actions">
                          <button className="btn btn-sm btn-outline">View Details</button>
                          {booking.status === 'confirmed' && (
                            <button className="btn btn-sm btn-danger">Cancel Booking</button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;