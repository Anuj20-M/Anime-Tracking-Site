import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Nav, Badge } from 'react-bootstrap';
import { FaShareAlt, FaList, FaPlay, FaCheckCircle, FaPause, FaTimesCircle, FaClock } from 'react-icons/fa';
import ShowCard from '../components/ShowCard';
import FilterBar from '../components/FilterBar';
import ShareModal from '../components/ShareModal';
import { useApp } from '../context/AppContext';

const tabs = [
  { key: 'all', label: 'All', icon: <FaList /> },
  { key: 'watching', label: 'Watching', icon: <FaPlay /> },
  { key: 'completed', label: 'Completed', icon: <FaCheckCircle /> },
  { key: 'on-hold', label: 'On Hold', icon: <FaPause /> },
  { key: 'dropped', label: 'Dropped', icon: <FaTimesCircle /> },
  { key: 'plan-to-watch', label: 'Plan to Watch', icon: <FaClock /> },
];

export default function Watchlist() {
  const { shows } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status') || 'all';
  const [activeTab, setActiveTab] = useState(initialStatus);
  const [filters, setFilters] = useState({ genre: '', language: '', year: '', search: '' });
  const [showShare, setShowShare] = useState(false);

  const handleTabChange = (key) => {
    setActiveTab(key);
    if (key === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ status: key });
    }
  };

  const filteredShows = useMemo(() => {
    return shows.filter(show => {
      if (activeTab !== 'all' && show.status !== activeTab) return false;
      if (filters.genre && !show.genre.includes(filters.genre)) return false;
      if (filters.language && show.language !== filters.language) return false;
      if (filters.year && show.year.toString() !== filters.year) return false;
      if (filters.search && !show.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });
  }, [shows, activeTab, filters]);

  const getCounts = (status) => shows.filter(s => status === 'all' ? true : s.status === status).length;

  return (
    <Container fluid className="page-watchlist">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="page-title">My Watchlist</h2>
        <button className="btn btn-gradient" onClick={() => setShowShare(true)}>
          <FaShareAlt className="me-2" /> Share List
        </button>
      </div>

      <Nav variant="pills" className="watchlist-tabs mb-4">
        {tabs.map(tab => (
          <Nav.Item key={tab.key}>
            <Nav.Link
              active={activeTab === tab.key}
              onClick={() => handleTabChange(tab.key)}
              className="tab-link"
            >
              {tab.icon}
              <span className="ms-1 d-none d-md-inline">{tab.label}</span>
              <Badge className="tab-count ms-1">{getCounts(tab.key)}</Badge>
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      <FilterBar filters={filters} onFilterChange={setFilters} />

      {filters.genre || filters.language || filters.year || filters.search ? (
        <div className="active-filters mt-2 mb-3">
          {filters.genre && (
            <Badge className="filter-chip" onClick={() => setFilters(f => ({ ...f, genre: '' }))}>
              {filters.genre} ✕
            </Badge>
          )}
          {filters.language && (
            <Badge className="filter-chip" onClick={() => setFilters(f => ({ ...f, language: '' }))}>
              {filters.language} ✕
            </Badge>
          )}
          {filters.year && (
            <Badge className="filter-chip" onClick={() => setFilters(f => ({ ...f, year: '' }))}>
              {filters.year} ✕
            </Badge>
          )}
          {filters.search && (
            <Badge className="filter-chip" onClick={() => setFilters(f => ({ ...f, search: '' }))}>
              "{filters.search}" ✕
            </Badge>
          )}
        </div>
      ) : null}

      <Row className="g-4 mt-2">
        {filteredShows.length > 0 ? (
          filteredShows.map(show => (
            <Col key={show.id} xs={12} sm={6} md={4} lg={3}>
              <ShowCard show={show} />
            </Col>
          ))
        ) : (
          <Col>
            <div className="empty-state">
              <h4>No shows found</h4>
              <p className="text-muted">Try adjusting your filters or adding more shows.</p>
            </div>
          </Col>
        )}
      </Row>

      <ShareModal show={showShare} onHide={() => setShowShare(false)} />
    </Container>
  );
}
