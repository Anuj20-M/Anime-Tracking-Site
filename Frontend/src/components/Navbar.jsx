import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Form, Badge } from 'react-bootstrap';
import { FaSun, FaMoon, FaBell, FaSearch, FaBars } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

export default function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user, reminders } = useApp();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/watchlist', label: 'Watchlist' },
    { path: '/clubs', label: 'Clubs' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/admin', label: 'Admin' },
  ];

  return (
    <BsNavbar
      expand="lg"
      fixed="top"
      className="app-navbar"
      variant={theme}
    >
      <Container fluid>
        <button className="sidebar-toggle me-2 d-lg-none" onClick={onToggleSidebar}>
          <FaBars />
        </button>
        <BsNavbar.Brand as={Link} to="/" className="brand-logo">
          <span className="brand-icon">🎬</span>
          <span className="brand-text">AniTracker</span>
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {navLinks.map(link => (
              <Nav.Link
                key={link.path}
                as={Link}
                to={link.path}
                className={location.pathname === link.path ? 'active' : ''}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <Form.Control
                type="search"
                placeholder="Search shows..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>

            <Link to="/watchlist" className="icon-btn position-relative" title="Reminders">
              <FaBell />
              {reminders.length > 0 && (
                <Badge bg="danger" pill className="notification-badge">
                  {reminders.length}
                </Badge>
              )}
            </Link>

            <div className="user-avatar" title={user.username}>
              {user.avatar}
            </div>
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
