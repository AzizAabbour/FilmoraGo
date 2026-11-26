import axios from 'axios';
import { API_CONFIG, hasTmdbKey } from './apiConfig';
import { CLASSIC_MOVIES_CURATED, CLASSIC_GENRES } from '../utils/classicMoviesData';
import { getVintagePosterFallback } from '../utils/posterFallback';

const tmdbClient = axios.create({
  baseURL: API_CONFIG.tmdbBaseUrl,
  timeout: 8000,
});

function computeVintagePrice(movie) {
  const year = parseInt((movie.release_date || '1950').slice(0, 4), 10);
  const base = year < 1940 ? 27.99 : year < 1960 ? 24.99 : year < 1975 ? 22.99 : 21.99;
  const ratingBonus = (movie.vote_average || 7.5) > 8.2 ? 3 : 0;
  return Number((base + ratingBonus).toFixed(2));
}

function normalizeTmdbMovie(movie) {
  const year = movie.release_date ? parseInt(movie.release_date.slice(0, 4), 10) : 1950;
  const poster = movie.poster_path
    ? `${API_CONFIG.tmdbImageBase}/w500${movie.poster_path}`
    : getVintagePosterFallback(movie.title, year);
  const backdrop = movie.backdrop_path
    ? `${API_CONFIG.tmdbImageBase}/w1280${movie.backdrop_path}`
    : poster;

  const genreMap = new Map(CLASSIC_GENRES.map((g) => [g.id, g.name]));
  const genres =
    movie.genres?.map((g) => g.name) ||
    (movie.genre_ids || []).map((id) => genreMap.get(id)).filter(Boolean);

  return {
    id: movie.id,
    title: movie.title,
    year,
    release_date: movie.release_date || `${year}-01-01`,
    genre_ids: movie.genre_ids || movie.genres?.map((g) => g.id) || [],
    genres: genres.length ? genres : ['Classic Cinema'],
    rating: movie.vote_average ? Number(movie.vote_average.toFixed(1)) : 8.0,
    popularity: movie.popularity || 80,
    price: computeVintagePrice(movie),
    duration: movie.runtime ? `${movie.runtime} min` : '115 min',
    director: movie.director || 'Classic Auteur',
    cast: movie.cast || [],
    overview: movie.overview || 'A restored classic from the golden age of cinema.',
    poster,
    backdrop,
    youtubeTrailerId: movie.youtubeTrailerId || null,
  };
}

export async function fetchClassicMovies({ page = 1, genreId = '', sortBy = 'popularity.desc', query = '' } = {}) {
  if (!hasTmdbKey()) {
    let results = [...CLASSIC_MOVIES_CURATED];
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q))
      );
    }
    if (genreId) {
      const gid = Number(genreId);
      results = results.filter((m) => m.genre_ids.includes(gid));
    }
    if (sortBy === 'price.asc') results.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price.desc') results.sort((a, b) => b.price - a.price);
    else if (sortBy === 'release_date.desc') results.sort((a, b) => b.year - a.year);
    else if (sortBy === 'release_date.asc') results.sort((a, b) => a.year - b.year);
    else results.sort((a, b) => b.popularity - a.popularity);

    return { results, totalPages: 1, source: 'archive' };
  }

  try {
    const endpoint = query ? '/search/movie' : '/discover/movie';
    const params = {
      api_key: API_CONFIG.tmdbKey,
      page,
      include_adult: false,
      ...(query
        ? { query }
        : {
            'primary_release_date.gte': '1920-01-01',
            'primary_release_date.lte': '1989-12-31',
            'vote_count.gte': 150,
            sort_by: sortBy.startsWith('price') ? 'popularity.desc' : sortBy,
            ...(genreId ? { with_genres: genreId } : {}),
          }),
    };

    const { data } = await tmdbClient.get(endpoint, { params });
    const normalized = (data.results || []).map(normalizeTmdbMovie);

    if (sortBy === 'price.asc') normalized.sort((a, b) => a.price - b.price);
    if (sortBy === 'price.desc') normalized.sort((a, b) => b.price - a.price);

    return {
      results: normalized,
      totalPages: Math.min(data.total_pages || 1, 20),
      source: 'tmdb',
    };
  } catch (err) {
    console.warn('TMDB API unavailable, using curated classic archive:', err.message);
    return { results: CLASSIC_MOVIES_CURATED, totalPages: 1, source: 'archive' };
  }
}

export async function fetchMovieDetails(id) {
  const numId = Number(id);
  const localMatch = CLASSIC_MOVIES_CURATED.find((m) => m.id === numId);

  if (!hasTmdbKey()) {
    if (!localMatch) return null;
    const related = CLASSIC_MOVIES_CURATED.filter((m) => m.id !== numId).slice(0, 4);
    return { ...localMatch, related };
  }

  try {
    const { data } = await tmdbClient.get(`/movie/${numId}`, {
      params: {
        api_key: API_CONFIG.tmdbKey,
        append_to_response: 'credits,videos,similar',
      },
    });

    const director = data.credits?.crew?.find((c) => c.job === 'Director')?.name || 'Classic Auteur';
    const cast = (data.credits?.cast || []).slice(0, 6).map((c) => c.name);
    const trailer = data.videos?.results?.find(
      (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
    );

    const movie = normalizeTmdbMovie({
      ...data,
      director,
      cast,
      youtubeTrailerId: trailer?.key || localMatch?.youtubeTrailerId || null,
    });

    const related = (data.similar?.results || []).slice(0, 4).map(normalizeTmdbMovie);
    return { ...movie, related };
  } catch (err) {
    console.warn('TMDB details fallback:', err.message);
    if (localMatch) {
      return {
        ...localMatch,
        related: CLASSIC_MOVIES_CURATED.filter((m) => m.id !== numId).slice(0, 4),
      };
    }
    return null;
  }
}
