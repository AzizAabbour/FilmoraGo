import { ExclamationTriangleIcon } from '@radix-ui/react-icons';
import './States.css';

export function ErrorState({
  title = 'Projection Interrupted',
  description = 'We encountered an issue loading this content.',
  onRetry,
}) {
  return (
    <div className="rf-state-box error">
      <div className="rf-state-icon">
        <ExclamationTriangleIcon width={32} height={32} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {onRetry && (
        <div className="rf-state-action">
          <button className="btn btn-secondary btn-sm" onClick={onRetry}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
