import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Badge, Button, Form, ProgressBar } from 'react-bootstrap';
import { FaStar, FaArrowLeft, FaPlus, FaMinus, FaClock, FaExternalLinkAlt, FaEyeSlash, FaEye } from 'react-icons/fa';
import ReviewCard from '../components/ReviewCard';
import ReminderModal from '../components/ReminderModal';
import { useApp } from '../context/AppContext';

const statusColors = {
  watching: '#00d4aa',
  completed: '#7c5cfc',
  'on-hold': '#ffc107',
  dropped: '#ff4757',
  'plan-to-watch': '#54a0ff',
};

export default function ShowDetail() {
  const { id } = useParams();
  const { shows, updateShowProgress, updateShowStatus, addReview, addReminder } = useApp();
  const show = shows.find(s => s.id === parseInt(id));

  const [showSpoilers, setShowSpoilers] = useState(false);
  const [reminderModal, setReminderModal] = useState(false);
  const [newReview, setNewReview] = useState({ text: '', rating: 8, spoiler: false });

  if (!show) {
    return (
      <Container className="py-5 text-center">
        <h3>Show not found</h3>
        <Link to="/watchlist" className="btn btn-gradient mt-3">Back to Watchlist</Link>
      </Container>
    );
  }

  const progress = Math.round((show.watchedEpisodes / show.episodes) * 100);

  const handleAddReview = () => {
    if (newReview.text.trim()) {
      addReview(show.id, {
        user: 'AnimeHero',
        avatar: '🎮',
        rating: newReview.rating,
        text: newReview.text,
        spoiler: newReview.spoiler,
      });
      setNewReview({ text: '', rating: 8, spoiler: false });
    }
  };

  return (
    <Container fluid className="page-show-detail">
      <Link to="/watchlist" className="back-link mb-3 d-inline-flex align-items-center gap-2">
        <FaArrowLeft /> Back to Watchlist
      </Link>

      {/* Hero Section */}
      <div className="show-detail-hero">
        <div className="show-detail-bg" style={{ backgroundImage: `url(${show.cover})` }} />
        <Row className="g-4 position-relative">
          <Col xs={12} md={4} lg={3}>
            <img src={show.cover} alt={show.title} className="show-detail-cover" />
          </Col>
          <Col xs={12} md={8} lg={9}>
            <div className="show-detail-info">
              <Badge style={{ backgroundColor: statusColors[show.status] }} className="mb-2">
                {show.status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </Badge>
              <h1 className="show-detail-title">{show.title}</h1>
              <div className="show-detail-meta">
                <span className="detail-rating"><FaStar className="star-icon" /> {show.rating}/10</span>
                <span>{show.year}</span>
                <span>{show.language}</span>
                <span>{show.seasons} Season{show.seasons > 1 ? 's' : ''}</span>
                <span>{show.episodes} Episodes</span>
              </div>
              <div className="show-detail-genres">
                {show.genre.map(g => <Badge key={g} className="genre-badge">{g}</Badge>)}
              </div>

              {/* Synopsis with Spoiler Toggle */}
              <div className="show-synopsis mt-3">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <h5 className="mb-0">Synopsis</h5>
                  <button className="spoiler-btn" onClick={() => setShowSpoilers(!showSpoilers)}>
                    {showSpoilers ? <><FaEye /> Spoilers On</> : <><FaEyeSlash /> Spoilers Off</>}
                  </button>
                </div>
                <p className={showSpoilers ? '' : 'synopsis-safe'}>{show.synopsis}</p>
              </div>

              {/* Status Selector */}
              <div className="mt-3">
                <Form.Select
                  value={show.status}
                  onChange={e => updateShowStatus(show.id, e.target.value)}
                  className="status-select"
                  style={{ maxWidth: 200 }}
                >
                  <option value="watching">Watching</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                  <option value="dropped">Dropped</option>
                  <option value="plan-to-watch">Plan to Watch</option>
                </Form.Select>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* Progress & Actions */}
      <Row className="g-4 mt-4">
        <Col xs={12} lg={8}>
          {/* Episode Progress */}
          <div className="detail-card mb-4">
            <h5>Episode Progress</h5>
            <div className="d-flex align-items-center gap-3 mb-2">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => updateShowProgress(show.id, show.watchedEpisodes - 1)}
                disabled={show.watchedEpisodes <= 0}
              >
                <FaMinus />
              </Button>
              <span className="fw-bold fs-5">{show.watchedEpisodes} / {show.episodes}</span>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => updateShowProgress(show.id, show.watchedEpisodes + 1)}
                disabled={show.watchedEpisodes >= show.episodes}
              >
                <FaPlus />
              </Button>
              <span className="text-muted">({progress}%)</span>
            </div>
            <ProgressBar now={progress} variant={progress === 100 ? 'success' : 'info'} className="show-progress" />
          </div>

          {/* Reviews */}
          <div className="detail-card">
            <h5>Reviews & Comments</h5>
            {show.reviews.length === 0 && <p className="text-muted">No reviews yet. Be the first!</p>}
            {show.reviews.map((review, idx) => (
              <ReviewCard key={idx} review={review} />
            ))}

            <div className="add-review mt-3">
              <h6>Write a Review</h6>
              <Form.Group className="mb-2">
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Share your thoughts..."
                  value={newReview.text}
                  onChange={e => setNewReview(prev => ({ ...prev, text: e.target.value }))}
                />
              </Form.Group>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <Form.Group className="d-flex align-items-center gap-2">
                  <Form.Label className="mb-0">Rating:</Form.Label>
                  <Form.Select
                    value={newReview.rating}
                    onChange={e => setNewReview(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                    style={{ width: 80 }}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
                  </Form.Select>
                </Form.Group>
                <Form.Check
                  type="switch"
                  label="Contains spoilers"
                  checked={newReview.spoiler}
                  onChange={e => setNewReview(prev => ({ ...prev, spoiler: e.target.checked }))}
                />
                <Button className="btn-gradient" onClick={handleAddReview}>Submit Review</Button>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={12} lg={4}>
          {/* Streaming Links */}
          <div className="detail-card mb-4">
            <h5>Where to Watch</h5>
            {show.streaming.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="streaming-link"
              >
                <FaExternalLinkAlt className="me-2" />
                {s.name}
              </a>
            ))}
          </div>

          {/* Reminder */}
          <div className="detail-card mb-4">
            <h5>Reminders</h5>
            <Button className="btn-gradient w-100" onClick={() => setReminderModal(true)}>
              <FaClock className="me-2" /> Set Episode Reminder
            </Button>
          </div>

          {/* Show Info */}
          <div className="detail-card">
            <h5>Information</h5>
            <div className="info-grid">
              <div className="info-item"><span className="info-label">Year</span><span>{show.year}</span></div>
              <div className="info-item"><span className="info-label">Language</span><span>{show.language}</span></div>
              <div className="info-item"><span className="info-label">Seasons</span><span>{show.seasons}</span></div>
              <div className="info-item"><span className="info-label">Episodes</span><span>{show.episodes}</span></div>
              <div className="info-item"><span className="info-label">Rating</span><span>⭐ {show.rating}/10</span></div>
            </div>
          </div>
        </Col>
      </Row>

      <ReminderModal
        show={reminderModal ? show.id : null}
        onHide={() => setReminderModal(false)}
        onSave={addReminder}
        showTitle={show.title}
      />
    </Container>
  );
}
