import { HeartIcon, HeartFilledIcon } from '@radix-ui/react-icons';
import { useFavorites } from '../../context/FavoritesContext';
import { useToast } from '../../context/ToastContext';

export function FavoriteButton({ movie, className = '', size = 18 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const active = isFavorite(movie.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
    showToast(
      active ? 'Removed from Watchlist' : 'Added to Watchlist',
      movie.title
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rf-fav-btn ${active ? 'active' : ''} ${className}`}
      aria-label={active ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
      title={active ? 'Remove from Favorites' : 'Add to Favorites'}
    >
      {active ? <HeartFilledIcon width={size} height={size} /> : <HeartIcon width={size} height={size} />}
    </button>
  );
}
