
import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_KEY;
const BASE = 'https://api.themoviedb.org/3';
const CACHE_PREFIX = 'tmdb_cache_';
const CACHE_TTL = 1000 * 60 * 10; 

function cacheGet(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return data;
  } catch (e) { return null; }
}
function cacheSet(key, data) {
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ ts: Date.now(), data }));
  } catch (e) {}
}

const axiosInstance = axios.create({
  baseURL: BASE,
  params: { api_key: API_KEY, language: 'en-US' },
});

export async function searchMovies(query, page = 1) {
  const key = `search_${query}_${page}`;
  const cached = cacheGet(key);
  if (cached) return cached;
  const res = await axiosInstance.get('/search/movie', { params: { query, page } });
  cacheSet(key, res.data);
  return res.data;
}

export async function getPopular(page = 1) {
  const key = `popular_${page}`;
  const cached = cacheGet(key);
  if (cached) return cached;
  const res = await axiosInstance.get('/movie/popular', { params: { page } });
  cacheSet(key, res.data);
  return res.data;
}

export async function getMovieDetails(id) {
  const key = `movie_${id}`;
  const cached = cacheGet(key);
  if (cached) return cached;
  const res = await axiosInstance.get(`/movie/${id}`, {
    params: { append_to_response: 'credits' },
  });
  cacheSet(key, res.data);
  return res.data;
}
