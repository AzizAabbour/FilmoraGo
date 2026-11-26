import axios from 'axios';
import { API_CONFIG, hasGoogleSearchKey } from './apiConfig';
import { getVintagePosterFallback } from '../utils/posterFallback';

export async function searchMovieImages(movieTitle, year, count = 4) {
  if (!hasGoogleSearchKey()) {
    return {
      images: [
        {
          url: getVintagePosterFallback(movieTitle, year),
          title: `${movieTitle} (${year}) — Archive Poster`,
          contextLink: '',
        },
      ],
      source: 'fallback',
    };
  }

  try {
    const { data } = await axios.get(API_CONFIG.googleSearchBaseUrl, {
      params: {
        key: API_CONFIG.googleSearchKey,
        cx: API_CONFIG.googleSearchCx,
        q: `${movieTitle} ${year} vintage movie poster`,
        searchType: 'image',
        num: count,
        safe: 'active',
      },
      timeout: 8000,
    });

    const images = (data.items || []).map((item) => ({
      url: item.link,
      thumbnail: item.image?.thumbnailLink || item.link,
      title: item.title,
      contextLink: item.image?.contextLink || '',
    }));

    return { images, source: 'google' };
  } catch (err) {
    console.warn('Google Custom Search API error, using fallback:', err.message);
    return {
      images: [
        {
          url: getVintagePosterFallback(movieTitle, year),
          title: `${movieTitle} (${year}) — Archive Poster`,
          contextLink: '',
        },
      ],
      source: 'fallback',
    };
  }
}
