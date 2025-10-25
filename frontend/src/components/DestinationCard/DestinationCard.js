import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
  const { _id, name, location, category, description, images, entryFee, ecoScore, avg_rating, review_count } = destination;

  return (
    <Link to={`/destinations/${_id}`} className="destination-card">
      <div className="dest-card-image">
        <img 
          src={images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'} 
          alt={name}
          loading="lazy"
        />
        {ecoScore >= 7 && (
          <div className="eco-badge">
            <span className="eco-icon">🌿</span>
            <span className="eco-score">{ecoScore}/10</span>
          </div>
        )}
        <div className="category-badge">{category}</div>
      </div>

      <div className="dest-card-content">
        <h3 className="dest-card-title">{name}</h3>
        
        <div className="dest-card-location">
          <span className="location-icon">📍</span>
          <span>{location}</span>
        </div>

        <p className="dest-card-description">
          {description?.substring(0, 100)}...
        </p>

        <div className="dest-card-footer">
          <div className="rating-section">
            <span className="rating-value">
              ⭐ {avg_rating ? avg_rating.toFixed(1) : '5.0'}
            </span>
            <span className="review-count">
              ({review_count || 0} reviews)
            </span>
          </div>

          {entryFee > 0 ? (
            <div className="price-tag">
              {formatCurrency(entryFee)}
            </div>
          ) : (
            <div className="price-tag free">Free Entry</div>
          )}
        </div>

        <button className="view-details-btn">
          View Details
          <span className="arrow">→</span>
        </button>
      </div>
    </Link>
  );
};

export default DestinationCard;