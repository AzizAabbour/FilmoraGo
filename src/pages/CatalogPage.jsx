import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/ui/SearchBar';
import { MovieGrid } from '../components/movies/MovieGrid';
import { MovieGridSkeleton } from '../components/ui/LoadingSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { fetchClassicMovies } from '../services/tmdbService';
import { CLASSIC_GENRES } from '../utils/classicMoviesData';
import './CatalogPage.css';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [genreId, setGenreId] = useState(searchParams.get('genre') || '');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const paramGenre = searchParams.get('genre') || '';
    setGenreId(paramGenre);
  }, [searchParams]);

  const loadCatalog = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchClassicMovies({ page, genreId, sortBy, query });
      setMovies(data.results);
      setTotalPages(data.totalPages);
    } catch {
      setError('Failed to load the movie catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCatalog();
    }, 250);
    return () => clearTimeout(timer);
  }, [page, genreId, sortBy, query]);

  const handleGenreChange = (id) => {
    setPage(1);
    setGenreId(id);
    if (id) setSearchParams({ genre: id });
    else setSearchParams({});
  };

  return (
    <div className="container rf-catalog-page animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="section-title">Movies Catalog</h1>
          <p className="section-subtitle">
            Browse our curated collection of classic cinema (1920s–1980s)
          </p>
        </div>
      </div>

      <div className="rf-catalog-controls">
        <SearchBar value={query} onChange={(val) => { setPage(1); setQuery(val); }} />

        <div className="rf-catalog-selects">
          <select
            className="rf-select"
            value={genreId}
            onChange={(e) => handleGenreChange(e.target.value)}
            aria-label="Filter by genre"
          >
            <option value="">All Genres</option>
            {CLASSIC_GENRES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>

          <select
            className="rf-select"
            value={sortBy}
            onChange={(e) => { setPage(1); setSortBy(e.target.value); }}
            aria-label="Sort movies"
          >
            <option value="popularity.desc">Most Popular</option>
            <option value="release_date.desc">Newest Classics</option>
            <option value="release_date.asc">Oldest Classics</option>
            <option value="price.asc">Price: Low to High</option>
            <option value="price.desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <MovieGridSkeleton count={8} />
      ) : error ? (
        <ErrorState description={error} onRetry={loadCatalog} />
      ) : movies.length === 0 ? (
        <EmptyState
          title="No Films Found"
          description="No classic films matched your current search or genre filter."
          action={
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuery('');
                handleGenreChange('');
              }}
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <>
          <MovieGrid movies={movies} />
          {totalPages > 1 && (
            <div className="rf-pagination">
              <button
                className="btn btn-secondary btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span className="rf-page-info">
                Page {page} of {totalPages}
              </span>
              <button
                className="btn btn-secondary btn-sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
