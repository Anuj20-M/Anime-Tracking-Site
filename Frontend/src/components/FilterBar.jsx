import { Form, Row, Col } from 'react-bootstrap';

const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural', 'Thriller', 'School', 'Historical', 'Crime', 'Superhero', 'Martial Arts', 'Post-Apocalyptic'];
const languages = ['Japanese', 'English'];
const years = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

export default function FilterBar({ filters, onFilterChange }) {
  const handleChange = (key, value) => onFilterChange({ ...filters, [key]: value });

  return (
    <div className="filter-bar">
      <Row className="g-2 align-items-end">
        <Col xs={12} sm={6} md={3}>
          <Form.Group>
            <Form.Label className="filter-label">Genre</Form.Label>
            <Form.Select
              value={filters.genre || ''}
              onChange={e => handleChange('genre', e.target.value)}
              className="filter-select"
            >
              <option value="">All Genres</option>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} md={3}>
          <Form.Group>
            <Form.Label className="filter-label">Language</Form.Label>
            <Form.Select
              value={filters.language || ''}
              onChange={e => handleChange('language', e.target.value)}
              className="filter-select"
            >
              <option value="">All Languages</option>
              {languages.map(l => <option key={l} value={l}>{l}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} md={3}>
          <Form.Group>
            <Form.Label className="filter-label">Year</Form.Label>
            <Form.Select
              value={filters.year || ''}
              onChange={e => handleChange('year', e.target.value)}
              className="filter-select"
            >
              <option value="">All Years</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12} sm={6} md={3}>
          <Form.Group>
            <Form.Label className="filter-label">Search</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search by title..."
              value={filters.search || ''}
              onChange={e => handleChange('search', e.target.value)}
              className="filter-input"
            />
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}
