const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const getTmdbApiKey = () => (localStorage.getItem('tmdb_api_key') || '').trim();

const isBearerToken = (key) => key.startsWith('eyJ') && key.length > 60;

const tmdbFetch = async (path, keyOverride = null) => {
  const apiKey = (keyOverride ?? getTmdbApiKey()).trim();
  if (!apiKey) throw new Error('TMDB API key not found');

  const sep = path.includes('?') ? '&' : '?';
  const headers = isBearerToken(apiKey)
    ? { Authorization: `Bearer ${apiKey}`, accept: 'application/json' }
    : { accept: 'application/json' };
  const url = isBearerToken(apiKey)
    ? `${TMDB_BASE_URL}${path}`
    : `${TMDB_BASE_URL}${path}${sep}api_key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(response.status === 401 ? 'Invalid TMDB API key or token (401)' : `TMDB error (${response.status})`);
  }
  return response.json();
};

export const searchMovies = async (query, page = 1) => {
  if (!query) return { results: [] };
  return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
};

export const getMovieDetails = async (id) => {
  return tmdbFetch(`/movie/${id}?append_to_response=credits`);
};

export const testTmdbKey = async (keyOverride) => {
  try {
    await tmdbFetch('/configuration', keyOverride);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
};

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};
