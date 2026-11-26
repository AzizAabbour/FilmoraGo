import { MovieCard } from './MovieCard';
import './MovieGrid.css';

export function MovieGrid({ movies }) {
  return (
    <div className="rf-movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
