import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaPlay, FaStar, FaArrowRight, FaFire, FaClock } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { shows } = useApp();

  const trending = [...shows].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const watching = shows.filter(s => s.status === 'watching');
  const recentlyCompleted = shows.filter(s => s.status === 'completed').slice(0, 4);

  return (
    <div className="page-home">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-bg" />
        <Container className="hero-content">
          <div className="hero-badge"><FaFire /> Hot This Season</div>
          <h1 className="hero-title">Track Your Anime &<br />TV Series Journey</h1>
          <p className="hero-subtitle">
            Manage your watchlist, discover new shows, and connect with fans around the world.
          </p>
          <div className="hero-actions">
            <Link to="/watchlist" className="btn btn-gradient btn-lg">
              <FaPlay className="me-2" /> Browse Watchlist
            </Link>
            <Link to="/clubs" className="btn btn-outline-light btn-lg">
              Join Community
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{shows.length}</strong>
              <span>Shows</span>
            </div>
            <div className="hero-stat">
              <strong>{shows.reduce((sum, s) => sum + s.watchedEpisodes, 0)}</strong>
              <span>Episodes Watched</span>
            </div>
            <div className="hero-stat">
              <strong>{Math.round(shows.reduce((sum, s) => sum + s.watchedEpisodes * 24, 0) / 60)}h</strong>
              <span>Time Spent</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Trending Shows */}
      <section className="section-block">
        <Container>
          <div className="section-header">
            <h2><FaFire className="me-2 text-danger" />Trending Shows</h2>
            <Link to="/watchlist" className="see-all">
              See All <FaArrowRight />
            </Link>
          </div>
          <Row className="g-3">
            {trending.map((show, idx) => (
              <Col key={show.id} xs={6} md={4} lg>
                <Link to={`/show/${show.id}`} className="trending-card">
                  <div className="trending-rank">#{idx + 1}</div>
                  <img src={show.cover} alt={show.title} className="trending-img" />
                  <div className="trending-info">
                    <h6>{show.title}</h6>
                    <div className="d-flex align-items-center gap-1">
                      <FaStar className="star-icon" />
                      <span>{show.rating}</span>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Currently Watching */}
      {watching.length > 0 && (
        <section className="section-block">
          <Container>
            <div className="section-header">
              <h2><FaPlay className="me-2 text-success" />Continue Watching</h2>
              <Link to="/watchlist?status=watching" className="see-all">
                See All <FaArrowRight />
              </Link>
            </div>
            <Row className="g-3">
              {watching.map(show => {
                const pct = Math.round((show.watchedEpisodes / show.episodes) * 100);
                return (
                  <Col key={show.id} xs={12} sm={6} lg={3}>
                    <Link to={`/show/${show.id}`}>
                      <Card className="continue-card">
                        <div className="continue-img-wrap">
                          <Card.Img src={show.cover} className="continue-img" />
                        </div>
                        <Card.Body>
                          <Card.Title className="continue-title">{show.title}</Card.Title>
                          <div className="d-flex justify-content-between mb-1">
                            <small>Ep {show.watchedEpisodes}/{show.episodes}</small>
                            <small>{pct}%</small>
                          </div>
                          <div className="progress continue-progress">
                            <div className="progress-bar" style={{ width: `${pct}%` }} />
                          </div>
                        </Card.Body>
                      </Card>
                    </Link>
                  </Col>
                );
              })}
            </Row>
          </Container>
        </section>
      )}

      {/* Recently Completed */}
      {recentlyCompleted.length > 0 && (
        <section className="section-block">
          <Container>
            <div className="section-header">
              <h2><FaClock className="me-2" style={{ color: '#7c5cfc' }} />Recently Completed</h2>
            </div>
            <Row className="g-3">
              {recentlyCompleted.map(show => (
                <Col key={show.id} xs={6} md={3}>
                  <Link to={`/show/${show.id}`} className="completed-card">
                    <img src={show.cover} alt={show.title} className="completed-img" />
                    <div className="completed-overlay">
                      <Badge bg="success">✓ Completed</Badge>
                      <h6>{show.title}</h6>
                      <div className="d-flex align-items-center gap-1">
                        <FaStar className="star-icon" />{show.rating}
                      </div>
                    </div>
                  </Link>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}
    </div>
  );
}
