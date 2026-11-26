import { Link } from 'react-router-dom';
import './AboutPage.css';

export function AboutPage() {
  return (
    <div className="container rf-about-page animate-fade-in">
      <div className="rf-about-hero">
        <span className="rf-newsletter-eyebrow">Our Heritage • Est. 1927</span>
        <h1>Preserving the Golden Age of Cinema</h1>
        <p>
          RetroFlix was born from a simple conviction: the artistry of classic cinema—from
          the silent expressionism of the 1920s to the neon-noir of the 1980s—deserves a
          sanctuary worthy of its legacy.
        </p>
      </div>

      <div className="rf-about-grid">
        <div className="rf-about-card">
          <h3>Archival Curation</h3>
          <p>
            Every title in our catalog is selected for its historical significance,
            cinematography, and enduring cultural impact.
          </p>
        </div>
        <div className="rf-about-card">
          <h3>Restored Editions</h3>
          <p>
            We celebrate 4K and 70mm restorations that honor original film grain,
            aspect ratios, and theatrical soundscapes.
          </p>
        </div>
        <div className="rf-about-card">
          <h3>The Screening Room</h3>
          <p>
            Our Video Library brings together original theatrical trailers, rare
            documentaries, and behind-the-scenes reels.
          </p>
        </div>
      </div>

      <div className="rf-about-cta">
        <Link to="/catalog" className="btn btn-primary">
          Enter the Archive
        </Link>
      </div>
    </div>
  );
}
