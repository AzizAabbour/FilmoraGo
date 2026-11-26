import { Link } from 'react-router-dom';
import { VideoIcon } from '@radix-ui/react-icons';
import './Footer.css';

export function Footer() {
  return (
    <footer className="rf-footer">
      <div className="film-strip-divider" />
      <div className="container rf-footer-grid">
        <div className="rf-footer-brand">
          <div className="rf-logo">
            <span className="rf-logo-icon">
              <VideoIcon width={20} height={20} />
            </span>
            <span className="rf-logo-title">RETROFLIX</span>
          </div>
          <p className="rf-footer-desc">
            A curated digital cinema archive and boutique film store dedicated to preserving
            and celebrating the golden age of motion pictures (1920s–1980s).
          </p>
        </div>

        <div className="rf-footer-col">
          <h4>Archive</h4>
          <Link to="/catalog">Movies Catalog</Link>
          <Link to="/videos">Video Library</Link>
          <Link to="/favorites">Personal Watchlist</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className="rf-footer-col">
          <h4>Heritage</h4>
          <Link to="/about">About RetroFlix</Link>
          <Link to="/catalog?genre=80">Film Noir</Link>
          <Link to="/catalog?genre=878">Vintage Sci-Fi</Link>
          <Link to="/catalog?genre=18">Golden Age Drama</Link>
        </div>
      </div>

      <div className="rf-footer-bottom">
        <div className="container rf-footer-bottom-inner">
          <span>© {new Date().getFullYear()} RetroFlix Classic Cinema Archive. All rights reserved.</span>
          <span className="rf-footer-tagline">Projected in 35mm Spirit</span>
        </div>
      </div>
    </footer>
  );
}
