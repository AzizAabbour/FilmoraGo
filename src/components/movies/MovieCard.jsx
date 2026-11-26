import { Link } from 'react-router-dom';
import { StarFilledIcon, PlusIcon } from '@radix-ui/react-icons';
import { FavoriteButton } from '../ui/FavoriteButton';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { getVintagePosterFallback } from '../../utils/posterFallback';
import './MovieCard.css';

export function MovieCard({ movie }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(movie, 1);
    showToast('Added to Cart', `${movie.title} (${movie.year}) — $${movie.price.toFixed(2)}`);
  };

  return (
    <article className="rf-movie-card animate-fade-in">
      <Link to={`/movie/${movie.id}`} className="rf-movie-poster-wrap">
        <img
          src={movie.poster}
          alt={`${movie.title} (${movie.year}) poster`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = getVintagePosterFallback(movie.title, movie.year);
          }}
        />
        <div className="rf-movie-overlay">
          <span className="rf-movie-rating">
            <StarFilledIcon width={14} height={14} /> {movie.rating}
          </span>
          <FavoriteButton movie={movie} className="rf-card-fav" />
        </div>
      </Link>

      <div className="rf-movie-info">
        <div className="rf-movie-meta">
          <span className="rf-movie-year">{movie.year}</span>
          <span className="rf-movie-genre">{movie.genres?.[0] || 'Classic'}</span>
        </div>
        <Link to={`/movie/${movie.id}`} className="rf-movie-title">
          {movie.title}
        </Link>
        <div className="rf-movie-footer">
          <span className="rf-movie-price">${movie.price.toFixed(2)}</span>
          <button
            type="button"
            className="rf-add-btn"
            onClick={handleAddToCart}
            aria-label={`Add ${movie.title} to cart`}
          >
            <PlusIcon width={14} height={14} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
