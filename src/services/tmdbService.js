// src/services/tmdbService.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`,
  },
});

export async function getPopular(page = 1) {
  const res = await api.get(`/movie/popular?language=en-US&page=${page}`);
  return res.data;
}

export async function searchMovies(query, page = 1) {
  const res = await api.get(`/search/movie?language=en-US&query=${query}&page=${page}`);
  return res.data;
}

export async function getMovieDetails(id) {
  const res = await api.get(`/movie/${id}?append_to_response=credits&language=en-US`);
  return res.data;
}
