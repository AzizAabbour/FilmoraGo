import axios from 'axios';
import { API_CONFIG, hasYoutubeKey } from './apiConfig';

const CURATED_VIDEOS = [
  {
    id: 'BkL9l7qovsE',
    title: 'Casablanca (1942) — Official Theatrical Trailer',
    description: 'Restored theatrical trailer for Michael Curtiz\'s timeless classic starring Humphrey Bogart and Ingrid Bergman.',
    thumbnail: 'https://img.youtube.com/vi/BkL9l7qovsE/hqdefault.jpg',
    category: 'Trailers',
    channel: 'Warner Bros. Archive',
  },
  {
    id: 'oR_e9y-bka0',
    title: '2001: A Space Odyssey (1968) — 70mm Restoration Trailer',
    description: 'Stanley Kubrick\'s groundbreaking sci-fi masterpiece in restored 70mm.',
    thumbnail: 'https://img.youtube.com/vi/oR_e9y-bka0/hqdefault.jpg',
    category: 'Trailers',
    channel: 'Classic Cinema Vault',
  },
  {
    id: '8dxh3lwdOFw',
    title: 'Citizen Kane (1941) — Original Theatrical Trailer',
    description: 'Orson Welles\'s revolutionary debut film that changed the language of cinema.',
    thumbnail: 'https://img.youtube.com/vi/8dxh3lwdOFw/hqdefault.jpg',
    category: 'Classic Cinema',
    channel: 'RKO Pictures Archive',
  },
  {
    id: 'Z5jvQwwHQNY',
    title: 'Vertigo (1958) — Alfred Hitchcock Masterpiece Trailer',
    description: 'Technicolor VistaVision restoration trailer for Hitchcock\'s psychological thriller.',
    thumbnail: 'https://img.youtube.com/vi/Z5jvQwwHQNY/hqdefault.jpg',
    category: 'Trailers',
    channel: 'Universal Classics',
  },
  {
    id: 'NG3-GlvKPcg',
    title: 'Psycho (1960) — Hitchcock\'s Original Tour of Bates Motel',
    description: 'Alfred Hitchcock himself guides viewers through the iconic set in this classic promotional short.',
    thumbnail: 'https://img.youtube.com/vi/NG3-GlvKPcg/hqdefault.jpg',
    category: 'Behind the Scenes',
    channel: 'Hitchcock Archive',
  },
  {
    id: 'UaVTIH8mujA',
    title: 'The Godfather (1972) — 50th Anniversary Restoration',
    description: 'Francis Ford Coppola\'s legendary crime saga restored in 4K Ultra HD.',
    thumbnail: 'https://img.youtube.com/vi/UaVTIH8mujA/hqdefault.jpg',
    category: 'Documentaries',
    channel: 'Paramount Pictures',
  },
];

export async function searchYouTubeVideos(query = 'classic cinema trailer', maxResults = 8) {
  if (!hasYoutubeKey()) {
    const q = query.toLowerCase();
    const filtered = CURATED_VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
    );
    return {
      videos: filtered.length ? filtered : CURATED_VIDEOS,
      source: 'archive',
    };
  }

  try {
    const { data } = await axios.get(`${API_CONFIG.youtubeBaseUrl}/search`, {
      params: {
        key: API_CONFIG.youtubeKey,
        part: 'snippet',
        q: query,
        type: 'video',
        videoEmbeddable: 'true',
        maxResults,
      },
      timeout: 8000,
    });

    const videos = (data.items || []).map((item) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
      channel: item.snippet.channelTitle,
      category: 'YouTube',
    }));

    return { videos, source: 'youtube' };
  } catch (err) {
    console.warn('YouTube API error, using curated archive:', err.message);
    return { videos: CURATED_VIDEOS, source: 'archive' };
  }
}

export async function fetchTrailerForMovie(title, year) {
  const { videos } = await searchYouTubeVideos(`${title} ${year} official trailer`, 1);
  return videos[0]?.id || null;
}
