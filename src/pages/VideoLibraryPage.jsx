import { useEffect, useState } from 'react';
import { PlayIcon } from '@radix-ui/react-icons';
import { searchYouTubeVideos } from '../services/youtubeService';
import { VideoPlayer } from '../components/videos/VideoPlayer';
import { SearchBar } from '../components/ui/SearchBar';
import { MovieGridSkeleton } from '../components/ui/LoadingSkeleton';
import './VideoLibraryPage.css';

const VIDEO_COLLECTIONS = [
  { label: 'All', query: 'classic cinema trailer' },
  { label: 'Trailers', query: 'classic movie official trailer' },
  { label: 'Documentaries', query: 'classic hollywood documentary' },
  { label: 'Behind the Scenes', query: 'classic film behind the scenes' },
  { label: 'Short Films', query: 'silent era short film' },
];

export function VideoLibraryPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const loadVideos = async (q) => {
    setLoading(true);
    const { videos: results } = await searchYouTubeVideos(q, 9);
    setVideos(results);
    setLoading(false);
  };

  useEffect(() => {
    const col = VIDEO_COLLECTIONS.find((c) => c.label === activeTab);
    const q = searchQuery.trim() || col?.query || 'classic cinema';
    const timer = setTimeout(() => loadVideos(q), 250);
    return () => clearTimeout(timer);
  }, [activeTab, searchQuery]);

  return (
    <div className="container rf-videos-page animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="section-title">Video Library</h1>
          <p className="section-subtitle">
            Archival trailers, classic documentaries, short films &amp; behind-the-scenes reels
          </p>
        </div>
      </div>

      <div className="rf-videos-toolbar">
        <div className="rf-video-tabs">
          {VIDEO_COLLECTIONS.map((col) => (
            <button
              key={col.label}
              type="button"
              className={`rf-tab-btn ${activeTab === col.label ? 'active' : ''}`}
              onClick={() => setActiveTab(col.label)}
            >
              {col.label}
            </button>
          ))}
        </div>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search trailers, documentaries..."
        />
      </div>

      {loading ? (
        <MovieGridSkeleton count={6} />
      ) : (
        <div className="rf-video-grid">
          {videos.map((video) => (
            <article
              key={video.id}
              className="rf-video-card"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="rf-video-thumb">
                <img src={video.thumbnail} alt={video.title} loading="lazy" />
                <div className="rf-video-play-overlay">
                  <span className="rf-play-circle">
                    <PlayIcon width={24} height={24} />
                  </span>
                </div>
              </div>
              <div className="rf-video-body">
                <span className="rf-video-channel">{video.channel}</span>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      <VideoPlayer
        open={Boolean(selectedVideo)}
        onOpenChange={(open) => !open && setSelectedVideo(null)}
        videoId={selectedVideo?.id}
        title={selectedVideo?.title}
      />
    </div>
  );
}
