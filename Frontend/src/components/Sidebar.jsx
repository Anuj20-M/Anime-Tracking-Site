import { NavLink } from 'react-router-dom';
import { FaHome, FaList, FaPlay, FaCheckCircle, FaPause, FaTimesCircle, FaClock, FaUsers, FaChartBar, FaCog } from 'react-icons/fa';

const categories = [
  { path: '/watchlist', label: 'All Shows', icon: <FaList />, filter: 'all' },
  { path: '/watchlist?status=watching', label: 'Watching', icon: <FaPlay />, filter: 'watching' },
  { path: '/watchlist?status=completed', label: 'Completed', icon: <FaCheckCircle />, filter: 'completed' },
  { path: '/watchlist?status=on-hold', label: 'On Hold', icon: <FaPause />, filter: 'on-hold' },
  { path: '/watchlist?status=dropped', label: 'Dropped', icon: <FaTimesCircle />, filter: 'dropped' },
  { path: '/watchlist?status=plan-to-watch', label: 'Plan to Watch', icon: <FaClock />, filter: 'plan-to-watch' },
];

const navItems = [
  { path: '/', label: 'Home', icon: <FaHome /> },
  { path: '/clubs', label: 'Clubs', icon: <FaUsers /> },
  { path: '/analytics', label: 'Analytics', icon: <FaChartBar /> },
  { path: '/admin', label: 'Admin', icon: <FaCog /> },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay d-lg-none" onClick={onClose} />}
      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-section">
          <h6 className="sidebar-heading">Navigation</h6>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="sidebar-section">
          <h6 className="sidebar-heading">Watchlist</h6>
          {categories.map(cat => (
            <NavLink
              key={cat.filter}
              to={cat.path}
              className="sidebar-link"
              onClick={onClose}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </NavLink>
          ))}
        </div>
      </aside>
    </>
  );
}
