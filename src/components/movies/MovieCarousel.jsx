import { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { MovieCard } from './MovieCard';
import './MovieCarousel.css';

export function MovieCarousel({ title, subtitle, movies }) {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    if (!trackRef.current) return;
    const amount = dir === 'left' ? -520 : 520;
    trackRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="rf-carousel-section container">
      <div className="section-header">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        <div className="rf-carousel-controls">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="rf-carousel-btn"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeftIcon width={20} height={20} />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            className="rf-carousel-btn"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRightIcon width={20} height={20} />
          </button>
        </div>
      </div>

      <div className="rf-carousel-track" ref={trackRef}>
        {movies.map((movie) => (
          <div className="rf-carousel-item" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}
