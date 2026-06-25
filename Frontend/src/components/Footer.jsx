import { FaGithub, FaTwitter, FaDiscord } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="brand-icon">🎬</span>
          <span>AniTracker</span>
          <span className="footer-divider">|</span>
          <span className="footer-copy">&copy; {new Date().getFullYear()}</span>
        </div>
        <div className="footer-links">
          <a href="#" title="GitHub"><FaGithub /></a>
          <a href="#" title="Twitter"><FaTwitter /></a>
          <a href="#" title="Discord"><FaDiscord /></a>
        </div>
      </div>
    </footer>
  );
}
