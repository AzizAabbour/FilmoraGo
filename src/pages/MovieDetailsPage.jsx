import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PlayIcon, StarFilledIcon, BackpackIcon } from '@radix-ui/react-icons';
import { fetchMovieDetails } from '../services/tmdbService';
import { fetchTrailerForMovie } from '../services/youtubeService';
import { searchMovieImages } from '../services/googleSearchService';
import { FavoriteButton } from '../components/ui/FavoriteButton';
import { MovieCarousel } from '../components/movies/MovieCarousel';
import { VideoPlayer } from '../components/videos/VideoPlayer';
import { MovieGridSkeleton } from '../components/ui/LoadingSkeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getVintagePosterFallback } from '../utils/posterFallback';
import './MovieDetailsPage.css';

const SAMPLE_REVIEWS = [
  {
    author: 'Eleanor Vance',
    rating: 5,
    text: 'An immaculate 4K restoration. The chiaroscuro lighting and grain structure feel like sitting in a 1940s palace theater.',
  },
  {
    author: 'Arthur Pendelton',
    rating: 5,
    text: 'Essential viewing for any student of classic cinema. Packaging and archival notes are top-tier.',
  },
];

export function MovieDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [movie, setMovie] = useState(null);
  const [trailerId, setTrailerId] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMovieDetails(id);
        if (!data) {
          if (active) setError('Movie not found in the RetroFlix archive.');
          return;
        }
        if (active) {
          setMovie(data);
          setTrailerId(data.youtubeTrailerId);
        }

        if (!data.youtubeTrailerId) {
          const ytId = await fetchTrailerForMovie(data.title, data.year);
          if (active && ytId) setTrailerId(ytId);
        }

        const { images } = await searchMovieImages(data.title, data.year, 4);
        if (active) setGallery(images);
      } catch {
        if (active) setError('Unable to load movie details.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: 48 }}>
        <MovieGridSkeleton count={4} />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container">
        <ErrorState description={error || 'Film not found.'} />
      </div>
    );
  }

  return (
    <div className="rf-details-page animate-fade-in">
      <div className="container rf-details-hero">
        <div className="rf-details-poster">
          <img
            src={movie.poster}
            alt={movie.title}
            onError={(e) => {
              e.currentTarget.src = getVintagePosterFallback(movie.title, movie.year);
            }}
          />
        </div>

        <div className="rf-details-info">
          <div className="rf-details-meta">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <span>•</span>
            <span className="rf-details-rating">
              <StarFilledIcon width={15} height={15} /> {movie.rating} / 10
            </span>
          </div>

          <h1 className="rf-details-title">{movie.title}</h1>

          <div className="rf-hero-genres">
            {(movie.genres || []).map((g) => (
              <span key={g} className="rf-genre-pill">
                {g}
              </span>
            ))}
          </div>

          <p className="rf-details-overview">{movie.overview}</p>

          <div className="rf-details-credits">
            <div>
              <strong>Director:</strong> {movie.director}
            </div>
            {movie.cast?.length > 0 && (
              <div>
                <strong>Starring:</strong> {movie.cast.join(', ')}
              </div>
            )}
          </div>

          <div className="rf-details-purchase">
            <div className="rf-details-price">${movie.price.toFixed(2)}</div>
            <div className="rf-details-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  addToCart(movie, 1);
                  showToast('Added to Cart', `${movie.title} (${movie.year})`);
                }}
              >
                <BackpackIcon width={16} height={16} /> Add to Cart
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setTrailerOpen(true)}
              >
                <PlayIcon width={16} height={16} /> Watch Trailer
              </button>
              <FavoriteButton movie={movie} size={20} />
            </div>
          </div>
        </div>
      </div>

      {gallery.length > 0 && (
        <section className="container rf-details-section">
          <div className="section-header">
            <h2 className="section-title">Archival Gallery</h2>
          </div>
          <div className="rf-gallery-grid">
            {gallery.map((img, i) => (
              <div key={i} className="rf-gallery-item">
                <img
                  src={img.url}
                  alt={img.title || movie.title}
                  onError={(e) => {
                    e.currentTarget.src = getVintagePosterFallback(movie.title, movie.year);
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container rf-details-section">
        <div className="section-header">
          <h2 className="section-title">Cinephile Reviews</h2>
        </div>
        <div className="rf-reviews-grid">
          {SAMPLE_REVIEWS.map((rev, i) => (
            <div key={i} className="rf-review-card">
              <div className="rf-review-header">
                <strong>{rev.author}</strong>
                <span className="rf-details-rating">
                  <StarFilledIcon width={14} height={14} /> {rev.rating}.0
                </span>
              </div>
              <p>{rev.text}</p>
            </div>
          ))}
        </div>
      </section>

      {movie.related?.length > 0 && (
        <MovieCarousel
          title="Related Classics"
          subtitle="More restored titles you may appreciate"
          movies={movie.related}
        />
      )}

      <VideoPlayer
        open={trailerOpen}
        onOpenChange={setTrailerOpen}
        videoId={trailerId}
        title={`${movie.title} (${movie.year}) — Trailer`}
      />
    </div>
  );
}
