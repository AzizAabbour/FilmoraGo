import './LoadingSkeleton.css';

export function MovieCardSkeleton() {
  return (
    <div className="rf-skeleton-card">
      <div className="rf-skeleton-poster skeleton-shimmer" />
      <div className="rf-skeleton-body">
        <div className="rf-skeleton-line lg skeleton-shimmer" />
        <div className="rf-skeleton-line sm skeleton-shimmer" />
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 8 }) {
  return (
    <div className="rf-skeleton-grid">
      {Array.from({ length: count }).map((_, idx) => (
        <MovieCardSkeleton key={idx} />
      ))}
    </div>
  );
}
