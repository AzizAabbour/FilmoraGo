export const API_CONFIG = {
  tmdbKey: import.meta.env.VITE_TMDB_API_KEY || '',
  youtubeKey: import.meta.env.VITE_YOUTUBE_API_KEY || '',
  googleSearchKey: import.meta.env.VITE_GOOGLE_SEARCH_API_KEY || '',
  googleSearchCx: import.meta.env.VITE_GOOGLE_SEARCH_CX || '',
  tmdbBaseUrl: 'https://api.themoviedb.org/3',
  tmdbImageBase: 'https://image.tmdb.org/t/p',
  youtubeBaseUrl: 'https://www.googleapis.com/youtube/v3',
  googleSearchBaseUrl: 'https://www.googleapis.com/customsearch/v1',
};

export const hasTmdbKey = () => Boolean(API_CONFIG.tmdbKey && API_CONFIG.tmdbKey.trim());
export const hasYoutubeKey = () => Boolean(API_CONFIG.youtubeKey && API_CONFIG.youtubeKey.trim());
export const hasGoogleSearchKey = () =>
  Boolean(
    API_CONFIG.googleSearchKey &&
      API_CONFIG.googleSearchKey.trim() &&
      API_CONFIG.googleSearchCx &&
      API_CONFIG.googleSearchCx.trim()
  );
