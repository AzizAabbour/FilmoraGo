import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayIcon, ArrowRightIcon, StarFilledIcon } from '@radix-ui/react-icons';
import { VideoPlayer } from '../videos/VideoPlayer';
import { getVintagePosterFallback } from '../../utils/posterFallback';
import './HeroSection.css';

export function HeroSection({ movie }) {
  const [trailerOpen, setTrailerOpen] = useState(false);

  if (!movie) return null;

  return (
    <section className="rf-hero">
      <div
        className="rf-hero-backdrop"
        style={{
          backgroundImage: `url(${movie.backdrop || getVintagePosterFallback(movie.title, movie.year)})`,
        }}
      />
      <div className="rf-hero-vignette" />

      <div className="container rf-hero-content animate-fade-in">
        <div className="rf-hero-badge">
          <span>Featured Restoration</span>
          <span className="rf-hero-dot">•</span>
          <span>{movie.year}</span>
          <span className="rf-hero-dot">•</span>
          <span className="rf-hero-rating">
            <StarFilledIcon width={13} height={13} /> {movie.rating}
          </span>
        </div>

        <h1 className="rf-hero-title">{movie.title}</h1>

        <div className="rf-hero-genres">
          {(movie.genres || []).map((g) => (
            <span key={g} className="rf-genre-pill">
              {g}
            </span>
          ))}
        </div>

        <p className="rf-hero-desc">{movie.overview}</p>

        <div className="rf-hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setTrailerOpen(true)}
          >
            <PlayIcon width={16} height={16} /> Watch Trailer
          </button>
          <Link to="/catalog" className="btn btn-secondary">
            Explore Collection <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </div>

      <VideoPlayer
        open={trailerOpen}
        onOpenChange={setTrailerOpen}
        videoId={movie.youtubeTrailerId || 'BkL9l7qovsE'}
        title={`${movie.title} (${movie.year}) — Official Trailer`}
      />
    </section>
  );
}
