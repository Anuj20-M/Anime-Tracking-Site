import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaFilm, FaTv, FaClock, FaStar, FaChartPie } from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { useApp } from '../context/AppContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const chartColors = [
  '#7c5cfc', '#00d4aa', '#ff4757', '#ffc107', '#54a0ff',
  '#ff6b81', '#a55eea', '#26de81', '#fd9644', '#45aaf2',
];

export default function Analytics() {
  const { shows, user } = useApp();

  const totalEpisodes = shows.reduce((s, sh) => s + sh.watchedEpisodes, 0);
  const totalHours = Math.round(totalEpisodes * 24 / 60);
  const avgRating = (shows.reduce((s, sh) => s + sh.rating, 0) / shows.length).toFixed(1);
  const completedCount = shows.filter(s => s.status === 'completed').length;

  // Genre distribution
  const genreMap = {};
  shows.forEach(s => s.genre.forEach(g => { genreMap[g] = (genreMap[g] || 0) + 1; }));
  const genreLabels = Object.keys(genreMap);
  const genreValues = Object.values(genreMap);

  const genreData = {
    labels: genreLabels,
    datasets: [{
      data: genreValues,
      backgroundColor: chartColors.slice(0, genreLabels.length),
      borderWidth: 0,
    }],
  };

  // Episodes per show (bar)
  const barData = {
    labels: shows.map(s => s.title.length > 15 ? s.title.substring(0, 15) + '...' : s.title),
    datasets: [
      {
        label: 'Watched',
        data: shows.map(s => s.watchedEpisodes),
        backgroundColor: '#7c5cfccc',
        borderRadius: 6,
      },
      {
        label: 'Total',
        data: shows.map(s => s.episodes),
        backgroundColor: '#ffffff22',
        borderRadius: 6,
      },
    ],
  };

  // Watch activity over time (line)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const watchHistory = user.watchHistory || [];
  const monthlyData = months.map((_, i) => {
    return watchHistory
      .filter(h => {
        const d = new Date(h.date);
        return d.getMonth() === i;
      })
      .reduce((s, h) => s + h.episodesWatched, 0);
  });

  const lineData = {
    labels: months,
    datasets: [{
      label: 'Episodes Watched',
      data: monthlyData,
      borderColor: '#00d4aa',
      backgroundColor: 'rgba(0, 212, 170, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#00d4aa',
      pointBorderWidth: 2,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#ccc', font: { family: "'Inter', sans-serif" } },
      },
    },
    scales: {
      x: {
        ticks: { color: '#999' },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
      y: {
        ticks: { color: '#999' },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#ccc', padding: 12, font: { family: "'Inter', sans-serif", size: 11 } },
      },
    },
  };

  return (
    <Container fluid className="page-analytics">
      <h2 className="page-title mb-4"><FaChartPie className="me-2" />Analytics Dashboard</h2>

      {/* Stat Cards */}
      <Row className="g-3 mb-4">
        {[
          { icon: <FaFilm />, label: 'Total Shows', value: shows.length, color: '#7c5cfc' },
          { icon: <FaTv />, label: 'Episodes Watched', value: totalEpisodes, color: '#00d4aa' },
          { icon: <FaClock />, label: 'Hours Spent', value: `${totalHours}h`, color: '#ff4757' },
          { icon: <FaStar />, label: 'Avg Rating', value: avgRating, color: '#ffc107' },
        ].map((stat, i) => (
          <Col key={i} xs={6} lg={3}>
            <Card className="stat-card" style={{ borderColor: stat.color }}>
              <Card.Body className="d-flex align-items-center gap-3">
                <div className="stat-icon" style={{ backgroundColor: stat.color + '22', color: stat.color }}>
                  {stat.icon}
                </div>
                <div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts */}
      <Row className="g-4">
        <Col xs={12} lg={8}>
          <Card className="chart-card">
            <Card.Body>
              <h5>Episodes Per Show</h5>
              <div style={{ height: 350 }}>
                <Bar data={barData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} lg={4}>
          <Card className="chart-card">
            <Card.Body>
              <h5>Genre Distribution</h5>
              <div style={{ height: 350 }}>
                <Doughnut data={genreData} options={doughnutOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mt-2">
        <Col xs={12}>
          <Card className="chart-card">
            <Card.Body>
              <h5>Watch Activity Over Time</h5>
              <div style={{ height: 300 }}>
                <Line data={lineData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Completion Stats */}
      <Row className="g-4 mt-2">
        <Col xs={12} md={6}>
          <Card className="chart-card">
            <Card.Body>
              <h5>Watchlist Breakdown</h5>
              <div className="breakdown-list">
                {[
                  { label: 'Watching', count: shows.filter(s => s.status === 'watching').length, color: '#00d4aa' },
                  { label: 'Completed', count: completedCount, color: '#7c5cfc' },
                  { label: 'On Hold', count: shows.filter(s => s.status === 'on-hold').length, color: '#ffc107' },
                  { label: 'Dropped', count: shows.filter(s => s.status === 'dropped').length, color: '#ff4757' },
                  { label: 'Plan to Watch', count: shows.filter(s => s.status === 'plan-to-watch').length, color: '#54a0ff' },
                ].map((item, i) => (
                  <div key={i} className="breakdown-item">
                    <div className="d-flex align-items-center gap-2">
                      <div className="breakdown-dot" style={{ backgroundColor: item.color }} />
                      <span>{item.label}</span>
                    </div>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card className="chart-card">
            <Card.Body>
              <h5>Top Rated in Your List</h5>
              <div className="top-rated-list">
                {[...shows].sort((a, b) => b.rating - a.rating).slice(0, 5).map((show, i) => (
                  <div key={show.id} className="top-rated-item">
                    <span className="top-rank">#{i + 1}</span>
                    <img src={show.cover} alt={show.title} className="top-rated-img" />
                    <div className="flex-grow-1">
                      <div className="fw-bold">{show.title}</div>
                      <small className="text-muted">{show.genre.slice(0, 2).join(', ')}</small>
                    </div>
                    <Badge className="rating-badge"><FaStar className="me-1" />{show.rating}</Badge>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
