import { VideoIcon } from '@radix-ui/react-icons';
import './States.css';

export function EmptyState({
  title = 'Nothing in the Reel',
  description = 'Try adjusting your search or exploring our classic cinema archive.',
  action,
}) {
  return (
    <div className="rf-state-box">
      <div className="rf-state-icon">
        <VideoIcon width={32} height={32} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="rf-state-action">{action}</div>}
    </div>
  );
}
