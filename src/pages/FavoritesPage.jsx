import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { MovieGrid } from '../components/movies/MovieGrid';
import { EmptyState } from '../components/ui/EmptyState';

export function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="container animate-fade-in" style={{ paddingTop: 40 }}>
      <div className="section-header">
        <div>
          <h1 className="section-title">Personal Watchlist</h1>
          <p className="section-subtitle">
            Your curated selection of timeless cinema classics
          </p>
        </div>
        {favorites.length > 0 && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={clearFavorites}>
            Clear Watchlist
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="Your Watchlist is Empty"
          description="Save your favorite classic films while browsing the archive."
          action={
            <Link to="/catalog" className="btn btn-primary">
              Explore Classics
            </Link>
          }
        />
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </div>
  );
}
