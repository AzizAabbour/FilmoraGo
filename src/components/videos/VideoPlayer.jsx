import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';
import './VideoPlayer.css';

export function VideoPlayer({ open, onOpenChange, videoId, title }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="rf-video-overlay" />
        <Dialog.Content className="rf-video-modal">
          <div className="rf-video-header">
            <Dialog.Title className="rf-video-title">{title || 'Screening Room'}</Dialog.Title>
            <Dialog.Close asChild>
              <button className="rf-video-close" aria-label="Close video">
                <Cross2Icon width={18} height={18} />
              </button>
            </Dialog.Close>
          </div>
          <div className="rf-video-frame-wrap">
            {videoId ? (
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                title={title || 'Video player'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="rf-video-unavailable">
                No playable trailer available for this title.
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
