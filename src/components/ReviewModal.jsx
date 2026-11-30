import React, { useState } from 'react';

export default function ReviewModal({ isOpen, onClose, orderNumber = 'BRG10245' }) {
  if (!isOpen) return null;

  const [ratings, setRatings] = useState({
    taste: 5,
    patty: 5,
    bun: 4,
    cheese: 5,
    packaging: 4,
    delivery: 5
  });

  const [comment, setComment] = useState('Absolutely juicy and packed with flavor! Loved the brioche bun and chipotle sauce.');
  const [submitted, setSubmitted] = useState(false);

  const handleRatingChange = (key, value) => {
    setRatings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container review-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">FEEDBACK</span>
            <h2>RATE YOUR ORDER ⭐</h2>
            <small>Order #{orderNumber}</small>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {submitted ? (
          <div className="review-thankyou">
            <span className="star-bounce">🌟</span>
            <h3>Thank you for your review!</h3>
            <p>Your feedback helps our chefs keep crafting the juiciest burgers in town.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="review-form">
            <div className="ratings-grid">
              {[
                { key: 'taste', label: 'Taste' },
                { key: 'patty', label: 'Patty Juiciness' },
                { key: 'bun', label: 'Bun Freshness' },
                { key: 'cheese', label: 'Melted Cheese' },
                { key: 'packaging', label: 'Packaging' },
                { key: 'delivery', label: 'Delivery Speed' }
              ].map(({ key, label }) => (
                <div key={key} className="rating-row">
                  <span className="rating-label">{label}</span>
                  <div className="stars-picker">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        className={`star-btn ${star <= ratings[key] ? 'filled' : ''}`}
                        onClick={() => handleRatingChange(key, star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="comment-area">
              <label>Your Comments & Suggestions:</label>
              <textarea 
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what you loved..."
              />
            </div>

            <button type="submit" className="submit-review-btn">
              SUBMIT REVIEW ⭐
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
