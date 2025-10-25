import React from 'react';
import { formatDate } from '../../utils/helpers';
import './ReviewCard.css';

const ReviewCard = ({ review }) => {
  const { user_name, profile_image, rating, comment, created_at } = review;

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-user">
          <div className="review-avatar">
            {profile_image ? (
              <img src={profile_image} alt={user_name} />
            ) : (
              <span>{user_name?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="review-user-info">
            <h4 className="review-user-name">{user_name}</h4>
            <div className="review-rating">{renderStars(rating)}</div>
          </div>
        </div>
        <span className="review-date">{formatDate(created_at)}</span>
      </div>
      
      <p className="review-comment">{comment}</p>
    </div>
  );
};

export default ReviewCard;