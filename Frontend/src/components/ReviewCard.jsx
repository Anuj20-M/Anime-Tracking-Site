import { useState } from 'react';
import { Card } from 'react-bootstrap';
import { FaStar, FaEyeSlash, FaEye } from 'react-icons/fa';

export default function ReviewCard({ review }) {
  const [showSpoiler, setShowSpoiler] = useState(false);

  return (
    <Card className="review-card mb-3">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div className="d-flex align-items-center gap-2">
            <span className="review-avatar">{review.avatar}</span>
            <strong className="review-user">{review.user}</strong>
          </div>
          <div className="review-rating">
            {Array.from({ length: 10 }, (_, i) => (
              <FaStar key={i} className={i < review.rating ? 'star-filled' : 'star-empty'} />
            ))}
            <span className="ms-1">{review.rating}/10</span>
          </div>
        </div>
        <div className="mt-2">
          {review.spoiler && !showSpoiler ? (
            <div className="spoiler-block" onClick={() => setShowSpoiler(true)}>
              <FaEyeSlash className="me-2" />
              <span>This review contains spoilers. Click to reveal.</span>
            </div>
          ) : (
            <p className="review-text mb-0">
              {review.text}
              {review.spoiler && (
                <button className="spoiler-toggle ms-2" onClick={() => setShowSpoiler(false)}>
                  <FaEye /> Hide
                </button>
              )}
            </p>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
