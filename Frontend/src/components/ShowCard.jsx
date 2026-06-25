import { Link } from 'react-router-dom';
import { Card, Badge, ProgressBar } from 'react-bootstrap';
import { FaStar, FaPlay, FaPlus, FaMinus } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const statusColors = {
  watching: '#00d4aa',
  completed: '#7c5cfc',
  'on-hold': '#ffc107',
  dropped: '#ff4757',
  'plan-to-watch': '#54a0ff',
};

const statusLabels = {
  watching: 'Watching',
  completed: 'Completed',
  'on-hold': 'On Hold',
  dropped: 'Dropped',
  'plan-to-watch': 'Plan to Watch',
};

export default function ShowCard({ show }) {
  const { updateShowProgress } = useApp();
  const progress = show.episodes > 0 ? Math.round((show.watchedEpisodes / show.episodes) * 100) : 0;

  return (
    <Card className="show-card h-100">
      <div className="show-card-img-wrapper">
        <Card.Img variant="top" src={show.cover} alt={show.title} className="show-card-img" />
        <div className="show-card-overlay">
          <Link to={`/show/${show.id}`} className="show-card-play">
            <FaPlay />
          </Link>
        </div>
        <Badge
          className="show-card-status"
          style={{ backgroundColor: statusColors[show.status] || '#6c757d' }}
        >
          {statusLabels[show.status] || show.status}
        </Badge>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="show-card-title">
          <Link to={`/show/${show.id}`}>{show.title}</Link>
        </Card.Title>
        <div className="show-card-genres mb-2">
          {show.genre.slice(0, 3).map(g => (
            <Badge key={g} className="genre-badge">{g}</Badge>
          ))}
        </div>
        <div className="show-card-rating mb-2">
          <FaStar className="star-icon" />
          <span>{show.rating}</span>
        </div>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-muted">
              Ep {show.watchedEpisodes} / {show.episodes}
            </small>
            <small className="text-muted">{progress}%</small>
          </div>
          <ProgressBar
            now={progress}
            variant={progress === 100 ? 'success' : 'info'}
            className="show-progress"
          />
          <div className="show-card-actions mt-2">
            <button
              className="ep-btn"
              onClick={() => updateShowProgress(show.id, show.watchedEpisodes - 1)}
              disabled={show.watchedEpisodes <= 0}
              title="Decrease episode"
            >
              <FaMinus />
            </button>
            <button
              className="ep-btn"
              onClick={() => updateShowProgress(show.id, show.watchedEpisodes + 1)}
              disabled={show.watchedEpisodes >= show.episodes}
              title="Increase episode"
            >
              <FaPlus />
            </button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
