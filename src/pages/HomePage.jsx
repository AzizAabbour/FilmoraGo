import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/movies/HeroSection';
import { MovieCarousel } from '../components/movies/MovieCarousel';
import { NewsletterForm } from '../components/layout/NewsletterForm';
import { MovieGridSkeleton } from '../components/ui/LoadingSkeleton';
import { ErrorState } from '../components/ui/ErrorState';
import { fetchClassicMovies } from '../services/tmdbService';
import { CLASSIC_GENRES } from '../utils/classicMoviesData';
import './HomePage.css';

export function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const { results } = await fetchClassicMovies({ sortBy: 'popularity.desc' });
      setMovies(results);
    } catch {
      setError('Unable to load the classic cinema archive.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: 40 }}>
        <MovieGridSkeleton count={8} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <ErrorState description={error} onRetry={loadMovies} />
      </div>
    );
  }

  const featured = movies[0];
  const trending = movies.slice(0, 8);
  const recentlyAdded = [...movies].sort((a, b) => b.year - a.year).slice(0, 8);
  const classicCollection = movies.filter((m) => m.year < 1965).slice(0, 8);
  const recommended = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <div className="rf-home">
      <HeroSection movie={featured} />

      <MovieCarousel
        title="Trending Classics"
        subtitle="Most sought-after restorations in our vault this week"
        movies={trending}
      />

      <MovieCarousel
        title="Recently Added"
        subtitle="Freshly mastered prints from the 1920s–1980s"
        movies={recentlyAdded}
      />

      <section className="rf-categories container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Categories</h2>
            <p className="section-subtitle">Explore cinema by its defining movements and genres</p>
          </div>
          <Link to="/catalog" className="btn btn-secondary btn-sm">
            View Full Catalog
          </Link>
        </div>
        <div className="rf-category-grid">
          {CLASSIC_GENRES.slice(0, 6).map((genre) => (
            <Link
              key={genre.id}
              to={`/catalog?genre=${genre.id}`}
              className="rf-category-card"
            >
              <span className="rf-category-name">{genre.name}</span>
              <span className="rf-category-cta">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <MovieCarousel
        title="Classic Cinema Collection"
        subtitle="Golden Age masterpieces from 1927 to 1964"
        movies={classicCollection}
      />

      <MovieCarousel
        title="Recommended for You"
        subtitle="Critically acclaimed essentials rated highest by cinephiles"
        movies={recommended}
      />

      <NewsletterForm />
    </div>
  );
}
